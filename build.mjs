// Static site generator. No dependencies: `node build.mjs` writes ./dist
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { paths, reviews, site } from './src/content/site.mjs';
import cs from './src/content/cs.mjs';
import en from './src/content/en.mjs';
import uk from './src/content/uk.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const languages = [cs, en, uk];
const defaultLanguage = cs;

/* ---------- checks ---------- */
// Every language file must have the same fields and the same number of items,
// so that a text added in one language cannot be forgotten in another.
const differences = (a, b, at) => {
  if (Array.isArray(a) !== Array.isArray(b) || typeof a !== typeof b) return [`${at}: different type`];
  if (Array.isArray(a)) {
    if (a.length !== b.length) return [`${at}: ${a.length} items in English, ${b.length} here`];
    return a.flatMap((v, i) => differences(v, b[i], `${at}[${i}]`));
  }
  if (a && typeof a === 'object') {
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap((k) =>
      !(k in a) ? [`${at}.${k}: not in English`] : !(k in b) ? [`${at}.${k}: missing`] : differences(a[k], b[k], `${at}.${k}`));
  }
  return Boolean(a) === Boolean(b) ? [] : [`${at}: ${a ? 'empty here, filled in English' : 'filled here, empty in English'}`];
};
const problems = [cs, uk].flatMap((t) => differences(en, t, t.lang))
  .concat([cs, uk].flatMap((t) => differences(Object.keys(paths.en).sort(), Object.keys(paths[t.lang]).sort(), `paths.${t.lang}`)));
if (problems.length) {
  console.error(`The language files do not match:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const pad = (n) => String(n).padStart(2, '0');
const plain = (s) => s.replace(/\[(.+?)\]\(\w+\)/g, '$1').replace(/\*/g, '');

const icon = {
  linkedin: '<span class="icon-in" aria-hidden="true">in</span>',
  mail: '<svg class="icon-mail" width="22" height="17" viewBox="0 0 22 17" fill="none" aria-hidden="true"><path d="M21 1V16H1V1H21ZM1 1L11 10L21 1" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/></svg>',
  arrow: '<svg class="icon-arrow" width="8" height="7" viewBox="0 0 8 7" aria-hidden="true"><path d="M3.232 6.912 5.376 3.44 3.232 0h1.76l2.304 3.44-2.304 3.472h-1.76ZM0 4.176V2.72h5.76v1.456H0Z" fill="currentColor"/></svg>',
  chevron: '<svg class="icon-chevron" width="5" height="5" viewBox="0 0 5 5" aria-hidden="true"><path d="M2.086 4.158 0 0h4.158L2.086 4.158Z" fill="currentColor"/></svg>',
  close: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.08 15.36 0 14.28l6.56-6.6L0 1.08 1.08 0l6.56 6.6L14.16 0l1.08 1.08-6.56 6.6 6.56 6.6-1.08 1.08-6.52-6.56-6.56 6.56Z" fill="currentColor"/></svg>',
  bookmark: '<svg class="bookmark" width="17" height="24" viewBox="0 0 17 24" aria-hidden="true"><path d="M.5.5h16v22l-8-6-8 6V.5Z" fill="#20006E" stroke="#000"/></svg>',
};

const ext = 'target="_blank" rel="noopener"';
const wordmark = '<span class="wordmark">Diana <b>Harnyk</b></span>';
const more = (href, label) => `<a class="more" href="${href}"><span>${label}</span>${icon.arrow}</a>`;
const section = (bg, inner, cls = '') => `<section class="section bg-${bg} ${cls}"><div class="wrap">${inner}</div></section>`;
const column = (inner, cls = '') => `<div class="column ${cls}">${inner}</div>`;
const hero = (inner, cls = '') => `<section class="section page-hero bg-beige-100 ${cls}" data-hero><div class="wrap">${column(inner)}</div></section>`;

/* ---------- one page in one language ---------- */
// `t` is the language file, `key` the page, `base` the way back to the site root.
const render = (t, key, { base = '../'.repeat(paths[t.lang][key].split('/').length - 1) || './', missing = false } = {}) => {
  const { ui } = t;
  const path = paths[t.lang];
  const to = (k, lang = t.lang) => base + paths[lang][k];
  const address = (k, lang = t.lang) => `${site.url}/${paths[lang][k]}`;

  // Numbers stay with their unit; Czech and Ukrainian one-letter words do not end a line.
  const keep = (s) => {
    const numbers = s.replace(/(\d) (?=\d{2,3}(?!\d)|Kč|CZK|крон)/g, '$1 ');
    return t.lang === 'en' ? numbers : numbers.replace(/(?<![\p{L}\p{N}])(\p{L}) (?=[\p{L}\p{N}])/gu, '$1 ');
  };
  const text = (s) => esc(keep(s))
    .replace(/\*(.+?)\*/g, '<b>$1</b>')
    .replace(/\[(.+?)\]\((\w+)\)/g, (_, label, k) => `<a href="${to(k)}">${label}</a>`)
    .replace(site.email, `<a href="mailto:${site.email}">${site.email}</a>`);

  const btnLinkedIn = (label = ui.message, cls = '') =>
    `<a class="btn btn-primary ${cls}" href="${site.linkedin}" ${ext}>${icon.linkedin}<span>${text(label)}</span></a>`;
  const btnEmail = (cls = '') =>
    `<a class="btn btn-secondary ${cls}" href="mailto:${site.email}">${icon.mail}<span>${text(ui.email)}</span></a>`;
  const ctaButtons = `<div class="buttons">${btnLinkedIn()}${btnEmail()}</div>`;
  const cta = (bg, heading) => section(bg, column(`<h2 class="h2">${text(heading)}</h2>${ctaButtons}`));

  const bullets = (items, cls = '') =>
    `<ul class="bullets ${cls}">${items.map((v) => `<li>${icon.bookmark}<span>${text(v)}</span></li>`).join('')}</ul>`;
  const numbered = (items) =>
    `<ol class="numbered">${items.map(([h, d], i) => `<li><span class="marker" aria-hidden="true">${icon.bookmark}<span class="h2">${pad(i + 1)}</span></span><div><h3 class="h4">${text(h)}</h3><p class="lead">${text(d)}</p></div></li>`).join('')}</ol>`;
  const faqList = (items, isOpen) =>
    `<div class="faq">${items.map(([q, a], i) => `<details${isOpen(i) ? ' open' : ''}><summary><h3 class="h4">${text(q)}</h3><span class="faq-icon" aria-hidden="true"></span></summary><p class="body">${text(a)}</p></details>`).join('')}</div>`;
  const rows = (items) => `<dl class="rows">${items.filter(([, v]) => v).map(([k, v]) => {
    const link = v.match(/^\[(.+?)\]\((\w+)\)$/);
    return `<div><dt class="label">${text(k)}</dt><dd class="body">${link ? more(to(link[2]), text(link[1])) : text(v)}</dd></div>`;
  }).join('')}</dl>`;

  // Reviews are shown exactly as the client wrote them, in every language.
  const reviewCard = (r, isFeatured) => `<figure class="review${isFeatured ? ' review-featured' : ''}">
<blockquote class="${isFeatured ? 'h3' : 'lead'}"${r.lang ? ` lang="${esc(r.lang)}"` : ''}>${t.quotes[0]}${esc(r.quote)}${t.quotes[1]}</blockquote>
<figcaption><span class="h4">${esc(r.name)}</span>${r.role ? `<span class="small muted">${esc(r.role)}</span>` : ''}<span class="review-meta small muted">${r.date ? `<span>${esc(r.date)}</span>` : ''}${r.sourceUrl ? `<a href="${esc(r.sourceUrl)}" ${ext}>${esc(r.source || ui.source)}</a>` : ''}</span></figcaption></figure>`;
  const reviewsEmpty = `<div class="review review-featured"><p class="lead">${text(ui.reviewsEmpty)}</p></div>`;
  const [featured, ...otherReviews] = reviews;

  const person = {
    '@type': 'Person',
    '@id': `${site.url}/#diana`,
    name: site.name,
    jobTitle: t.jobTitle,
    url: address('about'),
    image: `${site.url}/assets/img/diana-color.webp`,
    knowsLanguage: ['cs', 'en', 'uk'],
    sameAs: [site.linkedin],
  };

  /* ----- header and footer ----- */
  const codes = languages.map((l) => (l === t ? `<b>${l.code}</b>` : l.code)).join(' · ');
  const switcher = (cls = '') => `<details class="lang ${cls}"><summary class="lang-codes" aria-label="${esc(`${ui.language}: ${t.languageName}`)}"><span>${codes}</span>${icon.chevron}</summary>
<ul>${languages.map((l) => (l === t
    ? `<li><span class="lang-on" aria-current="true">${l.languageName}</span></li>`
    : `<li><a href="${to(key, l.lang)}" lang="${l.lang}" hreflang="${l.lang}">${l.languageName}</a></li>`)).join('')}</ul></details>`;

  const navLinks = Object.entries(t.nav).map(([k, label]) =>
    `<a href="${to(k)}"${k === key ? ' aria-current="page"' : ''}>${text(label)}</a>`).join('');
  const logo = `<a class="logo" href="${to('home')}" aria-label="${esc(`${site.name} – ${ui.home}`)}">${wordmark}</a>`;

  const header = `<a class="skip" href="#main">${text(ui.skip)}</a>
<header class="header"><div class="wrap">
${logo}
<nav class="nav" aria-label="${esc(ui.mainNav)}">${navLinks}</nav>
<div class="actions">${switcher()}${btnLinkedIn(undefined, 'btn-m header-cta')}
<button class="burger" type="button" aria-label="${esc(ui.openMenu)}" aria-haspopup="dialog" data-menu-open><span></span><span></span><span></span></button></div>
</div></header>
<dialog class="sheet" aria-label="${esc(ui.menu)}" data-menu>
<div class="sheet-top">${logo}<button class="sheet-close" type="button" aria-label="${esc(ui.closeMenu)}" data-menu-close>${icon.close}</button></div>
<nav class="sheet-nav" aria-label="${esc(ui.menu)}">${navLinks}</nav>
<div class="sheet-cta">${btnLinkedIn(undefined, 'btn-m')}${btnEmail('btn-m')}</div>
<div class="sheet-lang"><span class="label">${text(ui.language)}</span>${switcher('lang-up')}</div>
</dialog>`;

  const footer = `<footer class="footer"><div class="wrap">
<div class="footer-top">
<div class="footer-brand">${logo}<p class="small muted">${text(t.tagline)}</p></div>
<nav class="footer-nav" aria-label="${esc(ui.footerNav)}"><span class="label">${text(ui.pages)}</span>${navLinks}</nav>
<div class="footer-contacts"><span class="label">${text(ui.contact)}</span><a href="${site.linkedin}" ${ext}>LinkedIn: ${site.linkedinLabel}</a><a href="mailto:${site.email}">${site.email}</a></div>
<div class="footer-lang"><span class="label">${text(ui.language)}</span>${switcher()}</div>
</div>
<div class="footer-legal small"><p>${keep(`${site.fullName}, IČO ${site.ico}, ${site.address}.`)}</p>
<p class="footer-links"><a href="${to('legal')}">${text(ui.legal)}</a><a href="${to('privacy')}">${text(ui.privacy)}</a><span class="muted">© ${site.year} ${site.name}</span></p></div>
</div></footer>`;

  const sticky = `<div class="sticky" data-sticky>${btnLinkedIn(undefined, 'btn-m')}<a class="sticky-mail" href="mailto:${site.email}" aria-label="${esc(ui.email)}">${icon.mail}</a></div>`;
  const portrait = (file) => `<img class="portrait" src="${base}assets/img/${file}" width="972" height="972" alt="${esc(ui.portrait)}" fetchpriority="high">`;

  /* ----- page contents ----- */
  const contents = {
    home: () => {
      const p = t.home;
      return {
        schema: { '@type': 'WebSite', name: site.name, url: address('home'), inLanguage: t.lang, about: person },
        body: [
          `<section class="section home-hero bg-beige-100" data-hero><div class="wrap">
<div class="home-hero-text"><h1 class="display">Diana <b>Harnyk</b></h1><p class="h3">${text(t.tagline)}</p><p class="lead">${text(p.lead)}</p>${ctaButtons}</div>
<div class="home-hero-visual"><img class="halftone" src="${base}assets/img/halftone.webp" width="168" height="108" alt="">${portrait('diana-grayscale.webp')}</div>
</div></section>`,
          section('beige-50', `<p class="bubble bubble-l tail-bl">${text(p.statement)}</p>`, 'center'),
          section('beige-100', column(`<h2 class="h2">${text(p.stepsHeading)}</h2>${numbered(p.steps)}${more(to('whatIDo'), text(p.stepsLink))}`)),
          section('beige-50', column(`<h2 class="h2">${text(p.packageHeading)}</h2>${bullets(p.package)}<p class="lead">${text(p.packageNote)}</p><div class="package-actions">${btnLinkedIn(ui.askTest, 'btn-m')}${more(to('pricing'), text(p.packageLink))}</div>`)),
          section('beige-100', `<div class="reviews-block"><h2 class="h2">${text(p.reviewsHeading)}</h2><div class="reviews">${featured ? reviewCard(featured, true) + otherReviews.slice(0, 2).map((r) => reviewCard(r)).join('') : reviewsEmpty}</div>${featured ? more(to('reviews'), text(p.reviewsLink)) : ''}</div>`),
          section('beige-50', column(`<h2 class="h2">${text(p.aboutHeading)}</h2><p class="lead">${text([p.about, p.aboutBackground].filter(Boolean).join(' '))}</p>${more(to('about'), text(p.aboutLink))}`)),
          section('beige-100', column(`<h2 class="h2">${text(p.faqHeading)}</h2>${faqList(p.faq, (i) => i === 0)}${more(to('faq'), text(p.faqLink))}`)),
          cta('white', p.cta),
        ],
      };
    },

    whatIDo: () => {
      const p = t.whatIDo;
      return {
        body: [
          hero(`<h1 class="h1">${text(p.heading)}</h1><p class="lead">${text(p.lead)}</p>`),
          ...p.steps.map((s, i) => section(i % 2 ? 'beige-50' : 'white', column(
            `<div class="step-head"><span class="display" aria-hidden="true">${pad(i + 1)}</span><h2 class="h2">${text(s.title)}</h2></div>${['do', 'give', 'get'].filter((k) => s[k]).map((k) => `<h3 class="label">${text(p.labels[k])}</h3>${bullets([s[k]])}`).join('')}`, 'gap-24'))),
          section('beige-100', `<p class="bubble bubble-l tail-br">${text(p.quote)}</p>`, 'center'),
          section('beige-50', column(`<h2 class="h2">${text(p.timelineHeading)}</h2><ol class="timeline">${p.timeline.map(([k, h, d]) => `<li><span class="label">${text(k)}</span><h3 class="h4">${text(h)}</h3><p class="lead">${text(d)}</p></li>`).join('')}</ol>`)),
          section('beige-100', column(`<div class="limits"><h2 class="h3">${text(p.limitsHeading)}</h2>${bullets(p.limits)}</div>`)),
          cta('white', p.cta),
        ],
      };
    },

    pricing: () => {
      const p = t.pricing;
      return {
        schema: { '@type': 'Service', name: p.packageName, provider: person, areaServed: 'CZ', offers: { '@type': 'Offer', price: '12300', priceCurrency: 'CZK' } },
        body: [
          hero(`<h1 class="h1">${text(p.heading)}</h1>`),
          section('beige-100', `<div class="price-card"><h2 class="h4">${text(p.packageName)}</h2><div><p class="h1"><b>${text(p.price)}</b></p><p class="small muted">${text(p.finalPrice)}</p></div><hr>${bullets(p.includes, 'bullets-s')}<p class="small muted">${text(p.noOther)}</p>${p.whenYouPay ? `<p class="small muted">${text(p.whenYouPay)}</p>` : ''}${btnLinkedIn(undefined, 'btn-l btn-block')}</div>`, 'flush-top'),
          section('indigo-100', column(`<h2 class="h2">${text(p.testHeading)}</h2><p class="lead">${text(p.test)}</p>${btnLinkedIn(ui.askTest, 'btn-m')}`, 'gap-24')),
          section('beige-100', column(`<h2 class="h2">${text(p.startHeading)}</h2>${numbered(p.start)}`)),
          section('beige-50', column(`<h2 class="h2">${text(p.faqHeading)}</h2>${faqList(p.faq, () => true)}`, 'gap-24')),
          cta('white', p.cta),
        ],
      };
    },

    about: () => {
      const p = t.about;
      const hasStory = p.story.length > 0;
      // Neighbouring sections never share a colour, with or without the story.
      const [a, b] = hasStory ? ['beige-100', 'beige-50'] : ['beige-50', 'beige-100'];
      return {
        schema: { '@type': 'ProfilePage', url: address('about'), inLanguage: t.lang, mainEntity: person },
        body: [
          `<section class="section about-hero bg-beige-100" data-hero><div class="wrap"><div class="about-hero-text"><h1 class="h1">Diana <b>Harnyk</b></h1><p class="h3">${text(t.tagline)}</p></div>${portrait('diana-color.webp')}</div></section>`,
          hasStory ? section('beige-50', column(`<h2 class="h2">${text(p.storyHeading)}</h2>${p.story.map((s) => `<p class="lead">${text(s)}</p>`).join('')}`, 'gap-24')) : '',
          section(a, column(`<h2 class="h2">${text(p.principlesHeading)}</h2>${p.principles.map((s, i) => `<p class="bubble bubble-s lead ${i % 2 ? 'bubble-white tail-br' : 'tail-bl'}">${text(s)}</p>`).join('')}`, 'gap-24')),
          section(b, column(`<div class="facts"><h2 class="label">${text(p.factsHeading)}</h2><dl>${p.facts.map(([k, v]) => `<div><dt class="label">${text(k)}</dt><dd class="lead">${text(v)}</dd></div>`).join('')}<div><dt class="label">LinkedIn</dt><dd class="lead"><a href="${site.linkedin}" ${ext}>${site.linkedinLabel}</a></dd></div></dl></div>`)),
          section(a, column(`<h2 class="h3 indigo">${text(p.followHeading)}</h2>${btnLinkedIn(ui.openLinkedIn)}`, 'gap-24')),
          cta('white', p.cta),
        ],
      };
    },

    reviews: () => ({
      body: [
        hero(`<h1 class="h1">${text(t.reviews.heading)}</h1>`),
        section('beige-100', `<div class="reviews">${featured ? reviewCard(featured, true) : reviewsEmpty}</div>`, 'flush-top'),
        otherReviews.length ? section('white', `<div class="reviews">${otherReviews.map((r) => reviewCard(r)).join('')}</div>`) : '',
        cta(otherReviews.length ? 'beige-100' : 'white', t.reviews.cta),
      ],
    }),

    faq: () => {
      const p = t.faq;
      return {
        schema: { '@type': 'FAQPage', inLanguage: t.lang, mainEntity: p.items.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) },
        body: [
          hero(`<h1 class="h1">${text(p.heading)}</h1><p class="lead">${text(p.lead)}</p>`, 'gap-24'),
          `<div data-collapse-on-mobile>${section('white', column(faqList(p.items.slice(0, 6), () => true)), 'flush-bottom')}${section('beige-50', column(faqList(p.items.slice(6), () => true)), 'flush-top')}</div>`,
          cta('beige-100', p.cta),
        ],
      };
    },

    contact: () => {
      const p = t.contact;
      return {
        body: [
          hero(`<h1 class="h1">${text(p.heading)}</h1><p class="lead">${text(p.lead)}</p>`, 'gap-24 contact-hero'),
          section('beige-100', column(`${btnLinkedIn(undefined, 'btn-xl btn-block')}${more(`mailto:${site.email}`, site.email)}`, 'gap-16'), 'flush-top'),
          section('beige-50', column(`<h2 class="h3 indigo">${text(p.sendHeading)}</h2><p class="lead">${text(p.send)}</p>`, 'gap-16')),
          section('beige-100', column(`<h2 class="label">${text(p.businessHeading)}</h2><p class="small">${keep(`${site.fullName} · IČO ${site.ico} · ${site.address}`)}</p>`, 'gap-8')),
        ],
      };
    },

    legal: () => ({
      hasSticky: false,
      body: [section('white', column(`<h1 class="h1">${text(t.legal.heading)}</h1>${rows(t.legal.rows)}`, 'gap-24'))],
    }),

    privacy: () => ({
      hasSticky: false,
      body: [section('white', column(`<h1 class="h1">${text(t.privacy.heading)}</h1><p class="lead">${text(t.privacy.lead)}</p>${rows(t.privacy.rows)}`, 'gap-24'))],
    }),
  };

  const { body, schema, hasSticky = true } = missing
    ? { hasSticky: false, body: [hero(`<h1 class="h1">${text(ui.notFound)}</h1>${more(to('home'), text(ui.goHome))}`)] }
    : contents[key]();
  const title = missing ? `${ui.notFoundTitle} – ${site.name}` : t[key].title;
  const description = missing ? ui.notFoundTitle : t[key].description;
  const address404 = '<meta name="robots" content="noindex">';
  const addresses = `<link rel="canonical" href="${address(key)}">
${languages.map((l) => `<link rel="alternate" hreflang="${l.lang}" href="${address(key, l.lang)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${address(key, defaultLanguage.lang)}">
<meta property="og:url" content="${address(key)}">`;

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${missing ? address404 : addresses}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta name="theme-color" content="#e9e4de">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/montserrat-${t.lang === 'uk' ? 'cyrillic' : 'latin'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/styles.css">
<script src="${base}assets/main.js" defer></script>
${schema ? `<script type="application/ld+json">${json({ '@context': 'https://schema.org', ...schema })}</script>` : ''}
</head>
<body${hasSticky ? ' class="has-sticky"' : ''}>
${header}
<main id="main">
${body.join('\n')}
</main>
${footer}
${hasSticky ? sticky : ''}
</body>
</html>
`;
};

/* ---------- write ---------- */
const write = async (path, content) => {
  const file = join(dist, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
};

await rm(dist, { recursive: true, force: true });
await cp(join(root, 'src/assets'), join(dist, 'assets'), { recursive: true });

const pages = languages.flatMap((t) => Object.keys(paths[t.lang]).map((key) => ({ t, key, path: paths[t.lang][key] })));
for (const { t, key, path } of pages) await write(`${path}index.html`, render(t, key));

// The 404 page can be served at any depth, so its links are absolute.
await write('404.html', render(defaultLanguage, 'home', { base: `${site.url}/`, missing: true }));

await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(({ key, path }) => `<url><loc>${site.url}/${path}</loc>${languages.map((l) => `<xhtml:link rel="alternate" hreflang="${l.lang}" href="${site.url}/${paths[l.lang][key]}"/>`).join('')}</url>`).join('\n')}
</urlset>
`);
await write('.nojekyll', '');
console.log(`Built ${pages.length} pages in ${languages.length} languages into dist/`);
