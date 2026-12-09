import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Інтернет-магазин за $1000 — швидко, з AI";

const TEXT = "Інтернет-магазин. Швидко. З AI. За $1000. [ ІНТЕРНЕТ-МАГАЗИНИ ДЛЯ УКРАЇНСЬКОГО БІЗНЕСУ ] Нова Пошта · plata by mono · адмінка · запуск за 2–3 тижні sashkoratushnyi.com/online-shops";

// Google Fonts subset for just the glyphs above; null on failure (falls back
// to the default font instead of breaking the image). No User-Agent on
// purpose: Google then serves TTF, which Satori can read (it can't read woff2).
async function loadFont(family: string, weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(TEXT)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const [display, mono] = await Promise.all([loadFont("Unbounded", 600), loadFont("JetBrains+Mono", 700)]);
  const fonts = [
    ...(display ? [{ name: "Unbounded", data: display, weight: 600 as const }] : []),
    ...(mono ? [{ name: "JetBrains Mono", data: mono, weight: 700 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#ECEAE4",
          color: "#0E0E0E",
          fontFamily: "JetBrains Mono",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -90,
            top: -110,
            width: 380,
            height: 380,
            borderRadius: 999,
            background: "#FF6B3D",
          }}
        />
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, color: "#55534E" }}>
          [ ІНТЕРНЕТ-МАГАЗИНИ ДЛЯ УКРАЇНСЬКОГО БІЗНЕСУ ]
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Unbounded",
            fontSize: 84,
            lineHeight: 1.04,
            letterSpacing: -3,
          }}
        >
          <span>Інтернет-магазин.</span>
          <span style={{ color: "#6E6B64" }}>Швидко. З AI.</span>
          <span style={{ display: "flex" }}>
            За<span style={{ background: "#FF6B3D", padding: "0 10px", marginLeft: 24 }}>$1000</span>.
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #0E0E0E",
            paddingTop: 22,
            fontSize: 22,
          }}
        >
          <span>Нова Пошта · plata by mono · адмінка · запуск за 2–3 тижні</span>
          <span style={{ color: "#55534E" }}>sashkoratushnyi.com</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
