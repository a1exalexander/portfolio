"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  SiGoogleads,
  SiGoogleanalytics,
  SiMeta,
  SiPosthog,
  SiResend,
  SiTwilio,
} from "react-icons/si";
import styles from "../page.module.css";
import { Logo } from "./Logo";

const EASE = [0.22, 1, 0.36, 1] as const;

const tileV: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
  }),
};

// Children of a tile: delay is relative to the moment the tile enters view.
const itemV: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: d, ease: EASE },
  }),
};

const popV: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  show: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay: d, ease: EASE },
  }),
};

const slideV: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: (d: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: d, ease: EASE },
  }),
};

/** Repeats `tick` every `ms` while the element is on screen. */
const useTicker = (ms: number, count: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setI((v) => (v + 1) % count), ms);
    return () => clearInterval(id);
  }, [inView, reduced, ms, count]);

  return { ref, i };
};

interface TileProps {
  i: number;
  span: string;
  className?: string;
  children: ReactNode;
}

const Tile = ({ i, span, className, children }: TileProps) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={span}
      variants={tileV}
      custom={i}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px 0px" }}
    >
      <div className={`${styles.tile} ${className ?? ""}`} data-focus={`tile-${i}`}>
        {children}
      </div>
    </motion.div>
  );
};

/* ───────── A: storefront ───────── */

const PRODUCTS = [
  {
    name: "Светр оверсайз",
    price: <>2 900 ₴</>,
    bg: "#EADFCF",
    tag: { text: "NEW", dark: true },
    swatches: ["#CDB89A", "#3A3934", "#9DAFC2"],
    art: (
      <svg width="58%" viewBox="0 0 100 100" fill="#CDB89A" aria-hidden="true">
        <path d="M35 18 L20 24 L8 52 L20 57 L26 44 L26 88 L74 88 L74 44 L80 57 L92 52 L80 24 L65 18 C62 27 38 27 35 18 Z" />
      </svg>
    ),
  },
  {
    name: "Шапка біні",
    price: (
      <>
        <s style={{ color: "#8A877F" }}>1 150</s> 920 ₴
      </>
    ),
    bg: "#DCE3DA",
    tag: { text: "−20%", dark: false },
    swatches: ["#A9B9A6", "#E9E2D6"],
    art: (
      <svg width="50%" viewBox="0 0 100 100" fill="#A9B9A6" aria-hidden="true">
        <circle cx="50" cy="20" r="8" />
        <path d="M24 70 C24 36 76 36 76 70 Z" />
        <rect x="20" y="66" width="60" height="16" rx="4" />
      </svg>
    ),
  },
  {
    name: "Шопер",
    price: <>1 480 ₴</>,
    bg: "#E3DDE8",
    tag: null,
    swatches: ["#C6BBD0", "#0E0E0E"],
    art: (
      <svg width="46%" viewBox="0 0 100 100" fill="none" stroke="#B3A6BF" strokeWidth="7" strokeLinecap="round" aria-hidden="true">
        <path d="M22 30 C22 22 30 18 50 18 C70 18 78 22 78 30 L78 82 L22 82 Z" fill="#C6BBD0" stroke="none" />
        <path d="M38 30 C38 10 62 10 62 30" />
      </svg>
    ),
  },
];

const StoreMock = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  const reduced = useReducedMotion();
  const [cart, setCart] = useState(0);

  useEffect(() => {
    if (reduced) setCart(2);
    if (!inView || reduced) return;
    const t1 = setTimeout(() => setCart(1), 1000);
    const t2 = setTimeout(() => setCart(2), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView, reduced]);

  return (
    <div className={styles.storeWrap} ref={ref} aria-hidden="true">
      <div className={styles.storeWin}>
        <div className={styles.storeBar}>
          <span className={`${styles.disp} ${styles.storeLogo}`}>BRAND.</span>
          <span className={styles.storeMenu}>
            <b style={{ color: "#0E0E0E" }}>Новинки</b>
            <span>Одяг</span>
            <span>Аксесуари</span>
          </span>
          <span className={styles.storeSearch}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            Пошук
          </span>
          <span className={styles.cartIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 8h14l-1 12H6L5 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <AnimatePresence>
              {cart > 0 && (
                <motion.span
                  key={cart}
                  className={styles.cartBadge}
                  initial={reduced ? false : { scale: 1.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 14 }}
                >
                  {cart}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>
        <motion.div className={styles.storeFilters} variants={itemV} custom={0.25}>
          <span style={{ display: "flex", gap: 6 }}>
            <span className={`${styles.filter} ${styles.filterOn}`}>Усі</span>
            <span className={styles.filter}>Светри</span>
            <span className={styles.filter}>Шапки</span>
          </span>
          <span style={{ color: "#8A877F" }}>24 товари</span>
        </motion.div>
        <div className={styles.prodGrid}>
          {PRODUCTS.map((p, idx) => (
            <motion.div key={p.name} className={styles.prod} variants={popV} custom={0.35 + idx * 0.12}>
              <div className={styles.prodImg} style={{ background: p.bg }}>
                {p.tag && (
                  <span
                    className={styles.prodTag}
                    style={
                      p.tag.dark
                        ? { background: "#0E0E0E", color: "#fff" }
                        : { background: "var(--accent)", border: "1px solid #0E0E0E" }
                    }
                  >
                    {p.tag.text}
                  </span>
                )}
                {p.art}
              </div>
              <div className={styles.prodRow}>
                <b>{p.name}</b>
                <span>{p.price}</span>
              </div>
              <div className={styles.swatches}>
                {p.swatches.map((c, si) => (
                  <span
                    key={c}
                    className={styles.swatch}
                    style={{
                      background: c,
                      ...(si === 0 ? { outline: "1px solid #0E0E0E", outlineOffset: 1 } : {}),
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div className={styles.floatCart} variants={itemV} custom={1.5}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 12 }}>Оформлення</b>
          <span style={{ color: "#8A877F" }}>2 товари</span>
        </div>
        <div className={styles.cartRow}>
          <Logo name="nova-poshta.svg" alt="" width={16} height={16} />
          <span style={{ flex: 1 }}>Відділення № 25</span>
          <span style={{ color: "#8A877F" }}>▾</span>
        </div>
        <div className={`${styles.cartRow} ${styles.cartRowOn}`}>
          <span className={styles.radio} />
          <span style={{ flex: 1 }}>Оплата карткою</span>
          <Logo name="visa.svg" alt="" width={24} height={8} />
          <Logo name="mastercard.svg" alt="" width={18} height={11} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 2 }}>
          <span style={{ color: "#55534E" }}>Разом</span>
          <span className={styles.disp} style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.02em" }}>
            3 820 ₴
          </span>
        </div>
        <span className={styles.payBtn}>Оплатити</span>
      </motion.div>

      <motion.div className={styles.toast} variants={slideV} custom={1.0}>
        <span className={styles.toastDot} />
        Додано в кошик
      </motion.div>
    </div>
  );
};

/* ───────── B: admin ───────── */

// Each tab has its own layout so the cycle shows four different screens.

const OrdersView = () => (
  <div className={styles.admBody}>
    <motion.div className={styles.admStat} variants={itemV} custom={0}>
      Сьогодні: <b>12 замовлень</b> · <b>34 800 ₴</b>
    </motion.div>
    {[
      ["№1045", "Олена К.", "2 900 ₴", "Нове", styles.statusNew],
      ["№1044", "Андрій М.", "920 ₴", "Оплачено", ""],
      ["№1043", "Ірина П.", "1 480 ₴", "Відправлено", styles.statusMute],
    ].map(([no, name, sum, status, cls], idx) => (
      <motion.div key={no} className={styles.order} variants={slideV} custom={0.1 + idx * 0.08}>
        <b>{no}</b>
        <span className={styles.admCell}>{name}</span>
        <span className={styles.admMuted}>{sum}</span>
        <span className={`${styles.status} ${cls}`}>
          {idx === 0 && <span className={styles.admPing} />}
          {status}
        </span>
      </motion.div>
    ))}
  </div>
);

const STOCK = [12, 3, 7];

const ProductsView = () => (
  <div className={styles.admProds}>
    {PRODUCTS.map((p, idx) => (
      <motion.div key={p.name} className={styles.admProd} variants={popV} custom={idx * 0.08}>
        <div className={styles.admThumb} style={{ background: p.bg }}>
          {p.art}
        </div>
        <b className={styles.admCell}>{p.name}</b>
        <span className={styles.admRow}>
          <span>{p.price}</span>
          <span className={styles.admMuted}>{STOCK[idx]} шт</span>
        </span>
        <span className={styles.admStock}>
          <motion.i
            style={{ width: `${(STOCK[idx] / 12) * 100}%`, originX: 0, background: STOCK[idx] < 5 ? "var(--accent)" : "var(--ink)" }}
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.3 + idx * 0.1, ease: EASE } } }}
          />
        </span>
      </motion.div>
    ))}
  </div>
);

const CUSTOMERS = [
  ["ОК", "Олена Коваль", "5 замовлень", "14 200 ₴", "#EADFCF", true],
  ["АМ", "Андрій Мельник", "3 замовлення", "8 700 ₴", "#DCE3DA", false],
  ["ІП", "Ірина Петренко", "1 замовлення", "920 ₴", "#E3DDE8", false],
] as const;

const CustomersView = () => (
  <div className={styles.admBody}>
    {CUSTOMERS.map(([ini, name, orders, sum, bg, vip], idx) => (
      <motion.div key={name} className={styles.order} variants={itemV} custom={idx * 0.09}>
        <motion.span className={styles.admAvatar} style={{ background: bg }} variants={popV} custom={0.1 + idx * 0.09}>
          {ini}
        </motion.span>
        <span className={styles.admCell}>
          <b>{name}</b>
          <span className={styles.admSub}>{orders}</span>
        </span>
        {vip && <span className={`${styles.status} ${styles.statusAccent}`}>VIP</span>}
        <b>{sum}</b>
      </motion.div>
    ))}
  </div>
);

const COUPONS = [
  ["WINTER10", "−10% на все", 24, 50],
  ["FREESHIP", "Доставка 0 ₴", 11, 30],
] as const;

const DiscountsView = () => (
  <div className={styles.coupons}>
    {COUPONS.map(([code, what, used, max], idx) => (
      <motion.div
        key={code}
        className={styles.coupon}
        variants={{
          hidden: { opacity: 0, rotate: idx ? 6 : -6, scale: 0.85 },
          show: { opacity: 1, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 18, delay: idx * 0.12 } },
        }}
      >
        <span className={styles.admSub}>Промокод</span>
        <b className={`${styles.disp} ${styles.couponCode}`}>{code}</b>
        <span>{what}</span>
        <span className={styles.admStock}>
          <motion.i
            style={{ width: `${(used / max) * 100}%`, originX: 0, background: "var(--accent)" }}
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.35 + idx * 0.12, ease: EASE } } }}
          />
        </span>
        <span className={styles.admSub}>
          {used} з {max} використань
        </span>
      </motion.div>
    ))}
  </div>
);

const ADMIN_TABS = [
  { label: "Замовлення", View: OrdersView },
  { label: "Товари", View: ProductsView },
  { label: "Покупці", View: CustomersView },
  { label: "Знижки", View: DiscountsView },
];

const AdminMock = () => {
  const { ref, i } = useTicker(2800, ADMIN_TABS.length);
  const reduced = useReducedMotion();
  const { label, View } = ADMIN_TABS[i];

  return (
    <div className={styles.admWin} ref={ref} aria-hidden="true">
      <div className={styles.admTabs}>
        {ADMIN_TABS.map((t, idx) => (
          <span key={t.label} className={`${styles.admTab} ${idx === i ? styles.admTabOn : ""}`}>
            {t.label}
            {idx === i && <motion.span layoutId="adm-tab" className={styles.admTabLine} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
          </span>
        ))}
        <span className={styles.admAdd}>+ Додати</span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={label}
          className={styles.admView}
          initial={reduced ? false : "hidden"}
          animate="show"
          exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
        >
          <View />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ───────── C: delivery ───────── */

const NP_OPTIONS = ["Відділення № 25", "Поштомат № 5412", "Кур’єр на адресу"];

const DeliveryMock = () => {
  const { ref, i } = useTicker(2400, NP_OPTIONS.length);

  return (
    <div className={styles.options} ref={ref} aria-hidden="true">
      {NP_OPTIONS.map((label, idx) => (
        <motion.div
          key={label}
          className={`${styles.option} ${idx === i ? styles.optionOn : ""}`}
          variants={itemV}
          custom={0.2 + idx * 0.1}
        >
          <span>{label}</span>
          <span>{idx === i ? "●" : "○"}</span>
          {idx === i && (
            <motion.span
              layoutId="np-ring"
              className={styles.optionRing}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};

/* ───────── E: mails feed ───────── */

const MESSAGES = [
  { tag: "EMAIL", text: "Замовлення №1045 прийнято", time: "12:04" },
  { tag: "EMAIL", text: "Оплату отримано · 2 900 ₴", time: "12:05" },
  { tag: "SMS", text: "Посилка в дорозі · ТТН 2045…", time: "15:30" },
  { tag: "SMS", text: "Посилка у відділенні № 25", time: "09:12" },
];

const MailsMock = () => {
  const { ref, i } = useTicker(2000, MESSAGES.length);
  const reduced = useReducedMotion();
  const n = MESSAGES.length;
  const shown = [i, (i + n - 1) % n, (i + n - 2) % n];

  return (
    <div className={styles.feed} ref={ref} aria-hidden="true">
      <AnimatePresence mode="popLayout" initial={false}>
        {shown.map((m, pos) => (
          <motion.div
            key={m}
            layout={!reduced}
            className={`${styles.msg} ${pos === 0 ? styles.msgNew : ""}`}
            initial={reduced ? false : { opacity: 0, y: -18, scale: 0.95 }}
            animate={{ opacity: pos === 2 ? 0.5 : 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span className={`${styles.msgTag} ${MESSAGES[m].tag === "SMS" ? styles.msgSms : ""}`}>{MESSAGES[m].tag}</span>
            <span className={styles.msgText}>{MESSAGES[m].text}</span>
            <span className={styles.admMuted}>{MESSAGES[m].time}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

/* ───────── G: analytics ───────── */

const lineV: Variants = {
  hidden: { pathLength: 0 },
  show: (d: number = 0) => ({ pathLength: 1, transition: { duration: 1.1, delay: d, ease: "easeInOut" } }),
};
const fadeV: Variants = {
  hidden: { opacity: 0 },
  show: (d: number = 0) => ({ opacity: 1, transition: { duration: 0.6, delay: d } }),
};
const barV: Variants = {
  hidden: { scaleY: 0 },
  show: (d: number = 0) => ({ scaleY: 1, transition: { duration: 0.5, delay: d, ease: EASE } }),
};

const Spark = ({ data, d }: { data: number[]; d: number }) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, idx) => `${(idx / (data.length - 1)) * 160},${36 - ((v - min) / (max - min)) * 32}`);
  const line = `M${pts.join(" L")}`;
  return (
    <svg className={styles.spark} viewBox="0 0 160 40" preserveAspectRatio="none">
      <motion.path d={`${line} L160,40 L0,40 Z`} fill="#fde3d8" stroke="none" variants={fadeV} custom={d + 0.6} />
      <motion.path d={line} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" variants={lineV} custom={d} />
    </svg>
  );
};

const Bars = ({ data, d }: { data: number[]; d: number }) => {
  const max = Math.max(...data);
  return (
    <div className={styles.bars}>
      {data.map((v, idx) => (
        <motion.span key={idx} style={{ height: `${(v / max) * 100}%`, originY: 1 }} variants={barV} custom={d + idx * 0.05} />
      ))}
    </div>
  );
};

const KPIS = [
  { label: "Відвідувачі", value: "1 240", delta: "+18%", chart: <Spark data={[8, 12, 10, 15, 14, 19, 17, 22, 21, 27, 25, 30]} d={0.3} /> },
  { label: "Замовлення", value: "96", delta: "+9%", chart: <Bars data={[5, 7, 6, 9, 8, 11, 10, 12]} d={0.4} /> },
  { label: "Дохід", value: "278 тис ₴", delta: "+14%", chart: <Spark data={[10, 9, 13, 12, 16, 15, 14, 19, 18, 23, 26, 29]} d={0.5} /> },
];

const FUNNEL = [
  ["Відвідали", "1 240", 100],
  ["Переглянули товар", "860", 69],
  ["Додали в кошик", "310", 25],
  ["Оплатили", "96", 8],
] as const;

const AnalyticsMock = () => (
  <div className={styles.anGrid} aria-hidden="true">
    {KPIS.map((k, idx) => (
      <motion.div key={k.label} className={styles.kpi} variants={itemV} custom={0.15 + idx * 0.08}>
        <span className={styles.admMuted}>{k.label}</span>
        <span className={styles.kpiRow}>
          <b className={styles.kpiValue}>{k.value}</b>
          <span className={styles.kpiDelta}>{k.delta}</span>
        </span>
        {k.chart}
      </motion.div>
    ))}
    <div className={styles.funnel}>
      {FUNNEL.map(([label, value, pct], idx) => (
        <motion.div key={label} className={styles.funnelRow} variants={itemV} custom={0.4 + idx * 0.08}>
          <motion.span
            className={styles.funnelBar}
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 0.8, delay: 0.6 + idx * 0.1, ease: EASE } },
            }}
            style={{ width: `${pct}%` }}
          />
          <span>{label}</span>
          <b>{value}</b>
        </motion.div>
      ))}
    </div>
  </div>
);

/* ───────── grid ───────── */

const Extra = ({ i, icon, price, children }: { i: number; icon: ReactNode; price: string; children: ReactNode }) => (
  <Tile i={i} span={styles.span3} className={styles.tileDashed}>
    <div className={styles.adsLeft}>
      <span className={styles.logoBox}>{icon}</span>
      <span style={{ fontSize: 15 }}>{children}</span>
    </div>
    <span className={styles.pill}>{price}</span>
  </Tile>
);

// Reading order follows the buyer, then the owner: shop → pay → delivery →
// messages → admin → analytics, then paid extras.
export const Bento = () => (
  <div className={styles.bento}>
    <Tile i={0} span={styles.span4}>
      <div className={styles.tileHead} style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <h3 className={`${styles.disp} ${styles.tileTitle} ${styles.tileTitleLg}`} style={{ margin: 0 }}>
            Дизайн і магазин
          </h3>
          <span style={{ fontSize: 14, color: "#55534E" }}>Під ваш бренд — зручно і з телефону, і з комп’ютера.</span>
        </div>
        <div className={styles.chips}>
          <span className={styles.chip}>каталог</span>
          <span className={styles.chip}>фільтри</span>
          <span className={styles.chip}>кошик</span>
          <span className={styles.chip}>оформлення</span>
        </div>
      </div>
      <StoreMock />
    </Tile>

    <Tile i={1} span={styles.span2}>
      <h3 className={`${styles.disp} ${styles.tileTitle}`} style={{ margin: 0 }}>
        Оплата карткою
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <motion.div className={styles.payMain} variants={itemV} custom={0.2}>
          <Logo name="plata.svg" alt="plata by mono" width={97} height={20} />
          <span style={{ fontSize: 11, fontWeight: 700 }}>основна</span>
        </motion.div>
        <motion.div className={styles.payAlt} variants={itemV} custom={0.32}>
          <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700 }}>
            <Logo name="liqpay.png" alt="" width={20} height={20} />
            LiqPay
          </span>
          <span className={styles.payNote}>за бажанням</span>
        </motion.div>
      </div>
      <div className={styles.cards}>
        {[
          ["visa.svg", "Visa", 34, 11],
          ["mastercard.svg", "Mastercard", 26, 16],
          ["apple-pay.svg", "Apple Pay", 38, 16],
          ["google-pay.svg", "Google Pay", 40, 16],
        ].map(([n, alt, w, h], idx) => (
          <motion.span key={n as string} variants={popV} custom={0.45 + idx * 0.1} style={{ display: "flex" }}>
            <Logo name={n as string} alt={alt as string} width={w as number} height={h as number} />
          </motion.span>
        ))}
      </div>
      <span className={styles.tileText}>Гроші — одразу на ваш рахунок. Комісія банку — близько 1,3%.</span>
    </Tile>

    <Tile i={2} span={styles.span2}>
      <div className={styles.tileHead}>
        <h3 className={`${styles.disp} ${styles.tileTitle}`} style={{ margin: 0 }}>
          Доставка
        </h3>
        <span className={styles.logoBox}>
          <Logo name="nova-poshta.svg" alt="Нова Пошта" width={24} height={24} />
        </span>
      </div>
      <DeliveryMock />
      <span className={styles.tileText}>Нова Пошта: пошук відділень і поштоматів, ТТН прямо з адмінки.</span>
    </Tile>

    <Tile i={3} span={styles.span2}>
      <div className={styles.tileHead}>
        <h3 className={`${styles.disp} ${styles.tileTitle}`} style={{ margin: 0 }}>
          Листи й SMS
        </h3>
        <span style={{ display: "flex", gap: 6 }}>
          <span className={`${styles.logoBox} ${styles.logoBoxSm}`} title="Resend">
            <SiResend size={15} aria-label="Resend" />
          </span>
          <span className={`${styles.logoBox} ${styles.logoBoxSm}`} title="eSputnik">
            <Logo name="esputnik.png" alt="eSputnik" width={20} height={20} />
          </span>
          <span className={`${styles.logoBox} ${styles.logoBoxSm}`} title="Twilio">
            <SiTwilio size={15} color="#F22F46" aria-label="Twilio" />
          </span>
        </span>
      </div>
      <MailsMock />
      <span className={styles.tileText}>
        Листи покупцям — через Resend, безкоштовно до 3000 на місяць. SMS — окремо, на вибір: eSputnik (дешевше в
        Україні) або Twilio.
      </span>
    </Tile>

    <Tile i={4} span={styles.span4w} className={styles.tileAccent}>
      <div className={styles.tileHead}>
        <h3 className={`${styles.disp} ${styles.tileTitle} ${styles.tileTitleLg}`} style={{ margin: 0 }}>
          Адмінка під ваш бізнес
        </h3>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="17" r="2" />
        </svg>
      </div>
      <AdminMock />
      <span className={styles.tileText}>
        Не шаблон: адмінку роблю повністю під ваші процеси — лише те, чим ви справді користуєтесь.
      </span>
    </Tile>

    <Tile i={5} span={styles.span6}>
      <div className={styles.tileHead} style={{ flexWrap: "wrap" }}>
        <h3 className={`${styles.disp} ${styles.tileTitle}`} style={{ margin: 0 }}>
          Аналітика
        </h3>
        <span style={{ display: "flex", gap: 6 }}>
          <span className={styles.logoBox} title="Google Analytics">
            <SiGoogleanalytics size={18} color="#E37400" aria-label="Google Analytics" />
          </span>
          <span className={styles.logoBox} title="PostHog">
            <SiPosthog size={20} color="#F54E00" aria-label="PostHog" />
          </span>
        </span>
      </div>
      <AnalyticsMock />
      <span className={styles.tileText}>
        Google Analytics або PostHog — на вибір. Видно, звідки приходять покупці, що дивляться, де кидають кошик і скільки
        приносить кожен канал. Для більшості магазинів — безкоштовно.
      </span>
    </Tile>

    <span className={`${styles.eyebrow} ${styles.span6} ${styles.bentoLabel}`}>За бажанням — окремо від $1000</span>

    <Extra i={6} price="$100" icon={<SiGoogleads size={20} color="#4285F4" aria-label="Google Ads" />}>
      <b>Google Ads</b> — відстеження покупок і фід товарів для Google Merchant, щоб реклама приводила покупців.
    </Extra>
    <Extra i={7} price="$100" icon={<SiMeta size={20} color="#0866FF" aria-label="Meta" />}>
      <b>Meta Pixel</b> — для реклами в Instagram і Facebook: рахує покупки й повертає тих, хто не купив.
    </Extra>
  </div>
);
