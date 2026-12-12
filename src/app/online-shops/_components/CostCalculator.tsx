"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SiAmazons3, SiClaude, SiCloudflare, SiOpenai, SiResend, SiSendgrid, SiTwilio } from "react-icons/si";
import { FadeUp } from "../../mentor/_components/FadeUp";
import styles from "../page.module.css";
import { CostBar, type Segment } from "./CostBar";
import { CountUp } from "./CountUp";
import { Logo } from "./Logo";

// Rough monthly $: domain ≈1.5 + hosting 20 + DB 25 ≈ 47, shown rounded to 50.
const BASE = 50;
const BASE_SEGMENTS: Segment[] = [
  { key: "domain", label: "", grow: 2, bg: "#0E0E0E" },
  { key: "hosting", label: "Хостинг", grow: 20, bg: "#D9D5CC" },
  { key: "db", label: "База даних", grow: 25, bg: "var(--accent)" },
];

type Option = {
  key: string;
  name: string;
  bar: string;
  price: number;
  note: string;
  color: string;
  icons: ReactNode;
};

// Prices are deliberately rough averages across providers.
const OPTIONS: Option[] = [
  {
    key: "mail",
    name: "Пошта на домені",
    bar: "Пошта",
    price: 5,
    note: "info@ваш-магазин.ua · Zoho ≈ $1, Google Workspace ≈ $7 за скриньку",
    color: "#9DAFC2",
    icons: (
      <>
        <Logo name="zoho-mail.png" alt="Zoho Mail" width={16} height={16} />
        <Logo name="google-workspace.png" alt="Google Workspace" width={16} height={16} />
      </>
    ),
  },
  {
    key: "sms",
    name: "SMS клієнтам",
    bar: "SMS",
    price: 15,
    note: "≈ 100 SMS на місяць: статуси замовлень і нагадування. eSputnik, Twilio",
    color: "#C6BBD0",
    icons: (
      <>
        <Logo name="esputnik.png" alt="eSputnik" width={16} height={16} />
        <SiTwilio size={16} color="#F22F46" aria-label="Twilio" />
      </>
    ),
  },
  {
    key: "mailers",
    name: "Багато листів",
    bar: "Листи",
    price: 20,
    note: "Понад 3000 листів на місяць. До цього — безкоштовно. Resend, SendGrid",
    color: "#A9B9A6",
    icons: (
      <>
        <SiResend size={15} aria-label="Resend" />
        <SiSendgrid size={15} color="#1A82E2" aria-label="SendGrid" />
      </>
    ),
  },
  {
    key: "storage",
    name: "Великий каталог фото",
    bar: "Фото",
    price: 5,
    note: "Тисячі товарів і сотні ГБ фото. Cloudflare R2, Amazon S3",
    color: "#CDB89A",
    icons: (
      <>
        <SiCloudflare size={18} color="#F38020" aria-label="Cloudflare R2" />
        <SiAmazons3 size={16} color="#569A31" aria-label="Amazon S3" />
      </>
    ),
  },
  {
    key: "ai",
    name: "AI у магазині й адмінці",
    bar: "AI",
    price: 20,
    note: "≈ 100 відвідувачів на день з AI-пошуком + ~30 AI-задач в адмінці. Claude, OpenAI",
    color: "#F0B9A3",
    icons: (
      <>
        <SiClaude size={16} color="#D97757" aria-label="Claude" />
        <SiOpenai size={16} aria-label="OpenAI" />
      </>
    ),
  },
];

// Highlights one base-cost card (and its bar segment): on hover where a real
// pointer exists, otherwise the card that sits in the middle of the screen
// while scrolling (phones, where the cards stack in one column).
const useFocusedCard = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-cost]"));
    if (!cards.length) return;

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    let cleanup = () => {};

    const setup = () => {
      cleanup();
      setActive(null);
      if (mq.matches) {
        const offs = cards.map((el) => {
          const enter = () => setActive(el.dataset.cost ?? null);
          const leave = () => setActive((k) => (k === el.dataset.cost ? null : k));
          el.addEventListener("pointerenter", enter);
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointerenter", enter);
            el.removeEventListener("pointerleave", leave);
          };
        });
        cleanup = () => offs.forEach((off) => off());
      } else {
        // A thin band around the vertical centre of the viewport: whichever
        // card crosses it is "in focus".
        const seen = new Set<HTMLElement>();
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => (e.isIntersecting ? seen.add(e.target as HTMLElement) : seen.delete(e.target as HTMLElement)));
            const mid = window.innerHeight / 2;
            let best: HTMLElement | null = null;
            let bestD = Infinity;
            seen.forEach((el) => {
              const r = el.getBoundingClientRect();
              const d = Math.abs(r.top + r.height / 2 - mid);
              if (d < bestD) {
                bestD = d;
                best = el;
              }
            });
            setActive(best ? (best as HTMLElement).dataset.cost ?? null : null);
          },
          { rootMargin: "-40% 0px -40% 0px" },
        );
        cards.forEach((el) => io.observe(el));
        cleanup = () => io.disconnect();
      }
    };

    setup();
    mq.addEventListener("change", setup);
    return () => {
      mq.removeEventListener("change", setup);
      cleanup();
    };
  }, []);

  // Reflect the state on the server-rendered cards.
  useEffect(() => {
    ref.current?.querySelectorAll<HTMLElement>("[data-cost]").forEach((el) => {
      el.toggleAttribute("data-active", el.dataset.cost === active);
    });
  }, [active]);

  return { ref, active };
};

export const CostCalculator = ({ children }: { children: ReactNode }) => {
  const [on, setOn] = useState<Set<string>>(() => new Set());
  const focus = useFocusedCard();
  const toggle = (key: string) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  const total = BASE + OPTIONS.reduce((sum, o) => sum + (on.has(o.key) ? o.price : 0), 0);
  const segments = [
    ...BASE_SEGMENTS,
    ...OPTIONS.map((o) => ({ key: o.key, label: o.bar, grow: on.has(o.key) ? o.price : 0, bg: o.color })),
  ];

  return (
    <>
      <FadeUp className={styles.costHead}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 520 }}>
          <h2 className={`${styles.disp} ${styles.sectionTitle}`}>Щоб сайт працював, є щомісячні витрати</h2>
          <span style={{ fontSize: 14, lineHeight: 1.6, color: "#55534E" }}>
            Як оренда для звичайного магазину. Ці гроші йдуть не мені: ви платите напряму сервісам (домен, хостинг, база даних), і всі акаунти оформлюються на вас. Сума для інформації — може бути трохи менше або більше.
          </span>
        </div>
        <div className={styles.costTotal} aria-live="polite">
          <span className={`${styles.disp} ${styles.costTotalNum}`}>
            ≈ <CountUp to={total} prefix="$" duration={0.6} />
          </span>
          <span className={styles.eyebrow}>на місяць сервісам, орієнтовно</span>
        </div>
      </FadeUp>

      <CostBar segments={segments} active={focus.active} />

      <div ref={focus.ref} style={{ display: "contents" }}>
        {children}
      </div>

      <FadeUp className={styles.optHead}>
        <span className={styles.eyebrow}>За потреби — відмітьте, і сума оновиться</span>
      </FadeUp>
      <div className={styles.optGrid}>
        {OPTIONS.map((o, i) => (
          <FadeUp key={o.key} delay={i * 0.05}>
            <label className={styles.opt}>
              <input type="checkbox" className={styles.optInput} checked={on.has(o.key)} onChange={() => toggle(o.key)} />
              <span className={styles.optTop}>
                <span className={styles.optCheck} aria-hidden="true" />
                <span className={styles.optName}>{o.name}</span>
                <span className={styles.optPrice}>+${o.price}</span>
              </span>
              <span className={styles.optNote}>{o.note}</span>
              <span className={styles.optIcons}>
                <span className={styles.legend} style={{ background: o.color }} />
                {o.icons}
              </span>
            </label>
          </FadeUp>
        ))}
      </div>
    </>
  );
};
