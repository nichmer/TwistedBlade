// Hero intro — the headline starts huge and centered on screen, then
// shrinks and slides into its real spot (a FLIP: measure the final
// position, start the element transformed away from it, animate back).
(function heroIntro() {
  const h1 = document.querySelector('.hero-text h1');
  if (!h1) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const rect = h1.getBoundingClientRect();
  const finalCenterX = rect.left + rect.width / 2;
  const finalCenterY = rect.top + rect.height / 2;
  const startCenterX = window.innerWidth / 2;
  const startCenterY = window.innerHeight / 2;
  const dx = startCenterX - finalCenterX;
  const dy = startCenterY - finalCenterY;
  const scale = 2.3;

  h1.style.transformOrigin = 'center center';
  h1.style.willChange = 'transform';
  h1.style.position = 'relative';
  h1.style.zIndex = '20';
  h1.style.transition = 'none';
  h1.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;

  // Force a reflow so the starting transform paints before we animate away from it.
  void h1.offsetHeight;

  requestAnimationFrame(() => {
    h1.style.transition = 'transform 1.5s cubic-bezier(.19, 1, .22, 1)';
    h1.style.transform = 'translate(0, 0) scale(1)';
  });

  h1.addEventListener('transitionend', function onDone() {
    h1.style.transition = '';
    h1.style.willChange = '';
    h1.style.zIndex = '';
    h1.style.transform = '';
    h1.style.transformOrigin = '';
    h1.style.position = '';
    h1.removeEventListener('transitionend', onDone);
  });
})();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const mobileNav = document.getElementById('mobile-nav');

if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.hidden = isOpen;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// Demo form handling — this template has no backend wired up yet.
// Replace this with a real submit handler (fetch to your API, Formspree, etc).
function handleDemoSubmit(form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    window.setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Thanks! We’ll be in touch shortly.';

      window.setTimeout(() => {
        submitBtn.textContent = originalLabel;
        form.reset();
      }, 2400);
    }, 700);
  });
}

document.querySelectorAll('.hero-form, .contact-form').forEach(handleDemoSubmit);
