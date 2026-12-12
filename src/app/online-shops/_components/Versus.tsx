"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { SiMagento, SiShopify } from "react-icons/si";
import styles from "./Versus.module.css";

type Mode = "platform" | "custom";

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4h3l2.4 10.2h10.6L21 7H7" />
    <circle cx="9.5" cy="19" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="17" cy="19" r="1.6" fill="currentColor" stroke="none" />
  </svg>
);

const LetterIcon = ({ l }: { l: string }) => (
  <svg viewBox="0 0 24 24">
    <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="currentColor" />
    <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif" fill="#121211">
      {l}
    </text>
  </svg>
);

// Woo's speech-bubble mark; the full wordmark is unreadable at 16px
const WooIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-4l1.2 3-4.2-3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="currentColor" />
    <path d="M6.2 8.6l1.3 5 1.6-3.4 1.6 3.4 1.3-5" fill="none" stroke="#121211" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="15.2" cy="11.3" r="1.5" fill="none" stroke="#121211" strokeWidth="1.4" />
    <circle cx="19" cy="11.3" r="1.5" fill="none" stroke="#121211" strokeWidth="1.4" />
  </svg>
);

const PLATFORMS: { name: string; color: string; icon: ReactNode }[] = [
  { name: "Shopify", color: "#95BF47", icon: <SiShopify /> },
  { name: "WooCommerce", color: "#A77DDB", icon: <WooIcon /> },
  { name: "OpenCart", color: "#23A1D1", icon: <CartIcon /> },
  { name: "Horoshop", color: "#3FCB8C", icon: <LetterIcon l="h" /> },
  { name: "Magento", color: "#F26322", icon: <SiMagento /> },
];

const ROWS: { k: string; platform: string; custom: string; p: number; c: number }[] = [
  {
    k: "Дизайн",
    platform: "Готова тема, яку підганяють під себе — і впираються в її межі.",
    custom: "Будь-який дизайн, саме під ваш бренд. Без компромісів шаблону.",
    p: 38,
    c: 100,
  },
  {
    k: "Адмінка",
    platform: "Сотні розділів і налаштувань. Половина не потрібна, частина працює не так.",
    custom: "Тільки те, з чим ви реально працюєте. Зрозуміло з першого дня.",
    p: 30,
    c: 96,
  },
  {
    k: "Швидкість",
    platform: "Десятки плагінів і зайвого коду — сторінки вантажаться повільніше.",
    custom: "Лише потрібний код. Магазин відкривається швидко, навіть з телефона.",
    p: 42,
    c: 98,
  },
  {
    k: "Залежності",
    platform: "Оновився плагін чи тема — щось зламалося. І шукай, що саме.",
    custom: "Жодних чужих плагінів. Нічого не ламається само по собі.",
    p: 26,
    c: 94,
  },
  {
    k: "Зміни",
    platform: "Можна те, що дозволяє платформа. Решта — костилі або «ніяк».",
    custom: "Змінюємо що завгодно: сторінки, логіку, адмінку — як захочемо.",
    p: 34,
    c: 100,
  },
  {
    k: "Підтримка",
    platform: "Потрібен спеціаліст саме з цієї платформи та її плагінів.",
    custom: "Чистий код + AI: правки й нові функції робляться швидко й просто.",
    p: 44,
    c: 95,
  },
];

// Launch time, in weeks (upper bound). All bars grow at the same speed,
// so the shortest one "finishes" first — a tiny race.
const RACE = [
  { label: "Кастом з AI", time: "2–3 тижні", w: 3, kind: "ai" },
  { label: "Готова платформа", time: "3–6 тижнів", w: 6, kind: "platform" },
  { label: "Кастом раніше", time: "2–4 місяці", w: 16, kind: "old" },
] as const;
const RACE_MAX = 16;
const RACE_SPEED = 0.17; // seconds per week of bar

export const Versus = () => {
  const [mode, setMode] = useState<Mode>("platform");
  const touched = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, margin: "-120px 0px" });
  const reduced = useReducedMotion();
  const go = inView || !!reduced;

  // After the race has run, flip the comparison to "custom" by itself,
  // unless the visitor already touched the switch.
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => {
      if (!touched.current) setMode("custom");
    }, reduced ? 0 : 3200);
    return () => clearTimeout(t);
  }, [inView, reduced]);

  const pick = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };

  const isCustom = mode === "custom";

  return (
    <div ref={rootRef} className={styles.box} data-mode={mode} data-go={go || undefined}>
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.head}>
        <span className={styles.tag}>[ Платформа vs кастом ]</span>
        <h2 className={styles.title}>
          Чому кастомний магазин з AI <span className={styles.titleAccent}>кращий</span> за готову платформу
        </h2>
      </div>

      {/* RACE: time to launch */}
      <div className={styles.race}>
        <div className={styles.raceHead}>
          <span className={styles.raceTitle}>Час до запуску магазину</span>
          <span className={styles.raceNote}>орієнтовно</span>
        </div>
        <ol className={styles.lanes}>
          {RACE.map((r, i) => {
            const dur = reduced ? 0 : r.w * RACE_SPEED;
            return (
              <li key={r.kind} className={`${styles.lane} ${styles[`lane_${r.kind}`]}`}>
                <span className={styles.laneLabel}>
                  <span className={styles.place}>{i + 1}</span>
                  {r.label}
                </span>
                <span className={styles.track}>
                  <span
                    className={styles.bar}
                    style={{
                      width: go ? `${(r.w / RACE_MAX) * 100}%` : "0%",
                      transitionDuration: `${dur}s`,
                    }}
                  >
                    <span className={styles.flag} style={{ transitionDelay: `${dur}s` }} />
                  </span>
                </span>
                <span className={styles.laneTime} style={{ transitionDelay: `${dur}s` }}>
                  {r.time}
                </span>
              </li>
            );
          })}
        </ol>
        <p className={styles.raceText}>
          Раніше кастомна розробка коштувала в рази дорожче й тривала місяцями. З AI вона{" "}
          <b>швидша, ніж налаштувати готову платформу</b>.
        </p>
      </div>

      {/* COMPARISON */}
      <div className={styles.cmp}>
        <div className={styles.cmpBar}>
          <ul className={styles.platforms} aria-label="Популярні платформи">
            {PLATFORMS.map((p) => (
              <li key={p.name} style={{ ["--brand" as string]: p.color }}>
                <span className={styles.pIcon} aria-hidden="true">
                  {p.icon}
                </span>
                {p.name}
              </li>
            ))}
          </ul>
          <div className={styles.switchRow}>
            <button
              type="button"
              className={`${styles.side} ${!isCustom ? styles.sideOn : ""}`}
              onClick={() => pick("platform")}
              aria-pressed={!isCustom}
            >
              Платформа
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={isCustom}
              aria-label="Показати кастомний магазин з AI"
              className={styles.switch}
              onClick={() => pick(isCustom ? "platform" : "custom")}
            >
              <span className={styles.knob} />
            </button>
            <button
              type="button"
              className={`${styles.side} ${isCustom ? styles.sideOn : ""}`}
              onClick={() => pick("custom")}
              aria-pressed={isCustom}
            >
              Кастом з AI
            </button>
          </div>
        </div>

        <ul className={styles.rows} aria-live="polite">
          {ROWS.map((r, i) => (
            <li key={r.k} className={styles.row}>
              <span className={styles.key}>
                <span className={styles.mark} aria-hidden="true">
                  {isCustom ? "✓" : "✕"}
                </span>
                {r.k}
              </span>
              <span className={styles.text} key={mode}>
                {isCustom ? r.custom : r.platform}
              </span>
              <span className={styles.meters} aria-hidden="true">
                <span className={`${styles.meter} ${styles.meterP}`}>
                  <span style={{ width: go ? `${r.p}%` : 0, transitionDelay: `${i * 60}ms` }} />
                </span>
                <span className={`${styles.meter} ${styles.meterC}`}>
                  <span style={{ width: go ? `${r.c}%` : 0, transitionDelay: `${150 + i * 60}ms` }} />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
