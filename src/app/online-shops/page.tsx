import type { Metadata, Viewport } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  SiAppwrite,
  SiCloudflare,
  SiDirectus,
  SiFirebase,
  SiGoogleads,
  SiMeta,
  SiNetlify,
  SiPocketbase,
  SiPostgresql,
  SiRailway,
  SiRender,
  SiStrapi,
  SiSupabase,
  SiVercel,
} from "react-icons/si";
import keenlyCatalog from "@/images/keenly-catalog.jpg";
import keenlyMobile from "@/images/keenly-mobile.jpg";
import meAvatar from "@/images/me-avatar.jpg";
import meWithLapsi from "@/images/me-with-lapsi.jpg";
import { FadeUp } from "../mentor/_components/FadeUp";
import { Bento } from "./_components/Bento";
import { ContactButton } from "./_components/ContactButton";
import { CostCalculator } from "./_components/CostCalculator";
import { FlowStickers, HeroDecor } from "./_components/HeroDecor";
import { HeroFlow } from "./_components/HeroFlow";
import { Infra } from "./_components/Infra";
import { LeadForm } from "./_components/LeadForm";
import { Logo } from "./_components/Logo";
import { Receipt } from "./_components/Receipt";
import { ShopMap } from "./_components/ShopMap";
import { ScrollFocus } from "./_components/useScrollFocus";
import { Steps } from "./_components/Steps";
import { Versus } from "./_components/Versus";
import styles from "./page.module.css";

const SITE_URL = "https://www.sashkoratushnyi.com";
const PAGE_URL = `${SITE_URL}/online-shops`;

const TITLE = "Інтернет-магазин за $1000 — швидко, з AI, під ключ";
const DESCRIPTION =
  "Розробка інтернет-магазину для українського бізнесу: дизайн, адмінка, Нова Пошта, оплата карткою (plata by mono), листи клієнтам. Фіксована ціна $1000, запуск за 2–3 тижні.";

export const viewport: Viewport = {
  themeColor: "#ECEAE4",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "розробка інтернет-магазину",
    "створення інтернет-магазину",
    "інтернет-магазин під ключ",
    "інтернет-магазин ціна",
    "інтернет-магазин з Новою Поштою",
    "plata by mono",
    "інтернет-магазин Україна",
    "Next.js інтернет-магазин",
    "Олександр Ратушний",
  ],
  authors: [{ name: "Олександр Ратушний", url: SITE_URL }],
  alternates: { canonical: "/online-shops" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/online-shops",
    siteName: "sashkoratushnyi.com",
    type: "website",
    locale: "uk_UA",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FAQ_ITEMS = [
  {
    q: "Чи потрібен ФОП, щоб приймати оплату на сайті?",
    a: "Так, інтернет-еквайринг банк підключає для ФОП або ТОВ. У plata by mono комісія — близько 1,3% з платежу, гроші приходять на ваш рахунок. Підкажу, що саме знадобиться у вашому випадку.",
  },
  {
    q: "Скільки часу займає запуск?",
    a: "Зазвичай 2–3 тижні від першої розмови до робочого магазину. Найбільше на термін впливають швидкість погодження дизайну й готовність фото та описів товарів.",
  },
  {
    q: "Чи зможу я сам додавати товари?",
    a: "Так. Товари, фото, ціни й залишки змінюєте в адмінці самі, без програміста. Після запуску покажу, як усім користуватись.",
  },
  {
    q: "Кому належатиме сайт?",
    a: "Вам. Домен, сервер, база даних і всі сервіси оформлюються на вас, доступи отримуєте одразу.",
  },
  {
    q: "Vercel чи свій сервер?",
    a: "Залежить від потреб. Свій сервер (VPS + Coolify) — фіксована ціна від ≈ $10 на місяць, але оновлення й моніторинг на нас. Vercel — без адміністрування, але оплата за використання, і рахунок може рости разом із трафіком і ботами. Порівняння — в розділі «Інфраструктура».",
  },
  {
    q: "У мене вже є магазин на Prom, Хорошоп чи Wix. Можна перенести?",
    a: "Так. Перенесу товари й налаштую переадресацію зі старих адрес, щоб не втратити позиції в Google. Обсяг переносу оцінимо заздалегідь.",
  },
  {
    q: "Скільки мов може бути на сайті?",
    a: "Скільки завгодно: українська, англійська, польська чи будь-яка інша. Мови можна додати одразу або пізніше, а з AI переклад товарів і сторінок робиться швидко.",
  },
  {
    q: "А якщо потрібно більше, ніж входить у $1000?",
    a: "Зроблю будь-що під ваш запит: інтеграції з CRM чи обліком, програму лояльності, конструктор товару тощо. Додаткові функції, рекламу чи великий обсяг правок оцінюю окремо — заздалегідь і з чіткою ціною.",
  },
];

type Cost = {
  key: string;
  name: string;
  legend?: string;
  price: string;
  per: string;
  text: string;
  icon: ReactNode;
  links: string[][];
  alts?: { text: string; icons: ReactNode };
};

const COSTS: Cost[] = [
  {
    key: "domain",
    name: "ДОМЕН",
    legend: "#0E0E0E",
    price: "$10–20",
    per: "/ рік",
    text: "Адреса сайту. .com — близько $11–18, .com.ua — близько 720 ₴ на рік.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9" />
      </svg>
    ),
    links: [
      ["namecheap.com", "https://www.namecheap.com"],
      ["spaceship.com", "https://www.spaceship.com"],
      ["ukraine.com.ua", "https://www.ukraine.com.ua"],
      ["nic.ua", "https://nic.ua"],
    ],
  },
  {
    key: "hosting",
    name: "СЕРВЕР (VPS)",
    legend: "#D9D5CC",
    price: "$10–30",
    per: "/ міс",
    text: "Тут «живе» сайт: власний сервер з Coolify — деплой з GitHub, працює 24/7. Ціна фіксована, без оплати за кожен запит, а Cloudflare перед ним безкоштовно кешує сторінки й відсіює ботів.",
    icon: <Logo name="hetzner.webp" alt="Hetzner" width={22} height={22} />,
    links: [
      ["Hetzner", "https://www.hetzner.com/cloud"],
      ["DigitalOcean", "https://www.digitalocean.com/pricing/droplets"],
      ["Spaceship", "https://www.spaceship.com/hosting/virtual-machines/"],
      ["Coolify", "https://coolify.io"],
    ],
    alts: {
      text: "Або Vercel, Netlify, Railway чи Render — без адміністрування сервера, але з оплатою за використання. Для магазину потрібен платний план, від $20",
      icons: (
        <>
          <SiVercel aria-label="Vercel" style={{ ["--c" as string]: "#000000" }} />
          <SiNetlify aria-label="Netlify" style={{ ["--c" as string]: "#00C7B7" }} />
          <SiCloudflare aria-label="Cloudflare" style={{ ["--c" as string]: "#F38020" }} />
          <SiRailway aria-label="Railway" style={{ ["--c" as string]: "#0B0D0E" }} />
          <SiRender aria-label="Render" style={{ ["--c" as string]: "#000000" }} />
        </>
      ),
    },
  },
  {
    key: "db",
    name: "БАЗА ДАНИХ",
    legend: "var(--accent)",
    price: "$25",
    per: "/ міс",
    text: "Товари, замовлення, клієнти, фото. Pro-план — щоденні резервні копії й без «засинання» проєкту, як на безкоштовному.",
    icon: <SiSupabase size={20} color="#3ECF8E" aria-label="Supabase" />,
    links: [["Supabase Pro", "https://supabase.com/pricing"]],
    alts: {
      text: "Або Postgres на тому ж сервері — $0, але бекапи на нас. Чи Firebase, Appwrite, PocketBase, Strapi / Directus",
      icons: (
        <>
          <SiPostgresql aria-label="PostgreSQL" style={{ ["--c" as string]: "#4169E1" }} />
          <SiFirebase aria-label="Firebase" style={{ ["--c" as string]: "#FFA000" }} />
          <SiAppwrite aria-label="Appwrite" style={{ ["--c" as string]: "#FD366E" }} />
          <SiPocketbase aria-label="PocketBase" style={{ ["--c" as string]: "#16161A" }} />
          <SiStrapi aria-label="Strapi" style={{ ["--c" as string]: "#4945FF" }} />
          <SiDirectus aria-label="Directus" style={{ ["--c" as string]: "#6644FF" }} />
        </>
      ),
    },
  },
];

const CostCard = ({ c }: { c: Cost }) => (
  <div className={`${styles.tile} ${styles.costCard}`} data-cost={c.key} data-focus={c.key}>
    <div className={styles.costTop}>
      <span className={styles.logoBox}>{c.icon}</span>
      <div className={styles.costPrice}>
        <span className={`${styles.disp} ${styles.costNum}`}>{c.price}</span>
        <span className={styles.costPer}>{c.per}</span>
      </div>
    </div>
    <div className={styles.costName}>
      {c.legend && <span className={styles.legend} style={{ background: c.legend }} />}
      {c.name}
    </div>
    <span className={styles.costText}>{c.text}</span>
    {c.alts && (
      <span className={styles.alts}>
        <span className={styles.altIcons}>{c.alts.icons}</span>
        {c.alts.text}
      </span>
    )}
    <span className={styles.costLinks}>
      {c.links.map(([label, href], li) => (
        <span key={href}>
          {li > 0 && " · "}
          <a className={styles.ul} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        </span>
      ))}
    </span>
  </div>
);

// One-off work on top of the $1000, rough market prices for Ukraine.
const SERVICES = [
  {
    name: "Google Ads",
    price: "$100",
    text: "Відстеження покупок і фід товарів для Google Merchant",
    icon: <SiGoogleads size={18} color="#4285F4" aria-label="Google Ads" />,
  },
  {
    name: "Meta Pixel",
    price: "$100",
    text: "Події покупок для реклами в Instagram і Facebook",
    icon: <SiMeta size={18} color="#0866FF" aria-label="Meta" />,
  },
  {
    name: "Теми й доробки",
    price: "від $100",
    text: "Різдвяне чи Halloween-оформлення, весняний розпродаж, новий блок чи сторінка — разово",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
      </svg>
    ),
  },
];

// Ongoing support after launch: price is agreed individually.
const SUPPORT_MODES = [
  { name: "Погодинно", text: "Пишете, коли щось потрібно, — платите лише за витрачений час." },
  { name: "Фіксовано на місяць", text: "Сума за місяць, а в ній — домовлений обсяг правок і задач." },
];

const SUPPORT_ITEMS = [
  "Оновлення, безпека й резервні копії",
  "Правки текстів, банерів і сторінок",
  "Нові функції, інтеграції, звіти",
  "Стежу, щоб усе працювало, і швидко лагоджу",
  "Допомога з адмінкою й сервісами",
];

const CASE_FACTS = [
  "Запущено в листопаді 2026 замість сайту на Wix",
  "Оплата через monobank: картка, Apple Pay, Google Pay",
  "Нова Пошта: відділення, поштомати, статуси доставки",
  "Адмінка з AI: переклади, SEO й описи товарів за фото",
  "Будь-яка кількість мов, листи клієнтам, «повідомити про наявність»",
  "Фід для Google Merchant і відстеження покупок у Google Ads",
  "Переїхав з Vercel на Hetzner + Coolify: сервер за €7.69 замість ≈ $40–107 на місяць",
];

const ABOUT_FACTS = [
  "У веброзробці з 2018 року",
  "Front-end у Namecheap, з 2024",
  "CTO й співзасновник агенції Merge, 2018–2024",
  "SaaS, fintech, crypto, e-commerce",
];

const TICKER = ["ШВИДКО", "З AI", "$1000", "НОВА ПОШТА", "PLATA BY MONO", "АДМІНКА", "ЛИСТИ КЛІЄНТАМ", "АНАЛІТИКА", "ВАШ ДОМЕН", "СВІЙ СЕРВЕР"];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Розробка інтернет-магазину",
      url: PAGE_URL,
      serviceType: "E-commerce website development",
      description: DESCRIPTION,
      provider: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Олександр Ратушний",
        jobTitle: "Веброзробник",
        url: SITE_URL,
      },
      areaServed: { "@type": "Country", name: "Україна" },
      availableLanguage: ["uk"],
      offers: {
        "@type": "Offer",
        price: "1000",
        priceCurrency: "USD",
        url: PAGE_URL,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a },
      })),
    },
  ],
};

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function OnlineShopsPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={styles.topbar}>
        <div className={`${styles.wrap} ${styles.topbarIn}`}>
          <a className={styles.brand} href="#top">
            <span className={styles.brandDot} aria-hidden="true" />
            ІНТЕРНЕТ-МАГАЗИН <span className={styles.brandSub}>/ за $1000</span>
          </a>
          <nav className={styles.nav} aria-label="Навігація сторінкою">
            <a className={`${styles.ul} ${styles.navLink}`} href="#spec">Що входить</a>
            <a className={`${styles.ul} ${styles.navLink}`} href="#price">Ціна</a>
            <a className={`${styles.ul} ${styles.navLink}`} href="#how">Як працює</a>
            <a className={`${styles.ul} ${styles.navLink}`} href="#infra">Сервер</a>
            <a className={`${styles.ul} ${styles.navLink}`} href="#costs">Витрати</a>
            <a className={`${styles.ul} ${styles.navLink}`} href="#case">Кейс</a>
            <a className={styles.navCta} href="#contact">
              Написати<span className={styles.blink}>_</span>
            </a>
          </nav>
        </div>
      </header>

      <ScrollFocus />
      <main className={styles.wrap} id="top">
        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroDots} aria-hidden="true" />
          <HeroDecor />
          <span className={`${styles.eyebrow} ${styles.heroEyebrow} ${styles.up}`}>[ Інтернет-магазини для українського бізнесу ]</span>
          <h1 className={`${styles.disp} ${styles.h1}`}>
            <span className={`${styles.up} ${styles.d1}`}>Інтернет-магазин.</span>
            <span className={`${styles.up} ${styles.d2} ${styles.h1Muted}`}>Швидко.</span>
            <span className={`${styles.up} ${styles.d3}`}>
              За <span className={`${styles.hl} ${styles.sweep}`}>$1000</span>.
            </span>
          </h1>
          <div className={`${styles.heroBody} ${styles.up} ${styles.d4}`}>
            <p className={styles.heroLead}>
              Сучасний магазин з адмінкою, Новою Поштою та оплатою карткою — під ваш бренд. Фіксована ціна, запуск за{" "}
              <span className={styles.nowrap}>2–3 тижні</span>.
            </p>
            <div className={styles.ctaRow}>
              <a className={`${styles.cta} ${styles.ctaAccent}`} href="#contact">
                ОБГОВОРИТИ МАГАЗИН <Arrow />
              </a>
            </div>
            <a className={styles.byline} href="#about">
              <Image className={styles.avatarSm} src={meAvatar} alt="" placeholder="blur" sizes="28px" />
              <span>
                <span className={styles.ul}>Олександр Ратушний</span> · веброзробник, 8+ років досвіду
              </span>
            </a>
          </div>

          <div className={styles.hfWrap}>
            <HeroFlow className={`${styles.up} ${styles.d4}`} />
            <FlowStickers />
          </div>

          <div className={styles.facts}>
            {[
              ["01 / ШВИДКО", "Від запиту до запуску — 2–3 тижні."],
              ["02 / З AI", "AI-інструменти беруть рутину, я — рішення, дизайн і якість."],
              ["03 / ВІДКРИТА ЦІНА", "$1000 фіксовано. Усе, що входить, — у чеку нижче."],
            ].map(([label, text], i) => (
              <div key={label} className={`${styles.fact} ${styles.up} ${[styles.d5, styles.d6, styles.d7][i]}`}>
                <span className={styles.eyebrow}>{label}</span>
                <span className={styles.factText}>{text}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* TICKER */}
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.marquee}>
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} style={{ display: "flex", gap: 28 }}>
              <span>{t}</span>
              <span>✳</span>
            </span>
          ))}
        </div>
      </div>

      <div className={styles.wrap}>
        {/* 01 SPEC */}
        <section className={styles.spec} id="spec">
          <FadeUp className={styles.specHead}>
            <span className={styles.eyebrow}>01 — Що ви отримаєте</span>
            <h2 className={`${styles.disp} ${styles.sectionTitle}`}>Усе, щоб магазин продавав з першого дня</h2>
          </FadeUp>
          <Bento />
        </section>

        {/* PLATFORM VS CUSTOM */}
        <FadeUp>
          <Versus />
        </FadeUp>

        {/* 02 PRICE */}
        <section className={styles.section} id="price">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>02 — Ціна</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <div className={styles.priceGrid}>
              <FadeUp className={styles.priceText}>
                <span className={`${styles.disp} ${styles.bigPrice}`}>$1000</span>
                <p className={styles.p}>
                  Фіксована ціна, коли все йде за планом: ви описали, що потрібно, ми погодили дизайн — і я роблю.
                </p>
                <div className={styles.whyList}>
                  <span className={styles.eyebrow} style={{ paddingBottom: 8 }}>
                    Чому саме $1000
                  </span>
                  <div className={styles.why}>
                    <span className={styles.whyIcon} style={{ background: "var(--accent)" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" />
                        <path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
                      </svg>
                    </span>
                    <div>
                      <div className={styles.whyTitle}>Робота з AI-інструментами</div>
                      <div className={styles.whyText}>Вони платні й мають ліміти — це частина ціни. Зате все швидше.</div>
                    </div>
                  </div>
                  <div className={styles.why}>
                    <span className={styles.whyIcon} style={{ background: "#0E0E0E" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ECEAE4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" />
                      </svg>
                    </span>
                    <div>
                      <div className={styles.whyTitle}>Робота розробника</div>
                      <div className={styles.whyText}>
                        AI не зробить усе сам: архітектура, інтеграції, перевірка й 8+ років досвіду — на мені.
                      </div>
                    </div>
                  </div>
                  <div className={styles.why}>
                    <span className={styles.whyIcon} style={{ border: "1.5px solid #0E0E0E" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 5h16v10H9l-5 4z" />
                      </svg>
                    </span>
                    <div>
                      <div className={styles.whyTitle}>Комунікація з вами</div>
                      <div className={styles.whyText}>Обговорення, правки дизайну й рішення по ходу роботи.</div>
                    </div>
                  </div>
                </div>
                <p className={`${styles.p} ${styles.pMuted}`}>
                  Якщо проєкт потребує вашої постійної участі, багато правок чи кардинально інших рішень — вартість
                  обговорюємо окремо. Чесно й заздалегідь.
                </p>
              </FadeUp>
              <Receipt />
            </div>
            <FadeUp className={styles.svcWrap}>
              <span className={styles.eyebrow}>Разові доробки</span>
              <div className={styles.svcRow}>
                {SERVICES.map((sv) => (
                  <div key={sv.name} className={styles.svc}>
                    <span className={`${styles.logoBox} ${styles.logoBoxSm}`}>{sv.icon}</span>
                    <div className={styles.svcBody}>
                      <span className={styles.svcTop}>
                        <span className={styles.svcName}>{sv.name}</span>
                        <span className={styles.svcPrice}>{sv.price}</span>
                      </span>
                      <span className={styles.svcText}>{sv.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
            <FadeUp className={styles.svcWrap}>
              <span className={styles.eyebrow}>Підтримка після запуску</span>
              <div className={`${styles.tile} ${styles.support}`} data-focus="support">
                <div className={styles.supportMain}>
                  <div className={styles.supportHead}>
                    <span className={`${styles.disp} ${styles.supportTitle}`}>Магазин на підтримці</span>
                    <span className={styles.supportPrice}>за домовленістю</span>
                  </div>
                  <p className={styles.supportText}>
                    Після запуску можу й далі вести ваш магазин: правки, нові функції, оновлення. Без пошуку нового
                    розробника — я вже знаю ваш проєкт.
                  </p>
                  <div className={styles.supportModes}>
                    {SUPPORT_MODES.map((m) => (
                      <div key={m.name} className={styles.supportMode}>
                        <span className={styles.supportModeName}>{m.name}</span>
                        <span className={styles.svcText}>{m.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <ul className={styles.supportList}>
                  {SUPPORT_ITEMS.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* 03 HOW IT WORKS */}
        <section className={styles.section} id="how">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>03 — Як це працює</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <FadeUp className={styles.smHead}>
              <h2 className={`${styles.disp} ${styles.sectionTitle}`}>Що відбувається, коли клієнт купує</h2>
              <span className={styles.smDesc}>
                Інтернет-магазин — це кілька сервісів, які працюють разом. Ось шлях одного замовлення й що за ним стоїть.
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <ShopMap />
            </FadeUp>
          </div>
        </section>

        {/* 04 INFRASTRUCTURE */}
        <section className={styles.section} id="infra">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>04 — Інфраструктура</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <FadeUp className={styles.smHead}>
              <h2 className={`${styles.disp} ${styles.sectionTitle}`}>Де живе магазин — обираєте ви</h2>
              <span className={styles.smDesc}>
                Свій сервер чи хмара, керована база чи все в одному місці. Від цього залежать ціна, складність,
                надійність і безпека. Перемикайте й дивіться, що змінюється.
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <Infra />
            </FadeUp>
          </div>
        </section>

        {/* 05 COSTS */}
        <section className={styles.section} id="costs">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>05 — Витрати на сайт</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <CostCalculator>
              <div className={styles.costGrid}>
                {COSTS.map((c, i) => (
                  <FadeUp key={c.name} delay={i * 0.08}>
                    <CostCard c={c} />
                  </FadeUp>
                ))}
              </div>
            </CostCalculator>

            <FadeUp className={styles.note}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5M12 16.5v.5" />
              </svg>
              <span>
                Можна дешевше — є безкоштовні й бюджетні тарифи. Але в кожного свої обмеження, які впливають на
                стабільність, швидкість і ліміти. Підберу оптимальне під ваш магазин.{" "}
                <span style={{ color: "#55534E" }}>Ціни орієнтовні, станом на грудень 2026.</span>
              </span>
            </FadeUp>
          </div>
        </section>

        {/* 06 STEPS */}
        <section className={styles.section} id="steps">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>06 — Як це відбувається</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <Steps />
          </div>
        </section>

        {/* 07 ABOUT */}
        <section className={styles.section} id="about">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>07 — Хто робить</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <FadeUp className={styles.about}>
              <div className={styles.aboutHead}>
                <Image
                  className={styles.avatar}
                  src={meWithLapsi}
                  alt="Олександр Ратушний із собакою Лапсі"
                  placeholder="blur"
                  sizes="112px"
                />
                <div>
                  <div className={`${styles.disp} ${styles.aboutName}`}>Олександр Ратушний</div>
                  <div className={styles.aboutRole}>Веброзробник · Кременчук</div>
                </div>
              </div>
              <p className={styles.p}>
                Роблю магазин сам і відповідаю за все: дизайн, код, інтеграції й запуск. Ви спілкуєтесь напряму з тим,
                хто робить, — без менеджерів і «зіпсованого телефону».
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <ul className={`${styles.caseFacts} ${styles.aboutFacts}`}>
                {ABOUT_FACTS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className={`${styles.ul} ${styles.aboutMore}`} href="/">
                Детальніше про мене →
              </a>
            </FadeUp>
          </div>
        </section>

        {/* 08 FAQ */}
        <section className={styles.section} id="faq">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>08 — Питання</span>
          </FadeUp>
          <FadeUp className={styles.sectionBody}>
            <div className={styles.faq}>
              {FAQ_ITEMS.map((it, i) => (
                <details key={it.q} className={styles.faqItem} open={i === 0}>
                  <summary>
                    {it.q}
                    <span className={styles.pm} aria-hidden="true" />
                  </summary>
                  <p className={styles.faqA}>{it.a}</p>
                </details>
              ))}
            </div>
          </FadeUp>
        </section>

        {/* 09 CASE */}
        <section className={styles.section} id="case">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>09 — Кейс</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <FadeUp>
              <a className={styles.caseLink} data-focus="case" href="https://keenly.shop/" target="_blank" rel="noopener noreferrer">
                <div className={styles.caseStage}>
                  <div className={styles.caseShot}>
                    <div className={styles.browserBar} aria-hidden="true">
                      <span className={styles.browserDot} />
                      <span className={styles.browserDot} />
                      <span className={styles.browserDot} />
                      <span className={styles.browserUrl}>keenly.shop/women/sweaters</span>
                    </div>
                    <Image
                      src={keenlyCatalog}
                      alt="Каталог светрів на keenly.shop"
                      placeholder="blur"
                      sizes="(max-width: 900px) 100vw, 880px"
                    />
                  </div>
                  <div className={styles.phone}>
                    <Image
                      src={keenlyMobile}
                      alt="Сторінка товару keenly.shop на телефоні"
                      placeholder="blur"
                      sizes="200px"
                    />
                  </div>
                </div>
                <div className={styles.caseMeta}>
                  <span className={`${styles.disp} ${styles.caseName}`}>
                    keenly.shop <span className={styles.caseArrow}>↗</span>
                  </span>
                  <span style={{ fontSize: 14, color: "#55534E" }}>Преміальний трикотаж з мохеру, кашеміру й мериносу</span>
                </div>
              </a>
            </FadeUp>
            <FadeUp delay={0.1}>
              <ul className={styles.caseFacts}>
                {CASE_FACTS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </section>

        {/* 10 CONTACT */}
        <section className={styles.contact} id="contact">
          <FadeUp>
            <div className={styles.contactCard}>
              <div className={styles.contactBlob} aria-hidden="true" />
              <div className={styles.contactDots} aria-hidden="true" />
              <div className={styles.contactIntro}>
                <span className={styles.eyebrow} style={{ color: "#A8A49B" }}>
                  10 — Контакт
                </span>
                <h2 className={`${styles.disp} ${styles.h2}`}>
                  Обговоримо <span className={styles.hl}>ваш магазин</span>?
                </h2>
                <p className={styles.contactLead}>
                  Розкажіть коротко про ідею — підкажу, що входить у $1000 і коли зможемо запуститись.
                </p>
                <span className={styles.contactTrust}>
                  <span className={styles.contactPulse} aria-hidden="true" />
                  Відповідаю протягом дня
                </span>
              </div>
              <div className={styles.contactForm}>
                <LeadForm />
              </div>
              <div className={styles.contactDirect}>
                <span className={styles.contactMuted}>Або напряму</span>
                <ContactButton kind="telegram" />
                <ContactButton kind="email" />
              </div>
            </div>
          </FadeUp>
        </section>

        <footer className={styles.footer}>
          <span>
            © 2026{" "}
            <a className={styles.ul} href="/">
              Sashko Ratushnyi
            </a>
          </span>
          <span>Made in Ukraine</span>
        </footer>
      </div>
    </div>
  );
}
