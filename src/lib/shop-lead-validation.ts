export type ShopLeadData = {
  contact: string;
  message: string;
};

export type ShopLeadErrors = Partial<Record<keyof ShopLeadData, string>>;

export type ParsedLeadContact = { email: string } | { phone: string };

export const SHOP_LEAD_LIMITS = {
  contact: 254,
  message: 2000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits with optional +, spaces, dashes, dots and parentheses; 10–15 digits total
const PHONE_RE = /^\+?[\d\s().-]+$/;

export type ContactKind = "email" | "phone";

// Anything besides digits and phone punctuation means the user is typing an email.
export function detectContactKind(value: string): ContactKind | null {
  if (!value.trim()) return null;
  return /[^\d\s+()\-.]/.test(value) ? "email" : "phone";
}

function group(digits: string, sizes: number[]): string {
  const out: string[] = [];
  let i = 0;
  for (const n of sizes) {
    if (i >= digits.length) break;
    out.push(digits.slice(i, i + n));
    i += n;
  }
  if (i < digits.length) out.push(digits.slice(i));
  return out.join(" ");
}

// As-you-type mask for the single contact field. Phones only get spaces (and a
// "+" for 380…), so when the input turns out to be an email the spaces are
// dropped and the user's original characters are back.
export function formatContactInput(value: string): string {
  if (detectContactKind(value) !== "phone") return value.replace(/\s+/g, "");
  const plus = value.trimStart().startsWith("+");
  const d = value.replace(/\D/g, "").slice(0, 15);
  if (d.startsWith("380")) return "+380" + (d.length > 3 ? " " + group(d.slice(3, 12), [2, 3, 2, 2]) : "");
  if (plus) return "+" + d;
  if (d.startsWith("0")) return group(d.slice(0, 10), [3, 3, 2, 2]); // 067 123 45 67
  return d;
}

// On blur / submit: a local UA number becomes international.
export function normalizeContact(value: string): string {
  const v = formatContactInput(value.trim());
  const d = v.replace(/\D/g, "");
  if (detectContactKind(v) === "phone" && !v.startsWith("+") && d.length === 10 && d.startsWith("0")) {
    return formatContactInput("38" + d);
  }
  return v;
}

// Single field — accepts either an email or a phone number.
export function parseLeadContact(raw: string): ParsedLeadContact | null {
  const value = raw.trim();
  if (EMAIL_RE.test(value)) return { email: value };
  if (PHONE_RE.test(value)) {
    const digits = value.replace(/\D/g, "").length;
    if (digits >= 10 && digits <= 15) return { phone: value.replace(/\s+/g, " ") };
  }
  return null;
}

export function validateShopLead(raw: Partial<ShopLeadData>): ShopLeadErrors {
  const errors: ShopLeadErrors = {};
  const contact = (raw.contact ?? "").trim();
  const message = (raw.message ?? "").trim();

  if (!contact) {
    errors.contact = "Залиште телефон або email, щоб я міг відповісти";
  } else if (contact.length > SHOP_LEAD_LIMITS.contact) {
    errors.contact = `Максимум ${SHOP_LEAD_LIMITS.contact} символів`;
  } else if (!parseLeadContact(contact)) {
    errors.contact = "Вкажіть email або номер телефону, наприклад +380 67 123 45 67";
  }

  if (!message) {
    errors.message = "Опишіть коротко, що потрібно";
  } else if (message.length > SHOP_LEAD_LIMITS.message) {
    errors.message = `Максимум ${SHOP_LEAD_LIMITS.message} символів`;
  }

  return errors;
}

export function hasShopLeadErrors(errors: ShopLeadErrors): boolean {
  return Object.keys(errors).length > 0;
}
