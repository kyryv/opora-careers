// Progressive enhancement only: every page reads and links fine without it.
const mobile = window.matchMedia('(max-width: 767.98px)');

// Mobile menu
const menu = document.querySelector('[data-menu]');
document.querySelector('[data-menu-open]').addEventListener('click', () => menu.showModal());
document.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
window.matchMedia('(min-width: 1280px)').addEventListener('change', (e) => e.matches && menu.close());

// FAQ page: all answers open on desktop, only the first one on mobile
const faq = document.querySelector('[data-collapse-on-mobile]');
if (faq && mobile.matches) {
  faq.querySelectorAll('details').forEach((d, i) => { d.open = i === 0; });
}

// Sticky contact bar appears after the hero
const sticky = document.querySelector('[data-sticky]');
const hero = document.querySelector('[data-hero]');
if (sticky && hero) {
  new IntersectionObserver(([entry]) => sticky.classList.toggle('is-visible', !entry.isIntersecting)).observe(hero);
}

// Messages and lists appear as they scroll into view. Only content that is still
// below the screen is hidden, so nothing disappears while someone is reading it.
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const step = { bubble: 250, drop: 140, unfold: 350 };
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      target.style.transitionDelay = `${i * step[target.dataset.reveal]}ms`;
      target.classList.remove('is-waiting');
      observer.unobserve(target);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('is-waiting');
    observer.observe(el);
  });
}
