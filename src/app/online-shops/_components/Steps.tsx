"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "../page.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  { n: "01", title: "Запит", who: "ви", time: "1–2 дні", text: "Розповідаєте про товари, аудиторію й задачі." },
  { n: "02", title: "Дизайн", who: "разом", time: "3–5 днів", text: "Макет і 2–3 ітерації правок." },
  { n: "03", title: "Розробка", who: "я", time: "1–2 тижні", text: "Питаю вас, лише коли потрібне рішення." },
  { n: "04", title: "Запуск", who: "разом", time: "1–2 дні", text: "Підключаю все й показую, як працювати." },
];

const listV: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22, delayChildren: 0.25 } },
};

const lineV: Variants = {
  hidden: { scale: 0 },
  show: { scale: 1, transition: { duration: 1.3, ease: [0.65, 0, 0.35, 1] } },
};

const stepV: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const dotV: Variants = {
  hidden: { scale: 0.4, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 420, damping: 18 } },
};

export const Steps = () => {
  const reduced = useReducedMotion();
  return (
    <motion.ol
      className={styles.steps}
      variants={listV}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px 0px" }}
      style={{ listStyle: "none", margin: 0, padding: 0 }}
    >
      <motion.span className={styles.tline} variants={lineV} aria-hidden="true" />
      {STEPS.map((s) => (
        <motion.li key={s.n} className={styles.step} variants={stepV} data-focus={`step-${s.n}`}>
          <motion.span className={`${styles.dot} ${styles.disp}`} variants={dotV} aria-hidden="true">
            {s.n}
          </motion.span>
          <div className={styles.stepHead}>
            <span className={styles.stepTitle}>{s.title}</span>
            <span className={styles.who}>{s.who}</span>
          </div>
          <span className={styles.stepTime}>{s.time}</span>
          <span className={styles.stepText}>{s.text}</span>
        </motion.li>
      ))}
    </motion.ol>
  );
};
