"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import styles from "../page.module.css";
import { CountUp } from "./CountUp";

const EASE = [0.22, 1, 0.36, 1] as const;

const printV: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", y: -16 },
  show: {
    clipPath: "inset(0 0 0% 0)",
    y: 0,
    transition: { duration: 1.4, ease: [0.45, 0, 0.2, 1], when: "beforeChildren", staggerChildren: 0.06 },
  },
};

const lineV: Variants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } },
};

const INCLUDED = [
  "Обговорення задачі й структури магазину",
  "Дизайн і 2–3 ітерації правок",
  "Магазин і адмінка під ваші процеси",
  "Нова Пошта, оплата, листи, аналітика",
  "Уточнення рішень з вами під час розробки",
  "Підключення домену, пошти й хостингу",
  "Навчання роботі з адмінкою",
];

const EXTRA = [
  "Багато правок або зміна напряму",
  "Постійна глибока участь з вашого боку",
  "SMS-розсилки (eSputnik або Twilio)",
  "Google Ads — $100, Meta Pixel — $100",
  "Святкові теми й доробки — від $100",
  "Будь-які інші функції під ваш запит",
];

export const Receipt = () => {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={styles.receipt}
      variants={printV}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-120px 0px" }}
    >
      <div className={styles.perf} aria-hidden="true" />
      <div className={styles.receiptBody}>
        <motion.div className={styles.rRow} variants={lineV} style={{ color: "#55534E", letterSpacing: "0.06em" }}>
          <span>ЧЕК № 001</span>
          <span>ІНТЕРНЕТ-МАГАЗИН</span>
        </motion.div>
        <div className={styles.rDash} />
        <motion.span className={styles.rHead} variants={lineV}>
          ВХОДИТЬ У ЦІНУ
        </motion.span>
        {INCLUDED.map((t) => (
          <motion.div key={t} className={styles.rLine} variants={lineV}>
            <span>+</span>
            <span>{t}</span>
          </motion.div>
        ))}
        <div className={styles.rDash} />
        <motion.span className={styles.rHead} variants={lineV}>
          ОКРЕМО, ЗА ДОМОВЛЕНІСТЮ
        </motion.span>
        {EXTRA.map((t) => (
          <motion.div key={t} className={styles.rLine} variants={lineV} style={{ color: "#55534E" }}>
            <span>–</span>
            <span>{t}</span>
          </motion.div>
        ))}
        <div className={styles.rDash} />
        <motion.div className={styles.rRow} variants={lineV} style={{ color: "#55534E" }}>
          <span>Сервісам, не мені*</span>
          <span>≈ $50/міс</span>
        </motion.div>
        <motion.div className={styles.rRow} variants={lineV} style={{ alignItems: "baseline" }}>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "0.06em" }}>РАЗОМ</span>
          <CountUp to={1000} prefix="$" className={`${styles.disp} ${styles.rTotal}`} duration={1.4} />
        </motion.div>
        <motion.div className={styles.barcode} variants={lineV} aria-hidden="true" />
        <motion.span className={styles.rFoot} variants={lineV}>
          * Не входить у чек і не мені: домен, хостинг і база даних, щоб сайт працював. Платите напряму сервісам. Сума орієнтовна, для інформації — може бути трохи менше або більше. Деталі нижче.
        </motion.span>
      </div>
      <div className={styles.perfB} aria-hidden="true" />
    </motion.div>
  );
};
