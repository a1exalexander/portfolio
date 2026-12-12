"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import styles from "./Versus.module.css";

type Mode = "platform" | "custom";

const PLATFORMS = ["Shopify", "WooCommerce", "OpenCart", "Horoshop", "Magento"];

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

const TIMELINE = [
  { label: "Кастом раніше", time: "2–4 міс.", w: 100, kind: "old" },
  { label: "Готова платформа", time: "3–6 тиж.", w: 42, kind: "platform" },
  { label: "Кастом з AI", time: "2–3 тиж.", w: 24, kind: "ai" },
] as const;

export const Versus = () => {
  const [mode, setMode] = useState<Mode>("platform");
  const touched = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, margin: "-120px 0px" });
  const reduced = useReducedMotion();

  // Once the block scrolls into view, flip to "custom" by itself so the
  // contrast is visible even if nobody touches the switch.
  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      if (!touched.current) setMode("custom");
      return;
    }
    const t = setTimeout(() => {
      if (!touched.current) setMode("custom");
    }, 1400);
    return () => clearTimeout(t);
  }, [inView, reduced]);

  const pick = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };

  const isCustom = mode === "custom";

  return (
    <div ref={rootRef} className={styles.box} data-mode={mode}>
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.head}>
        <span className={styles.tag}>[ Платформа vs кастом ]</span>
        <h2 className={styles.title}>
          Чому кастомний магазин з AI <span className={styles.titleAccent}>кращий</span> за готову платформу
        </h2>
        <ul className={styles.platforms} aria-label="Популярні платформи">
          {PLATFORMS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div className={styles.switchRow}>
        <button
          type="button"
          className={`${styles.side} ${!isCustom ? styles.sideOn : ""}`}
          onClick={() => pick("platform")}
          aria-pressed={!isCustom}
        >
          Готова платформа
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
            <span className={styles.meter} aria-hidden="true">
              <span
                className={styles.fill}
                style={{ width: `${isCustom ? r.c : r.p}%`, transitionDelay: `${i * 60}ms` }}
              />
            </span>
          </li>
        ))}
      </ul>

      <div className={styles.foot}>
        <p className={styles.footText}>
          Раніше кастомна розробка коштувала в рази дорожче й тривала місяцями. З AI вона{" "}
          <b>швидша, ніж налаштувати готову платформу</b>.
        </p>
        <ul className={styles.timeline} aria-label="Орієнтовний час запуску">
          {TIMELINE.map((t, i) => (
            <li key={t.label} className={styles.tl}>
              <span className={styles.tlLabel}>{t.label}</span>
              <span className={styles.tlTrack}>
                <span
                  className={`${styles.tlBar} ${styles[`tl_${t.kind}`]}`}
                  style={{
                    transform: `scaleX(${inView || reduced ? t.w / 100 : 0})`,
                    transitionDelay: `${200 + i * 150}ms`,
                  }}
                />
              </span>
              <span className={styles.tlTime}>{t.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
