"use client";

import { useEffect, useState, type RefObject } from "react";

const HOVER_MQ = "(hover: hover) and (pointer: fine)";

/**
 * Marks one element under `root` that matches `selector` with `data-active`.
 * - Touch devices: the element that sits in the middle of the screen while
 *   scrolling (cards stacked in one column on phones).
 * - Mouse devices: only when `hover` is set — the hovered element. Otherwise
 *   nothing is marked and CSS :hover does the job.
 * Returns the active element's `data-focus` value (or null).
 */
export const useScrollFocus = (
  root: RefObject<HTMLElement> | null,
  selector: string,
  { hover = false }: { hover?: boolean } = {},
) => {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const scope: ParentNode = root?.current ?? document;
    const els = Array.from(scope.querySelectorAll<HTMLElement>(selector));
    if (!els.length) return;

    const mq = window.matchMedia(HOVER_MQ);
    let current: HTMLElement | null = null;
    const mark = (el: HTMLElement | null) => {
      if (el === current) return;
      current?.removeAttribute("data-active");
      el?.setAttribute("data-active", "");
      current = el;
      setActive(el?.dataset.focus ?? null);
    };

    let cleanup = () => {};
    const setup = () => {
      cleanup();
      mark(null);
      if (mq.matches) {
        if (!hover) return;
        const offs = els.map((el) => {
          const enter = () => mark(el);
          const leave = () => current === el && mark(null);
          el.addEventListener("pointerenter", enter);
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointerenter", enter);
            el.removeEventListener("pointerleave", leave);
          };
        });
        cleanup = () => offs.forEach((off) => off());
        return;
      }
      // Thin band around the vertical centre of the viewport; of the
      // elements crossing it, the one closest to the centre wins.
      const seen = new Set<HTMLElement>();
      const pick = () => {
        const mid = window.innerHeight / 2;
        let best: HTMLElement | null = null;
        let bestD = Infinity;
        seen.forEach((el) => {
          const r = el.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = el;
          }
        });
        mark(best);
      };
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const el = e.target as HTMLElement;
            if (e.isIntersecting) seen.add(el);
            else seen.delete(el);
          });
          pick();
        },
        { rootMargin: "-40% 0px -40% 0px" },
      );
      els.forEach((el) => io.observe(el));
      // Small cards can sit in the band together; re-pick while scrolling.
      let raf = 0;
      const onScroll = () => {
        if (seen.size < 2 || raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          pick();
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanup = () => {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(raf);
      };
    };

    setup();
    mq.addEventListener("change", setup);
    return () => {
      mq.removeEventListener("change", setup);
      cleanup();
      mark(null);
    };
  }, [root, selector, hover]);

  return active;
};

/** Page-level: scroll-focus highlight for `[data-focus]` elements (cost cards have their own). */
export const ScrollFocus = () => {
  useScrollFocus(null, "[data-focus]:not([data-cost])");
  return null;
};
