"use client";

import { useEffect, useState, type FormEvent } from "react";
import { usePostHog } from "posthog-js/react";
import {
  type ShopLeadData,
  type ShopLeadErrors,
  SHOP_LEAD_LIMITS,
  detectContactKind,
  formatContactInput,
  hasShopLeadErrors,
  normalizeContact,
  validateShopLead,
} from "@/lib/shop-lead-validation";
import styles from "../page.module.css";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Same Google Ads conversion action as the /services request form
const ADS_CONVERSION_ID = "AW-18213227098/osZiCKqp3LgcENqU3-xD";

const initial: ShopLeadData = { contact: "", message: "" };

// Placeholder alternates between the two accepted formats
const PLACEHOLDERS = ["+380 67 123 45 67", "you@mail.com"];

export function LeadForm() {
  const posthog = usePostHog();
  const [data, setData] = useState<ShopLeadData>(initial);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ShopLeadErrors>({});
  const [failed, setFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [ph, setPh] = useState(0);
  const kind = detectContactKind(data.contact);

  useEffect(() => {
    if (data.contact) return;
    const id = setInterval(() => setPh((i) => (i + 1) % PLACEHOLDERS.length), 2200);
    return () => clearInterval(id);
  }, [data.contact]);

  const set = (key: keyof ShopLeadData, value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = { ...data, contact: normalizeContact(data.contact) };
    setData(payload);
    const er = validateShopLead(payload);
    setErrors(er);
    setFailed(false);
    if (hasShopLeadErrors(er)) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${er.contact ? "contact" : "message"}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/shop-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website }),
      });
      if (!res.ok) throw new Error("request failed");
      posthog.capture("shop_lead_submitted", {
        contact_method: detectContactKind(payload.contact),
      });
      window.gtag?.("event", "conversion", { send_to: ADS_CONVERSION_ID, value: 1.0, currency: "UAH" });
      setSent(true);
    } catch {
      posthog.capture("shop_lead_error");
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className={styles.leadSent} role="status" aria-live="polite">
        <strong>Дякую! Запит отримано.</strong>
        <span>Скоро зв’яжуся з вами: {data.contact.trim()}.</span>
      </div>
    );
  }

  return (
    <form className={styles.leadForm} onSubmit={submit} noValidate>
      <label className={styles.leadField}>
        <span>Телефон або email</span>
        <span className={styles.leadInputWrap}>
          <input
            name="contact"
            type="text"
            autoComplete="email"
            placeholder={PLACEHOLDERS[ph]}
            maxLength={SHOP_LEAD_LIMITS.contact}
            value={data.contact}
            onChange={(e) => set("contact", formatContactInput(e.target.value))}
            onBlur={() => data.contact && set("contact", normalizeContact(data.contact))}
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? "lead-contact-err" : undefined}
          />
          {kind && (
            <span className={styles.leadKind} aria-hidden="true">
              {kind === "email" ? "EMAIL" : "ТЕЛЕФОН"}
            </span>
          )}
        </span>
        {errors.contact && (
          <em id="lead-contact-err" className={styles.leadErr}>
            {errors.contact}
          </em>
        )}
      </label>

      <label className={styles.leadField}>
        <span>Що потрібно</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Продаю косметику, ~200 товарів, хочу запуститись до весни…"
          maxLength={SHOP_LEAD_LIMITS.message}
          value={data.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "lead-message-err" : undefined}
        />
        {errors.message && (
          <em id="lead-message-err" className={styles.leadErr}>
            {errors.message}
          </em>
        )}
      </label>

      {/* Honeypot: hidden from people, bots fill it */}
      <input
        className={styles.leadHp}
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      <div className={styles.leadActions}>
        <button type="submit" className={`${styles.cta} ${styles.ctaAccent}`} disabled={submitting}>
          {submitting ? "НАДСИЛАЮ…" : "НАДІСЛАТИ ЗАПИТ"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        {failed && (
          <em className={styles.leadErr} role="alert">
            Не вдалося надіслати. Спробуйте ще раз або напишіть у Telegram.
          </em>
        )}
      </div>
    </form>
  );
}
