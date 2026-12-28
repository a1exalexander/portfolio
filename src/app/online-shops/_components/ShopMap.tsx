"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SiGoogleanalytics, SiPosthog, SiResend, SiSupabase } from "react-icons/si";
import styles from "../page.module.css";
import { Logo } from "./Logo";

const STEP_MS = 4200;

type Node = {
  label: string;
  title: string;
  text: string;
  services: [ReactNode, string][];
  cost: string;
};

// One order's path through the services a shop is built from.
const NODES: Node[] = [
  {
    label: "Сайт",
    title: "Покупець відкриває сайт",
    text: "Домен — адреса магазину, сервер (VPS з Coolify) — місце, де він працює 24/7. Cloudflare віддає сторінки швидко й відсіює ботів, а Google добре їх індексує.",
    services: [
      [<Logo key="h" name="hetzner.webp" alt="" width={16} height={16} />, "Hetzner"],
      [<Logo key="c" name="coolify.webp" alt="" width={16} height={16} />, "Coolify"],
      [<span key="d" className={styles.smDomain}>.ua</span>, "домен"],
    ],
    cost: "≈ $11 / міс",
  },
  {
    label: "Каталог",
    title: "Обирає товар",
    text: "Товари, ціни, залишки й фото зберігаються в базі даних. Змінюєте їх в адмінці — на сайті оновлюється одразу.",
    services: [[<SiSupabase key="s" size={16} color="#3ECF8E" aria-hidden="true" />, "Supabase"]],
    cost: "$25 / міс або $0 на сервері",
  },
  {
    label: "Оплата",
    title: "Оплачує карткою",
    text: "Платіжний сервіс банку приймає картку, Apple Pay і Google Pay. Замовлення позначається оплаченим, гроші — на вашому рахунку.",
    services: [
      [<Logo key="p" name="plata.svg" alt="" width={58} height={12} />, "plata by mono"],
      [<Logo key="l" name="liqpay.png" alt="" width={16} height={16} />, "або LiqPay"],
    ],
    cost: "≈ 1,3% з платежу",
  },
  {
    label: "Доставка",
    title: "Обирає відділення",
    text: "Нова Пошта підтягує відділення й поштомати, ТТН створюєте з адмінки, а статус посилки оновлюється сам.",
    services: [[<Logo key="n" name="nova-poshta.svg" alt="" width={18} height={18} />, "API Нової Пошти"]],
    cost: "безкоштовно",
  },
  {
    label: "Листи",
    title: "Отримує листи",
    text: "Підтвердження замовлення, оплати й відправки приходять клієнту автоматично — без вашої участі.",
    services: [[<SiResend key="r" size={14} aria-hidden="true" />, "Resend"]],
    cost: "$0 до 3000 листів",
  },
  {
    label: "Адмінка",
    title: "Ви бачите все в адмінці",
    text: "Замовлення, клієнти й товари — в одному місці. Аналітика показує, звідки приходять покупці й що купують.",
    services: [
      [<SiGoogleanalytics key="g" size={15} color="#E37400" aria-hidden="true" />, "Google Analytics"],
      [<SiPosthog key="ph" size={17} color="#F54E00" aria-hidden="true" />, "PostHog"],
    ],
    cost: "входить у $1000",
  },
];

export const ShopMap = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  // Only keyboard focus pauses auto-advance: a resting mouse cursor
  // (common while scrolling) used to freeze it for good.
  const [paused, setPaused] = useState(false);
  const playing = inView && !reduced && !paused;
  const n = NODES[step];

  // Timeout keyed on step: a click restarts the countdown.
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % NODES.length), STEP_MS);
    return () => clearTimeout(id);
  }, [playing, step]);

  return (
    <div
      ref={ref}
      className={styles.sm}
      onFocus={(e) => setPaused(e.target.matches(":focus-visible"))}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.smTrack} role="tablist" aria-label="Шлях одного замовлення через сервіси магазину">
        <span className={styles.smLine} aria-hidden="true">
          <span className={styles.smFill} style={{ transform: `scaleX(${step / (NODES.length - 1)})` }} />
        </span>
        {NODES.map((node, i) => (
          <button
            key={node.label}
            id={`sm-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === step}
            aria-controls="sm-panel"
            className={`${styles.smNode} ${i < step ? styles.smDone : ""} ${i === step ? styles.smActive : ""}`}
            onClick={() => setStep(i)}
          >
            <span className={`${styles.smDot} ${styles.disp}`}>{String(i + 1).padStart(2, "0")}</span>
            {node.label}
          </button>
        ))}
      </div>

      <div id="sm-panel" role="tabpanel" aria-labelledby={`sm-tab-${step}`} className={styles.smPanel}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            className={styles.smPanelIn}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.smText}>
              <span className={styles.eyebrow}>
                Крок {step + 1} / {NODES.length}
              </span>
              <h3 className={`${styles.disp} ${styles.tileTitle}`} style={{ margin: 0 }}>
                {n.title}
              </h3>
              <p className={styles.smDesc}>{n.text}</p>
            </div>
            <div className={styles.smSide}>
              <div className={styles.smServices}>
                {n.services.map(([icon, name]) => (
                  <span key={name} className={styles.smService}>
                    {icon}
                    {name}
                  </span>
                ))}
              </div>
              <span className={styles.smCost}>{n.cost}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
