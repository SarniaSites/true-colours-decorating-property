// One file makes every page, so the header, footer and SEO tags can never drift apart. Run: npm run build
// This is wiring only. The look, the sections and the words are yours to design for this business.
import fs from 'node:fs';
import path from 'node:path';
import { pages, extra } from './pages.mjs';
import { icon } from './parts.mjs';

export const S = {
  url: 'https://sarniasites.github.io/true-colours-decorating-property/',   // change this when the site gets its own domain
  name: 'True Colours Decorating & Property Maintenance', area: 'Jersey', type: 'HousePainter',
  tel: '+447700858075', telShow: '07700 858075', email: 'truecolours.je@gmail.com', facebook: 'https://www.facebook.com/truecoloursdecoratng',
  whatsapp: 'https://wa.me/447700858075',
  address: { addressLocality: 'St Helier', addressRegion: 'Jersey', addressCountry: 'JE' },
  hours: null,     // not in the pack
  formEmail: process.env.FORM_EMAIL || '',   // where enquiries go. Build with: FORM_EMAIL=you@example.com npm run build. Empty = the form shows "not switched on yet"
  transition: 'wipe',
  fonts: ['assets/fonts/encode-sans.woff2'],
};
const V = Date.now().toString(36);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- helpers every page gets -------------------------------------------------------------------
const ctx = (p) => {
  const depth = p.file.split('/').length - 1, r = depth ? '../'.repeat(depth) : './';
  const to = (slug) => (slug === '' ? r : `${r}${slug}/`);
  // <img> with two sizes. name is 'work/brakes' or 'stock/slate-valley'; expects name.webp and name-sm.webp
  const img = (name, alt, { sizes = '(min-width: 768px) 50vw, 100vw', cls = '', eager = false, vt = '' } = {}) => {
    const [w, h] = size(`images/${name}.webp`), [sw] = size(`images/${name}-sm.webp`);
    return `<img src="${r}images/${name}.webp" srcset="${r}images/${name}-sm.webp ${sw}w, ${r}images/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" class="${vt ? 'pic ' : ''}${cls}"${vt ? ` style="view-transition-name:pic-${vt}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const lines = (...l) => l.map((t) => `<span class="ln"><span>${t}</span></span>`).join(' ');
  return { r, to, img, lines, S, page: p, pages };
};
// width and height straight from the WebP header, so nothing shifts while loading
function size(f) {
  const b = fs.readFileSync(f), k = b.toString('latin1', 12, 16);
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
}

// ---- header, footer, head ----------------------------------------------------------------------
const MARK = '<svg viewBox="302 405 1310 1048" fill="currentColor" aria-hidden="true"><path d="M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z"/></svg>';
export const credit = `<a class="credit" href="https://sarniasites.com" target="_blank" rel="noopener">${MARK}<span>Made by Sarnia Sites</span></a>`;
const here = (p, q) => (p === q ? ' aria-current="page"' : '');
const links = (c, list) => list.map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}</a>`).join('');
const bySlug = (...n) => n.map((s) => pages.find((p) => p.slug === s));

const header = (c) => `<header class="site-header" data-header><div class="wrap bar">
<a class="logo" href="${c.to('')}" aria-label="${esc(S.name)}, home"><img class="w" src="${c.r}images/brand/logo-white.svg" width="142" height="70" alt=""><img class="c" src="${c.r}images/brand/logo.svg" width="142" height="70" alt=""></a>
<nav class="nav ml-auto hidden gap-7 lg:flex" aria-label="Main">${links(c, bySlug('exterior-painting', 'interior-decorating', 'repairs-and-building', 'cherry-picker', 'our-work', 'contact'))}</nav>
<a class="btn btn-main ml-auto hidden md:inline-flex lg:ml-2" href="tel:${S.tel}">${icon.phone}${S.telShow}</a>
<a class="icon-btn ml-auto md:hidden" href="tel:${S.tel}" aria-label="Call ${S.telShow}">${icon.phone}</a>
<button class="icon-btn -ml-4 -mr-3 lg:hidden" type="button" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Menu"><svg viewBox="0 0 28 28" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M3 7.2 24 6l1 1.4-3 .3 2.4 1L3 9.6l1.2-1zM3 13.2 22 12l3 1.4-4 .4 1.6.9L3 15.6l1.2-1zM3 19.2 24 18l-1 1.4 2 .4-3 .9L3 21.6l1.2-1z"/></svg></button>
</div></header>
<div class="menu" id="menu" data-menu role="dialog" aria-label="Menu"><div class="flex items-center justify-between" style="height:var(--header-h)"><img src="${c.r}images/brand/logo-white.svg" width="116" height="57" alt=""><button class="icon-btn -mr-3" type="button" data-menu-close aria-label="Close menu"><svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
<nav class="mt-4" aria-label="Phone menu">${links(c, pages)}</nav>
<div class="mt-auto grid gap-3 pt-8"><a class="btn btn-white" href="tel:${S.tel}">${icon.phone}${S.telShow}</a><a class="btn btn-line" href="${S.whatsapp}">${icon.wa}WhatsApp</a></div></div>`;

const footer = (c) => `<footer class="bg-ink text-white"><div class="wrap pb-8 pt-16 md:pt-20">
<div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]"><div><img src="${c.r}images/brand/logo-white.svg" width="190" height="93" alt="True Colours" loading="lazy"><p class="mt-6 max-w-xs text-white/75">Decorating and property maintenance in Jersey. Established 2014.</p></div>
<nav class="grid grid-cols-2 content-start gap-x-6 md:grid-cols-1" aria-label="Footer">${pages.map((q) => `<a class="py-1.5 hover:underline" href="${c.to(q.slug)}">${q.nav}</a>`).join('')}</nav>
<div class="grid content-start gap-1"><a class="py-1.5 font-bold hover:underline" href="tel:${S.tel}">${S.telShow}</a><a class="py-1.5 hover:underline" href="${S.whatsapp}">WhatsApp</a><a class="break-words py-1.5 hover:underline" href="mailto:${S.email}">${S.email}</a><a class="py-1.5 hover:underline" href="${S.facebook}">Facebook</a><p class="py-1.5 text-white/75">St Helier, Jersey</p></div></div>
<div class="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 md:justify-end md:gap-10"><p class="text-[13px] text-white/65">&copy; <span data-year>${new Date().getFullYear()}</span> True Colours</p>${credit}</div></div></footer>
<div class="actionbar" data-actionbar><a class="btn btn-main" href="tel:${S.tel}">${icon.phone}Ring now</a><a class="btn btn-ink" href="${S.whatsapp}">${icon.wa}WhatsApp</a></div>`;

const jsonld = (p) => {
  const id = S.url + '#business', out = [];
  const biz = { '@type': S.type, '@id': id, name: S.name, url: S.url, image: S.url + 'images/og-image.jpg', areaServed: S.area };
  if (S.tel) biz.telephone = S.tel; if (S.email) biz.email = S.email; if (S.facebook) biz.sameAs = [S.facebook];
  if (S.address) biz.address = { '@type': 'PostalAddress', ...S.address };
  if (S.hours) biz.openingHoursSpecification = S.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  out.push(biz);
  if (p.service) out.push({ '@type': 'Service', name: p.service, provider: { '@id': id }, areaServed: S.area, url: S.url + p.slug + '/' });
  if (p.slug) out.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: S.url }, { '@type': 'ListItem', position: 2, name: p.nav || p.title, item: S.url + p.slug + '/' }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': out });
};
const head = (c) => { const p = c.page, url = S.url + (p.slug ? p.slug + '/' : ''), og = S.url + (p.og || 'images/og-image.jpg'); return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>${p.base ? `<base href="${new URL(S.url).pathname}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(S.name)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.r}images/favicon.ico" sizes="32x32"><link rel="icon" href="${c.r}images/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.r}images/apple-touch-icon.png"><link rel="manifest" href="${c.r}images/site.webmanifest">
${S.fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${c.r}${f}" crossorigin>`).join('')}${p.hero ? `<link rel="preload" as="image" href="${c.r}images/${p.hero}.webp" imagesrcset="${c.r}images/${p.hero}-sm.webp ${size(`images/${p.hero}-sm.webp`)[0]}w, ${c.r}images/${p.hero}.webp ${size(`images/${p.hero}.webp`)[0]}w" imagesizes="${p.slug ? '(min-width: 900px) 64vw, 100vw' : '100vw'}" fetchpriority="high">` : ''}
<link rel="stylesheet" href="${c.r}assets/css/styles.css?v=${V}">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[target],[download]"}}]},"eagerness":"moderate"}]}</script>
${p.noindex ? '' : `<script type="application/ld+json">${jsonld(p)}</script>`}`; };

// ---- write everything --------------------------------------------------------------------------
for (const p of pages) p.file = p.slug ? `${p.slug}/index.html` : 'index.html';
for (const p of [...pages, ...extra]) {
  const c = ctx(p), body = p.body(c);
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, `<!doctype html>
<html lang="en-GB" data-pt="${S.transition}"><head>${head(c)}</head>
<body class="has-bar">${p.base ? '' : '<a class="sr-only focus:not-sr-only" href="#main" style="position:absolute;z-index:99">Skip to content</a>'}${header(c)}<main id="main">${body}</main>${footer(c)}
<script type="module" src="${c.r}assets/js/main.js?v=${V}"></script></body></html>\n`);
}
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${S.url}${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}sitemap.xml\n`);
fs.writeFileSync('.gitignore', 'node_modules/\n.DS_Store\n');
console.log(`${pages.length} pages + thanks + 404`);
