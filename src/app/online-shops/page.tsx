import type { Metadata, Viewport } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { SiCloudflare, SiResend, SiSupabase, SiTwilio, SiVercel } from "react-icons/si";
import keenlyCatalog from "@/images/keenly-catalog.jpg";
import keenlyMobile from "@/images/keenly-mobile.jpg";
import { FadeUp } from "../mentor/_components/FadeUp";
import { Bento } from "./_components/Bento";
import { ContactButton } from "./_components/ContactButton";
import { CostBar } from "./_components/CostBar";
import { CountUp } from "./_components/CountUp";
import { HeroFlow } from "./_components/HeroFlow";
import { LeadForm } from "./_components/LeadForm";
import { Logo } from "./_components/Logo";
import { Receipt } from "./_components/Receipt";
import { Steps } from "./_components/Steps";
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
    a: "Вам. Домен, хостинг, база даних і всі сервіси оформлюються на вас, доступи отримуєте одразу.",
  },
  {
    q: "У мене вже є магазин на Prom, Хорошоп чи Wix. Можна перенести?",
    a: "Так. Перенесу товари й налаштую переадресацію зі старих адрес, щоб не втратити позиції в Google. Обсяг переносу оцінимо заздалегідь.",
  },
  {
    q: "А якщо потрібно більше, ніж входить у $1000?",
    a: "Зроблю будь-що під ваш запит: інтеграції з CRM чи обліком, програму лояльності, конструктор товару тощо. Додаткові функції, рекламу чи великий обсяг правок оцінюю окремо — заздалегідь і з чіткою ціною.",
  },
];

type Cost = {
  name: string;
  legend?: string;
  price: string;
  per: string;
  text: string;
  icon: ReactNode;
  links: string[][];
};

const COSTS: Cost[] = [
  {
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
    name: "ХОСТИНГ",
    legend: "#D9D5CC",
    price: "$20",
    per: "/ міс",
    text: "Тут «живе» сайт: швидко відкривається й працює 24/7. Безкоштовний план Vercel — лише для некомерційних сайтів, тож для магазину потрібен Pro.",
    icon: <SiVercel size={18} aria-label="Vercel" />,
    links: [["Vercel Pro", "https://vercel.com/pricing"]],
  },
  {
    name: "БАЗА ДАНИХ",
    legend: "var(--accent)",
    price: "$25",
    per: "/ міс",
    text: "Товари, замовлення, клієнти, фото. Pro-план — щоденні резервні копії й без «засинання» проєкту, як на безкоштовному.",
    icon: <SiSupabase size={20} color="#3ECF8E" aria-label="Supabase" />,
    links: [["Supabase Pro", "https://supabase.com/pricing"]],
  },
];

// Not part of the ≈$47: only if the shop needs them.
const OPTIONAL_COSTS: Cost[] = [
  {
    name: "Пошта на домені",
    price: "$1–8",
    per: "/ міс за скриньку",
    text: "info@ваш-магазин.com.ua замість звичайної адреси. Не обов'язково — для листування з клієнтами цілком підійде і Gmail. Zoho Mail — від $1, Google Workspace — від $7 (річна оплата).",
    icon: null,
    links: [
      ["Zoho Mail", "https://www.zoho.com/mail/pricing.html"],
      ["Google Workspace", "https://workspace.google.com/pricing"],
    ],
  },
  {
    name: "Листи через Resend",
    price: "$0",
    per: "/ міс",
    text: "Листи покупцям безкоштовні до 3000 на місяць — зазвичай цього вистачає. Підписка (від $20/міс) потрібна лише за справді великих обсягів.",
    icon: <SiResend size={18} aria-label="Resend" />,
    links: [["Resend", "https://resend.com/pricing"]],
  },
  {
    name: "SMS через eSputnik",
    price: "1,5–2 ₴",
    per: "/ за SMS",
    text: "Статуси замовлень і нагадування в SMS. Платите за кожне повідомлення + реєстрація імені відправника.",
    icon: <Logo name="esputnik.png" alt="eSputnik" width={20} height={20} />,
    links: [["eSputnik", "https://esputnik.com"]],
  },
  {
    name: "SMS через Twilio",
    price: "≈ $0,23",
    per: "/ за SMS",
    text: "Міжнародний сервіс: стабільно доставляє і в Україну, і за кордон. Дорожчий за eSputnik — має сенс, якщо продаєте не лише в Україні.",
    icon: <SiTwilio size={20} color="#F22F46" aria-label="Twilio" />,
    links: [["Twilio SMS Україна", "https://www.twilio.com/en-us/sms/pricing/ua"]],
  },
  {
    name: "Сховище для фото",
    price: "$0",
    per: "/ міс",
    text: "Фото товарів зберігаються в Cloudflare R2 або Amazon S3 — на безкоштовному плані, якого зазвичай вистачає. Платити (від $1/міс) доведеться лише за дуже великий каталог.",
    icon: <SiCloudflare size={22} color="#F38020" aria-label="Cloudflare R2" />,
    links: [
      ["Cloudflare R2", "https://www.cloudflare.com/developer-platform/products/r2/"],
      ["Amazon S3", "https://aws.amazon.com/s3/pricing/"],
    ],
  },
  {
    name: "AI в адмінці чи магазині",
    price: "$5–30",
    per: "/ міс",
    text: "За бажанням: в адмінці AI допомагає додавати товари й тексти, у магазині — розумний пошук і рекомендації. Оплата за тарифами OpenAI чи Anthropic, залежно від кількості запитів.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" />
        <path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
      </svg>
    ),
    links: [
      ["OpenAI API", "https://openai.com/api/pricing"],
      ["Anthropic API", "https://www.anthropic.com/pricing"],
    ],
  },
];

const CostCard = ({ c }: { c: Cost }) => (
  <div className={`${styles.tile} ${styles.costCard}`}>
    <div className={styles.costTop}>
      <div style={{ display: "flex", gap: 6 }}>
        {c.icon ? (
          <span className={styles.logoBox}>{c.icon}</span>
        ) : (
          <>
            <span className={styles.logoBox}>
              <Logo name="zoho-mail.png" alt="Zoho Mail" width={20} height={20} />
            </span>
            <span className={styles.logoBox}>
              <Logo name="google-workspace.png" alt="Google Workspace" width={20} height={20} />
            </span>
          </>
        )}
      </div>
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

const CASE_FACTS = [
  "Запущено в листопаді 2026 замість сайту на Wix",
  "Оплата через monobank: картка, Apple Pay, Google Pay",
  "Нова Пошта: відділення, поштомати, статуси доставки",
  "Адмінка з AI: переклади, SEO й описи товарів за фото",
  "Дві мови, листи клієнтам, «повідомити про наявність»",
  "Фід для Google Merchant і відстеження покупок у Google Ads",
];

const TICKER = ["ШВИДКО", "З AI", "$1000", "НОВА ПОШТА", "PLATA BY MONO", "АДМІНКА", "ЛИСТИ Й SMS", "АНАЛІТИКА", "ВАШ ДОМЕН"];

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
            <a className={`${styles.ul} ${styles.navLink}`} href="#costs">Витрати</a>
            <a className={`${styles.ul} ${styles.navLink}`} href="#case">Кейс</a>
            <a className={styles.navCta} href="#contact">
              Написати<span className={styles.blink}>_</span>
            </a>
          </nav>
        </div>
      </header>

      <main className={styles.wrap} id="top">
        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroDots} aria-hidden="true" />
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
              <a className={`${styles.cta} ${styles.ctaOutline}`} href="#price">
                ЩО ВХОДИТЬ У $1000
              </a>
            </div>
          </div>

          <HeroFlow className={`${styles.up} ${styles.d4}`} />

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
          </div>
        </section>

        {/* 03 COSTS */}
        <section className={styles.section} id="costs">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>03 — Витрати на сайт</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <FadeUp className={styles.costHead}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 520 }}>
                <h2 className={`${styles.disp} ${styles.sectionTitle}`}>Щоб сайт працював, є щомісячні витрати</h2>
                <span style={{ fontSize: 14, lineHeight: 1.6, color: "#55534E" }}>
                  Як оренда для звичайного магазину. Платите напряму сервісам — усі акаунти оформлюються на вас.
                </span>
              </div>
              <div className={styles.costTotal}>
                <span className={`${styles.disp} ${styles.costTotalNum}`}>
                  ≈ <CountUp to={47} prefix="$" />
                </span>
                <span className={styles.eyebrow}>на місяць, орієнтовно</span>
              </div>
            </FadeUp>

            <CostBar />

            <div className={styles.costGrid}>
              {COSTS.map((c, i) => (
                <FadeUp key={c.name} delay={i * 0.08}>
                  <CostCard c={c} />
                </FadeUp>
              ))}
            </div>

            <FadeUp className={styles.optHead}>
              <span className={styles.eyebrow}>За потреби — не входить у ≈ $47</span>
            </FadeUp>
            <div className={styles.costGrid}>
              {OPTIONAL_COSTS.map((c, i) => (
                <FadeUp key={c.name} delay={i * 0.08}>
                  <CostCard c={c} />
                </FadeUp>
              ))}
            </div>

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

        {/* 04 STEPS */}
        <section className={styles.section} id="steps">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>04 — Як це відбувається</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <Steps />
          </div>
        </section>

        {/* 05 FAQ */}
        <section className={styles.section} id="faq">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>05 — Питання</span>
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

        {/* 06 CASE */}
        <section className={styles.section} id="case">
          <FadeUp className={styles.sectionLabel}>
            <span className={styles.eyebrow}>06 — Кейс</span>
          </FadeUp>
          <div className={styles.sectionBody}>
            <FadeUp>
              <a className={styles.caseLink} href="https://keenly.shop/" target="_blank" rel="noopener noreferrer">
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

        {/* 07 CONTACT */}
        <section className={styles.contact} id="contact">
          <FadeUp>
            <div className={styles.contactCard}>
              <div className={styles.contactBlob} aria-hidden="true" />
              <span className={styles.eyebrow} style={{ color: "#A8A49B" }}>
                07 — Контакт
              </span>
              <h2 className={`${styles.disp} ${styles.h2}`}>
                Обговоримо <span className={styles.hl}>ваш магазин</span>?
              </h2>
              <div className={styles.contactChips}>
                <span className={styles.contactMuted}>Напишіть коротко:</span>
                <span className={styles.contactChip}>що продаєте</span>
                <span className={styles.contactChip}>скільки товарів</span>
                <span className={styles.contactChip}>сайти, які подобаються</span>
                <span className={styles.contactChip}>бажаний термін</span>
              </div>
              <LeadForm />
              <div className={styles.ctaRow}>
                <span className={styles.contactMuted}>Або напряму:</span>
                <ContactButton kind="telegram" className={`${styles.cta} ${styles.ctaOutlineLight}`} revealedClassName={styles.ctaRevealed} />
                <ContactButton kind="phone" className={`${styles.cta} ${styles.ctaOutlineLight}`} revealedClassName={styles.ctaRevealed} />
                <ContactButton kind="email" className={`${styles.cta} ${styles.ctaOutlineLight}`} revealedClassName={styles.ctaRevealed} />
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
