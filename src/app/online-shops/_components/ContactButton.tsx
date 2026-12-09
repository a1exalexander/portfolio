"use client";

import { useState } from "react";
import { usePostHog } from "posthog-js/react";
import { formatContactInput } from "@/lib/shop-lead-validation";

// Base64 so the contacts never appear as plain text in HTML, RSC payload or JS bundle.
// First click only reveals the value, the second one opens the link — crawlers
// see neither the value nor an href.
const CONTACTS = {
  telegram: {
    label: "TELEGRAM",
    encoded: "YTFleGFsZXhhbmRlcg==",
    show: (v: string) => `@${v}`,
    open: (v: string) => window.open(`https://t.me/${v}`, "_blank", "noopener,noreferrer"),
  },
  phone: {
    label: "ТЕЛЕФОН",
    encoded: "KzM4MDY3OTM0MDc3Ng==", // same number as mentor/_components/PhoneLink
    show: (v: string) => formatContactInput(v),
    open: (v: string) => (window.location.href = `tel:${v}`),
  },
  email: {
    label: "EMAIL",
    encoded: "YWxleGFuZGVyLnJhdHVzaG55aUBnbWFpbC5jb20=",
    show: (v: string) => v,
    open: (v: string) =>
      (window.location.href = `mailto:${v}?subject=${encodeURIComponent("Інтернет-магазин")}`),
  },
};

type Props = { kind: keyof typeof CONTACTS; className?: string; revealedClassName?: string };

export function ContactButton({ kind, className, revealedClassName }: Props) {
  const posthog = usePostHog();
  const [value, setValue] = useState<string | null>(null);
  const c = CONTACTS[kind];

  const onClick = () => {
    if (value === null) {
      setValue(atob(c.encoded));
      posthog.capture("shop_contact_revealed", { kind });
    } else {
      posthog.capture("shop_contact_opened", { kind });
      c.open(value);
    }
  };

  return (
    <button
      type="button"
      className={value === null ? className : `${className} ${revealedClassName ?? ""}`}
      onClick={onClick}
      aria-live="polite"
    >
      {value === null ? c.label : c.show(value)}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={value === null ? undefined : { transform: "rotate(-45deg)" }}
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
