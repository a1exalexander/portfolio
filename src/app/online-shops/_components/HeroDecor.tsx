import type { ReactNode } from "react";
import styles from "../page.module.css";
import { Logo } from "./Logo";

// Decorative "stickers" floating around the hero: the things a store is made
// of. Pure CSS animation (transform/opacity only), no client JS. Static when
// the visitor prefers reduced motion. Hidden from assistive tech.

const Bag = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 7h14l-1.5 12h-11L5 7zM9 7a3 3 0 0 1 6 0" />
  </svg>
);

const Cursor = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 3l14 7-6 1.8L10.2 18 5 3z" fill="#0E0E0E" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const Sticker = ({ className, children }: { className: string; children: ReactNode }) => (
  <span className={`${styles.hd} ${className}`}>
    <span className={styles.hdFloat}>{children}</span>
  </span>
);

/** Stickers around the headline. Rendered inside the hero section. */
export const HeroDecor = () => (
  <div className={styles.hdLayer} aria-hidden="true">
    <Sticker className={`${styles.hdBag} ${styles.hdTile} ${styles.hdTileAccent}`}>
      <Bag />
      <span className={styles.hdBadge}>1</span>
      <span className={styles.hdCursor}>
        <Cursor />
      </span>
    </Sticker>

    <Sticker className={`${styles.hdCode} ${styles.hdTile}`}>
      <span className={styles.hdCodeText}>
        &lt;/&gt;
        <span className={styles.hdCaret} />
      </span>
    </Sticker>

    <Sticker className={`${styles.hdAi} ${styles.hdPill} ${styles.hdPillInk}`}>
      <span className={styles.hdSpin}>✳</span> AI
    </Sticker>
  </div>
);

/**
 * Stickers that belong to the store preview (HeroFlow). On desktop they sit
 * around it in the hero; on smaller screens they stick to its corners.
 */
export const FlowStickers = () => (
  <div className={styles.hdLayer} aria-hidden="true">
    <Sticker className={`${styles.hdNp} ${styles.hdTile}`}>
      <Logo name="nova-poshta.svg" alt="" width={24} height={24} />
    </Sticker>

    <Sticker className={`${styles.hdPay} ${styles.hdPill}`}>
      <Logo name="plata.svg" alt="" width={68} height={14} />
    </Sticker>

    {/* Two notifications taking turns in the same spot (desktop only) */}
    <span className={`${styles.hd} ${styles.hdToasts}`}>
      <span className={`${styles.hdToast} ${styles.hdToastA}`}>
        <i className={styles.hdOk}>✓</i> Нове замовлення · 2 900 ₴
      </span>
      <span className={`${styles.hdToast} ${styles.hdToastB}`}>
        <i className={styles.hdOk}>✓</i> Посилку відправлено
      </span>
    </span>
  </div>
);
