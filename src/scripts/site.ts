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
