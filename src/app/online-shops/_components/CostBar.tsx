"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "../page.module.css";

// Shares are rough monthly $: domain ≈1, mail ≈4, hosting 20, DB 25.
const SEGMENTS = [
  { label: "", grow: 2, bg: "#0E0E0E" },
  { label: "Пошта", grow: 7, bg: "#FFFFFF" },
  { label: "Хостинг", grow: 20, bg: "#D9D5CC" },
  { label: "База даних", grow: 25, bg: "var(--accent)" },
];

const barV: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0 round 10px)" },
  show: {
    clipPath: "inset(0 0% 0 0 round 10px)",
    transition: { duration: 1.2, ease: [0.65, 0, 0.35, 1], staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const labelV: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export const CostBar = () => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={styles.costBar}
      aria-hidden="true"
      variants={barV}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px 0px" }}
    >
      {SEGMENTS.map((s) => (
        <div
          key={s.bg}
          className={styles.seg}
          style={{ flex: `${s.grow} 1 0`, background: s.bg, minWidth: s.label ? 0 : 20 }}
        >
          {s.label && <motion.span variants={labelV}>{s.label}</motion.span>}
        </div>
      ))}
    </motion.div>
  );
};
