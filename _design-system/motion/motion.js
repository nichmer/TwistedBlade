/* ═══════════════════════════════════════════════════════════════════════
   WWD MOTION SYSTEM · motion.js · v1.0
   Progressive enhancement only — the page is complete without it.
   ~2 KB min. No dependencies. ES module.

   Usage:
     <script>document.documentElement.classList.add('js')</script>   ← in <head>, before CSS paints
     <script type="module">
       import { initMotion } from '/motion/motion.js';
       initMotion();                      // or initMotion({ headerThreshold: 40 })
     </script>

   Each init* function is also exported, so you can import only what a page uses.
   Full docs: ../MOTION-SYSTEM.md
   ═══════════════════════════════════════════════════════════════════════ */

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Header gets `.is-scrolled` once the page has moved past `threshold` px. rAF-throttled. */
export function initHeader({ selector = '[data-m-header]', threshold = 24 } = {}) {
  const header = document.querySelector(selector);
  if (!header) return null;
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > threshold || header.hasAttribute('data-force-solid'));
    ticking = false;
  };
  update();
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  return { update };
}

/**
 * Mobile menu: aria-expanded + label swap, inert when closed, focus first link on open,
 * Escape closes and returns focus, link tap closes (no focus return so anchor scroll wins),
 * auto-close when the desktop breakpoint is crossed, body scroll lock.
 */
export function initMenu({
  button = '[data-m-menu-btn]',
  menu = '[data-m-menu]',
  header = '[data-m-header]',
  desktopQuery = '(min-width: 1024px)',
  labels = ['Open menu', 'Close menu'],
} = {}) {
  const btn = document.querySelector(button);
  const panel = document.querySelector(menu);
  const head = document.querySelector(header);
  if (!btn || !panel) return null;

  panel.inert = true;
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const set = (open, returnFocus = true) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', labels[open ? 1 : 0]);
    panel.classList.toggle('is-open', open);
    panel.inert = !open;
    document.body.classList.toggle('m-locked', open);
    if (head) open ? head.setAttribute('data-force-solid', '') : head.removeAttribute('data-force-solid');
    head?.classList.toggle('is-scrolled', open || window.scrollY > 24);
    if (open) panel.querySelector('a, button')?.focus({ preventScroll: true });
    else if (returnFocus) btn.focus({ preventScroll: true });
  };

  btn.addEventListener('click', () => set(!isOpen()));
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false, false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) set(false); });
  window.matchMedia(desktopQuery).addEventListener('change', (e) => { if (e.matches && isOpen()) set(false, false); });
  return { open: () => set(true), close: () => set(false) };
}

/** Adds `.is-in` once to [data-reveal] / [data-reveal-parent] when they enter the viewport. */
export function initReveal({
  selector = '[data-reveal], [data-reveal-parent]',
  rootMargin = '0px 0px -10% 0px',
  threshold = 0.12,
} = {}) {
  const els = document.querySelectorAll(selector);
  if (reduced() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return null;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }
  }, { rootMargin, threshold });
  els.forEach((el) => io.observe(el));
  return io;
}

/** Auto-number children of [data-stagger] with --i so you don't write inline styles. */
export function initStagger({ selector = '[data-stagger]' } = {}) {
  document.querySelectorAll(selector).forEach((group) => {
    const step = Number(group.getAttribute('data-stagger')) || 1;
    [...group.children].forEach((child, n) => {
      if (!child.style.getPropertyValue('--i')) child.style.setProperty('--i', String(n * step));
    });
  });
}

/** Scroll-spy: sets aria-current="true" on the nav link whose section crosses the viewport middle. */
export function initScrollSpy({ links = '[data-m-nav]', rootMargin = '-45% 0px -50% 0px' } = {}) {
  const anchors = document.querySelectorAll(links);
  if (!anchors.length || !('IntersectionObserver' in window)) return null;
  const map = new Map();
  anchors.forEach((a) => {
    const target = a.hash && document.querySelector(a.hash);
    if (target) map.set(target, [...(map.get(target) || []), a]);
  });
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      anchors.forEach((l) => l.removeAttribute('aria-current'));
      (map.get(e.target) || []).forEach((l) => l.setAttribute('aria-current', 'true'));
    }
  }, { rootMargin });
  map.forEach((_, section) => spy.observe(section));
  return spy;
}

/**
 * Read more / read less. Markup:
 *   <div class="m-expand" id="x" style="max-height: 9.6em">…</div>
 *   <button aria-expanded="false" aria-controls="x" data-m-expand>Read More</button>
 */
export function initExpand({ selector = '[data-m-expand]', labels = ['Read More', 'Read Less'] } = {}) {
  document.querySelectorAll(selector).forEach((toggle) => {
    const body = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!body) return;
    const collapsed = body.style.maxHeight;
    // Hide the control when the text already fits.
    if (body.scrollHeight <= body.clientHeight + 2) {
      toggle.hidden = true;
      body.classList.add('is-open');
      return;
    }
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = labels[open ? 1 : 0];
      body.classList.toggle('is-open', open);
      body.style.maxHeight = open ? body.scrollHeight + 'px' : collapsed;
    });
  });
}

/** Everything, with per-feature options: initMotion({ menu: { desktopQuery: '(min-width: 900px)' } }) */
export function initMotion(opts = {}) {
  document.documentElement.classList.add('js');
  initStagger(opts.stagger);
  return {
    header: initHeader(opts.header),
    menu: initMenu(opts.menu),
    reveal: initReveal(opts.reveal),
    spy: initScrollSpy(opts.spy),
    expand: initExpand(opts.expand),
  };
}
