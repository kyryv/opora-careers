// Progressive enhancement only: every page reads and links fine without it.
const mobile = window.matchMedia('(max-width: 767.98px)');

// Mobile menu
const menu = document.querySelector('[data-menu]');
document.querySelector('[data-menu-open]').addEventListener('click', () => menu.showModal());
document.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
window.matchMedia('(min-width: 1280px)').addEventListener('change', (e) => e.matches && menu.close());

// Language switcher: close on outside click or Escape
const switchers = document.querySelectorAll('.lang');
document.addEventListener('click', (e) => switchers.forEach((s) => { if (!s.contains(e.target)) s.open = false; }));
switchers.forEach((s) => s.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !s.open) return;
  e.preventDefault();
  s.open = false;
  s.querySelector('summary').focus();
}));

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
