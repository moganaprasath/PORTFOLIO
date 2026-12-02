/**
 * Motion preference switch.
 *
 * false (current): every visitor gets the full animated experience, even if their
 *                  operating system asks websites to reduce motion.
 * true:            visitors with "reduce motion" / Windows "Animation effects: off"
 *                  get a calm version (no loader, parallax, cursor or reveals; content shows instantly).
 */
export const RESPECT_REDUCED_MOTION = false;

export const reducedMotion = (): boolean =>
  RESPECT_REDUCED_MOTION && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (RESPECT_REDUCED_MOTION) document.documentElement.classList.add('rm-respect');
