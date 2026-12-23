// 🔎 Builds the static, search-friendly web pages in info/.
//    node scripts/build-seo.mjs
// Words: scripts/seo-pages.mjs (games, places, topics) + seo-more.mjs, seo-lahore.mjs, seo-extra.mjs
// (detail pages made from the game's own data). No dependencies. Images live in info/img/ (page
// images), info/img/thumb/ (480px cards) and info/img/og/<slug>.jpg (1200×630 share images).
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, HOME, PAGES as BASE, GAME_ORDER } from './seo-pages.mjs';
import { MORE_A } from './seo-more.mjs';
import { MORE_B } from './seo-lahore.mjs';
import { MORE_C, APP } from './seo-extra.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'info');
const INFO_URL = SITE.base + 'info/';
const TODAY = new Date().toISOString().slice(0, 10);
const PAGES = [...BASE, ...MORE_A, ...MORE_B, ...MORE_C];
const bySlug = {};
for (const p of PAGES) { if (bySlug[p.slug]) throw new Error('Duplicate page ' + p.slug); bySlug[p.slug] = p; }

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
function img(rel, alt, { lazy = true, cls = '' } = {}) {
  const { w, h } = imgSize(rel);
  return `<img src="${rel}" alt="${esc(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
}
const thumbOf = name => existsSync(join(OUT, `img/thumb/${name}.webp`)) ? `img/thumb/${name}.webp` : `img/${name}.webp`;
const ogFor = slug => existsSync(join(OUT, `img/og/${slug}.jpg`)) ? `img/og/${slug}.jpg` : 'img/og-cats-and-bananas.jpg';
// [[img:name|alt]] inside section html → a real <img> with its size
const inlineImgs = html => html.replace(/\[\[img:([\w-]+)\|([^\]]+)\]\]/g, (_, n, a) => img(`img/${n}.webp`, a));

const MAIN_GAME = { '@type': 'VideoGame', name: SITE.name, url: SITE.base };
const OFFER = { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' };
const AUDIENCE = { '@type': 'PeopleAudience', audienceType: 'All ages', suggestedMinAge: 4 };
const ORG = { '@type': 'Organization', name: 'SQ Websites', url: 'https://www.sqwebsites.co.uk/' };
const crumbsLd = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) });
const faqLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
const ldScript = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ── navigation ───────────────────────────────────────────────────────────────
const n = s => bySlug[s] ? `<li><a href="${s}.html"><span aria-hidden="true">${bySlug[s].icon}</span> ${esc(bySlug[s].name)}</a></li>` : '';
const MENUS = [
  ['Games', 'games', GAME_ORDER],
  ['Explore', 'explore', ['banana-island', 'banana-island-town', 'my-home-designer', 'pets', 'all-pets', 'banana-book', 'characters', 'wardrobe']],
  ['Lahore', 'lahore', ['lahore-city-trip', 'lahore-places', 'lahore-food', 'lahore-people', 'learn-urdu', 'lahore-cricket', 'lahore-career-police']],
  ['Guides', 'guides', ['story-levels', 'story-powers', 'hill-rally-cars', 'hill-rally-worlds', 'kids-games-online-free', 'cat-games-online', 'relaxing-games-online', 'family-party-games']],
  ['Parents', 'parents', ['parents-guide', 'age-mode-little', 'age-mode-explorer', 'age-mode-pro', 'accessibility', 'about']],
];
const LOGO = `<span class="logo-wrap" aria-hidden="true"><img class="logo-img" src="../icons/icon-192.png" alt="" width="44" height="44"><span class="logo-spark">✨</span></span><span class="logo-text"><span class="wordmark">${'Cats and Bananas'.split('').map((c, i) => c === ' ' ? '<span class="sp"> </span>' : `<span style="--i:${i}">${c}</span>`).join('')}</span><span class="sub">Banana World</span></span>`;
const HEADER = `<header class="site-head">
  <div class="wrap head-row">
    <a class="brand" href="index.html" aria-label="Cats and Bananas home">${LOGO}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav"><span class="bars" aria-hidden="true"></span><span class="menu-label">Menu</span></button>
    <nav class="main-nav" id="main-nav" aria-label="Main">
      <ul class="nav-list">
        ${MENUS.map(([label, id, slugs]) => `<li class="has-menu"><button class="nav-top" type="button" aria-expanded="false" aria-controls="m-${id}">${label}<span class="caret" aria-hidden="true">▾</span></button><ul class="mega${slugs.length > 10 ? ' mega-wide' : ''}" id="m-${id}">${slugs.map(n).join('')}</ul></li>`).join('')}
        <li><a class="nav-top" href="cats-and-bananas-app.html">📱 App</a></li>
      </ul>
      <a class="btn btn-play" href="../index.html"><span class="play-ico" aria-hidden="true">▶</span> Play free</a>
    </nav>
  </div>
</header>`;
const NAV_JS = `<script>(()=>{const h=document.querySelector('.site-head');if(!h)return;const b=h.querySelector('.menu-btn');const shut=()=>h.querySelectorAll('.has-menu.show').forEach(x=>{x.classList.remove('show');x.firstElementChild.setAttribute('aria-expanded','false')});b.addEventListener('click',()=>{const o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)});h.querySelectorAll('.has-menu>.nav-top').forEach(t=>t.addEventListener('click',e=>{const li=t.parentElement,o=!li.classList.contains('show');shut();if(o){li.classList.add('show');t.setAttribute('aria-expanded','true')}e.stopPropagation()}));document.addEventListener('click',e=>{if(!h.contains(e.target))shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=h.querySelector('.has-menu.show>.nav-top');shut();o&&o.focus()}})})();</script>`;
const appLine = APP.live ? `<a class="store-btn" href="${APP.url}"><span aria-hidden="true"></span> Download on the App Store</a>` : `<span class="store-btn soon-btn"><span aria-hidden="true">📱</span> iPhone and iPad app: in App Store review</span>`;
const FOOT_COLS = [
  ['Games', GAME_ORDER],
  ['Explore', ['banana-island', 'banana-island-town', 'my-home-designer', 'pets', 'all-pets', 'characters', 'wardrobe', 'banana-book']],
  ['Lahore', ['lahore-city-trip', 'lahore-places', 'lahore-food', 'lahore-people', 'learn-urdu', 'lahore-cricket']],
  ['Guides', ['story-levels', 'hill-rally-cars', 'hill-rally-worlds', 'kids-games-online-free', 'cat-games-online', 'relaxing-games-online', 'family-party-games', 'parents-guide']],
];
const FOOTER = `<footer class="site-foot">
  <div class="wrap foot-top">
    <div class="foot-brand">
      <a class="brand" href="index.html">${LOGO}</a>
      <p>A free, cosy game for all ages. Play in your web browser on a phone, tablet or computer. No chat, no accounts and no ads on the web.</p>
      <p><a class="btn" href="../index.html"><span class="play-ico" aria-hidden="true">▶</span> Play free now</a></p>
      <p>${appLine}</p>
    </div>
    ${FOOT_COLS.map(([h, slugs]) => `<nav aria-label="${h}"><h2>${h}</h2><ul>${slugs.filter(s => bySlug[s]).map(s => `<li><a href="${s}.html">${esc(bySlug[s].name)}</a></li>`).join('')}</ul></nav>`).join('\n    ')}
  </div>
  <div class="wrap foot-legal">
    <ul>
      <li><a href="../privacy.html">Privacy policy</a></li><li><a href="../support.html">Support</a></li><li><a href="${SITE.contact}">Contact</a></li>
      <li><a href="about.html">About</a></li><li><a href="accessibility.html">Accessibility</a></li><li><a href="press-kit.html">Press kit</a></li>
      <li><a href="cats-and-bananas-app.html">iPhone and iPad app</a></li><li><a href="all-pages.html">All pages</a></li>
    </ul>
    <p class="copy">© ${new Date().getFullYear()} SQ Websites · Cats and Bananas</p>
  </div>
</footer>`;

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
${APP.live ? `<meta name="apple-itunes-app" content="app-id=${APP.url.match(/id(\d+)/)[1]}">\n` : ''}<meta property="og:type" content="${ogType}">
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
${HEADER}
${body}
${FOOTER}
${NAV_JS}
</body>
</html>
`;
}

// ── shared bits ──────────────────────────────────────────────────────────────
const card = p => `<li class="card"><a href="${p.slug}.html">${img(thumbOf(p.hero.img), '')}<span class="card-text"><span class="card-title"><span aria-hidden="true">${p.icon}</span> ${esc(p.name)}</span><span class="card-blurb">${esc(p.description)}</span></span></a></li>`;
const cards = slugs => `<ul class="cards">${slugs.filter(s => bySlug[s]).map(s => card(bySlug[s])).join('')}</ul>`;
const playLabel = p => p.kind === 'game' ? `Play ${esc(p.name)} free` : p.play === 'town' ? 'Play and explore free' : 'Play Cats and Bananas free';
const playBtn = (p, big = true) => `<a class="btn${big ? ' btn-big' : ''}" href="${playHref(p.play)}"><span class="play-ico" aria-hidden="true">▶</span> ${playLabel(p)}</a>`;
const figure = g => `<figure>${img('img/' + g.img + '.webp', g.alt)}${g.cap ? `<figcaption>${esc(g.cap)}</figcaption>` : ''}</figure>`;
const KIND = { game: ['Games', 'index.html#games'], feature: ['Explore', 'index.html#explore'], topic: ['Guides', 'index.html#guides'], hub: ['Guides', 'all-pages.html'], item: ['Guides', 'all-pages.html'], info: ['About', 'all-pages.html'] };
const KICK = { game: 'A game in Cats and Bananas', feature: 'Inside Cats and Bananas', topic: 'Guide', hub: 'Guide', item: 'Cats and Bananas guide', info: 'Cats and Bananas' };
const APP_STRIP = `<section class="wrap app-strip" aria-label="Get the game">
  <div class="app-strip-text"><h2>Play free, right now</h2><p>No download needed: it runs in your browser on a phone, tablet or computer. ${APP.live ? 'Or get the free app for iPhone and iPad.' : 'The free iPhone and iPad app is in review with Apple and coming soon.'}</p>
  <p class="app-strip-btns"><a class="btn btn-big" href="../index.html"><span class="play-ico" aria-hidden="true">▶</span> Play in your browser</a> ${APP.live ? `<a class="btn btn-dark" href="${APP.url}"> App Store</a>` : '<a class="btn btn-dark" href="cats-and-bananas-app.html">📱 About the app</a>'}</p></div>
  <div class="phones" aria-hidden="true">${img('img/app-iphone-3-rally.webp', '')}${img('img/app-iphone-2-town.webp', '')}</div>
</section>`;

// ── sub pages ────────────────────────────────────────────────────────────────
function subPage(p) {
  const [kindName, kindHref] = KIND[p.kind];
  const url = pageUrl(p.slug), parent = p.parent && bySlug[p.parent];
  const shots = [p.hero, ...(p.gallery || [])].map(g => INFO_URL + 'img/' + g.img + '.webp');
  const trail = parent ? [[SITE.name, INFO_URL], [parent.name, pageUrl(parent.slug)], [p.name, url]] : [[SITE.name, INFO_URL], [p.name, url]];
  const ld = [crumbsLd(trail)];
  if (p.kind === 'game') ld.unshift({ '@context': 'https://schema.org', '@type': 'VideoGame', name: `${p.name} (${SITE.name})`, url, description: p.description,
    image: shots[0], screenshot: shots, gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any', inLanguage: 'en-GB',
    genre: p.genre, audience: AUDIENCE, isAccessibleForFree: true, offers: OFFER, isPartOf: MAIN_GAME, publisher: ORG,
    playMode: p.players[1] > 1 ? (p.players[0] > 1 ? 'MultiPlayer' : ['SinglePlayer', 'MultiPlayer']) : 'SinglePlayer',
    numberOfPlayers: { '@type': 'QuantitativeValue', minValue: p.players[0], maxValue: p.players[1] },
    potentialAction: { '@type': 'PlayAction', target: SITE.base + playHref(p.play).slice(3) } });
  else ld.unshift({ '@context': 'https://schema.org', '@type': ['topic', 'hub'].includes(p.kind) ? 'CollectionPage' : 'WebPage', name: strip(p.h1), url, description: p.description,
    inLanguage: 'en-GB', primaryImageOfPage: shots[0], about: MAIN_GAME, publisher: ORG, isPartOf: { '@type': 'WebSite', name: SITE.name, url: INFO_URL },
    ...(p.list?.length ? { mainEntity: { '@type': 'ItemList', itemListElement: p.list.filter(s => bySlug[s]).map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: pageUrl(s), name: bySlug[s].name })) } } : {}) });
  if (p.faq?.length) ld.push(faqLd(p.faq));

  const facts = p.facts?.length ? `<aside class="facts" aria-labelledby="facts-h"><h2 id="facts-h">At a glance</h2><dl>${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}<div><dt>Price</dt><dd>Free to play</dd></div><div><dt>Plays on</dt><dd>Phone, tablet and computer</dd></div></dl>${playBtn(p, false)}<p class="note">New players make their hero first, then off you go.</p></aside>` : '';
  const crumbs = `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li>${parent ? `<li><a href="${parent.slug}.html">${esc(parent.name)}</a></li>` : `<li><a href="${kindHref}">${kindName}</a></li>`}<li aria-current="page">${esc(p.name)}</li></ol></nav>`;
  const sibAll = parent ? PAGES.filter(x => x.parent === p.parent) : [];
  const idx = sibAll.findIndex(x => x.slug === p.slug);
  const siblings = sibAll.filter(x => x.slug !== p.slug);
  const prevNext = sibAll.length > 2 ? `<nav class="wrap prev-next" aria-label="More in ${esc(parent.name)}">${idx > 0 ? `<a class="pn prev" href="${sibAll[idx - 1].slug}.html"><small>← Previous</small>${esc(sibAll[idx - 1].name)}</a>` : '<span></span>'}${idx < sibAll.length - 1 ? `<a class="pn next" href="${sibAll[idx + 1].slug}.html"><small>Next →</small>${esc(sibAll[idx + 1].name)}</a>` : '<span></span>'}</nav>` : '';
  const related = [...new Set((p.related || []).filter(s => s && bySlug[s] && s !== p.slug))];
  const body = `
${crumbs}
<main id="main">
  <section class="hero wrap">
    <div class="hero-text">
      <p class="kicker"><span aria-hidden="true">${p.icon}</span> ${KICK[p.kind]}</p>
      <h1>${esc(strip(p.h1))}</h1>
      <p class="lead">${p.lead}</p>
      <p class="hero-cta">${playBtn(p)}</p>
      <p class="note">Free in your browser · no download · no sign-up</p>
    </div>
    <figure class="hero-img">${img('img/' + p.hero.img + '.webp', p.hero.alt, { lazy: false })}</figure>
  </section>
  <div class="wrap layout">
    <article class="content">
      ${(p.sections || []).map(s => `<section><h2>${esc(s.h)}</h2>${inlineImgs(s.html.trim())}</section>`).join('\n      ')}
      ${p.gallery?.length ? `<section><h2>Screenshots</h2><div class="gallery">${p.gallery.map(figure).join('')}</div></section>` : ''}
      ${p.faq?.length ? `<section class="faq"><h2>Questions and answers</h2>${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(strip(a))}</p></details>`).join('')}</section>` : ''}
    </article>
    ${facts}
  </div>
  ${p.list?.length ? `<section class="wrap block"><h2>${p.kind === 'hub' ? 'All of them' : 'Games in this guide'}</h2>${cards(p.list)}</section>` : ''}
  ${prevNext}
  ${related.length ? `<section class="wrap block"><h2>You might also like</h2>${cards(related)}</section>` : ''}
  ${siblings.length && !p.list?.length ? `<section class="wrap block more-links"><h2>More in ${esc(parent.name)}</h2><ul class="pill-list">${siblings.map(x => `<li><a href="${x.slug}.html"><span aria-hidden="true">${x.icon}</span> ${esc(x.name)}</a></li>`).join('')}</ul></section>` : ''}
  ${APP_STRIP}
</main>`;
  return shell({ slug: p.slug, title: p.title, description: p.description, jsonld: ld, body, ogAlt: p.hero.alt });
}

// ── home page ────────────────────────────────────────────────────────────────
function homePage() {
  const shots = [HOME.hero, ...HOME.gallery].map(g => INFO_URL + 'img/' + g.img + '.webp');
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, alternateName: 'Banana World', url: INFO_URL, inLanguage: 'en-GB', description: HOME.description, publisher: ORG },
    { '@context': 'https://schema.org', ...ORG, logo: SITE.base + 'icons/icon-512.png' },
    { '@context': 'https://schema.org', '@type': 'VideoGame', name: SITE.name, alternateName: 'Banana World', url: SITE.base, description: HOME.description,
      image: SITE.base + 'icons/icon-512.png', screenshot: shots, gamePlatform: ['Web browser', 'iOS'], applicationCategory: 'Game', operatingSystem: 'Any',
      inLanguage: 'en-GB', genre: ['Adventure', 'Casual', 'Family', 'Puzzle', 'Racing', 'Simulation'], audience: AUDIENCE, isAccessibleForFree: true, offers: OFFER, publisher: ORG,
      playMode: ['SinglePlayer', 'MultiPlayer'], numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 8 },
      hasPart: GAME_ORDER.map(s => ({ '@type': 'VideoGame', name: bySlug[s].name, url: pageUrl(s) })) },
    faqLd(HOME.faq),
  ];
  const explore = BASE.filter(p => p.kind === 'feature').map(p => p.slug);
  const guides = BASE.filter(p => p.kind === 'topic').map(p => p.slug);
  const hubs = PAGES.filter(p => p.kind === 'hub').map(p => p.slug);
  const shotsApp = ['1-hub', '2-town', '3-rally', '4-garden', '5-home', '6-story'];
  const body = `
<main id="main">
  <section class="hero home-hero wrap">
    <div class="hero-text">
      <div class="big-logo" aria-hidden="true"><img src="../icons/icon-512.png" alt="" width="128" height="128" fetchpriority="high"><span class="orbit o1">🍌</span><span class="orbit o2">⭐</span><span class="orbit o3">🐾</span></div>
      <h1 class="home-title">${'Cats and Bananas'.split(' ').map((w, i) => `<span class="w w${i}">${w}</span>`).join(' ')}</h1>
      <p class="tagline">${esc(HOME.tagline)}</p>
      <p class="lead">${HOME.lead}</p>
      <p class="hero-cta"><a class="btn btn-big btn-glow" href="../index.html"><span class="play-ico" aria-hidden="true">▶</span> Play free in your browser</a></p>
      <ul class="badges" aria-label="Good to know">
        <li>🆓 Free</li><li>🚫 No ads on the web</li><li>🔒 No chat or accounts</li><li>💾 Saves on your device</li><li>📱 Phone, tablet and computer</li>
      </ul>
    </div>
    <figure class="hero-img">${img('img/' + HOME.hero.img + '.webp', HOME.hero.alt, { lazy: false })}</figure>
  </section>

  <section class="wrap block stats" aria-label="In numbers">
    <ul><li><strong>${GAME_ORDER.length}</strong> games</li><li><strong>13</strong> story levels</li><li><strong>13</strong> pets</li><li><strong>9</strong> rally cars</li><li><strong>30+</strong> Lahore places and games</li><li><strong>50</strong> Urdu phrases</li></ul>
  </section>

  <section class="wrap block" aria-labelledby="shots-h">
    <h2 id="shots-h">Screenshots</h2>
    <div class="gallery gallery-4">${HOME.gallery.map(figure).join('')}</div>
  </section>

  <div class="wrap layout">
    <article class="content">
      <section><h2>What is Cats and Bananas?</h2>${HOME.about.trim()}</section>
      <section><h2>How to play</h2>${HOME.howto.trim()}</section>
    </article>
    <aside class="facts" aria-labelledby="facts-h"><h2 id="facts-h">At a glance</h2><dl>
      <div><dt>Price</dt><dd>Free</dd></div>
      <div><dt>Plays on</dt><dd>Phone, tablet and computer browsers</dd></div>
      <div><dt>Players</dt><dd>1 to 4 per device (Draw &amp; Guess: 2 to 8)</dd></div>
      <div><dt>Ages</dt><dd>All ages, with modes for 4–6, 7–11 and 12+</dd></div>
      <div><dt>Language</dt><dd>English (with Urdu phrases)</dd></div>
      <div><dt>iPhone and iPad</dt><dd>${APP.live ? 'On the App Store' : 'In App Store review'}</dd></div>
    </dl><a class="btn" href="../index.html"><span class="play-ico" aria-hidden="true">▶</span> Play now</a></aside>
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

  <section class="wrap app-showcase" id="app" aria-labelledby="app-h">
    <div class="app-copy">
      <p class="kicker">📱 iPhone and iPad</p>
      <h2 id="app-h">${esc(APP.name)}</h2>
      <p>The whole game as a free app for iPhone and iPad. ${APP.live ? 'Download it from the App Store today.' : 'It is in review with Apple now and will be on the App Store soon.'} Until then, it plays beautifully in Safari: press Play and turn your device sideways.</p>
      <p>${APP.live ? `<a class="btn btn-dark btn-big" href="${APP.url}"> Download on the App Store</a>` : '<a class="btn btn-dark" href="cats-and-bananas-app.html">📱 See the app</a>'} <a class="btn" href="../index.html"><span class="play-ico" aria-hidden="true">▶</span> Play now</a></p>
    </div>
    <div class="phone-row">${shotsApp.map(s => `<figure class="phone">${img(`img/app-iphone-${s}.webp`, 'Cats and Bananas on iPhone')}</figure>`).join('')}</div>
  </section>

  <section class="wrap block" id="explore" aria-labelledby="explore-h">
    <h2 id="explore-h">Explore Banana World</h2>
    ${cards(explore)}
  </section>

  <section class="wrap block" id="guides" aria-labelledby="guides-h">
    <h2 id="guides-h">Guides and walkthroughs</h2>
    ${cards([...hubs, ...guides])}
  </section>

  <section class="wrap block faq" id="faq" aria-labelledby="faq-h">
    <h2 id="faq-h">Questions and answers</h2>
    ${HOME.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n    ')}
  </section>
  ${APP_STRIP}
</main>`;
  return shell({ slug: 'index', title: HOME.title, description: HOME.description, jsonld: ld, body, ogAlt: HOME.hero.alt });
}

// ── an HTML list of every page (helps people and search engines find everything) ──
function allPages() {
  const groups = [['Games', GAME_ORDER.map(s => bySlug[s])], ['Explore', BASE.filter(p => p.kind === 'feature')], ['Guides', BASE.filter(p => p.kind === 'topic')]];
  for (const h of PAGES.filter(p => p.kind === 'hub')) groups.push([h.name, [h, ...PAGES.filter(p => p.parent === h.slug)]]);
  const seen = new Set(groups.flatMap(g => g[1].map(p => p.slug)));
  groups.push(['More', PAGES.filter(p => !seen.has(p.slug))]);
  const body = `
<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li><li aria-current="page">All pages</li></ol></nav>
<main id="main" class="wrap all-pages">
  <h1>Every page about Cats and Bananas</h1>
  <p class="lead">${PAGES.length + 1} pages of games, guides, walkthroughs, Lahore and Urdu.</p>
  ${groups.filter(g => g[1].length).map(([h, ps]) => `<section><h2>${esc(h)}</h2><ul class="pill-list">${ps.map(p => `<li><a href="${p.slug}.html"><span aria-hidden="true">${p.icon}</span> ${esc(p.name)}</a></li>`).join('')}</ul></section>`).join('\n  ')}
  <section><h2>Help</h2><ul class="pill-list"><li><a href="../privacy.html">Privacy policy</a></li><li><a href="../support.html">Support</a></li><li><a href="${SITE.contact}">Contact</a></li></ul></section>
</main>`;
  return shell({ slug: 'all-pages', title: 'All pages | Cats and Bananas', description: 'A list of every page about Cats and Bananas: all 20 games, guides, story walkthroughs, Hill Rally cars, pets, Lahore places, food and Urdu phrases.', jsonld: [crumbsLd([[SITE.name, INFO_URL], ['All pages', pageUrl('all-pages')]])], body, ogAlt: HOME.hero.alt });
}

// ── sitemap ──────────────────────────────────────────────────────────────────
function sitemap() {
  const pr = p => ({ game: '0.9', hub: '0.8', feature: '0.8', topic: '0.7', info: '0.6', item: '0.6' })[p.kind] || '0.5';
  const urls = [[INFO_URL, '1.0', null], ...PAGES.map(p => [pageUrl(p.slug), pr(p), p.hero.img]), [pageUrl('all-pages'), '0.4', null],
    [SITE.base, '0.9', null], [SITE.base + 'privacy.html', '0.3', null], [SITE.base + 'support.html', '0.3', null]];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(([u, p, im]) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod><priority>${p}</priority>${im ? `<image:image><image:loc>${INFO_URL}img/${im}.webp</image:loc></image:image>` : ''}</url>`).join('\n')}
</urlset>
`;
}

// ── write everything ─────────────────────────────────────────────────────────
mkdirSync(OUT, { recursive: true });
for (const p of PAGES) {
  for (const r of (p.list || [])) if (!bySlug[r]) throw new Error(`${p.slug}: unknown list page ${r}`);
  if (p.parent && !bySlug[p.parent]) throw new Error(`${p.slug}: unknown parent ${p.parent}`);
  if (!existsSync(join(OUT, `img/${p.hero.img}.webp`))) throw new Error(`${p.slug}: missing image ${p.hero.img}`);
  if (p.title.length > 75) console.warn('long title:', p.slug, p.title.length);
}
const keep = new Set(['index.html', 'all-pages.html', ...PAGES.map(p => p.slug + '.html')]);
for (const f of readdirSync(OUT)) if (f.endsWith('.html') && !keep.has(f)) { unlinkSync(join(OUT, f)); console.log('removed old', f); }
writeFileSync(join(OUT, 'index.html'), homePage());
for (const p of PAGES) writeFileSync(join(OUT, p.slug + '.html'), subPage(p));
writeFileSync(join(OUT, 'all-pages.html'), allPages());
writeFileSync(join(OUT, 'sitemap.xml'), sitemap());
console.log(`Built ${PAGES.length + 2} pages and sitemap.xml in info/`);
