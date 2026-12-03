/**
 * Dark / light theme.
 * The initial theme is applied by the inline script in index.html (before first paint) to avoid a flash.
 * This module wires up the toggles, persists the choice and animates the switch.
 */

import { reducedMotion } from './motion';

type Theme = 'dark' | 'light';
const STORAGE_KEY = 'theme';

const root = document.documentElement;
const current = (): Theme => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');


function hasStoredChoice(): boolean {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark';
  } catch {
    return false;
  }
}

function syncControls(theme: Theme): void {
  const next = theme === 'dark' ? 'light' : 'dark';
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-label', `Switch to ${next} theme`);
    btn.setAttribute('aria-pressed', String(theme === 'light'));
    btn.title = `Switch to ${next} theme`;
  });
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f5f2' : '#050505');
}

function apply(theme: Theme, persist: boolean): void {
  root.setAttribute('data-theme', theme);
  syncControls(theme);
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable (private mode) — theme still applies for this visit */
    }
  }
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/** Switch theme with a circular reveal from the toggle (View Transitions API), or a colour cross-fade fallback. */
function switchTheme(origin: HTMLElement): void {
  const next: Theme = current() === 'dark' ? 'light' : 'dark';
  const doc = document as ViewTransitionDoc;

  if (reducedMotion()) {
    apply(next, true);
    return;
  }

  if (typeof doc.startViewTransition === 'function') {
    const r = origin.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = doc.startViewTransition(() => apply(next, true));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => undefined);
    return;
  }

  root.classList.add('theme-anim');
  apply(next, true);
  window.setTimeout(() => root.classList.remove('theme-anim'), 500);
}

export function initTheme(): void {
  syncControls(current());

  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-theme-toggle]');
    if (btn) switchTheme(btn);
  });

  // Follow the OS setting until the visitor makes an explicit choice.
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (mq) => {
    if (!hasStoredChoice()) apply(mq.matches ? 'light' : 'dark', false);
  });
}
