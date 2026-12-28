"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import {
  SiCloudflare,
  SiPostgresql,
  SiSupabase,
  SiVercel,
} from "react-icons/si";
import styles from "../page.module.css";
import { CountUp } from "./CountUp";
import { Logo } from "./Logo";

type Host = "vps" | "vercel";
type Db = "supabase" | "postgres";
type ProviderKey = "hetzner" | "do" | "spaceship";

// Server size: Coolify builds Next on the box (peaks ≈ 2.8 GB), so 4 GB is the
// floor; Postgres next to it needs headroom, so 8 GB.
const TIERS = { small: "2 vCPU · 4 GB", big: "4 vCPU · 8 GB" } as const;
type Tier = keyof typeof TIERS;

// Rough monthly $ incl. backups, excl. VAT (Dec 2026). Hetzner: CAX11 / CX33·CAX21;
// Spaceship: Standard 2 / 3; DigitalOcean: Basic 4 GB / 8 GB + weekly backups.
// adj nudges the combo meters per provider (reliability, predictable price).
const PROVIDERS: {
  key: ProviderKey;
  name: string;
  logo: string;
  price: Record<Tier, number>;
  adj: [number, number, number, number, number];
  pro: string;
  con: string;
}[] = [
  {
    key: "hetzner",
    name: "Hetzner",
    logo: "hetzner.webp",
    price: { small: 9, big: 16 },
    adj: [0, 0, 0, 0, -1],
    pro: "Hetzner: найкраща ціна за потужність, дата-центри в Європі",
    con: "Hetzner: у 2026 двічі піднімав ціни, дешеві сервери часто розпродані",
  },
  {
    key: "spaceship",
    name: "Spaceship",
    logo: "spaceship.png",
    price: { small: 13, big: 27 },
    adj: [0, -1, 0, 0, 0],
    pro: "Spaceship: фіксована ціна, бекапи майже безкоштовні",
    con: "Spaceship: молодий сервіс, дата-центри лише в США й Сінгапурі — далеко від України",
  },
  {
    key: "do",
    name: "DigitalOcean",
    logo: "digitalocean.svg",
    price: { small: 30, big: 58 },
    adj: [1, 1, 0, 1, 0],
    pro: "DigitalOcean: найнадійніший — SLA 99.99% і компенсація за простій",
    con: "DigitalOcean: у 2–3 рази дорожче за Hetzner",
  },
];

const VERCEL_PRICE = 20;
const SUPABASE_PRICE = 25;

// Higher = better on every meter, so bars read the same way.
const METERS = [
  "Простота",
  "Надійність",
  "Безпека",
  "Масштабування",
  "Передбачувана ціна",
] as const;

type Combo = {
  title: string;
  tag: string;
  scores: [number, number, number, number, number];
  pros: string[];
  cons: string[];
};

const COMBOS: Record<`${Host}-${Db}`, Combo> = {
  "vps-supabase": {
    title: "Свій сервер + керована база",
    tag: "Рекомендую · так працює keenly",
    scores: [3, 4, 4, 3, 5],
    pros: [
      "Фіксована ціна сервера — без сюрпризів у рахунку",
      "Замовлення в Supabase з щоденними бекапами, навіть якщо сервер впаде",
      "Coolify деплоїть з GitHub, відкат — за хвилину",
      "Cloudflare перед сервером: CDN і захист від ботів безкоштовно",
    ],
    cons: [
      "Оновлення сервера й Coolify раз на місяць — це робота (беру на себе в підтримці)",
      "Один сервер: якщо він ляже, сайт чекає на відновлення",
      "Під великий наплив сервер треба збільшувати вручну",
    ],
  },
  "vps-postgres": {
    title: "Усе на одному сервері",
    tag: "Найдешевше з Hetzner",
    scores: [2, 3, 3, 2, 5],
    pros: [
      "Не платите окремо за базу — з Hetzner ≈ $16 на місяць за все",
      "Без лімітів на запити, товари чи «засинання» бази",
      "Усі дані на вашому сервері",
    ],
    cons: [
      "Потрібен потужніший сервер (8 GB): база й збірка сайту ділять памʼять",
      "Бекапи бази — наша відповідальність (Coolify зберігає їх у хмару)",
      "Сервер впав — недоступні і сайт, і база",
      "Більше адміністрування й питань безпеки",
    ],
  },
  "vercel-supabase": {
    title: "Хмара без серверів",
    tag: "Найпростіше",
    scores: [5, 5, 5, 5, 2],
    pros: [
      "Жодного адміністрування — оновлення й безпека на Vercel і Supabase",
      "Сам масштабується під будь-який наплив",
      "Глобальний CDN і превʼю кожної зміни",
    ],
    cons: [
      "Оплата за використання: боти й трафік роздувають рахунок",
      "Безкоштовний план Vercel — лише некомерційний, тож потрібен Pro",
      "Найдорожче з усіх варіантів",
    ],
  },
  "vercel-postgres": {
    title: "Vercel + своя база",
    tag: "Можна, але не раджу",
    scores: [3, 3, 2, 3, 2],
    pros: ["Сайт без адміністрування", "База дешева й без лімітів"],
    cons: [
      "Платите і за Vercel, і за сервер",
      "База відкрита в інтернет — більше роботи з безпекою",
      "Кожен запит до бази йде через пів Європи — повільніше",
    ],
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

function Seg<T extends string>({
  label,
  value,
  options,
  onChange,
  id,
}: {
  label: string;
  value: T;
  options: [T, ReactNode][];
  onChange: (v: T) => void;
  id: string;
}) {
  return (
    <div className={styles.infCtl}>
      <span className={styles.eyebrow}>{label}</span>
      <div className={styles.infSeg} role="radiogroup" aria-label={label}>
        {options.map(([v, content]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={v === value}
            className={`${styles.infSegBtn} ${v === value ? styles.infSegOn : ""}`}
            onClick={() => onChange(v)}
          >
            {v === value && (
              <motion.span
                layoutId={`inf-seg-${id}`}
                className={styles.infSegPill}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className={styles.infSegIn}>{content}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// A wire between two diagram columns with request "packets" running along it.
const Wire = ({ both }: { both?: boolean }) => (
  <span
    className={`${styles.infWire} ${both ? styles.infWireBoth : ""}`}
    aria-hidden="true"
  >
    <span />
    <span />
  </span>
);

const Chip = ({
  children,
  layoutId,
}: {
  children: ReactNode;
  layoutId?: string;
}) => (
  <motion.span
    layout
    layoutId={layoutId}
    className={styles.infChip}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ duration: 0.4, ease }}
  >
    {children}
  </motion.span>
);

const PgChip = () => (
  <Chip layoutId="inf-db">
    <SiPostgresql size={14} color="#4169E1" aria-hidden="true" />
    Postgres
  </Chip>
);

export const Infra = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [host, setHost] = useState<Host>("vps");
  const [db, setDb] = useState<Db>("supabase");
  const [prov, setProv] = useState<ProviderKey>("hetzner");

  const combo = COMBOS[`${host}-${db}`];
  const p = PROVIDERS.find((x) => x.key === prov)!;
  const needsVps = host === "vps" || db === "postgres";
  const pgInside = host === "vps" && db === "postgres";
  const tier: Tier = pgInside ? "big" : "small";
  const total =
    (host === "vercel" ? VERCEL_PRICE : 0) +
    (needsVps ? p.price[tier] : 0) +
    (db === "supabase" ? SUPABASE_PRICE : 0);
  const parts = [
    host === "vercel" && `Vercel Pro $${VERCEL_PRICE}`,
    needsVps && `${p.name} ≈ $${p.price[tier]}`,
    db === "supabase" && `Supabase $${SUPABASE_PRICE}`,
  ].filter(Boolean);
  const scores = combo.scores.map((v, i) =>
    Math.min(5, Math.max(1, v + (needsVps ? p.adj[i] : 0))),
  );
  const pros = needsVps ? [...combo.pros, p.pro] : combo.pros;
  const cons = needsVps ? [...combo.cons, p.con] : combo.cons;
  const pcKey = `${host}-${db}-${needsVps ? prov : ""}`;
  const vpsLogo = <Logo name={p.logo} alt="" width={16} height={16} />;
  const t = reduced ? { duration: 0 } : { duration: 0.45, ease };

  return (
    <div
      ref={ref}
      className={styles.inf}
      data-play={inView && !reduced ? "" : undefined}
    >
      <div className={styles.infCtls}>
        <Seg
          id="host"
          label="Де працює сайт"
          value={host}
          onChange={setHost}
          options={[
            [
              "vps",
              <>
                <Logo name="coolify.webp" alt="" width={16} height={16} />
                VPS + Coolify
              </>,
            ],
            [
              "vercel",
              <>
                <SiVercel size={13} aria-hidden="true" />
                Vercel
              </>,
            ],
          ]}
        />
        <Seg
          id="db"
          label="Де база даних"
          value={db}
          onChange={setDb}
          options={[
            [
              "supabase",
              <>
                <SiSupabase size={14} color="#3ECF8E" aria-hidden="true" />
                Supabase
              </>,
            ],
            [
              "postgres",
              <>
                <SiPostgresql size={14} color="#4169E1" aria-hidden="true" />
                Postgres на VPS
              </>,
            ],
          ]}
        />
        <AnimatePresence initial={false}>
          {needsVps && (
            <motion.div
              className={styles.infCtl}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={t}
            >
              <span className={styles.eyebrow}>
                Сервер (VPS) · {TIERS[tier]}
              </span>
              <div
                className={styles.infProvs}
                role="radiogroup"
                aria-label="Провайдер сервера"
              >
                {PROVIDERS.map((x) => (
                  <button
                    key={x.key}
                    type="button"
                    role="radio"
                    aria-checked={x.key === prov}
                    className={`${styles.infProv} ${x.key === prov ? styles.infProvOn : ""}`}
                    onClick={() => setProv(x.key)}
                  >
                    <Logo name={x.logo} alt="" width={16} height={16} />
                    {x.name}
                    <span className={styles.infProvPrice}>
                      ≈ ${x.price[tier]}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.infBoard}>
        {/* Request path diagram */}
        <LayoutGroup>
          <div
            className={styles.infMap}
            aria-label={`Схема: ${combo.title}`}
            role="img"
          >
            <motion.div layout transition={t} className={styles.infNode}>
              <span className={styles.infIco} aria-hidden="true">
                🛒
              </span>
              <span className={styles.infLbl}>Покупець</span>
            </motion.div>
            <Wire />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={host}
                layout
                className={styles.infNode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={t}
              >
                {host === "vps" ? (
                  <>
                    <span className={styles.infIco}>
                      <SiCloudflare
                        size={18}
                        color="#F38020"
                        aria-hidden="true"
                      />
                    </span>
                    <span className={styles.infLbl}>
                      Cloudflare
                      <small>CDN · захист</small>
                    </span>
                  </>
                ) : (
                  <>
                    <span className={styles.infIco}>
                      <SiVercel size={14} aria-hidden="true" />
                    </span>
                    <span className={styles.infLbl}>
                      Vercel Edge
                      <small>CDN · захист</small>
                    </span>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
            <Wire />
            <motion.div
              layout
              transition={t}
              className={`${styles.infBox} ${host === "vps" ? styles.infBoxVps : ""}`}
            >
              <motion.span layout="position" className={styles.infBoxHead}>
                {host === "vps" ? (
                  <>
                    {vpsLogo}
                    {p.name} · VPS
                    <span className={styles.infCoolify}>
                      <Logo name="coolify.webp" alt="" width={12} height={12} />
                      Coolify
                    </span>
                  </>
                ) : (
                  <>
                    <SiVercel size={12} aria-hidden="true" />
                    Vercel · функції
                  </>
                )}
              </motion.span>
              <motion.div layout className={styles.infChips}>
                <Chip>Магазин</Chip>
                <Chip>Адмінка</Chip>
                <Chip>Задачі</Chip>
                <AnimatePresence>
                  {pgInside && <PgChip key="pg" />}
                </AnimatePresence>
              </motion.div>
            </motion.div>
            <AnimatePresence mode="popLayout" initial={false}>
              {!pgInside && (
                <motion.div
                  key="db"
                  layout
                  className={styles.infDbCol}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={t}
                >
                  <Wire both />
                  {db === "supabase" ? (
                    <div className={styles.infNode}>
                      <span className={styles.infIco}>
                        <SiSupabase
                          size={18}
                          color="#3ECF8E"
                          aria-hidden="true"
                        />
                      </span>
                      <span className={styles.infLbl}>
                        Supabase
                        <small>бекапи щодня</small>
                      </span>
                    </div>
                  ) : (
                    <motion.div
                      layoutId="inf-db"
                      className={`${styles.infBox} ${styles.infBoxVps}`}
                      transition={t}
                    >
                      <span className={styles.infBoxHead}>
                        {vpsLogo}
                        VPS
                      </span>
                      <div className={styles.infChips}>
                        <span className={styles.infChip}>
                          <SiPostgresql
                            size={14}
                            color="#4169E1"
                            aria-hidden="true"
                          />
                          Postgres
                        </span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </LayoutGroup>

        {/* Price + meters + pros/cons */}
        <div className={styles.infInfo}>
          <div className={styles.infLeft}>
            <div className={styles.infPrice} aria-live="polite">
              <div>
                <span className={`${styles.disp} ${styles.infPriceNum}`}>
                  ≈ <CountUp to={total} prefix="$" duration={0.6} />
                  {host === "vercel" && (
                    <span className={styles.infPlus}>+</span>
                  )}
                </span>
                <span className={styles.eyebrow}>
                  на місяць
                  {host === "vercel" ? " + оплата за використання" : ""}
                </span>
              </div>
              <span className={styles.infParts}>{parts.join(" + ")}</span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${host}-${db}`}
                className={styles.infCombo}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                transition={{ duration: 0.35, ease }}
              >
                <div className={styles.infComboHead}>
                  <h3
                    className={`${styles.disp} ${styles.tileTitle}`}
                    style={{ margin: 0 }}
                  >
                    {combo.title}
                  </h3>
                  <span className={styles.infTag}>{combo.tag}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className={styles.infMeters}>
              {METERS.map((m, i) => (
                <div key={m} className={styles.infMeter}>
                  <span>{m}</span>
                  <span className={styles.infBar}>
                    <span
                      style={{ width: `${scores[i] * 20}%` }}
                      data-low={scores[i] <= 2 ? "" : undefined}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pcKey}
              className={styles.infPc}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.3 }}
            >
              <ul className={styles.infPros}>
                {pros.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <ul className={styles.infCons}>
                {cons.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className={styles.infNote}>
        <strong>keenly.shop:</strong> на Vercel рахунок ріс до ≈ $40–107 на
        місяць через ботів і оплату за використання. Після переїзду на Hetzner +
        Coolify сервер коштує €7.69 на місяць — фіксовано. База залишилась у
        Supabase.
      </p>
    </div>
  );
};
