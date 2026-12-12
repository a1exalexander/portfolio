"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "../page.module.css";

export type Segment = { key: string; label: string; grow: number; bg: string };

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

// Segments with grow 0 stay mounted and collapse, so toggling animates via CSS flex-grow.
export const CostBar = ({ segments, active = null }: { segments: Segment[]; active?: string | null }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={styles.costBar}
      aria-hidden="true"
      data-focus={active ? "" : undefined}
      variants={barV}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px 0px" }}
    >
      {segments.map((s) => (
        <div
          key={s.key}
          className={`${styles.seg} ${s.grow ? "" : styles.segOff} ${active === s.key ? styles.segActive : ""}`}
          style={{ flexGrow: s.grow, background: s.bg, minWidth: s.label || !s.grow ? 0 : 20 }}
        >
          {s.label && <motion.span variants={labelV}>{s.label}</motion.span>}
        </div>
      ))}
    </motion.div>
  );
};
