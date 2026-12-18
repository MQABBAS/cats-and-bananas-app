// 🔎 SEO part 2c: wardrobe, characters, flight routes, arcade and party minigames, age modes, and
// the "about this game" pages (the iPhone and iPad app, about, press kit, accessibility).
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slugify } from './seo-more.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const json = p => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const COS = json('data/cosmetics.json');
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const link = (slug, text) => `<a href="${slug}.html">${text}</a>`;
const P = [], add = p => (P.push(p), p);

// set APP_LIVE to true once Apple has approved the app (the App Store link then shows everywhere)
export const APP = { live: false, url: 'https://apps.apple.com/app/id6849268589', name: 'Cats and Bananas: Banana World' };

// ─────────────────────────────────────────────────────────────── 👕 wardrobe
const SLOTS = [
  ['hat', 'hats', 'Hats and crowns', '🎩', 'From a party hat to a golden crown and a racing helmet, hats sit on every character kind.'],
  ['eyes', 'glasses', 'Glasses and goggles', '😎', 'Sunglasses, heart glasses and speedy goggles.'],
  ['neck', 'necklaces-and-capes', 'Necklaces and capes', '🎀', 'Bow ties, a seashell necklace, a starry cape and the kurta you design in Lahore.'],
  ['face', 'face-paint-and-auras', 'Face paint and auras', '✨', 'Rainbow face paint, heart and star stamps, and glowing auras.', ['face', 'aura']],
];
for (const [slot, sl, name, icon, lead, slots] of SLOTS) {
  const items = COS.filter(c => (slots || [slot]).includes(c.slot));
  add({
    slug: 'wardrobe-' + sl, kind: 'item', parent: 'wardrobe', name, icon, play: 'house',
    title: `${name}: every one and how to get it | Cats and Bananas`,
    description: `All ${items.length} ${name.toLowerCase()} in Cats and Bananas and how to get each one: shop prices in coins and the ones you earn by playing.`.slice(0, 158),
    h1: `${icon} ${name}`, lead: `${lead} There are ${items.length} to collect.`,
    hero: { img: 'studio', alt: 'The Character Studio where you dress your hero in Cats and Bananas' },
    facts: [['Items', String(items.length)], ['Where to wear them', 'Every game']],
    sections: [
      { h: 'The full list', html: `<table class="tbl"><thead><tr><th>Item</th><th>How to get it</th></tr></thead><tbody>${items.map(c => `<tr><td>${c.icon} ${c.name}</td><td>${c.how || (c.price ? `🪙 ${c.price} in the 🛒 Banana Bazaar` : 'Earned by playing (a story or game reward)')}</td></tr>`).join('')}</tbody></table>` },
      { h: 'How dressing up works', html: '<p>Open the 👕 Wardrobe from your 📱 Phone or the mirror at home. Anything you own can be worn in every game: in the Story Adventure, the rally car, the town and on trips to Lahore. Every hat fits every character, from cats to parrots to people.</p>' },
    ],
    related: ['wardrobe', 'characters', 'doodle-lab', 'my-home-designer'],
  });
}
add({
  slug: 'wardrobe', kind: 'hub', parent: 'banana-island', name: 'Wardrobe: hats, glasses and more', icon: '👕', play: 'house',
  title: `All ${COS.length} wardrobe items: hats, glasses, capes | Cats and Bananas`,
  description: `Every hat, pair of glasses, necklace, cape and aura in Cats and Bananas (${COS.length} in all) and how to get them, including a hat you draw yourself.`,
  h1: 'The wardrobe', lead: `Dress up your hero with ${COS.length} items, plus a hat you draw yourself in Doodle Lab and a kurta you design in Lahore.`,
  hero: { img: 'studio', alt: 'The Character Studio' },
  sections: [{ h: 'Make your own', html: `<p>Two items are designed by you: <strong>My Doodle Hat</strong>, drawn in ${link('doodle-lab', 'Doodle Lab')}, and the <strong>Lahore Kurta</strong>, made at ${link('lahore-tailor', 'Master Saleem\'s tailor shop')}.</p>` }],
  list: SLOTS.map(s => 'wardrobe-' + s[1]), related: ['characters', 'doodle-lab', 'lahore-tailor', 'my-home-designer'],
});

// ─────────────────────────────────────────────────────────────── 🐱 characters
const KINDS = [
  ['cat', '🐱', 'Cat', 'Free', 'The original hero. Cats come in lots of patterns (tabby, calico and more) and, in the Story Adventure, can climb rocky walls.'],
  ['chicken', '🐔', 'Chicken Banana', 'Free', 'A cheerful banana-yellow chicken. In the Story Adventure, Chicken Bananas can glide through the air.'],
  ['dog', '🐶', 'Dog', 'Free', 'A friendly pup with floppy ears, in any colours you like.'],
  ['person', '🧒', 'Person', 'Free', 'Make a person just like you: choose skin tone, hair, a hijab, turban or cap, glasses, and a wheelchair if you like. Shown with care, never as a joke.'],
  ['bunny', '🐰', 'Bunny', '🪙 300', 'Long ears and a fluffy tail.'],
  ['fox', '🦊', 'Fox', '🪙 500', 'A clever fox with a big bushy tail.'],
  ['panda', '🐼', 'Panda', '🪙 800', 'A round, cuddly panda.'],
  ['parrot', '🦜', 'Parrot', '🪙 1,200', 'A bright, chatty parrot.'],
];
for (const [id, icon, name, price, about] of KINDS) add({
  slug: 'character-' + id, kind: 'item', parent: 'characters', name: `Play as a ${name.toLowerCase()}`, icon, play: 'title',
  title: `Play as a ${name.toLowerCase()} in Cats and Bananas`,
  description: `Make your own ${name.toLowerCase()} hero in Cats and Bananas: colours, patterns, a voice and outfits, then play every game as them. Free in your browser.`,
  h1: `${icon} Play as a ${name.toLowerCase()}`, lead: about,
  hero: { img: 'studio', alt: 'The Character Studio, where you design your hero' },
  facts: [['Price', price === 'Free' ? 'Free' : `${price} (your first character can be any kind, free)`], ['Crew', 'Up to 4 characters per player']],
  sections: [
    { h: 'Design your hero', html: `<p>In the 🎨 <strong>Character Studio</strong> you choose colours, a pattern and a name, and give your ${name.toLowerCase()} its own voice: a flavour (squeaky, deep, bubbly or soft), pitch and speed, with a live preview. Your hero then appears in every game: driving in Hill Rally, running in Banana Dash, flying from Sky Port and walking around Lahore.</p>` },
    { h: 'Your crew', html: `<p>Each player can keep a crew of up to 4 characters and swap between them at home or from the 📱 Phone. ${price === 'Free' ? '' : `The ${name.toLowerCase()} costs ${price} coins as an extra crew member, but your very first character can be any kind, free.`}</p>` },
  ],
  related: ['characters', 'wardrobe', 'cat-games-online', 'kids-games-online-free'],
});
add({
  slug: 'characters', kind: 'hub', parent: 'banana-island', name: 'Characters you can play', icon: '🎨', play: 'title',
  title: 'Every character you can play in Cats and Bananas',
  description: 'Play as a cat, Chicken Banana, dog, bunny, fox, panda, parrot or a person in Cats and Bananas, each with its own colours and voice.',
  h1: 'Characters you can play', lead: 'Eight kinds of hero, each with your choice of colours, pattern and voice.',
  hero: { img: 'studio', alt: 'The Character Studio' }, sections: [], list: KINDS.map(k => 'character-' + k[0]),
  related: ['wardrobe', 'all-pets', 'cat-games-online', 'banana-island'],
});

// ─────────────────────────────────────────────────────────────── 🛫 Fly! routes
const ROUTES = [
  ['banana', 'Banana Island', '🏝️', 0, 'gulls', 'A gentle first flight over the sea around Banana Island.'],
  ['sunny', 'Sunny Isle', '🌴', 0, 'balloons and gulls', 'A hop over to Sunny Isle, with hot-air balloons to fly around.'],
  ['lahore', 'Lahore', '🕌', 3, 'kites, pigeons and minarets', 'A flight to Lahore, past kites, pigeons and minarets. With a city ticket you can then walk into the city.'],
  ['snow', 'Snowy Peak', '🏔️', 6, 'storm clouds, gulls and mountains', 'A higher, colder route between mountain peaks, with wind that pushes your plane about.'],
  ['jungle', 'Jungle Falls', '🦜', 9, 'parrots, storms and balloons', 'A long, hilly route over the jungle and its waterfalls.'],
  ['moon', 'The Moon', '🌙', 12, 'asteroids', 'All the way to the Moon, in low gravity. Wings are not enough: you need a 🚀 rocket engine from the Hangar.'],
];
for (const [id, name, icon, need, obs, about] of ROUTES) add({
  slug: 'fly-to-' + slugify(name), kind: 'item', parent: 'fly-planes', name: `Fly to ${name}`, icon, play: 'fly',
  title: `Fly to ${name}: Fly! route guide | Cats and Bananas`,
  description: `How to fly to ${name} in Fly!, the free plane game in Cats and Bananas: ${obs} to dodge, ${need ? `${need} flying stars to unlock` : 'open from the start'} and landing tips.`.slice(0, 158),
  h1: `Fly to ${name}`, lead: about,
  hero: { img: id === 'banana' || id === 'sunny' ? 'fly' : 'fly-routes', alt: `Flying a plane in Fly! in Cats and Bananas` },
  facts: [['Unlock', need ? `${need} ⭐ flying stars` : 'Open from the start'], ['Dodge', obs], ...(id === 'moon' ? [['Needs', '🚀 Rocket engine']] : [])],
  sections: [
    { h: 'The route', html: `<p>${about} Fly through rings, collect bananas and dodge ${obs}. Bumping into things costs a heart, and running out just means your plane needs a rest and you try again.</p>` },
    { h: 'Landing', html: '<p>At the end, line up with the runway and come down gently. A softer, straighter landing earns more ⭐ stars, and stars open the next routes.</p>' },
    { h: 'Your plane', html: `<p>The plane you fly is the one you build and paint in the ${link('plane-hangar', 'Plane Hangar')}, and its parts change how it flies.</p>` },
  ],
  related: ['fly-planes', 'plane-hangar', 'sky-port-airport', id === 'lahore' ? 'lahore-city-trip' : 'control-tower'],
});

// ─────────────────────────────────────────────────────────────── 🕹️ arcade and 🎉 party minigames
const ARCADE = [
  ['star-catch', 'Star Catch', '⭐', 'arcade-star', 4, 'Catch 15 stars as fast as you can. Use ◀ ▶ or tap where to go. Your best time is saved.'],
  ['surf-contest', 'Surf Contest', '🏄', 'arcade-surf', 3, 'Ride the waves for 45 seconds and grab stars. Tap or ▲ to jump.'],
  ['rocket-flight', 'Rocket Flight', '🚀', 'arcade', 6, 'Fly through space for 45 seconds, dodge rocks and grab stars. ▲ ▼ or tap up and down.'],
  ['mine-cart', 'Mine Cart', '🛤️', 'arcade', 10, 'Race through the mine for 42 seconds and collect gems. ▲ ▼ or tap up and down.'],
  ['balloon-flight', 'Balloon Flight', '🎈', 'arcade', 11, 'Float up to the Cloud Temple and pop coin balloons for 45 seconds. ▲ ▼ or tap.'],
];
for (const [sl, name, icon, img, lvl, how] of ARCADE) add({
  slug: 'arcade-' + sl, kind: 'item', parent: 'minigame-arcade', name, icon, play: 'arcade',
  title: `${name}: free minigame | Cats and Bananas Arcade`,
  description: `${name} is a quick, free minigame in the Cats and Bananas arcade: ${how.split('.')[0].toLowerCase()}. Play it in your browser.`.slice(0, 158),
  h1: `${icon} ${name}`, lead: how,
  hero: { img, alt: `${name} in the Cats and Bananas Minigame Arcade` },
  facts: [['From', `Story Level ${lvl}`], ['Length', 'Under a minute'], ['Players', '1']],
  sections: [
    { h: 'How to play', html: `<p>${how}</p>` },
    { h: 'Where it comes from', html: `<p>${name} first appears in Level ${lvl} of the ${link('story-adventure', 'Story Adventure')}, and the 🕹️ ${link('minigame-arcade', 'Minigame Arcade')} lets you replay it any time to beat your best score.</p>` },
  ],
  related: ['minigame-arcade', 'party-pack', 'story-adventure', 'block-pop'],
});
const PARTY = [
  ['balloon-pump', 'Balloon Pump', '🎈', 'Tap your button as fast as you can to blow up your balloon. POP! Then the next one. The most balloons popped when time runs out wins. A handicap makes little hands\' balloons smaller, so a 4-year-old can beat a teenager.'],
  ['banana-bumpers', 'Banana Bumpers', '🍌', 'Everyone rides a banana bumper-boat on a round island in the sea. Your boat turns by itself: HOLD your button to stop turning and charge, LET GO to dash. Bump the others into the water. The last boat on the island wins the round.'],
  ['green-light', 'Green Light!', '🚦', 'Watch the traffic light. The first to tap when it turns GREEN wins the point. Tap too early and you go "oops!" and sit out that light. First to 5 points wins.'],
  ['star-catch-party', 'Star Catch Party', '⭐', 'Everyone runs along the ground with a basket in their colour. ⭐ = 1 point, 🌟 golden = 3. Dodge the grumpy gloom-blobs: they make you dizzy!'],
];
for (const [sl, name, icon, how] of PARTY) add({
  slug: 'party-' + sl, kind: 'item', parent: 'party-pack', name, icon, play: 'party',
  title: `${name}: a party game for 1 to 4 players | Cats and Bananas`,
  description: `${name} is a family party game for up to 4 players on one device. ${how.split('.')[0]}. Free in your browser.`.slice(0, 158),
  h1: `${icon} ${name}`, lead: how.split('. ').slice(0, 2).join('. ') + '.',
  hero: { img: sl === 'banana-bumpers' ? 'party-bumpers' : 'party-menu', alt: `${name} in the Cats and Bananas Party Pack` },
  facts: [['Players', '1 to 4 on one device'], ['Controls', 'One button each']],
  sections: [
    { h: 'How to play', html: `<p>${how}</p>` },
    { h: 'Playing together', html: '<p>Party Pack games use one button per player, so up to four people can share one tablet, phone or keyboard. Little players get a gentler speed in 🐣 Little mode.</p>' },
  ],
  related: ['party-pack', 'family-party-games', 'draw-and-guess', 'minigame-arcade'],
});

// ─────────────────────────────────────────────────────────────── 🐣 age modes
const AGES = [
  ['little', '🐣', 'Little', '4–6', 'No game over, big buttons, gentle pace.', ['Big buttons and Calm mode switch on automatically.', 'Hill Rally gives about a third more Banana Juice and the car tips less.', 'Banana Dash runs at three-quarters speed with unlimited lives.', 'Party games run a little slower.', 'No adverts are ever shown to Little profiles in the app.']],
  ['explorer', '😺', 'Explorer', '7–11', 'The normal game. Just right.', ['Normal speed everywhere.', 'Banana Dash gives 2 lives.', 'Hill Rally cars wheelie and spin a bit more.']],
  ['pro', '🔥', 'Pro', '12+', 'Faster, harder, leaderboards and records.', ['Banana Dash runs a quarter faster with 1 life.', 'Hill Rally gives less juice and the cars are the most tippy.', 'Party games run faster.']],
];
for (const [id, icon, name, ages, text, pts] of AGES) add({
  slug: 'age-mode-' + id, kind: 'item', parent: 'parents-guide', name: `${name} mode (ages ${ages})`, icon, play: 'hub',
  title: `${name} mode for ages ${ages} | Cats and Bananas`,
  description: `${name} mode in Cats and Bananas, made for ages ${ages}: ${text.toLowerCase()} Exactly what changes in each game.`.slice(0, 158),
  h1: `${icon} ${name} mode (ages ${ages})`, lead: text,
  hero: { img: 'hub', alt: 'Banana Island, the main map of Cats and Bananas' },
  facts: [['Ages', ages], ['Change it', 'Any time, per player']],
  sections: [
    { h: 'What changes', html: ul(pts) },
    { h: 'Changing modes', html: '<p>Each player picks a mode when they make their hero, and you can change it later in ⚙️ Settings. Modes are per player, so brothers and sisters on one device can each have their own.</p>' },
  ],
  related: ['parents-guide', ...AGES.filter(a => a[0] !== id).map(a => 'age-mode-' + a[0]), 'kids-games-online-free'],
});

// ─────────────────────────────────────────────────────────────── 📱 the app and about pages
const shots = ['1-hub', '2-town', '3-rally', '4-garden', '5-home', '6-story'];
const CAPS = { '1-hub': 'Banana Island, the main map', '2-town': 'Walk around town', '3-rally': 'Hill Rally', '4-garden': 'Banana Garden', '5-home': 'Decorate your home', '6-story': 'The Story Adventure' };
add({
  slug: 'cats-and-bananas-app', kind: 'info', name: 'iPhone and iPad app', icon: '📱', play: 'title',
  title: 'Cats and Bananas: Banana World for iPhone and iPad',
  description: 'Cats and Bananas: Banana World is coming to iPhone and iPad as a free app. Screenshots, features, privacy and how ads work for families.',
  h1: 'Cats and Bananas for iPhone and iPad', lead: `<strong>${APP.name}</strong> brings every game, the walkable town and the Lahore trip to iPhone and iPad as a free app.`,
  hero: { img: 'app-iphone-1-hub', alt: 'Cats and Bananas on iPhone: Banana Island, the main map' },
  facts: [['Price', 'Free'], ['Devices', 'iPhone and iPad'], ['Age rating', '9+ (cartoon action)'], ['Status', APP.live ? 'On the App Store' : 'In review with Apple']],
  sections: [
    { h: 'What is in the app', html: '<p>The same game you can play here in the browser: the Story Adventure, Hill Rally, Build World, Banana Dash, Block Pop, Party Pack, the arcade, Doodle Lab, Squishy Studio, Banana Garden, Doodle Bridge, Draw &amp; Guess, Obby Maker, the Sky Port games, the walkable town, pets, your home and the trip to Lahore.</p>' },
    { h: 'Kind adverts that keep it free', html: '<p>To keep the app free it shows a few non-personalised, family-rated (G) Google adverts at calm moments: never during play, never on 🐣 Little profiles, and every video for coins is the player\'s own choice. The web version has no ads.</p>' },
    { h: 'Gentle reminders, off by default', html: '<p>Grown-ups can switch on a friendly play reminder in 📱 Phone › 👪 Parents (behind a grown-up question). It is a local notification at 4, 5 or 6 pm on days nobody has played, and it fades out after a week. Nothing is sent to a server.</p>' },
    { h: 'Privacy', html: `<p>No accounts, no chat and no strangers. Progress is saved on the device. Read the full ${'<a href="../privacy.html">privacy policy</a>'}.</p>` },
    { h: 'iPhone screenshots', html: `<div class="gallery app-shots">${shots.map(s => `<figure>[[img:app-iphone-${s}|Cats and Bananas on iPhone: ${CAPS[s]}]]<figcaption>${CAPS[s]}</figcaption></figure>`).join('')}</div>` },
    { h: 'iPad screenshots', html: `<div class="gallery app-shots ipad">${shots.map(s => `<figure>[[img:app-ipad-${s}|Cats and Bananas on iPad: ${CAPS[s]}]]<figcaption>${CAPS[s]}</figcaption></figure>`).join('')}</div>` },
  ],
  related: ['banana-island', 'parents-guide', 'kids-games-online-free', 'hill-rally'],
  faq: [['Is the app free?', 'Yes. Everything can be earned by playing. A few family-safe adverts help keep it free, and videos for extra coins are always optional.'], ['Do I need an account?', 'No. There are no accounts, no chat and no sign-in.'], ['Will my web progress move to the app?', 'Use ⚙️ Settings › 💾 Backup code in the browser and 📥 Restore in the app.']],
});
add({
  slug: 'about', kind: 'info', name: 'About Cats and Bananas', icon: '🍌', play: 'title',
  title: 'About Cats and Bananas | a cosy game for all ages',
  description: 'About Cats and Bananas: who makes it, why it is free, how it keeps children safe and what is coming next.',
  h1: 'About Cats and Bananas', lead: 'Cats and Bananas is a family game made in the UK by SQ Websites. It started as a story about a cat in a silly scientist\'s lab and grew into a whole little world.',
  hero: { img: 'hub', alt: 'Banana Island' },
  sections: [
    { h: 'What we believe', html: ul(['Play should be kind: no scary dying, silly villains who say sorry and no game over in 🐣 Little mode.', 'Children\'s privacy comes first: no chat, no accounts and no strangers.', 'Everything can be earned by playing. No loot boxes, no fake countdowns and no guilt streaks.', 'Cultures are shown with care and respect.']) },
    { h: 'Get in touch', html: '<p>Questions, ideas or a bug to report? Use the <a href="https://www.sqwebsites.co.uk/#contact">contact form</a> or read the <a href="../support.html">support page</a>.</p>' },
  ],
  related: ['parents-guide', 'cats-and-bananas-app', 'press-kit', 'accessibility'],
});
add({
  slug: 'press-kit', kind: 'info', name: 'Press kit', icon: '📰', play: 'title',
  title: 'Cats and Bananas press kit: facts, screenshots and logo',
  description: 'The Cats and Bananas press kit: fact sheet, description, features, screenshots and the app icon for journalists, bloggers and teachers.',
  h1: 'Press kit', lead: 'Everything you need to write about Cats and Bananas.',
  hero: { img: 'app-ipad-1-hub', alt: 'Cats and Bananas on iPad' },
  sections: [
    { h: 'Fact sheet', html: ul(['<strong>Name:</strong> Cats and Bananas (Banana World). App Store name: Cats and Bananas: Banana World.', '<strong>Developer:</strong> SQ Websites, United Kingdom.', '<strong>Platforms:</strong> web browsers (phone, tablet, computer); iPhone and iPad.', '<strong>Price:</strong> free.', '<strong>Ages:</strong> all ages, with modes for 4–6, 7–11 and 12+.', '<strong>Players:</strong> 1 to 4 per device (Draw &amp; Guess: 2 to 8).']) },
    { h: 'Short description', html: '<p>A cosy, colourful world of 17 games: a story adventure, hill racing, building, gardening, a whole airport, party games and a walkable town, plus a trip to Lahore with Urdu phrases, food and cricket. No chat, no accounts.</p>' },
    { h: 'Logo and screenshots', html: '<p>The app icon: <a href="../icons/icon-512.png">512 × 512 PNG</a>. Screenshots are on the <a href="cats-and-bananas-app.html">app page</a> and every game page. You are welcome to use them when writing about the game.</p>' },
  ],
  related: ['about', 'cats-and-bananas-app', 'parents-guide', 'banana-island'],
});
add({
  slug: 'accessibility', kind: 'info', name: 'Accessibility', icon: '♿', play: 'title',
  title: 'Accessibility in Cats and Bananas: settings for every player',
  description: 'Accessibility settings in Cats and Bananas: read words aloud, less flashing and shaking, calm mode, big buttons, keyboard play and characters in wheelchairs.',
  h1: 'Accessibility', lead: 'We want every child to be able to play. These settings are in ⚙️ Settings, for every age mode.',
  hero: { img: 'hub', alt: 'Banana Island' },
  sections: [
    { h: 'Settings', html: ul(['🗣️ <strong>Read words aloud</strong> for children who are still learning to read.', '🐢 <strong>Less flashing and shaking</strong>: turns off screen shake, camera flashes and bouncy animations.', '🌙 <strong>Calm mode</strong>: slower hunger and gentler surprises.', '🔘 <strong>Big buttons</strong> (on by default in 🐣 Little mode).', 'The surprise alien visits can be switched off.']) },
    { h: 'Controls', html: '<p>Everything works with touch, a mouse or a keyboard (arrow keys or WASD, Space to jump, Esc to pause). Party games use one button per player.</p>' },
    { h: 'Seeing yourself in the game', html: '<p>The Character Studio lets you make a person with any skin tone, hair, a hijab, turban or cap, glasses and a wheelchair.</p>' },
    { h: 'These web pages', html: '<p>These pages use real headings, descriptive image text, a skip link, visible focus outlines and respect your device\'s reduced-motion setting. Tell us about any problem through the <a href="https://www.sqwebsites.co.uk/#contact">contact form</a>.</p>' },
  ],
  related: ['parents-guide', 'age-mode-little', 'about', 'relaxing-games-online'],
});

export const MORE_C = P;
