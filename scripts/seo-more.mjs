// 🔎 SEO part 2: hundreds of detail pages built from the game's REAL data (cars, worlds, pets,
// levels, Lahore places, food, people, Urdu phrases, wardrobe, characters…). Every fact here comes
// from the game files it imports, or from the short hand-written notes below, which must stay true
// to the game. scripts/build-seo.mjs merges these pages with scripts/seo-pages.mjs.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHRASES } from '../js/world/Phrases.js';
import { FOODS } from '../js/world/Food.js';
import { STAMP_FACTS, PEOPLE_LHR } from '../js/world/data/lahore.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const json = p => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const RALLY = json('data/rally.json'), PETS = json('data/pets.json'), COS = json('data/cosmetics.json'), SHOP = json('data/shop.json'), POWERS = json('data/powers.json');
const LEVELS = Array.from({ length: 13 }, (_, i) => json(`data/levels/level${i + 1}.json`));

export const slugify = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const n = x => Number(x).toLocaleString('en-GB');
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const link = (slug, text) => `<a href="${slug}.html">${text}</a>`;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const P = [];   // every page made here
const add = p => (P.push(p), p);

// ─────────────────────────────────────────────────────────────── 🏁 Hill Rally cars
const CAR_NOTES = {
  buggy: 'The Banana Buggy is the car everyone starts with, and it costs nothing. It is balanced and forgiving, which makes it the best car for learning the gas-and-brake rhythm that Hill Rally is all about.',
  jeep: 'The Pawprint Jeep has the grippiest tyres in the garage. Pick it for Frosty Peaks, where ice patches make lighter cars slide, and for long, steep climbs where other cars spin their wheels.',
  tuktuk: 'The Zoom Tuk-Tuk is light and very quick off the line, but it flips easily. Ease off the gas on hills and it rewards you with speed; push too hard and you will be doing flips, which do pay bonus coins.',
  moto: 'Meow Moto is a tiny stunt bike and the lightest vehicle in the game. Wheelies and flips are easy, so it is the one to choose when a challenge asks for flips, air time or long wheelies.',
  truck: 'The Chonky Truck is heavy, with giant bouncy wheels. It is slow, but it almost never tips over, which makes it a calm, confidence-building choice for younger drivers.',
  rover: 'The Moon Rover runs on three wheels with super-soft springs, so it floats over bumps instead of bouncing off them. It feels right at home on Moon Base, where the low gravity makes every hill a jump.',
  rocket: 'The Rocket Kart is the only car with a 🚀 BOOST pedal (↑ or Space on a keyboard). Boosting launches you up hills and over gaps, but it burns extra Banana Juice, so save it for the steep bits. It is also the only car with its own Boost upgrade.',
  monster: 'The Kitty Monster Truck has enormous wheels and cat ears. It is the heaviest vehicle in the garage and climbs almost anything, rolling straight over bumps that stop smaller cars.',
  supercar: 'The Banana Supercar is the fastest car on the island: low, grippy and very quick. It is the most expensive car in the garage and the one to save up for.',
};
const cars = RALLY.vehicles, byMass = [...cars].sort((a, b) => a.mass - b.mass).map(v => v.id);
const carSlug = v => 'hill-rally-car-' + slugify(v.name);
const worldSlug = w => 'hill-rally-world-' + slugify(w.name);
for (const v of cars) {
  const wheels = v.wheels.length, big = Math.max(...v.wheels.map(w => w.r)), rank = byMass.indexOf(v.id) + 1;
  const weight = rank <= 3 ? 'one of the lightest' : rank >= 7 ? 'one of the heaviest' : 'a middle-weight';
  const others = cars.filter(c => c.id !== v.id).slice(0, 4).map(carSlug);
  add({
    slug: carSlug(v), kind: 'item', parent: 'hill-rally-cars', name: v.name, icon: v.icon, play: 'rally',
    title: `${v.name}: Hill Rally car guide | Cats and Bananas`,
    description: `${v.name} in Hill Rally: ${v.text} Price, how it drives, the best worlds for it and tips. Free hill climb game in your browser.`.slice(0, 158),
    h1: `${v.name} (Hill Rally car)`,
    lead: `${v.text} Here is everything about the ${v.name}: what it costs, how it handles and where it shines.`,
    hero: { img: 'g-rc-' + v.id, alt: `The ${v.name} driving over green hills in Hill Rally, with BRAKE and GAS pedals on screen` },
    facts: [['Price', v.price ? `🪙 ${n(v.price)}` : 'Free (your first car)'], ['Wheels', String(wheels)], ['Weight', cap(weight) + ' cars'], ['Boost pedal', v.boost || v.id === 'rocket' ? 'Yes' : 'No'], ['Game', 'Hill Rally']],
    sections: [
      { h: `About the ${v.name}`, html: `<p>${CAR_NOTES[v.id]}</p><p>It runs on <strong>${wheels} wheels</strong> (the biggest is ${big} units across in the game's physics) and is ${weight} of the nine vehicles in the garage.</p>` },
      { h: 'How to get it', html: v.price ? `<p>Open the 🔧 <strong>Garage</strong> in ${link('hill-rally', 'Hill Rally')}, flip through the cars with the ◀ ▶ arrows and buy the ${v.name} for <strong>🪙 ${n(v.price)}</strong>. Coins come from every game: a good Hill Rally run earns about 100–300 coins, and the 🏁 flags every 100 metres, flips, daily challenges and milestones add more. Once bought, the car is yours to keep.</p>` : `<p>You already have it. Every new player starts Hill Rally in the Banana Buggy, with nothing to buy.</p>` },
      { h: 'Upgrades', html: `<p>Every car can be upgraded in the garage with coins:</p>${ul(RALLY.upgrades.filter(u => !u.only || u.only === v.id).map(u => `${u.icon} <strong>${u.name}:</strong> ${u.text.toLowerCase()}.`))}` },
      { h: 'Tips for driving it', html: ul([
        rank <= 3 ? 'Light cars lift their nose quickly: tap the gas instead of holding it on steep hills.' : 'Heavier cars are steady: hold the gas on climbs and let the weight keep you down.',
        'In the air, gas tips you back and brake tips you forward. Use it to land on all wheels.',
        'Pick up every 🧃 Banana Juice can; running out of juice ends the run.',
        v.id === 'rover' ? 'Try it on Moon Base: the soft springs and low gravity make huge, floaty jumps.' : v.id === 'jeep' ? 'Try it on Frosty Peaks, where its grip really helps on the ice.' : v.id === 'rocket' ? 'Save the boost for the steepest climbs; boosting on flat ground wastes juice.' : 'Flips, big air and wheelies all pay bonus coins.',
      ]) },
    ],
    gallery: [{ img: 'rally-garage', alt: 'The Hill Rally garage with cars, upgrades and a list of worlds', cap: 'Buy and upgrade cars in the garage' }],
    related: ['hill-rally', 'hill-rally-cars', ...others.slice(0, 2)],
    faq: [
      [`How much does the ${v.name} cost?`, v.price ? `${n(v.price)} coins in the Hill Rally garage. Coins are earned by playing; there is nothing to buy with real money on the website.` : 'Nothing. It is the free car every player starts with.'],
      [`Is the ${v.name} good for beginners?`, ['buggy', 'truck', 'jeep'].includes(v.id) ? 'Yes. It is steady and hard to tip over, which suits beginners and younger children.' : 'It is better once you have learned to feather the gas. Beginners usually find the Banana Buggy or Chonky Truck easier.'],
    ],
  });
}
add({
  slug: 'hill-rally-cars', kind: 'hub', parent: 'hill-rally', name: 'All Hill Rally cars', icon: '🚗', play: 'rally',
  title: 'All 9 Hill Rally cars: prices, stats and tips | Cats and Bananas',
  description: 'Every car in Hill Rally, from the free Banana Buggy to the 12,000-coin Banana Supercar: prices, wheels, weight and which world each car suits best.',
  h1: 'Every Hill Rally car',
  lead: 'Hill Rally has nine vehicles, from the free Banana Buggy to the speedy Banana Supercar. Each one drives differently. Here they all are, cheapest first.',
  hero: { img: 'rally-garage', alt: 'The Hill Rally garage showing the Banana Buggy and its upgrades' },
  sections: [
    { h: 'Prices at a glance', html: `<table class="tbl"><thead><tr><th>Car</th><th>Price</th><th>What it is good at</th></tr></thead><tbody>${[...cars].sort((a, b) => a.price - b.price).map(v => `<tr><td>${v.icon} ${link(carSlug(v), v.name)}</td><td>${v.price ? '🪙 ' + n(v.price) : 'Free'}</td><td>${v.text}</td></tr>`).join('')}</tbody></table>` },
    { h: 'Which car should I buy first?', html: '<p>Most players save for the <strong>Pawprint Jeep</strong> first: its grip helps in every world. Stunt fans love <strong>Meow Moto</strong>, and younger children find the <strong>Chonky Truck</strong> the calmest because it almost never tips over.</p>' },
  ],
  list: [...cars].sort((a, b) => a.price - b.price).map(carSlug),
  related: ['hill-rally', 'hill-rally-worlds', 'doodle-lab', 'banana-dash'],
});

// ─────────────────────────────────────────────────────────────── 🌍 Hill Rally worlds
const FEAT = { bridge: 'wooden bridges', ramp: 'jump ramps', mud: 'sticky mud', rope: 'wobbly rope bridges', ice: 'slippy ice patches', lava: 'bouncy lava pools' };
const WORLD_NOTES = {
  meadow: 'Banana Meadow is the first world and the gentlest: rolling green hills under a sunny sky. It is the place to learn the controls and earn your first coins.',
  desert: 'Dune Desert has the tallest, longest hills in Hill Rally, and the sand is a little slippy, so your tyres grip less than on grass. Big dunes mean big jumps.',
  snow: 'Frosty Peaks is a snowy mountain world where more than half of the special road pieces are ice. Cars with good grip, like the Pawprint Jeep, do best here.',
  moon: 'Moon Base has about half the gravity of the other worlds, so every bump becomes a floaty jump and flips are easy. It even has its own space music.',
  jungle: 'Jungle Vines is short, sharp hills packed with bridges, rope bridges and mud. It is the busiest world, and the bumpiest.',
  volcano: 'Volcano Valley is the last world, with steep hills under a smoking volcano and pools of bouncy lava that throw your car into the air. Nobody gets hurt: it is all bounce.',
};
const worlds = RALLY.worlds;
worlds.forEach((w, i) => {
  const feats = Object.entries(w.features || {}).sort((a, b) => b[1] - a[1]).map(([k]) => FEAT[k]).filter(Boolean);
  const tallest = Math.max(...w.hills.map(h => h.amp));
  const prev = worlds.find(x => x.id === w.unlock?.from);
  add({
    slug: worldSlug(w), kind: 'item', parent: 'hill-rally-worlds', name: w.name, icon: w.icon, play: 'rally',
    title: `${w.name}: Hill Rally world guide | Cats and Bananas`,
    description: `${w.name} in Hill Rally: ${feats.length ? list(feats.slice(0, 3)) : 'hills'}. How to unlock it, the best car to drive and tips for a long run.`.slice(0, 158),
    h1: `${w.name} (Hill Rally world)`,
    lead: WORLD_NOTES[w.id],
    hero: { img: 'g-rw-' + w.id, alt: `A cat in the Banana Buggy driving through ${w.name} in Hill Rally` },
    facts: [['World', `${i + 1} of ${worlds.length}`], ['Gravity', w.g < 1000 ? 'Low (about half)' : 'Normal'], ['Watch out for', feats.length ? cap(list(feats.slice(0, 2))) : 'Hills'], ['Unlock', w.unlock ? `Drive ${w.unlock.m} m in ${prev?.name} or 🪙 ${n(w.unlock.coins)}` : 'Open from the start']],
    sections: [
      { h: `What is ${w.name} like?`, html: `<p>${WORLD_NOTES[w.id]}</p>${feats.length ? `<p>Along the road you will find ${list(feats)}.${w.grip ? ' The ground here grips less than grass, so take the corners of the hills gently.' : ''}</p>` : ''}` },
      { h: 'How to unlock it', html: w.unlock ? `<p>There are two ways. Drive <strong>${w.unlock.m} metres</strong> in one run in ${link(worldSlug(prev), prev.name)}, or buy it in the 🔧 Garage for <strong>🪙 ${n(w.unlock.coins)}</strong>. Driving there is free and only takes practice.</p>` : '<p>It is open from your very first drive.</p>' },
      { h: 'Tips', html: ul([
        w.id === 'moon' ? 'Low gravity means you fly further after every bump: let go of the gas in the air and steer with gas and brake.' : 'Ease off the gas just before the top of each hill so you do not take off too fast.',
        feats.includes(FEAT.ice) ? 'Cross ice slowly; spinning wheels on ice waste juice.' : feats.includes(FEAT.mud) ? 'Keep a steady speed through mud; stopping in it is hard to get out of.' : feats.includes(FEAT.lava) ? 'Lava bounces you up: lean with gas or brake to land on your wheels.' : 'Ramps are perfect for flips: lean back with the gas for a backflip.',
        `The tallest hills here are about ${tallest} units high${tallest > 150 ? ', the biggest in the game' : ''}.`,
        'A 🏁 flag every 100 metres pays coins, and a ghost car shows your best run.',
      ]) },
    ],
    related: ['hill-rally-worlds', 'hill-rally', 'hill-rally-cars', worlds[(i + 1) % worlds.length] ? worldSlug(worlds[(i + 1) % worlds.length]) : 'hill-rally'],
    faq: [[`How do I unlock ${w.name}?`, w.unlock ? `Drive ${w.unlock.m} m in one run in ${prev.name}, or pay ${n(w.unlock.coins)} coins in the garage.` : 'It is open from the start.'], [`What is the best car for ${w.name}?`, { meadow: 'Any car. The Banana Buggy is perfect for learning.', desert: 'A heavier car with big wheels, such as the Kitty Monster Truck, handles the big dunes well.', snow: 'The Pawprint Jeep, thanks to its grippy tyres.', moon: 'The Moon Rover, with its soft springs.', jungle: 'The Chonky Truck or Kitty Monster Truck, which roll over bumps and mud.', volcano: 'The Banana Supercar or Rocket Kart for speed, or the Monster Truck for safety.' }[w.id]]],
  });
});
add({
  slug: 'hill-rally-worlds', kind: 'hub', parent: 'hill-rally', name: 'All Hill Rally worlds', icon: '🌍', play: 'rally',
  title: 'All 6 Hill Rally worlds: how to unlock each one | Cats and Bananas',
  description: 'Banana Meadow, Dune Desert, Frosty Peaks, Moon Base, Jungle Vines and Volcano Valley: what is in each Hill Rally world and how to unlock it.',
  h1: 'Every Hill Rally world',
  lead: 'Hill Rally has six worlds, each with its own hills, hazards and music. You unlock the next world by driving far enough in the one before, or with coins.',
  hero: { img: 'g-rw-volcano', alt: 'The Banana Buggy in Volcano Valley, with a smoking volcano behind' },
  sections: [{ h: 'The road from Banana Meadow to Volcano Valley', html: `<ol>${worlds.map(w => `<li>${w.icon} ${link(worldSlug(w), w.name)}: ${w.unlock ? `drive ${w.unlock.m} m in the world before, or 🪙 ${n(w.unlock.coins)}` : 'open from the start'}.</li>`).join('')}</ol>` }],
  list: worlds.map(worldSlug),
  related: ['hill-rally', 'hill-rally-cars', 'fly-planes', 'banana-dash'],
});

// ─────────────────────────────────────────────────────────────── 🐾 pets
const PET_IMG = { fox: 'story-forest', crab: 'story-shore', owl: 'story-mountain', puppy: 'story-lab', mochi: 'story-moon', twinkle: 'story-moon', pebble: 'story-cubehaven', puff: 'story-map', grumjr: 'story-cubehaven', turbo: 'g-rc-buggy', blip: 'pets-adventure', bug: 'pets', butterfly: 'pets' };
const MOVE = { fly: 'flies beside you', walk: 'trots along behind you', hop: 'hops along after you' };
const petSlug = p => 'pet-' + slugify(p.name);
for (const p of PETS) {
  add({
    slug: petSlug(p), kind: 'item', parent: 'all-pets', name: p.name, icon: p.icon, play: 'house',
    title: `${p.name}: how to get this pet | Cats and Bananas`,
    description: `How to get ${p.name} in Cats and Bananas: ${p.how.replace(/[🛒🏁]/gu, '').trim()}. Its helper skill: ${p.perkText.replace(/[^\w\s,.!:'%-]/g, '').trim()}.`.slice(0, 158),
    h1: `${p.icon} ${p.name}`,
    lead: `${p.name} is one of 13 pets in Cats and Bananas. It ${MOVE[p.move] || 'follows you'} through every game, and its helper skill is: <strong>${p.perkText}</strong>.`,
    hero: { img: PET_IMG[p.id] || 'pets', alt: `A scene from Cats and Bananas where you can meet ${p.name}` },
    facts: [['How to get it', p.how], ['Helper skill', p.perkText], ['Moves', cap(p.move)], ['Price', p.price ? `🪙 ${n(p.price)} in the Shop` : 'Found, not bought']],
    sections: [
      { h: `How to get ${p.name}`, html: `<p><strong>${p.how}.</strong> ${p.price ? `It costs 🪙 ${n(p.price)} in the 🛒 Banana Bazaar shop, using coins you earn by playing.` : 'You cannot buy it: you meet it on your adventures, which makes it a lovely surprise.'}</p>` },
      { h: 'What it does', html: `<p>Choose ${p.name} in the 🐾 Pet Den and it ${MOVE[p.move] || 'follows you'} in the Story Adventure, rides on the back of your Hill Rally car and walks beside you in town. Its skill: ${p.perkText}.</p>` },
      { h: 'Growing up', html: `<p>Like every pet, ${p.name} grows from 🍼 Baby to 🌱 Junior to 🌳 Grown-up when you feed, bath, play with and brush it in the Pet Den. Care for it as a grown-up on five different days and it turns ✨ <strong>Golden</strong>. Pets never get hungry or sad while you are away. Read more in ${link('pets', 'Pets that grow up')}.</p>` },
    ],
    related: ['all-pets', 'pets', 'story-adventure', PETS[(PETS.indexOf(p) + 1) % PETS.length] && petSlug(PETS[(PETS.indexOf(p) + 1) % PETS.length])],
    faq: [[`How do I get ${p.name}?`, p.how + '.'], [`What does ${p.name} do?`, p.perkText + '.']],
  });
}
add({
  slug: 'all-pets', kind: 'hub', parent: 'pets', name: 'Every pet and how to get it', icon: '🐾', play: 'house',
  title: 'All 13 pets in Cats and Bananas and how to get them',
  description: 'The complete pet list for Cats and Bananas: where to find all 13 pets, their helper skills and which ones you can buy in the shop.',
  h1: 'Every pet and how to get it',
  lead: 'There are 13 pets to collect. Most are found in the Story Adventure, two are in the shop and a few are prizes. Here is where to find each one.',
  hero: { img: 'pets', alt: 'The Pet Den with Kit the Fox Cub and care buttons' },
  sections: [{ h: 'Pet checklist', html: `<table class="tbl"><thead><tr><th>Pet</th><th>How to get it</th><th>Skill</th></tr></thead><tbody>${PETS.map(p => `<tr><td>${p.icon} ${link(petSlug(p), p.name)}</td><td>${p.how}</td><td>${p.perkText}</td></tr>`).join('')}</tbody></table>` }],
  list: PETS.map(petSlug),
  related: ['pets', 'story-adventure', 'banana-book', 'cat-games-online'],
});

// ─────────────────────────────────────────────────────────────── 📖 story levels and powers
const LVL_IMG = ['story-lab', 'story-forest', 'story-shore', 'story-mountain', 'story-lab', 'story-moon', 'story-moon', 'story-moon', 'story-cubehaven', 'story-map', 'story-map', 'story-map', 'story-cubehaven'];
const CH = i => i < 5 ? [1, 'The Green Capsule'] : i < 8 ? [2, 'The Gloom Crown'] : [3, "The Builder's Heart"];
const lvlSlug = (l, i) => `story-level-${i + 1}-${slugify(l.name)}`;
const clean = s => String(s).replace(/\{buddy\}/g, 'your friend').replace(/\s+/g, ' ').trim();
LEVELS.forEach((l, i) => {
  const [ch, chName] = CH(i), pet = PETS.find(p => p.id === l.petReward), pw = POWERS[l.unlockPower];
  const coins = l.objects.filter(o => o.type === 'coin').length;
  add({
    slug: lvlSlug(l, i), kind: 'item', parent: 'story-levels', name: `Level ${i + 1}: ${l.name}`, icon: '📖', play: 'map',
    title: `Story Level ${i + 1}: ${l.name} walkthrough | Cats and Bananas`,
    description: `Walkthrough for ${l.name}, level ${i + 1} of the Cats and Bananas Story Adventure: every task in order${pet ? `, how to get ${pet.name}` : ''}${pw ? ` and the ${pw.name} power` : ''}.`.slice(0, 158),
    h1: `Level ${i + 1}: ${l.name}`,
    lead: `Chapter ${ch}, <em>${chName}</em>. ${l.name} has ${l.tasks.length} tasks to complete${pet ? `, and ${pet.icon} ${pet.name} is waiting here` : ''}${pw ? `. You also gain the ${pw.icon} ${pw.name} power` : ''}.`,
    hero: { img: LVL_IMG[i], alt: `A scene from ${l.name} in the Cats and Bananas Story Adventure` },
    facts: [['Chapter', `${ch}: ${chName}`], ['Tasks', String(l.tasks.length)], ['Coins to find', String(coins)], ...(pet ? [['Pet', `${pet.icon} ${pet.name}`]] : []), ...(pw ? [['Power', `${pw.icon} ${pw.name}`]] : [])],
    sections: [
      { h: 'Walkthrough: every task in order', html: `<ol>${l.tasks.map(t => `<li>${clean(t.text)}</li>`).join('')}</ol><p>The current task always shows at the top of the screen, so you never get lost.</p>` },
      { h: 'Stars and secrets', html: `<p>Every level has three ⭐ stars: one for finishing, one for finding all <strong>${coins} hidden coins</strong> and one for a secret 📜 note. ${l.objects.some(o => o.type === 'dig') ? 'Look for sparkly ✨ dig spots too: they hide treasure.' : ''}</p>` },
      ...(pw ? [{ h: `The ${pw.name} power`, html: `<p>${pw.icon} <strong>${pw.name}:</strong> ${pw.desc.toLowerCase()}. Press ✨ POWER (or F) to use it. See ${link('story-power-' + l.unlockPower, `the ${pw.name} power guide`)}.</p>` }] : []),
      ...(pet ? [{ h: `Meet ${pet.name}`, html: `<p>${pet.how}. ${pet.name}'s skill: ${pet.perkText}. ${link(petSlug(pet), `Read the ${pet.name} guide`)}.</p>` }] : []),
      { h: 'Kind by design', html: '<p>There is no scary dying. If your hero gets too hungry or thirsty they take a nap and wake at the last checkpoint. Every level is open from the start, so you can play them in any order.</p>' },
    ],
    related: ['story-levels', 'story-adventure', LEVELS[i + 1] ? lvlSlug(LEVELS[i + 1], i + 1) : lvlSlug(LEVELS[0], 0), i > 0 ? lvlSlug(LEVELS[i - 1], i - 1) : 'all-pets'],
    faq: [[`How many tasks are in ${l.name}?`, `${l.tasks.length}. The first is "${clean(l.tasks[0].text)}" and the last is "${clean(l.tasks[l.tasks.length - 1].text)}".`], ['Can I lose?', 'No. There is no game over. A hungry or thirsty hero just takes a nap and carries on from the last checkpoint.']],
  });
});
add({
  slug: 'story-levels', kind: 'hub', parent: 'story-adventure', name: 'All 13 story levels', icon: '📖', play: 'map',
  title: 'Story Adventure walkthrough: all 13 levels | Cats and Bananas',
  description: 'A level-by-level walkthrough of the Cats and Bananas Story Adventure: three chapters, 13 levels, every task, pet and power.',
  h1: 'Story Adventure: every level',
  lead: 'The Story Adventure has 13 levels in three chapters. Each page below lists every task in order, the coins to find, and the pets and powers you meet.',
  hero: { img: 'story-map', alt: 'The Chapter 3 level map with islands for each level' },
  sections: [1, 2, 3].map(c => ({ h: `Chapter ${c}: ${CH(c === 1 ? 0 : c === 2 ? 5 : 8)[1]}`, html: `<ol start="${c === 1 ? 1 : c === 2 ? 6 : 9}">${LEVELS.map((l, i) => [l, i]).filter(([, i]) => CH(i)[0] === c).map(([l, i]) => `<li>${link(lvlSlug(l, i), l.name)} (${l.tasks.length} tasks)</li>`).join('')}</ol>` })),
  list: LEVELS.map(lvlSlug),
  related: ['story-adventure', 'story-powers', 'all-pets', 'cat-games-online'],
});
for (const [id, pw] of Object.entries(POWERS)) {
  const lv = LEVELS.findIndex(l => l.unlockPower === id);
  add({
    slug: 'story-power-' + id, kind: 'item', parent: 'story-powers', name: `${pw.name} power`, icon: pw.icon, play: 'map',
    title: `The ${pw.name} power in the Story Adventure | Cats and Bananas`,
    description: `How the ${pw.icon} ${pw.name} power works in the Cats and Bananas Story Adventure: ${pw.desc.toLowerCase()}. Where you get it and where to use it.`.slice(0, 158),
    h1: `${pw.icon} The ${pw.name} power`,
    lead: `${pw.desc}. It is one of the four powers your hero gathers in Chapter 1, and it waits ${pw.cooldown} seconds between uses.`,
    hero: { img: LVL_IMG[lv] || 'story-forest', alt: `A level in the Story Adventure where the ${pw.name} power is used` },
    facts: [['Get it in', `Level ${lv + 1}: ${LEVELS[lv].name}`], ['Cool-down', `${pw.cooldown} seconds`], ['Button', '✨ POWER or F']],
    sections: [
      { h: 'Where you get it', html: `<p>You gain ${pw.name} in ${link(lvlSlug(LEVELS[lv], lv), `Level ${lv + 1}: ${LEVELS[lv].name}`)}.</p>` },
      { h: 'Where to use it', html: ul(LEVELS.flatMap((l, i) => l.tasks.filter(t => new RegExp(pw.name, 'i').test(t.text)).map(t => `${link(lvlSlug(l, i), l.name)}: ${clean(t.text)}`)).slice(0, 8)) },
      { h: 'All four powers', html: `<p>${Object.values(POWERS).map(p => `${p.icon} ${p.name}`).join(', ')}. In Level 5 you brew a cure using all four in order: 🌱 → 🌪️ → 🌊 → 🌌.</p>` },
    ],
    related: ['story-powers', 'story-levels', 'story-adventure', 'all-pets'],
  });
}
add({
  slug: 'story-powers', kind: 'hub', parent: 'story-adventure', name: 'The four powers', icon: '✨', play: 'map',
  title: 'Earth, Wind, Water and Space: the four story powers | Cats and Bananas',
  description: 'The four magic powers of the Cats and Bananas Story Adventure, where each one is found and the puzzles it solves.',
  h1: 'The four powers', lead: 'In Chapter 1 your hero gathers four gentle powers. Each one solves a different kind of puzzle.',
  hero: { img: 'story-mountain', alt: 'Starlight Mountain at night with glowing flowers' },
  sections: [{ h: 'The powers', html: ul(Object.entries(POWERS).map(([id, p]) => `${p.icon} ${link('story-power-' + id, p.name)}: ${p.desc}.`)) }],
  list: Object.keys(POWERS).map(id => 'story-power-' + id),
  related: ['story-adventure', 'story-levels', 'all-pets', 'cat-games-online'],
});

export const MORE_A = P;
