/**
 * Motion system.
 * - Reveals: `[data-reveal]` (+ optional variant: left | right | scale | clip | head) toggled once by IntersectionObserver.
 * - Stagger: children of `[data-stagger]` get incremental `--d` delays.
 * - Split headings: `[data-split]` words are wrapped so they can rise individually.
 * - Parallax: `[data-parallax="0.1"]` translateY by speed × distance from viewport centre (only while on screen).
 * - Timeline: `.tl` line is drawn according to scroll position.
 * Everything animates transform/opacity only. Reduced-motion handling is controlled in motion.ts.
 */

import { reducedMotion } from './motion';

export { reducedMotion };

/* ------------------------------------------------------------------ Split headings into words */

export function splitWords(): void {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    let index = 0;
    const wrap = (node: Node): void => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = (child.textContent ?? '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(' '));
              return;
            }
            const outer = document.createElement('span');
            outer.className = 'word';
            const inner = document.createElement('span');
            inner.className = 'word__inner';
            inner.style.setProperty('--w', String(index++));
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          wrap(child);
        }
      });
    };
    wrap(el);
  });
}

/* ------------------------------------------------------------------ Stagger */

export function applyStagger(): void {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    Array.from(group.children).forEach((child, i) => {
      (child as HTMLElement).style.setProperty('--si', String(i));
    });
  });
}

/* ------------------------------------------------------------------ Reveals */

export function initReveals(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  let remaining = items.length;
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
        remaining -= 1;
      });
      if (remaining <= 0) obs.disconnect();
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ Count-up */

/** Animates numeric stats from 0 to their CV value once visible. Text already holds the final value. */
export function initCountUp(): void {
  const nodes = document.querySelectorAll<HTMLElement>('[data-count]');
  if (reducedMotion()) return;

  const run = (el: HTMLElement): void => {
    const target = el.dataset.count ?? '';
    const value = Number.parseFloat(target);
    if (Number.isNaN(value)) return;
    const decimals = target.includes('.') ? target.split('.')[1]!.length : 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number): void => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = (value * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        run(e.target as HTMLElement);
        obs.unobserve(e.target);
      });
    },
    { threshold: 0.6 },
  );
  nodes.forEach((n) => io.observe(n));
}

/* ------------------------------------------------------------------ Scroll-linked: parallax + timeline */

export function initScrollEffects(): void {
  if (reducedMotion()) {
    document.querySelectorAll<HTMLElement>('.tl').forEach((tl) => tl.style.setProperty('--p', '1'));
    return;
  }

  const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  const timelines = Array.from(document.querySelectorAll<HTMLElement>('.tl'));
  const active = new Set<HTMLElement>();

  // Only compute effects for elements near the viewport.
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) active.add(el);
        else active.delete(el);
      });
      schedule();
    },
    { rootMargin: '20% 0px 20% 0px' },
  );
  [...parallax, ...timelines].forEach((el) => io.observe(el));

  // Cache layout positions; refresh on resize only (avoids layout thrash while scrolling).
  const base = new Map<HTMLElement, number>();
  const measure = (): void => {
    const y = window.scrollY;
    parallax.forEach((el) => {
      const prev = el.style.transform;
      el.style.transform = 'none';
      const r = el.getBoundingClientRect();
      base.set(el, r.top + y + r.height / 2);
      el.style.transform = prev;
    });
  };

  const finePointer = window.matchMedia('(min-width: 721px)');
  let ticking = false;

  const update = (): void => {
    ticking = false;
    const vh = window.innerHeight;
    const centre = window.scrollY + vh / 2;
    const enabled = finePointer.matches;

    active.forEach((el) => {
      if (el.classList.contains('tl')) {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height));
        el.style.setProperty('--p', p.toFixed(3));
        el.querySelectorAll<HTMLElement>('.tl__item').forEach((item) => {
          const ir = item.getBoundingClientRect();
          item.classList.toggle('is-reached', ir.top < vh * 0.75);
        });
        return;
      }
      const speed = Number.parseFloat(el.dataset.parallax ?? '0');
      const mid = base.get(el);
      if (!enabled || mid === undefined) {
        el.style.transform = '';
        return;
      }
      const offset = (centre - mid) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  };

  const schedule = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  measure();
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      measure();
      schedule();
    }, 150);
  });
  // Fonts/images can shift layout after load — re-measure once settled.
  window.addEventListener('load', () => {
    measure();
    schedule();
  });
}

/* ------------------------------------------------------------------ Page entrance */

/** Marks the page as loaded (fonts settled) so the loader exits and hero animations start. */
export function initEntrance(): void {
  const root = document.documentElement;
  const ready = (): void => {
    root.classList.add('is-loaded');
  };
  const minDelay = reducedMotion() ? 0 : 700;
  const started = performance.now();
  const fontsReady = document.fonts?.ready ?? Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1200))]).then(() => {
    const wait = Math.max(0, minDelay - (performance.now() - started));
    window.setTimeout(ready, wait);
  });
}
