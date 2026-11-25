/* Twisted Blade — tiny progressive-enhancement layer. Everything works without it. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ── Sticky header surface ─────────────────────────── */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    ticking = false;
  };
  update();
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
}

/* ── Mobile menu ───────────────────────────────────── */
const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (btn && menu) {
  const setOpen = (open: boolean, returnFocus = true) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    menu.inert = !open;
    document.body.classList.toggle('menu-open', open);
    header?.classList.toggle('is-scrolled', open || window.scrollY > 24);
    if (open) menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    else if (returnFocus) btn.focus({ preventScroll: true });
  };
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  btn.addEventListener('click', () => setOpen(!isOpen()));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false, false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) setOpen(false); });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches && isOpen()) setOpen(false, false); });
}

/* ── Scroll reveals (once) ─────────────────────────── */
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-parent]');
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

/* ── Active nav link ───────────────────────────────── */
const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
if (navLinks.length && 'IntersectionObserver' in window) {
  const map = new Map<Element, HTMLAnchorElement>();
  navLinks.forEach((a) => { const s = document.querySelector(a.hash); if (s) map.set(s, a); });
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = map.get(e.target);
      if (link && e.isIntersecting) {
        navLinks.forEach((l) => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      }
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, s) => spy.observe(s));
}

/* ── Review Read More / Read Less ──────────────────── */
document.querySelectorAll<HTMLButtonElement>('[data-review-toggle]').forEach((toggle) => {
  const body = document.getElementById(toggle.getAttribute('aria-controls')!);
  if (!body) return;
  const collapsed = body.style.maxHeight;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Read Less' : 'Read More';
    body.classList.toggle('is-open', open);
    body.style.maxHeight = open ? body.scrollHeight + 'px' : collapsed;
  });
});
