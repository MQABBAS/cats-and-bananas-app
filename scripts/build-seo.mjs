// 🔎 Builds the static, search-friendly web pages in info/ from scripts/seo-pages.mjs.
//    node scripts/build-seo.mjs
// No dependencies. Images live in info/img/ (page images), info/img/thumb/ (480px cards)
// and info/img/og/<slug>.jpg (1200×630 share images; the default og image is used if missing).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, HOME, PAGES, GAME_ORDER } from './seo-pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'info');
const INFO_URL = SITE.base + 'info/';
const TODAY = new Date().toISOString().slice(0, 10);
const bySlug = Object.fromEntries(PAGES.map(p => [p.slug, p]));

// ── helpers ──────────────────────────────────────────────────────────────────
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const pageUrl = slug => INFO_URL + (slug === 'index' ? '' : slug + '.html');
const playHref = scene => scene === 'title' ? '../index.html' : `../index.html?play=${scene}`;

// width/height from a WebP (VP8, VP8L or VP8X) or JPEG/PNG header, so every <img> has its size
const sizeCache = {};
function imgSize(rel) {
  if (sizeCache[rel]) return sizeCache[rel];
  const b = readFileSync(join(OUT, rel));
  let w = 0, h = 0;
  if (b.toString('ascii', 0, 4) === 'RIFF') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8 ') { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
    else if (kind === 'VP8L') { const n = b.readUInt32LE(21); w = (n & 0x3fff) + 1; h = ((n >> 14) & 0x3fff) + 1; }
    else if (kind === 'VP8X') { w = b.readUIntLE(24, 3) + 1; h = b.readUIntLE(27, 3) + 1; }
  } else if (b[0] === 0x89) { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
  else if (b[0] === 0xff) {
    for (let i = 2; i < b.length;) {
      const m = b[i + 1], len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; }
      i += 2 + len;
    }
  }
  if (!w || !h) throw new Error('Could not read size of ' + rel);
  return (sizeCache[rel] = { w, h });
}
function img(rel, alt, { lazy = true, cls = '', sizes = '' } = {}) {
  const { w, h } = imgSize(rel);
  return `<img src="${rel}" alt="${esc(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
}
const ogFor = slug => existsSync(join(OUT, `img/og/${slug}.jpg`)) ? `img/og/${slug}.jpg` : 'img/og-cats-and-bananas.jpg';

const MAIN_GAME = { '@type': 'VideoGame', name: SITE.name, url: SITE.base };
const OFFER = { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' };
const AUDIENCE = { '@type': 'PeopleAudience', audienceType: 'All ages', suggestedMinAge: 4 };
const crumbsLd = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) });
const ldScript = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ── page shell ───────────────────────────────────────────────────────────────
function shell({ slug, title, description, ogType = 'website', jsonld = [], body, ogAlt }) {
  const url = pageUrl(slug), og = INFO_URL + ogFor(slug);
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#FFD84D">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<meta name="twitter:image:alt" content="${esc(ogAlt)}">
<link rel="icon" href="../icons/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../icons/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="../icons/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
${jsonld.map(ldScript).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <div class="wrap head-row">
    <a class="brand" href="index.html"><img src="../icons/icon-192.png" alt="" width="40" height="40"><span>Cats and Bananas</span></a>
    <nav class="head-nav" aria-label="Main">
      <a href="index.html#games">Games</a>
      <a href="index.html#explore">Explore</a>
      <a href="parents-guide.html">Parents</a>
      <a class="btn btn-small" href="../index.html">▶ Play free</a>
    </nav>
  </div>
</header>
${body}
<footer class="site-foot">
  <div class="wrap foot-grid">
    <div>
      <a class="brand" href="index.html"><img src="../icons/icon-192.png" alt="" width="40" height="40" loading="lazy"><span>Cats and Bananas</span></a>
      <p>A free, cosy game for all ages. Play in your web browser on a phone, tablet or computer. No chat, no accounts and no ads on the web.</p>
      <p class="soon">📱 Coming soon on iPhone and iPad.</p>
    </div>
    <nav aria-label="Games">
      <h2>Games</h2>
      <ul>${GAME_ORDER.map(s => `<li><a href="${s}.html">${esc(bySlug[s].name)}</a></li>`).join('')}</ul>
    </nav>
    <nav aria-label="More">
      <h2>More</h2>
      <ul>
        ${PAGES.filter(p => p.kind !== 'game').map(p => `<li><a href="${p.slug}.html">${esc(p.name)}</a></li>`).join('')}
        <li><a href="../privacy.html">Privacy policy</a></li>
        <li><a href="../support.html">Support</a></li>
        <li><a href="${SITE.contact}">Contact</a></li>
      </ul>
    </nav>
  </div>
  <p class="wrap copy">© ${new Date().getFullYear()} Cats and Bananas · <a href="../index.html">Play the game</a></p>
</footer>
</body>
</html>
`;
}

const card = p => `<li class="card"><a href="${p.slug}.html">${img('img/thumb/' + p.hero.img + '.webp', '')}<span class="card-text"><span class="card-title"><span aria-hidden="true">${p.icon}</span> ${esc(p.name)}</span><span class="card-blurb">${esc(p.description)}</span></span></a></li>`;
const cards = slugs => `<ul class="cards">${slugs.map(s => card(bySlug[s])).join('')}</ul>`;
const playBtn = (p, big = true) => `<a class="btn${big ? ' btn-big' : ''}" href="${playHref(p.play)}">▶ ${p.kind === 'game' ? `Play ${esc(p.name)} free` : p.kind === 'topic' ? 'Play Cats and Bananas free' : `Play and explore free`}</a>`;
const figure = (g, eager = false) => `<figure>${img('img/' + g.img + '.webp', g.alt, { lazy: !eager })}${g.cap ? `<figcaption>${esc(g.cap)}</figcaption>` : ''}</figure>`;
const KIND = { game: ['Games', 'games'], feature: ['Explore', 'explore'], topic: ['Guides', 'guides'] };

// ── sub pages ────────────────────────────────────────────────────────────────
function subPage(p) {
  const [kindName, anchor] = KIND[p.kind];
  const url = pageUrl(p.slug);
  const shots = [p.hero, ...(p.gallery || [])].map(g => INFO_URL + 'img/' + g.img + '.webp');
  const ld = [crumbsLd([[SITE.name, INFO_URL], [p.name, url]])];
  if (p.kind === 'game') ld.unshift({ '@context': 'https://schema.org', '@type': 'VideoGame', name: `${p.name} (${SITE.name})`, url, description: p.description,
    image: shots[0], screenshot: shots, gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any', inLanguage: 'en-GB',
    genre: p.genre, audience: AUDIENCE, isAccessibleForFree: true, offers: OFFER, isPartOf: MAIN_GAME,
    playMode: p.players[1] > 1 ? (p.players[0] > 1 ? 'MultiPlayer' : ['SinglePlayer', 'MultiPlayer']) : 'SinglePlayer',
    numberOfPlayers: { '@type': 'QuantitativeValue', minValue: p.players[0], maxValue: p.players[1] },
    potentialAction: { '@type': 'PlayAction', target: SITE.base + playHref(p.play).slice(3) } });
  else ld.unshift({ '@context': 'https://schema.org', '@type': p.kind === 'topic' ? 'CollectionPage' : 'WebPage', name: p.h1, url, description: p.description,
    inLanguage: 'en-GB', primaryImageOfPage: shots[0], about: MAIN_GAME, isPartOf: { '@type': 'WebSite', name: SITE.name, url: INFO_URL } });

  const facts = p.facts?.length ? `<aside class="facts" aria-labelledby="facts-h"><h2 id="facts-h">At a glance</h2><dl>${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}<div><dt>Price</dt><dd>Free</dd></div><div><dt>Plays on</dt><dd>Phone, tablet and computer browsers</dd></div></dl>${playBtn(p, false)}<p class="note">New players make their hero first, then off you go.</p></aside>` : '';
  const body = `
<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="index.html">Cats and Bananas</a></li><li><a href="index.html#${anchor}">${kindName}</a></li><li aria-current="page">${esc(p.name)}</li></ol></nav>
<main id="main">
  <section class="hero wrap">
    <div class="hero-text">
      <p class="kicker"><span aria-hidden="true">${p.icon}</span> ${p.kind === 'game' ? 'A game in Cats and Bananas' : p.kind === 'feature' ? 'Inside Cats and Bananas' : 'Guide'}</p>
      <h1>${esc(p.h1)}</h1>
      <p class="lead">${p.lead}</p>
      <p class="hero-cta">${playBtn(p)}</p>
      <p class="note">Free in your browser · no download · no sign-up</p>
    </div>
    <figure class="hero-img">${img('img/' + p.hero.img + '.webp', p.hero.alt, { lazy: false })}</figure>
  </section>
  <div class="wrap layout">
    <article class="content">
      ${p.sections.map(s => `<section><h2>${esc(s.h)}</h2>${s.html.trim()}</section>`).join('\n      ')}
      ${p.gallery?.length ? `<section><h2>Screenshots</h2><div class="gallery">${p.gallery.map(g => figure(g)).join('')}</div></section>` : ''}
    </article>
    ${facts}
  </div>
  ${p.list?.length ? `<section class="wrap block"><h2>Games in this guide</h2>${cards(p.list)}</section>` : ''}
  <section class="wrap block"><h2>You might also like</h2>${cards(p.related)}</section>
  <section class="wrap cta-band"><h2>Ready to play?</h2><p>Cats and Bananas is free to play right now in your web browser.</p>${playBtn(p)}</section>
</main>`;
  return shell({ slug: p.slug, title: p.title, description: p.description, jsonld: ld, body, ogAlt: p.hero.alt });
}

// ── home page ────────────────────────────────────────────────────────────────
function homePage() {
  const shots = [HOME.hero, ...HOME.gallery].map(g => INFO_URL + 'img/' + g.img + '.webp');
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: INFO_URL, inLanguage: 'en-GB', description: HOME.description },
    { '@context': 'https://schema.org', '@type': 'VideoGame', name: SITE.name, alternateName: 'Banana World', url: SITE.base, description: HOME.description,
      image: SITE.base + 'icons/icon-512.png', screenshot: shots, gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any',
      inLanguage: 'en-GB', genre: ['Adventure', 'Casual', 'Family', 'Puzzle', 'Racing', 'Simulation'], audience: AUDIENCE, isAccessibleForFree: true, offers: OFFER,
      playMode: ['SinglePlayer', 'MultiPlayer'], numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 8 },
      hasPart: GAME_ORDER.map(s => ({ '@type': 'VideoGame', name: bySlug[s].name, url: pageUrl(s) })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  const explore = PAGES.filter(p => p.kind === 'feature').map(p => p.slug);
  const guides = PAGES.filter(p => p.kind === 'topic').map(p => p.slug);
  const body = `
<main id="main">
  <section class="hero home-hero wrap">
    <div class="hero-text">
      <img class="logo" src="../icons/icon-512.png" alt="Cats and Bananas app icon" width="128" height="128" fetchpriority="high">
      <h1>${HOME.h1}</h1>
      <p class="tagline">${esc(HOME.tagline)}</p>
      <p class="lead">${HOME.lead}</p>
      <p class="hero-cta"><a class="btn btn-big" href="../index.html">▶ Play free in your browser</a></p>
      <ul class="badges" aria-label="Good to know">
        <li>🆓 Free</li><li>🚫 No ads on the web</li><li>🔒 No chat or accounts</li><li>💾 Saves on your device</li><li>📱 Phone, tablet and computer</li>
      </ul>
    </div>
    <figure class="hero-img">${img('img/' + HOME.hero.img + '.webp', HOME.hero.alt, { lazy: false })}</figure>
  </section>

  <section class="wrap block" aria-labelledby="shots-h">
    <h2 id="shots-h">Screenshots</h2>
    <div class="gallery gallery-4">${HOME.gallery.map(g => figure(g)).join('')}</div>
  </section>

  <div class="wrap layout">
    <article class="content">
      <section><h2>What is Cats and Bananas?</h2>${HOME.about.trim()}</section>
      <section><h2>How to play</h2>${HOME.howto.trim()}</section>
    </article>
    <aside class="facts" aria-labelledby="facts-h"><h2 id="facts-h">At a glance</h2><dl>
      <div><dt>Price</dt><dd>Free, everything open</dd></div>
      <div><dt>Plays on</dt><dd>Phone, tablet and computer browsers</dd></div>
      <div><dt>Players</dt><dd>1 to 4 per device (Draw &amp; Guess: 2 to 8)</dd></div>
      <div><dt>Ages</dt><dd>All ages, with modes for 4–6, 7–11 and 12+</dd></div>
      <div><dt>Language</dt><dd>English</dd></div>
      <div><dt>iPhone and iPad</dt><dd>Coming soon</dd></div>
    </dl><a class="btn" href="../index.html">▶ Play now</a></aside>
  </div>

  <section class="wrap block" aria-labelledby="feat-h">
    <h2 id="feat-h">Features</h2>
    <ul class="features">${HOME.features.map(([i, t, d]) => `<li><span class="f-icon" aria-hidden="true">${i}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ul>
  </section>

  <section class="wrap block" id="games" aria-labelledby="games-h">
    <h2 id="games-h">All ${GAME_ORDER.length} games</h2>
    <p>Every game is open from the start. Tap one to read about it, or press play.</p>
    ${cards(GAME_ORDER)}
  </section>

  <section class="wrap block" id="explore" aria-labelledby="explore-h">
    <h2 id="explore-h">Explore Banana World</h2>
    ${cards(explore)}
  </section>

  <section class="wrap block" id="guides" aria-labelledby="guides-h">
    <h2 id="guides-h">Guides</h2>
    ${cards(guides)}
  </section>

  <section class="wrap block faq" id="faq" aria-labelledby="faq-h">
    <h2 id="faq-h">Questions and answers</h2>
    ${HOME.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n    ')}
  </section>

  <section class="wrap cta-band" aria-labelledby="soon-h">
    <h2 id="soon-h">Coming soon on iPhone and iPad</h2>
    <p>Cats and Bananas is coming to iPhone and iPad as a free app. Until then, it plays beautifully in Safari: press Play and turn your device sideways.</p>
    <a class="btn btn-big" href="../index.html">▶ Play free in your browser</a>
  </section>
</main>`;
  return shell({ slug: 'index', title: HOME.title, description: HOME.description, jsonld: ld, body, ogAlt: HOME.hero.alt });
}

// ── sitemap ──────────────────────────────────────────────────────────────────
function sitemap() {
  const urls = [[INFO_URL, '1.0'], ...PAGES.map(p => [pageUrl(p.slug), p.kind === 'game' ? '0.8' : '0.7']),
    [SITE.base, '0.9'], [SITE.base + 'privacy.html', '0.3'], [SITE.base + 'support.html', '0.3']];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
}

// ── write everything ─────────────────────────────────────────────────────────
mkdirSync(OUT, { recursive: true });
for (const p of PAGES) for (const r of p.related.concat(p.list || [])) if (!bySlug[r]) throw new Error(`${p.slug}: unknown related page ${r}`);
writeFileSync(join(OUT, 'index.html'), homePage());
for (const p of PAGES) writeFileSync(join(OUT, p.slug + '.html'), subPage(p));
writeFileSync(join(OUT, 'sitemap.xml'), sitemap());
console.log(`Built ${PAGES.length + 1} pages and sitemap.xml in info/`);
