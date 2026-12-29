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

/* ── Carousels (gallery + reviews) ──────────────────────────────────
   Native scroll-snap track (swipe works without JS) + auto-advance.
   Pauses on hover, keyboard focus, an expanded review, hidden tab, or off-screen.
   Pause/Play button for WCAG 2.2.2; reduced motion starts paused. */
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
  const dotsWrap = root.querySelector<HTMLElement>('[data-dots]')!;
  const playBtn = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const interval = Number(root.dataset.interval) || 6000;
  if (slides.length < 2) { root.querySelector('[data-prev]')?.closest('div')?.setAttribute('hidden', ''); return; }

  let index = 0;
  let userPaused = reduceMotion.matches;
  const holds = new Set<string>();
  let timer: number | undefined;

  // Whole slides that fit; a slide peeking in at the edge doesn't count.
  const visible = () => {
    const cs = getComputedStyle(track);
    const gap = parseFloat(cs.columnGap) || 0;
    const inner = track.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    return Math.max(1, Math.floor((inner + gap + 2) / (slides[0].offsetWidth + gap)));
  };
  const maxIndex = () => Math.max(0, slides.length - visible());

  const renderDots = () => {
    const count = maxIndex() + 1;
    if (dotsWrap.children.length !== count) {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'rv-dot';
        b.setAttribute('aria-label', `Show ${root.dataset.item || 'review'} ${i + 1}`);
        b.addEventListener('click', () => { go(i); restart(); });
        dotsWrap.appendChild(b);
      }
    }
    [...dotsWrap.children].forEach((d, i) => {
      // Re-trigger the progress fill animation on the active dot.
      d.removeAttribute('aria-current');
      if (i === index) { void (d as HTMLElement).offsetWidth; d.setAttribute('aria-current', 'true'); }
    });
  };

  const go = (i: number) => {
    const max = maxIndex();
    index = i > max ? 0 : i < 0 ? max : i;
    track.scrollTo({ left: slides[index].offsetLeft - slides[0].offsetLeft });
    renderDots();
  };

  const playing = () => !userPaused && holds.size === 0;
  const sync = () => {
    clearInterval(timer);
    root.classList.toggle('is-playing', playing());
    track.setAttribute('aria-live', playing() ? 'off' : 'polite');
    if (playing()) timer = window.setInterval(() => go(index + 1), interval);
  };
  const restart = () => { renderDots(); sync(); };
  const hold = (k: string, on: boolean) => { on ? holds.add(k) : holds.delete(k); sync(); if (!on) renderDots(); };

  const setPaused = (p: boolean) => {
    userPaused = p;
    playBtn.setAttribute('aria-label', p ? 'Play automatic scrolling' : 'Pause automatic scrolling');
    playBtn.querySelector('[data-icon-pause]')!.toggleAttribute('hidden', p);
    playBtn.querySelector('[data-icon-play]')!.toggleAttribute('hidden', !p);
    restart();
  };

  playBtn.addEventListener('click', () => setPaused(!userPaused));
  root.querySelector('[data-prev]')!.addEventListener('click', () => { go(index - 1); restart(); });
  root.querySelector('[data-next]')!.addEventListener('click', () => { go(index + 1); restart(); });

  root.addEventListener('mouseenter', () => hold('hover', true));
  root.addEventListener('mouseleave', () => hold('hover', false));
  // Keyboard focus pauses (WCAG 2.2.2); a mouse click inside shouldn't stop it indefinitely.
  root.addEventListener('focusin', (e) => { if ((e.target as HTMLElement).matches(':focus-visible')) hold('focus', true); });
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget as Node)) hold('focus', false); });
  let touchEnd: number | undefined;
  track.addEventListener('pointerdown', () => { clearTimeout(touchEnd); hold('touch', true); });
  // A native swipe ends in pointercancel, not pointerup, so listen for both.
  const release = () => { clearTimeout(touchEnd); touchEnd = window.setTimeout(() => hold('touch', false), interval); };
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
  document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));
  root.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest('[data-review-toggle]');
    if (t) setTimeout(() => hold('expanded', !!root.querySelector('[data-review-toggle][aria-expanded="true"]')));
  });

  // Keep index in sync with manual swipes / scrolls.
  let scrollEnd: number | undefined;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollEnd);
    scrollEnd = window.setTimeout(() => {
      const x = track.scrollLeft;
      let nearest = 0;
      slides.forEach((s, i) => { if (Math.abs(s.offsetLeft - slides[0].offsetLeft - x) < Math.abs(slides[nearest].offsetLeft - slides[0].offsetLeft - x)) nearest = i; });
      const i = Math.min(nearest, maxIndex());
      if (i !== index) { index = i; restart(); }
    }, 120);
  }, { passive: true });

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  });

  new IntersectionObserver(([e]) => hold('offscreen', !e.isIntersecting), { threshold: 0.25 }).observe(root);
  window.addEventListener('resize', () => { index = Math.min(index, maxIndex()); renderDots(); });

  setPaused(userPaused);
});
