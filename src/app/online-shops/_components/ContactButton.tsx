"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePostHog } from "posthog-js/react";
import { SiTelegram } from "react-icons/si";
import styles from "../page.module.css";

const svg = (d: string) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// Base64 so the contacts never appear as plain text in HTML, RSC payload or JS bundle.
// The value is decoded only on click — crawlers see neither the value nor an href.
const CONTACTS: Record<
  "telegram" | "email",
  {
    label: string;
    icon: ReactNode;
    badge?: string;
    action: string;
    encoded: string;
    show: (v: string) => string;
    open: (v: string) => void;
  }
> = {
  telegram: {
    label: "Telegram",
    icon: <SiTelegram size={18} aria-hidden="true" />,
    badge: "найшвидше",
    action: "Написати",
    encoded: "YTFleGFsZXhhbmRlcg==",
    show: (v) => `@${v}`,
    open: (v) => window.open(`https://t.me/${v}`, "_blank", "noopener,noreferrer"),
  },
  email: {
    label: "Email",
    icon: svg("M3 6h18v12H3zM3 7l9 6 9-6"),
    action: "Написати",
    encoded: "YWxleGFuZGVyLnJhdHVzaG55aUBnbWFpbC5jb20=",
    show: (v) => v,
    open: (v) => (window.location.href = `mailto:${v}?subject=${encodeURIComponent("Інтернет-магазин")}`),
  },
};

type Props = { kind: keyof typeof CONTACTS };

export function ContactButton({ kind }: Props) {
  const posthog = usePostHog();
  const [value, setValue] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const mainRef = useRef<HTMLButtonElement>(null);
  const c = CONTACTS[kind];

  // The reveal button unmounts on click: keep keyboard focus inside the card
  useEffect(() => {
    if (value !== null) mainRef.current?.focus({ preventScroll: true });
  }, [value]);

  const reveal = () => {
    setValue(atob(c.encoded));
    posthog.capture("shop_contact_revealed", { kind });
  };

  const open = () => {
    if (!value) return;
    posthog.capture("shop_contact_opened", { kind });
    c.open(value);
  };

  const copy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(c.show(value));
      posthog.capture("shop_contact_copied", { kind });
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked (insecure context / permissions): the value is on screen anyway
    }
  };

  const head = (
    <>
      <span className={styles.ccIcon}>{c.icon}</span>
      <span className={styles.ccInfo}>
        <span className={styles.ccLabel}>
          {c.label}
          {c.badge && <span className={styles.ccBadge}>{c.badge}</span>}
        </span>
        {value !== null && (
          <span className={styles.ccValue} aria-live="polite">
            {c.show(value)}
          </span>
        )}
      </span>
    </>
  );

  if (value === null) {
    return (
      <button type="button" className={styles.cc} onClick={reveal}>
        {head}
        <span className={styles.ccHint}>Показати контакт</span>
      </button>
    );
  }

  return (
    <div className={`${styles.cc} ${styles.ccOpen}`}>
      {head}
      <span className={styles.ccActions}>
        <button type="button" className={styles.ccBtn} onClick={copy}>
          {copied ? "Скопійовано ✓" : "Копіювати"}
        </button>
        <button ref={mainRef} type="button" className={`${styles.ccBtn} ${styles.ccBtnMain}`} onClick={open}>
          {c.action} ↗
        </button>
      </span>
    </div>
  );
}
