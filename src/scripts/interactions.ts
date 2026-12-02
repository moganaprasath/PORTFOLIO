/**
 * Pointer & scroll interactions: scroll progress, back-to-top, custom cursor,
 * magnetic CTAs and cursor-aware card spotlight.
 * Pointer effects only run on devices with a fine pointer + hover and without reduced motion,
 * so nothing depends on hover to be usable.
 */
import { reducedMotion } from './animations';

const finePointer = (): boolean => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------ Scroll progress + back to top */

export function initScrollProgress(): void {
  const bar = document.getElementById('scroll-progress-bar');
  const toTop = document.getElementById('to-top');
  const ring = document.getElementById('to-top-progress');
  let ticking = false;

  const update = (): void => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
    if (ring) ring.style.strokeDashoffset = String(100 - p * 100);
    toTop?.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.8);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  window.addEventListener('resize', update);
  update();
}

/* ------------------------------------------------------------------ Custom cursor */

export function initCursor(): void {
  const cursor = document.querySelector<HTMLElement>('.cursor');
  if (!cursor || !finePointer() || reducedMotion()) {
    cursor?.remove();
    return;
  }
  document.documentElement.classList.add('has-cursor');

  const ring = cursor.querySelector<HTMLElement>('.cursor__ring')!;
  const dot = cursor.querySelector<HTMLElement>('.cursor__dot')!;
  let x = -100;
  let y = -100;
  let rx = x;
  let ry = y;
  let running = false;

  const loop = (): void => {
    rx += (x - rx) * 0.2;
    ry += (y - ry) * 0.2;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    if (Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1) {
      requestAnimationFrame(loop);
    } else {
      running = false; // stop the loop when the ring has caught up
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      cursor.classList.add('is-active');
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    },
    { passive: true },
  );

  const interactive = 'a, button, [role="button"], .row__toggle, .filter';
  document.addEventListener('pointerover', (e) => {
    const t = e.target as HTMLElement;
    cursor.classList.toggle('is-hover', !!t.closest(interactive));
    cursor.classList.toggle('is-card', !!t.closest('.feature'));
  });
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
  document.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  document.addEventListener('pointerup', () => cursor.classList.remove('is-down'));
}

/* ------------------------------------------------------------------ Magnetic CTAs (used sparingly) */

export function initMagnetic(): void {
  if (!finePointer() || reducedMotion()) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = 0.25;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.setProperty('--mx', `${(dx * strength).toFixed(1)}px`);
      el.style.setProperty('--my', `${(dy * strength).toFixed(1)}px`);
      el.classList.add('is-magnet');
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-magnet');
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    });
  });
}

/* ------------------------------------------------------------------ Card spotlight */

export function initSpotlight(): void {
  if (!finePointer()) return;
  document.querySelectorAll<HTMLElement>('.spot').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--sx', `${(e.clientX - r.left).toFixed(0)}px`);
      card.style.setProperty('--sy', `${(e.clientY - r.top).toFixed(0)}px`);
    });
  });
}
