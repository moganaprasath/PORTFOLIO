import { reducedMotion } from './motion';

/** Header state, mobile menu, active-section indicator, project filters & accordion. */

export function initHeader(): void {
  const header = document.getElementById('site-header')!;
  const onScroll = (): void => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function initMobileMenu(): void {
  const toggle = document.getElementById('nav-toggle') as HTMLButtonElement;
  const menu = document.getElementById('mobile-menu')!;
  const header = document.getElementById('site-header')!;
  let closeTimer = 0;

  const setOpen = (open: boolean): void => {
    window.clearTimeout(closeTimer);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    header.classList.toggle('menu-is-open', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      (menu.querySelector('a') as HTMLElement | null)?.focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      closeTimer = window.setTimeout(() => (menu.hidden = true), 400);
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (mq) => {
    if (mq.matches) setOpen(false);
  });
}

/** Highlights the nav link for the section currently in the middle band of the viewport. */
export function initActiveSection(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
  const visible = new Map<HTMLElement, boolean>();

  const indicator = document.getElementById('nav-indicator');
  let activeId = 'home';

  /** Slides the pill behind the active desktop link. */
  const moveIndicator = (): void => {
    const link = document.querySelector<HTMLElement>(`.nav__links [data-nav="${activeId}"]`);
    if (!indicator || !link || !link.offsetParent) return;
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.classList.add('is-ready');
  };

  const setActive = (id: string): void => {
    activeId = id;
    links.forEach((l) => {
      const active = l.dataset.nav === id;
      l.classList.toggle('is-active', active);
      if (active) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
    moveIndicator();
  };

  window.addEventListener('resize', moveIndicator);
  document.fonts?.ready.then(moveIndicator);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target as HTMLElement, e.isIntersecting));
      // Pick the last visible section in document order — matches reading position.
      const current = sections.filter((s) => visible.get(s)).pop();
      if (current?.dataset.section) setActive(current.dataset.section);
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
  setActive('home');
}

export function initProjectArchive(): void {
  const rows = Array.from(document.querySelectorAll<HTMLLIElement>('.row'));

  rows.forEach((row) => {
    const btn = row.querySelector<HTMLButtonElement>('.row__toggle')!;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      row.classList.toggle('is-open', open);
    });
  });

  const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('.filter'));
  const status = document.getElementById('filter-status');
  const reduce = reducedMotion();
  let swapTimer = 0;

  filters.forEach((f) =>
    f.addEventListener('click', () => {
      const value = f.dataset.filter;
      filters.forEach((x) => x.setAttribute('aria-pressed', String(x === f)));
      window.clearTimeout(swapTimer);

      const matches = (r: HTMLLIElement): boolean => value === 'All' || r.dataset.category === value;
      const count = rows.filter(matches).length;
      if (status) status.textContent = `Showing ${count} project${count === 1 ? '' : 's'}${value === 'All' ? '' : ` in ${value}`}`;

      const swap = (): void => {
        let i = 0;
        rows.forEach((r) => {
          const show = matches(r);
          r.hidden = !show;
          r.classList.remove('is-leaving');
          if (show) {
            r.style.setProperty('--fi', String(i++));
            r.classList.remove('is-entering');
            void r.offsetWidth; // restart the entrance animation
            r.classList.add('is-entering');
          }
        });
      };

      if (reduce) {
        swap();
        return;
      }
      // Fade the outgoing rows first, then swap and stagger the incoming ones.
      rows.forEach((r) => {
        if (!r.hidden && !matches(r)) r.classList.add('is-leaving');
      });
      swapTimer = window.setTimeout(swap, 220);
    }),
  );
}

export function initCopyEmail(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const label = btn.querySelector('.copy-btn__label')!;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy ?? '');
        btn.classList.add('is-done');
        label.textContent = 'Copied';
        window.setTimeout(() => {
          btn.classList.remove('is-done');
          label.textContent = 'Copy';
        }, 2000);
      } catch {
        window.location.href = `mailto:${btn.dataset.copy ?? ''}`;
      }
    });
  });
}
