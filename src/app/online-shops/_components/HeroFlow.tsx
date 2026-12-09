"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "../page.module.css";
import { Logo } from "./Logo";

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 2800;

const inV: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: d, ease: EASE } }),
};
const popV: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (d: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 420, damping: 18, delay: d },
  }),
};
const M = ({ v = inV, d = 0, className, children }: { v?: Variants; d?: number; className?: string; children: ReactNode }) => (
  <motion.div variants={v} custom={d} className={className}>
    {children}
  </motion.div>
);

const Sweater = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="#CDB89A" aria-hidden="true">
    <path d="M35 18 L20 24 L8 52 L20 57 L26 44 L26 88 L74 88 L74 44 L80 57 L92 52 L80 24 L65 18 C62 27 38 27 35 18 Z" />
  </svg>
);

const PayChip = ({ name, w, h = 13 }: { name: string; w: number; h?: number }) => (
  <span className={styles.hfChip}>
    <Logo name={name} alt="" width={w} height={h} />
  </span>
);

const Ok = () => <span className={styles.hfOk}>✓</span>;

const SCENES: { label: string; node: ReactNode }[] = [
  {
    label: "Кошик",
    node: (
      <div className={styles.hfCol}>
        <M d={0.05} className={styles.hfShopBar}>
          <b>МАГАЗИН</b>
          <span className={styles.hfCart}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 7h14l-1.5 12h-11L5 7zM9 7a3 3 0 0 1 6 0" />
            </svg>
            <motion.span variants={popV} custom={0.95} className={styles.hfBadge}>
              1
            </motion.span>
          </span>
        </M>
        <M d={0.15} className={styles.hfProduct}>
          <div className={styles.hfThumb}>
            <Sweater size={44} />
          </div>
          <div className={styles.hfCol} style={{ gap: 8 }}>
            <span>
              <b>Светр оверсайз</b>
              <br />
              <span className={styles.hfMuted}>2 900 ₴</span>
            </span>
            <motion.span
              className={styles.hfBtn}
              variants={{
                hidden: { scale: 1, backgroundColor: "#0E0E0E" },
                show: {
                  scale: [1, 0.9, 1],
                  backgroundColor: "#FF6B3D",
                  transition: { delay: 0.7, duration: 0.35 },
                },
              }}
            >
              В кошик +
            </motion.span>
          </div>
        </M>
        <M d={1.05} className={styles.hfToast}>
          <Ok /> Додано в кошик
        </M>
      </div>
    ),
  },
  {
    label: "Оплата",
    node: (
      <div className={styles.hfCol}>
        <M d={0.05} className={styles.hfRow}>
          <span className={styles.hfMuted}>До сплати</span>
          <b className={styles.hfSum}>2 900 ₴</b>
        </M>
        <M d={0.25} className={`${styles.hfMethod} ${styles.hfMethodOn}`}>
          <span className={styles.hfRadio} />
          <Logo name="plata.svg" alt="plata by mono" width={73} height={15} />
          <span className={styles.hfChipRow}>
            <PayChip name="apple-pay.svg" w={31} />
            <PayChip name="google-pay.svg" w={34} />
          </span>
        </M>
        <M d={0.4} className={styles.hfMethod}>
          <span className={styles.hfRadio} />
          Картка
          <span className={styles.hfChipRow}>
            <PayChip name="visa.svg" w={34} h={11} />
            <PayChip name="mastercard.svg" w={21} />
          </span>
        </M>
        <M v={popV} d={1.15} className={`${styles.hfToast} ${styles.hfPaid}`}>
          <Ok /> Оплачено · чек на email
        </M>
      </div>
    ),
  },
  {
    label: "Доставка",
    node: (
      <div className={styles.hfCol}>
        <M d={0.05} className={styles.hfRow}>
          <span className={styles.hfNp}>
            <Logo name="nova-poshta.svg" alt="Нова Пошта" width={22} height={22} />
            <b>Нова Пошта</b>
          </span>
          <span className={styles.hfMuted}>ТТН 2045 0012 3456</span>
        </M>
        <M d={0.25} className={styles.hfRoute}>
          <span className={styles.hfDot} />
          <span className={styles.hfLine}>
            <motion.span
              className={styles.hfBox}
              variants={{
                hidden: { left: "0%" },
                show: { left: "100%", transition: { delay: 0.5, duration: 1.3, ease: [0.65, 0, 0.35, 1] } },
              }}
            >
              📦
            </motion.span>
          </span>
          <span className={`${styles.hfDot} ${styles.hfDotEnd}`} />
        </M>
        <M d={0.3} className={styles.hfRow}>
          <span className={styles.hfMuted}>Київ</span>
          <span className={styles.hfMuted}>Львів, відд. №12</span>
        </M>
        <M v={popV} d={1.7} className={styles.hfToast}>
          <Ok /> SMS: посилка на відділенні
        </M>
      </div>
    ),
  },
];

export const HeroFlow = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const playing = inView && !reduced;

  // Timeout keyed on step: a click on a step restarts the countdown.
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % SCENES.length), STEP_MS);
    return () => clearTimeout(id);
  }, [playing, step]);

  return (
    <div ref={ref} className={`${styles.hf} ${className ?? ""}`}>
      <div className={styles.hfHead} aria-hidden="true">
        <span className={styles.hfDots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.hfUrl}>ваш-бренд.com.ua</span>
        <span>
          0{step + 1}/0{SCENES.length}
        </span>
      </div>

      <div className={styles.hfStage} aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            className={styles.hfScene}
            initial={reduced ? false : "hidden"}
            animate="show"
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
          >
            {SCENES[step].node}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={styles.hfSteps} role="tablist" aria-label="Шлях магазину: від розробки до доставки">
        {SCENES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            aria-selected={i === step}
            className={`${styles.hfStep} ${i < step ? styles.hfDone : ""} ${i === step ? styles.hfActive : ""}`}
            onClick={() => setStep(i)}
          >
            <span className={styles.hfBar}>
              {/* key restarts the fill animation on every step change */}
              <i key={i === step ? step : "idle"} style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: playing ? "running" : "paused" }} />
            </span>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
};
