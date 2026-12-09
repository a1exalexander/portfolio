import { JetBrains_Mono, Unbounded } from "next/font/google";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-unbounded",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--font-jbmono",
  display: "swap",
});

export default function OnlineShopsLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${unbounded.variable} ${jetbrainsMono.variable}`}>{children}</div>;
}
