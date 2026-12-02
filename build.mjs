// Static site generator. No dependencies: `node build.mjs` writes ./dist
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as c from './src/content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const { site } = c;

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const pad = (n) => String(n).padStart(2, '0');

const icon = {
  linkedin: '<span class="icon-in" aria-hidden="true">in</span>',
  mail: '<svg class="icon-mail" width="22" height="17" viewBox="0 0 22 17" fill="none" aria-hidden="true"><path d="M21 1V16H1V1H21ZM1 1L11 10L21 1" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/></svg>',
  arrow: '<svg class="icon-arrow" width="8" height="7" viewBox="0 0 8 7" aria-hidden="true"><path d="M3.232 6.912 5.376 3.44 3.232 0h1.76l2.304 3.44-2.304 3.472h-1.76ZM0 4.176V2.72h5.76v1.456H0Z" fill="currentColor"/></svg>',
  chevron: '<svg class="icon-chevron" width="5" height="5" viewBox="0 0 5 5" aria-hidden="true"><path d="M2.086 4.158 0 0h4.158L2.086 4.158Z" fill="currentColor"/></svg>',
  close: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.08 15.36 0 14.28l6.56-6.6L0 1.08 1.08 0l6.56 6.6L14.16 0l1.08 1.08-6.56 6.6 6.56 6.6-1.08 1.08-6.52-6.56-6.56 6.56Z" fill="currentColor"/></svg>',
  bookmark: '<svg class="bookmark" width="17" height="24" viewBox="0 0 17 24" aria-hidden="true"><path d="M.5.5h16v22l-8-6-8 6V.5Z" fill="#20006E" stroke="#000"/></svg>',
};

const ext = 'target="_blank" rel="noopener"';
const btnLinkedIn = (label = 'Message me on LinkedIn', cls = '') =>
  `<a class="btn btn-primary ${cls}" href="${site.linkedin}" ${ext}>${icon.linkedin}<span>${label}</span></a>`;
const btnEmail = (cls = '') =>
  `<a class="btn btn-secondary ${cls}" href="mailto:${site.email}">${icon.mail}<span>Write me an email</span></a>`;
const ctaButtons = `<div class="buttons">${btnLinkedIn()}${btnEmail()}</div>`;
const more = (href, label) => `<a class="more" href="${href}"><span>${label}</span>${icon.arrow}</a>`;
const wordmark = '<span class="wordmark">Diana <b>Harnyk</b></span>';

const section = (bg, inner, cls = '') => `<section class="section bg-${bg} ${cls}"><div class="wrap">${inner}</div></section>`;
const column = (inner, cls = '') => `<div class="column ${cls}">${inner}</div>`;
const hero = (inner, cls = '') => `<section class="section page-hero bg-beige-100 ${cls}" data-hero><div class="wrap">${column(inner)}</div></section>`;
const cta = (bg, heading) => section(bg, column(`<h2 class="h2">${rich(heading)}</h2>${ctaButtons}`));

const bullets = (items, cls = '') =>
  `<ul class="bullets ${cls}">${items.map((t) => `<li>${icon.bookmark}<span>${esc(t)}</span></li>`).join('')}</ul>`;

const numbered = (items) =>
  `<ol class="numbered">${items.map(([t, d], i) => `<li><span class="marker" aria-hidden="true">${icon.bookmark}<span class="h2">${pad(i + 1)}</span></span><div><h3 class="h4">${esc(t)}</h3><p class="lead">${esc(d)}</p></div></li>`).join('')}</ol>`;

const answer = (text, base) => esc(text)
  .replace(site.email, `<a href="mailto:${site.email}">${site.email}</a>`)
  .replace('See the privacy notice', `See the <a href="${base}en/privacy/">privacy notice</a>`);
const faqList = (items, base, isOpen) =>
  `<div class="faq">${items.map(([q, a], i) => `<details${isOpen(i) ? ' open' : ''}><summary><h3 class="h4">${esc(q)}</h3><span class="faq-icon" aria-hidden="true"></span></summary><p class="body">${answer(a, base)}</p></details>`).join('')}</div>`;

const reviewCard = (r, featured) => `<figure class="review${featured ? ' review-featured' : ''}">
<blockquote class="${featured ? 'h3' : 'lead'}">“${esc(r.quote)}”</blockquote>
<figcaption><span class="h4">${esc(r.name)}</span>${r.role ? `<span class="small muted">${esc(r.role)}</span>` : ''}<span class="review-meta small muted">${r.date ? `<span>${esc(r.date)}</span>` : ''}${r.sourceUrl ? `<a href="${esc(r.sourceUrl)}" ${ext}>${esc(r.source || 'Source')}</a>` : ''}</span></figcaption></figure>`;
const reviewsEmpty = `<div class="review review-featured"><p class="lead">${esc(c.reviewsEmpty)}</p></div>`;

const rows = (items, base) => `<dl class="rows">${items.filter(([, v]) => v).map(([k, v]) => {
  let value = esc(v);
  if (v === 'privacy') value = more(`${base}en/privacy/`, 'Privacy notice');
  if (v === site.email) value = `<a href="mailto:${v}">${v}</a>`;
  return `<div><dt class="label">${esc(k)}</dt><dd class="body">${value}</dd></div>`;
}).join('')}</dl>`;

/* ---------- shared chrome ---------- */
// Only the English copy exists so far; Czech and Ukrainian are listed but inactive.
const switcher = (cls = '') => `<details class="lang ${cls}"><summary class="lang-codes" aria-label="Language: English"><span>CS · <b>EN</b> · UK</span>${icon.chevron}</summary>
<ul><li><span class="lang-off" lang="cs">Čeština<small lang="en">soon</small></span></li><li><span class="lang-on" aria-current="true">English</span></li><li><span class="lang-off" lang="uk">Українська<small lang="en">soon</small></span></li></ul></details>`;

const navLinks = (base, slug) => c.nav.map(([s, label]) =>
  `<a href="${base}en/${s}/"${s === slug ? ' aria-current="page"' : ''}>${label}</a>`).join('');

const header = (base, slug) => `<a class="skip" href="#main">Skip to content</a>
<header class="header"><div class="wrap">
<a class="logo" href="${base}en/" aria-label="Diana Harnyk – home">${wordmark}</a>
<nav class="nav" aria-label="Main">${navLinks(base, slug)}</nav>
<div class="actions">${switcher()}${btnLinkedIn(undefined, 'btn-m header-cta')}
<button class="burger" type="button" aria-label="Open menu" aria-haspopup="dialog" data-menu-open><span></span><span></span><span></span></button></div>
</div></header>
<dialog class="sheet" aria-label="Menu" data-menu>
<div class="sheet-top"><a class="logo" href="${base}en/" aria-label="Diana Harnyk – home">${wordmark}</a><button class="sheet-close" type="button" aria-label="Close menu" data-menu-close>${icon.close}</button></div>
<nav class="sheet-nav" aria-label="Menu">${navLinks(base, slug)}</nav>
<div class="sheet-cta">${btnLinkedIn(undefined, 'btn-m')}${btnEmail('btn-m')}</div>
<div class="sheet-lang"><span class="label">Language</span>${switcher('lang-up')}</div>
</dialog>`;

const footer = (base, slug) => `<footer class="footer"><div class="wrap">
<div class="footer-top">
<div class="footer-brand"><a class="logo" href="${base}en/" aria-label="Diana Harnyk – home">${wordmark}</a><p class="small muted">${site.tagline}</p></div>
<nav class="footer-nav" aria-label="Footer"><span class="label">Pages</span>${navLinks(base, slug)}</nav>
<div class="footer-contacts"><span class="label">Contact</span><a href="${site.linkedin}" ${ext}>LinkedIn: ${site.linkedinLabel}</a><a href="mailto:${site.email}">${site.email}</a></div>
<div class="footer-lang"><span class="label">Language</span>${switcher()}</div>
</div>
<div class="footer-legal small"><p>${site.fullName}, IČO ${site.ico}, ${site.address}.</p>
<p class="footer-links"><a href="${base}en/legal/">Legal / Imprint</a><a href="${base}en/privacy/">Privacy notice</a><span class="muted">© ${site.year} ${site.name}</span></p></div>
</div></footer>`;

const sticky = `<div class="sticky" data-sticky>${btnLinkedIn(undefined, 'btn-m')}<a class="sticky-mail" href="mailto:${site.email}" aria-label="Write me an email">${icon.mail}</a></div>`;

const person = {
  '@type': 'Person',
  '@id': `${site.url}/#diana`,
  name: site.name,
  jobTitle: 'Job-search consultant',
  url: `${site.url}/en/about/`,
  image: `${site.url}/assets/img/diana-color.webp`,
  knowsLanguage: ['cs', 'en', 'uk'],
  sameAs: [site.linkedin],
};

const page = ({ slug, title, description, body, schema, hasSticky = true }) => {
  const base = slug ? '../../' : '../';
  const url = `${site.url}/en/${slug ? `${slug}/` : ''}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta name="theme-color" content="#e9e4de">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/montserrat-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/styles.css">
<script src="${base}assets/main.js" defer></script>
${schema ? `<script type="application/ld+json">${json({ '@context': 'https://schema.org', ...schema })}</script>` : ''}
</head>
<body${hasSticky ? ' class="has-sticky"' : ''}>
${header(base, slug)}
<main id="main">
${body(base)}
</main>
${footer(base, slug)}
${hasSticky ? sticky : ''}
</body>
</html>
`;
};

/* ---------- pages ---------- */
const [featured, ...otherReviews] = c.reviews;
const hasStory = c.about.story.length > 0;

const pages = [
  {
    slug: '', ...c.home,
    schema: { '@type': 'WebSite', name: site.name, url: `${site.url}/en/`, inLanguage: 'en', about: person },
    body: (base) => [
      `<section class="section home-hero bg-beige-100" data-hero><div class="wrap">
<div class="home-hero-text"><h1 class="display">Diana <b>Harnyk</b></h1><p class="h3">${site.tagline}</p><p class="lead">${esc(c.home.lead)}</p>${ctaButtons}</div>
<div class="home-hero-visual"><img class="halftone" src="${base}assets/img/halftone.webp" width="168" height="108" alt=""><img class="portrait" src="${base}assets/img/diana-grayscale.webp" width="972" height="972" alt="Portrait of Diana Harnyk" fetchpriority="high"></div>
</div></section>`,
      section('beige-50', `<p class="bubble bubble-l tail-bl">${rich(c.home.statement)}</p>`, 'center'),
      section('beige-100', column(`<h2 class="h2">What I <b>do</b></h2>${numbered(c.home.steps)}${more(`${base}en/what-i-do/`, 'What I do in detail')}`)),
      section('beige-50', column(`<h2 class="h2">One package: <b>12,300 CZK</b>, final price.</h2>${bullets(c.home.package)}<p class="lead">Not sure yet? Ask me about a 2-week test period.</p><div class="package-actions">${btnLinkedIn('Ask about the test period', 'btn-m')}${more(`${base}en/pricing/`, 'See pricing details')}</div>`)),
      section('beige-100', `<div class="reviews-block"><h2 class="h2">What <b>my clients</b> say</h2><div class="reviews">${featured ? reviewCard(featured, true) + otherReviews.slice(0, 2).map((r) => reviewCard(r)).join('') : reviewsEmpty}</div>${featured ? more(`${base}en/reviews/`, 'All reviews') : ''}</div>`),
      section('beige-50', column(`<h2 class="h2">About <b>me</b></h2><p class="lead">${esc([c.home.about, c.home.aboutBackground].filter(Boolean).join(' '))}</p>${more(`${base}en/about/`, 'More about me')}`)),
      section('beige-100', column(`<h2 class="h2">Questions</h2>${faqList(c.home.faq, base, (i) => i === 0)}${more(`${base}en/faq/`, 'All questions')}`)),
      cta('white', 'Write to me. *Tell me what job you want.*'),
    ].join('\n'),
  },
  {
    slug: 'what-i-do', ...c.whatIDo,
    body: () => [
      hero(`<h1 class="h1">What I <b>do</b></h1><p class="lead">${esc(c.whatIDo.lead)}</p>`),
      ...c.whatIDo.steps.map((s, i) => section(i % 2 ? 'beige-50' : 'white', column(
        `<div class="step-head"><span class="display" aria-hidden="true">${pad(i + 1)}</span><h2 class="h2">${esc(s.title)}</h2></div>${[['What I do', s.do], ['What you give me', s.give], ['What you get', s.get]].filter(([, v]) => v).map(([k, v]) => `<h3 class="label">${k}</h3>${bullets([v])}`).join('')}`, 'gap-24'))),
      section('beige-100', `<p class="bubble bubble-l tail-br">${rich(c.whatIDo.quote)}</p>`, 'center'),
      section('beige-50', column(`<h2 class="h2">What happens <b>when</b></h2><ol class="timeline">${c.whatIDo.timeline.map(([k, t, d]) => `<li><span class="label">${k}</span><h3 class="h4">${t}</h3><p class="lead">${d}</p></li>`).join('')}</ol>`)),
      section('beige-100', column(`<div class="limits"><h2 class="h3">What I do not do</h2>${bullets(c.whatIDo.limits)}</div>`)),
      cta('white', 'Questions about your case? *Write to me.*'),
    ].join('\n'),
  },
  {
    slug: 'pricing', ...c.pricing,
    schema: { '@type': 'Service', name: 'Job-search package', provider: person, areaServed: 'CZ', offers: { '@type': 'Offer', price: '12300', priceCurrency: 'CZK' } },
    body: (base) => [
      hero('<h1 class="h1">One package. <b>One price.</b></h1>'),
      section('beige-100', `<div class="price-card"><h2 class="h4">Job-search package</h2><div><p class="h1"><b>12,300 CZK</b></p><p class="small muted">Final price.</p></div><hr>${bullets(c.pricing.includes, 'bullets-s')}<p class="small muted">No other packages.</p>${c.pricing.whenYouPay ? `<p class="small muted">${esc(c.pricing.whenYouPay)}</p>` : ''}${btnLinkedIn(undefined, 'btn-l btn-block')}</div>`, 'flush-top'),
      section('indigo-100', column(`<h2 class="h2">Want to <b>try first?</b></h2><p class="lead">${esc(c.pricing.test)}</p>${btnLinkedIn('Ask about the test period', 'btn-m')}`, 'gap-24')),
      section('beige-100', column(`<h2 class="h2">How to <b>start</b></h2>${numbered(c.pricing.start)}`)),
      section('beige-50', column(`<h2 class="h2">Questions about <b>the price</b></h2>${faqList(c.pricing.faq, base, () => true)}`, 'gap-24')),
      cta('white', 'Ready to start? *Write to me.*'),
    ].join('\n'),
  },
  {
    slug: 'about', ...c.about,
    schema: { '@type': 'ProfilePage', url: `${site.url}/en/about/`, mainEntity: person },
    body: (base) => {
      // Neighbouring sections never share a colour, with or without the story.
      const [a, b] = hasStory ? ['beige-100', 'beige-50'] : ['beige-50', 'beige-100'];
      return [
        `<section class="section about-hero bg-beige-100" data-hero><div class="wrap"><div class="about-hero-text"><h1 class="h1">Diana <b>Harnyk</b></h1><p class="h3">${site.tagline}</p></div><img class="portrait" src="${base}assets/img/diana-color.webp" width="972" height="972" alt="Portrait of Diana Harnyk" fetchpriority="high"></div></section>`,
        hasStory ? section('beige-50', column(`<h2 class="h2">My <b>story</b></h2>${c.about.story.map((p) => `<p class="lead">${esc(p)}</p>`).join('')}`, 'gap-24')) : '',
        section(a, column(`<h2 class="h2">My <b>principles</b></h2>${c.about.principles.map((p, i) => `<p class="bubble bubble-s lead ${i % 2 ? 'bubble-white tail-br' : 'tail-bl'}">${esc(p)}</p>`).join('')}`, 'gap-24')),
        section(b, column(`<div class="facts"><h2 class="label">Facts</h2><dl>${c.about.facts.map(([k, v]) => `<div><dt class="label">${k}</dt><dd class="lead">${esc(v)}</dd></div>`).join('')}<div><dt class="label">LinkedIn</dt><dd class="lead"><a href="${site.linkedin}" ${ext}>${site.linkedinLabel}</a></dd></div></dl></div>`)),
        section(a, column(`<h2 class="h3 indigo">Follow my posts on <b>LinkedIn.</b></h2>${btnLinkedIn('Open my LinkedIn profile')}`, 'gap-24')),
        cta('white', 'Let’s look at *your case.*'),
      ].join('\n');
    },
  },
  {
    slug: 'reviews', ...c.reviewsPage,
    body: () => [
      hero('<h1 class="h1">What <b>my clients</b> say</h1>'),
      section('beige-100', `<div class="reviews">${featured ? reviewCard(featured, true) : reviewsEmpty}</div>`, 'flush-top'),
      otherReviews.length ? section('white', `<div class="reviews">${otherReviews.map((r) => reviewCard(r)).join('')}</div>`) : '',
      cta(otherReviews.length ? 'beige-100' : 'white', 'Want to talk about your case? *Write to me.*'),
    ].join('\n'),
  },
  {
    slug: 'faq', ...c.faqPage,
    schema: { '@type': 'FAQPage', mainEntity: c.faqPage.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    body: (base) => [
      hero(`<h1 class="h1">Questions and <b>answers</b></h1><p class="lead">${esc(c.faqPage.lead)}</p>`, 'gap-24'),
      `<div data-collapse-on-mobile>${section('white', column(faqList(c.faqPage.items.slice(0, 6), base, () => true)), 'flush-bottom')}${section('beige-50', column(faqList(c.faqPage.items.slice(6), base, () => true)), 'flush-top')}</div>`,
      cta('beige-100', 'Still have a question? *Write to me.*'),
    ].join('\n'),
  },
  {
    slug: 'contact', ...c.contact,
    body: () => [
      hero(`<h1 class="h1"><b>Write to me.</b></h1><p class="lead">${esc(c.contact.lead)}</p>`, 'gap-24 contact-hero'),
      section('beige-100', column(`${btnLinkedIn(undefined, 'btn-xl btn-block')}${more(`mailto:${site.email}`, site.email)}`, 'gap-16'), 'flush-top'),
      section('beige-50', column(`<h2 class="h3 indigo">What to send</h2><p class="lead">${esc(c.contact.send)}</p>`, 'gap-16')),
      section('beige-100', column(`<h2 class="label">Business details</h2><p class="small">${site.fullName} · IČO ${site.ico} · ${site.address}</p>`, 'gap-8')),
    ].join('\n'),
  },
  {
    slug: 'legal', ...c.legal, hasSticky: false,
    body: (base) => section('white', column(`<h1 class="h1">Legal information</h1>${rows(c.legal.rows, base)}`, 'gap-24')),
  },
  {
    slug: 'privacy', ...c.privacy, hasSticky: false,
    body: (base) => section('white', column(`<h1 class="h1">Privacy notice</h1><p class="lead">${esc(c.privacy.lead)}</p>${rows(c.privacy.rows, base)}`, 'gap-24')),
  },
];

/* ---------- write ---------- */
const write = async (path, text) => {
  const file = join(dist, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, text);
};

await rm(dist, { recursive: true, force: true });
await cp(join(root, 'src/assets'), join(dist, 'assets'), { recursive: true });
for (const p of pages) await write(`en/${p.slug ? `${p.slug}/` : ''}index.html`, page(p));

// The root is reserved for the Czech version; until it exists, go to English.
await write('index.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.home.title)}</title><meta name="description" content="${esc(c.home.description)}">
<link rel="canonical" href="${site.url}/en/"><meta http-equiv="refresh" content="0; url=en/">
</head><body><p><a href="en/">Diana Harnyk – continue to the website</a></p></body></html>
`);

// 404 pages can be served at any depth, so every link must be absolute.
const notFound = page({
  slug: '', title: 'Page not found – Diana Harnyk', description: 'This page does not exist.', hasSticky: false,
  body: () => hero(`<h1 class="h1">Page <b>not found</b></h1>${more('../en/', 'Go to the home page')}`),
}).replace(/(href|src)="\.\.\//g, `$1="${site.url}/`).replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');
await write('404.html', notFound);

await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `<url><loc>${site.url}/en/${p.slug ? `${p.slug}/` : ''}</loc></url>`).join('\n')}
</urlset>
`);
await write('.nojekyll', '');
console.log(`Built ${pages.length} pages into dist/`);
