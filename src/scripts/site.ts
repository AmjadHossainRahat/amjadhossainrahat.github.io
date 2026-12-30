const select = document.querySelector<HTMLSelectElement>('.theme select');
if (select) {
  select.value = document.documentElement.dataset.theme ?? 'system';
  select.closest('label')?.removeAttribute('data-pending');
  select.addEventListener('change', () => {
    const { value } = select;
    if (value === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem('portfolio-theme', value);
    } catch {
      // The current page remains usable with storage disabled.
    }
  });
}

const menu = document.querySelector<HTMLDetailsElement>('.mobile-nav');
menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
window.addEventListener('pageshow', () => {
  if (menu) menu.open = false;
});

// A reload can restore the saved scroll position instead of the URL fragment.
if (
  window.location.hash &&
  performance
    .getEntriesByType('navigation')
    .some(
      (entry) =>
        entry instanceof PerformanceNavigationTiming && entry.type === 'reload',
    )
) {
  const fragment = window.location.hash;
  let target: HTMLElement | null = null;
  try {
    target = document.getElementById(decodeURIComponent(fragment.slice(1)));
  } catch {
    // Invalid percent escapes cannot identify a fragment target.
  }
  window.addEventListener(
    'pageshow',
    () => {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!target || window.location.hash !== fragment) return;
          const { top, bottom } = target.getBoundingClientRect();
          const headerBottom =
            document.querySelector('.site-header')?.getBoundingClientRect()
              .bottom ?? 0;
          if (top >= innerHeight || bottom <= headerBottom) {
            target.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        }),
      );
    },
    { once: true },
  );
}

const progress = document.querySelector<HTMLElement>('#progress');
if (progress) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let frame = 0;
  const update = () => {
    frame = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${motion.matches && max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
  };
  const schedule = () => {
    if (frame === 0) frame = requestAnimationFrame(update);
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  motion.addEventListener('change', schedule);
  schedule();
}
