// 🔎 The words for the Cats and Bananas web pages (info/). scripts/build-seo.mjs turns this
// data into static HTML. Keep everything here true to the game: only describe what is
// really in it, in friendly British English.
//
// Page fields
//   slug      file name in info/ (slug.html)
//   kind      'game' | 'feature' | 'topic'
//   name      short name used in cards and breadcrumbs
//   icon      emoji shown on cards
//   play      the scene for ../index.html?play=<scene> (see PLAYABLE in js/main.js)
//   title     the <title> (keep under ~60 characters)
//   description  the meta description (keep under ~160 characters)
//   h1, lead  the page heading and opening paragraph
//   hero      { img, alt }: the big screenshot at the top (img/<img>.webp)
//   facts     [label, value] pairs for the "At a glance" box
//   sections  [{ h, html }]: the main text
//   gallery   [{ img, alt, cap }]
//   related   slugs of other pages to suggest
//   genre, players  for the JSON-LD

export const SITE = {
  name: 'Cats and Bananas',
  base: 'https://www.sqwebsites.co.uk/cats-and-bananas/',
  contact: 'https://www.sqwebsites.co.uk/#contact',
};

export const HOME = {
  title: 'Cats and Bananas: free online game for all ages',
  description: 'Play Cats and Bananas free in your browser: a cosy cat adventure with 26 games, a walkable town, pets, gardening, building and racing. No chat, no accounts.',
  h1: 'Cats and Bananas',
  tagline: 'A free, cosy online game for all ages',
  lead: 'Make your own cat (or chicken, puppy, bunny and more), then explore <strong>Banana World</strong>: a story adventure, hill racing, building, gardening, a whole airport, party games for the family and a walkable town. It all plays free in your web browser on a phone, tablet or computer.',
  hero: { img: 'hub', alt: 'Banana Island, the colourful main map of Cats and Bananas, with a ginger tabby cat in the middle and game buildings all around' },
  gallery: [
    { img: 'story-forest', alt: 'A ginger cat exploring the sunny Whispering Forest in the story adventure', cap: 'Story Adventure: the Whispering Forest' },
    { img: 'rally', alt: 'A cat driving a yellow buggy over green hills in Hill Rally', cap: 'Hill Rally' },
    { img: 'town', alt: 'The walkable Banana Island town with houses, shops and a cat with a fox cub', cap: 'Walk around Banana Island town' },
    { img: 'garden-full', alt: 'A snowy Banana Garden full of growing plants and fruit trees', cap: 'Banana Garden' },
    { img: 'home', alt: 'A decorated living room with a pink sofa, piano, fish tank and balloons', cap: 'My Home designer' },
    { img: 'fly', alt: 'A yellow plane flying low over the sea past rings and bananas', cap: 'Fly!' },
    { img: 'build', alt: 'A blocky meadow with a tree, a workbench and two cats in Build World', cap: 'Build World' },
    { img: 'lahore', alt: 'A busy Lahore street with a rickshaw, a red bus and a hotel in the walkable city', cap: 'A trip to Lahore' },
  ],
  about: `
<p><strong>Cats and Bananas</strong> is a gentle, colourful game made for everyone from little ones to grown-ups. It started as a story about a cat who wakes up in a glowing green capsule in a silly scientist's lab, and it has grown into a whole little world called <strong>Banana World</strong>. Today it holds a three-chapter story adventure and fifteen more games, from relaxed puzzles to a racing game, all reached from a sunny island map.</p>
<p>You begin by making your hero. Choose a cat, a Chicken Banana, a dog, a bunny, a panda, a fox, a parrot or a person, then pick colours, a pattern and even a voice. Your hero then appears in every game: driving the rally buggy, running in Banana Dash, flying planes from Sky Port and watering plants in the garden.</p>
<p>From <strong>Banana Island</strong> you can walk into any building to play its game, cross the bridge to <strong>Sunny Isle</strong> for the garden and drawing games, or fly on to <strong>Sky Port</strong>, an island with a full airport. Tap <em>Walk around town</em> to stroll through a living town with neighbours, a café, a pet den and your own home, and take a trip to the city of <strong>Lahore</strong> for rickshaw rides, chai, kites and cricket.</p>
<p>Every game and level is open from the start, and everything is free to play in your browser. Extras like new rally cars, worlds and characters unlock with coins you earn by playing. There is no chat, no sign-up and no strangers: progress is saved on your own device, and party games are played together on one screen.</p>`,
  features: [
    ['📖', 'A story in three chapters', '13 levels across a forest, a beach, a starry mountain, the Moon and a land made of blocks.'],
    ['🎮', '26 games in one', 'Racing, running, puzzles, building, drawing, gardening, flying and party games.'],
    ['🚶', 'A town to walk around', 'Neighbours with their own days, a café, a pet den, a ferry and your own home.'],
    ['🐾', 'Pets that grow up', 'Feed, bath, brush and play with your pets until they are grown-ups, then golden.'],
    ['🏠', 'Decorate your home', 'Four rooms, nine furniture sets, wallpapers and floors.'],
    ['👨‍👩‍👧', 'Play together', 'Up to 4 players share one device; Draw & Guess takes 2 to 8.'],
    ['🐣', 'Age modes', 'Little (4–6), Explorer (7–11) and Pro (12+) change how gentle or tricky the games are.'],
    ['🔒', 'Calm and private', 'No chat, no accounts, no strangers. No ads on the web version.'],
  ],
  howto: `
<ol>
<li><strong>Press Play.</strong> The game opens in your browser. On a phone, turn it sideways.</li>
<li><strong>Make your hero.</strong> Pick an animal (or a person), colours, a pattern and a name.</li>
<li><strong>Choose an age mode.</strong> 🐣 Little for ages 4–6, 😺 Explorer for 7–11, 🔥 Pro for 12 and up. You can change it later.</li>
<li><strong>Pick a game.</strong> Tap a building on Banana Island, tap <em>All games</em>, or tap <em>Walk around town</em> and walk through a glowing door.</li>
<li><strong>Collect Banana Stars.</strong> Every game adds ⭐ stars, and the island grows as you collect them: palm trees, a fountain, a lighthouse, a rainbow and fireworks.</li>
</ol>
<p><strong>Controls:</strong> on a touch screen, use the big buttons in the corners. On a computer, use the arrow keys or WASD to move and Space to jump; each game shows its own keys. Press Esc to pause.</p>`,
  faq: [
    ['Is Cats and Bananas free?', 'Yes. The web version is completely free, with every game and level open from the start. Extras such as rally cars and new worlds unlock with coins earned in play. There are no ads and nothing to buy on the website. The coins you collect are pretend coins that you earn by playing.'],
    ['Do I need to download anything?', 'No. Press Play and it runs in your web browser on a phone, tablet, Chromebook or computer. On a phone or tablet, turn the screen sideways.'],
    ['Is it suitable for young children?', 'It was made for families. There is no chat, no accounts and no way to meet strangers. The 🐣 Little age mode has big buttons, a gentle pace and no game over. Party games are played together on one device. In ⚙️ Settings you can turn on Calm mode, Read words aloud and Less flashing and shaking, and switch off the surprise alien visits.'],
    ['Where is my progress saved?', 'On your own device, in your browser. Nothing is sent to us. In ⚙️ Settings, 💾 Backup code gives you a code you can keep safe and paste into 📥 Restore, on the same device or another one. Clearing your browser data removes the save, so make a backup first.'],
    ['Can brothers and sisters share one device?', 'Yes. Up to 4 players can share one device, each with their own hero and progress. Tap your name at the top of Banana Island to switch.'],
    ['Is there a time limit for children?', 'Grown-ups can open 👪 Parents on the in-game 📱 Phone (behind a grown-up question) to see today\'s play time and set a gentle break reminder after 30, 45 or 60 minutes.'],
    ['Can I play with a keyboard?', 'Yes. Arrow keys or WASD move, Space jumps and Esc pauses. Each game shows its keys, and everything also works with a mouse or a touch screen.'],
    ['Is there an iPhone or iPad app?', 'The free iPhone and iPad app has been sent to the App Store and is waiting for review. To keep it free, the app will show some non-personalised, family-rated adverts at calm moments, never during play and never on 🐣 Little profiles. The web version has no ads.'],
  ],
};

// 🎮 The games (from js/hub/GameRegistry.js) and the bigger places and features
export const PAGES = [
  // ─────────────────────────────── Story Adventure
  {
    slug: 'story-adventure', kind: 'game', name: 'Story Adventure', icon: '📖', play: 'map',
    title: 'Story Adventure: a free cat platform game online',
    description: 'Play the Cats and Bananas Story Adventure free online: 13 levels in three chapters, with powers, pets, unicorn friends and silly villains. No game over.',
    h1: 'Story Adventure',
    lead: 'The heart of Cats and Bananas: a gentle side-scrolling adventure in three chapters and 13 levels. Escape a silly scientist\'s lab, help a tiny princess bring colour back to her planet, then build your way through a land made of blocks.',
    hero: { img: 'story-forest', alt: 'A ginger cat explores the sunny Whispering Forest, with a speech bubble saying the trees are as tall as buildings' },
    facts: [['Players', '1'], ['Where', '🌳 The Story Tree, Banana Island'], ['Levels', '13 in 3 chapters'], ['Good for', 'Ages 4 and up']],
    genre: ['Platform', 'Adventure'], players: [1, 1],
    sections: [
      { h: 'What is the Story Adventure?', html: `
<p>Your hero wakes up inside a glowing green capsule in Dr. Peel's lab after a stormy night. In <strong>Chapter 1</strong> you unscrew the bolts while Dr. Peel naps, then travel through the Whispering Forest, Sunny Shore and Starlight Mountain. Along the way you meet your best friend, gather the four powers of 🌱 Earth, 🌪️ Wind, 🌊 Water and 🌌 Space, and finally sneak back into the lab to rescue your friends and brew a cure.</p>
<p>In <strong>Chapter 2: The Gloom Crown</strong> a shooting star crashes in the garden. It is Princess Glim from Planet Bloop, whose world is losing all its colours. You fly the Banana Rocket to the Moon, help bring colour back to Planet Bloop and face the grumpy Gloom Crown. In <strong>Chapter 3: The Builder's Heart</strong> you reach Cubehaven, where you chop, mine, craft and build bridges, houses and a hot-air balloon to collect four crystal shards.</p>` },
      { h: 'How to play', html: `
<p>Each level opens with a short chapter card and gives you one task at a time at the top of the screen. Talk to the characters, solve small puzzles, collect coins and look for the three ⭐ stars in every level: one for finishing, one for finding every hidden coin and one for a secret note.</p>
<ul>
<li><strong>Move:</strong> the ◀ ▶ buttons, or the arrow keys / A and D.</li>
<li><strong>Jump:</strong> ▲, or ↑, W or Space. Cats can climb rocky walls and Chicken Bananas can glide.</li>
<li><strong>Sprint:</strong> 🏃 SPRINT, or hold Shift.</li>
<li><strong>Eat and drink:</strong> 🍌 EAT and 💧 DRINK, or E and Q.</li>
<li><strong>Powers:</strong> ✨ POWER, or F. <strong>Unicorn friends:</strong> 🦄, or U. <strong>Pause:</strong> ⏸ or Esc.</li>
<li><strong>Building (Chapter 3):</strong> 🧱 BUILD or B, then tap to place a block and hold to break one.</li>
</ul>` },
      { h: 'Kind by design', html: `
<p>There is no scary dying. If your hero gets too hungry or thirsty they simply take a nap and wake up at the last checkpoint. Villains are silly rather than frightening, and they usually turn out to be sorry. Three shy unicorns can become your friends and help you, and the pets you find follow you from level to level.</p>
<p>Every chapter and level is open, so you can start wherever you like, and a 📖 Journal keeps the notes, diary pages and friends you collect.</p>` },
      { h: 'Tips', html: `
<ul>
<li>Watch the 🗺️ percentage when you explore: you can carry on once you have seen most of the level.</li>
<li>Your pet has a helper skill, such as pulling coins towards you or glowing in the dark.</li>
<li>Grown-ups can turn on 🌙 Calm mode in Settings for slower hunger and gentler surprises.</li>
</ul>` },
    ],
    gallery: [
      { img: 'story-lab', alt: 'A green cat floats in a bubbling capsule while Dr. Peel snores at his desk', cap: 'Level 1: escape the Green Capsule' },
      { img: 'story-shore', alt: 'A cat and her friend on a sunny beach with a palm tree and a lighthouse', cap: 'Sunny Shore' },
      { img: 'story-mountain', alt: 'Two cats at night on Starlight Mountain beside glowing flowers', cap: 'Starlight Mountain' },
      { img: 'story-moon', alt: 'Two cats meeting Princess Glim, a small pink alien, on the Moon', cap: 'Chapter 2: the Moon' },
      { img: 'story-cubehaven', alt: 'A cat meets Master Mortar the beaver in the blocky land of Cubehaven', cap: 'Chapter 3: Cubehaven' },
      { img: 'story-map', alt: 'The Chapter 3 map with level islands for Cubehaven Meadow, Glimmer Caves, Sky Islands, Sunstone Ruins and the fortress', cap: 'The chapter map' },
    ],
    related: ['build-world', 'pets', 'minigame-arcade', 'cat-games-online'],
  },

  // ─────────────────────────────── Hill Rally
  {
    slug: 'hill-rally', kind: 'game', name: 'Hill Rally', icon: '🏁', play: 'rally',
    title: 'Hill Rally: free hill climb car game online',
    description: 'Drive over endless hills in Hill Rally, a free hill climb game in your browser. Nine cars, six worlds, flips and wheelies, and no scary crashes.',
    h1: 'Hill Rally',
    lead: 'A hill climbing driving game with a cheerful twist. Your hero drives a little car over bumpy, never-ending hills, with your pet riding on the back. How far can you get before the Banana Juice runs out?',
    hero: { img: 'rally', alt: 'A ginger cat drives a yellow buggy up a grassy hill, with BRAKE and GAS buttons in the corners' },
    facts: [['Players', '1'], ['Where', '🏁 Hill Road, Banana Island'], ['Cars', '9'], ['Worlds', '6']],
    genre: ['Racing', 'Driving'], players: [1, 1],
    sections: [
      { h: 'About the game', html: `
<p>Hill Rally is all about balance. Press the gas and your car climbs, but hold it too long and the nose lifts until you tip over. Ease off on the steep bits, tap the gas for a wheelie and spin in the air for flips. Every 100 metres a 🏁 flag pays out coins, and cans of 🧃 Banana Juice along the road keep your tank topped up.</p>
<p>If your hero's head bonks the ground the run ends with dizzy stars rather than a crash, and you can drive again straight away.</p>` },
      { h: 'Cars, worlds and the garage', html: `
<p>There are <strong>nine cars</strong>: the Banana Buggy, Pawprint Jeep, Zoom Tuk-Tuk, Meow Moto (a tiny stunt bike), Chonky Truck, Moon Rover, Rocket Kart, Kitty Monster Truck and the speedy Banana Supercar. You can also drive a car you drew yourself in Doodle Lab.</p>
<p>Drive in <strong>six worlds</strong>: Banana Meadow, Dune Desert with slippy sand, Frosty Peaks with ice patches, Moon Base with low gravity, Jungle Vines with rope bridges and Volcano Valley with bouncy lava. In the garage you spend the coins you earn on the engine, tyres, springs and fuel tank.</p>` },
      { h: 'Controls', html: `
<ul>
<li><strong>Gas:</strong> the big right pedal, or → / D.</li>
<li><strong>Brake and reverse:</strong> the left pedal, or ← / A. In the air, gas tips you back and brake tips you forward.</li>
<li><strong>Rocket boost (Rocket Kart):</strong> the 🚀 pedal, or ↑ / Space.</li>
</ul>` },
      { h: 'Tips for longer runs', html: `
<ul>
<li>Let go of the gas for a moment after about a second; it settles the nose.</li>
<li>Flips, big air and wheelies all pay bonus coins.</li>
<li>After a new best, a see-through ghost car shows your best run so you can race yourself.</li>
<li>A 📅 daily challenge pays extra coins. In 🐣 Little mode the car never tips over.</li>
</ul>
<p>Hill Rally suits children who love cars and anyone who enjoys a quick "one more go" game.</p>` },
    ],
    gallery: [
      { img: 'rally-garage', alt: 'The Banana Hill Rally garage showing the Banana Buggy, upgrades and a list of worlds', cap: 'The garage: pick a world, upgrade your car' },
    ],
    related: ['doodle-lab', 'banana-dash', 'fly-planes', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Build World
  {
    slug: 'build-world', kind: 'game', name: 'Build World', icon: '🧱', play: 'build',
    title: 'Build World: free block building game online',
    description: 'Build anything with endless blocks in Build World, a free creative block building game for kids and families. Saves by itself in your browser.',
    h1: 'Build World',
    lead: 'A big, sunny meadow and endless blocks of every kind. Build a house, a castle, a bridge or a tower to the clouds. There are no goals and no timers: just you, your blocks and your imagination.',
    hero: { img: 'build', alt: 'A blocky meadow with a big tree made of blocks, a workbench, a well and two cats, with a hotbar of blocks along the bottom' },
    facts: [['Players', '1'], ['Where', "🧱 Builder's Yard, Banana Island"], ['Blocks', 'Endless'], ['Saves', 'Automatically']],
    genre: ['Sandbox', 'Building'], players: [1, 1],
    sections: [
      { h: 'What is Build World?', html: `
<p>Build World is the free-play building mode of Cats and Bananas. It uses the same chunky blocks as Cubehaven in the Story Adventure: grass, wood, planks, stone, bricks, glass, crystal, ladders, doors, glowing lamps and more. Your world saves by itself, so you can come back to your build any time. If you want a fresh start, open the pause menu and tap 🧹.</p>` },
      { h: 'How to build', html: `
<ul>
<li><strong>Pick a block:</strong> tap a slot in the hotbar along the bottom, or press 1 to 9.</li>
<li><strong>Place it:</strong> press 🧱 BUILD (or B), then tap an empty spot. With a mouse, left click places a block.</li>
<li><strong>Break a block:</strong> pick the break tool at the start of the hotbar and tap a block, or hold a right click.</li>
<li><strong>Move and jump:</strong> the arrow buttons, or the arrow keys / WASD and Space.</li>
</ul>
<p>You can reach about five blocks away from your hero. One-block steps are walked up by themselves, so building stairs is easy, and anyone can climb a ladder.</p>` },
      { h: 'Ideas to try', html: `
<ul>
<li>Build a cosy house with a door, a window and a bed.</li>
<li>Make a tall tower with ladders inside and a glass lookout on top.</li>
<li>Light up a cave with glow-lamps.</li>
<li>Build a long bridge and race across it.</li>
</ul>` },
      { h: 'Who is it for?', html: `
<p>Build World is a calm creative space for children who love building blocks, and for grown-ups who want to build alongside them. There is nothing to lose and nobody else can visit or change your world. If you enjoy it, the Chapter 3 levels of the Story Adventure add crafting, mining with pickaxes and building puzzles with a friendly story.</p>` },
      { h: 'Crafting in the story', html: `
<p>In Chapter 3 of the Story Adventure you collect your own blocks. Stand by a 🔨 workbench to craft: logs become planks, planks become doors, ladders and fences, and wood plus stone makes pickaxes. Sand makes glass and Sunstone, crystal and planks make glow-lamps, and wool and planks make a bed. A wooden pickaxe breaks stone, and a stone pickaxe digs faster and breaks crystal rock. In Build World you can skip all that and simply build with every block at once.</p>` },
    ],
    gallery: [],
    related: ['story-adventure', 'obby-maker', 'my-home-designer', 'relaxing-games-online'],
  },

  // ─────────────────────────────── Banana Dash
  {
    slug: 'banana-dash', kind: 'game', name: 'Banana Dash', icon: '🏃', play: 'dash',
    title: 'Banana Dash: free endless runner game online',
    description: 'Run, jump and switch lanes in Banana Dash, a free three-lane runner with 12 levels and an endless mode, from Banana Meadow to the Moon.',
    h1: 'Banana Dash',
    lead: 'A bright three-lane running game. Switch lanes, jump over the small things, dodge the big ones and grab every coin you can. Play 12 levels with finish lines, or see how far you can go in an endless run.',
    hero: { img: 'dash', alt: 'A cat running along a three-lane dirt track lined with trees, with coins ahead and a progress bar at the top' },
    facts: [['Players', '1'], ['Where', '🏃 Dash Track, Banana Island'], ['Levels', '12 plus endless'], ['Worlds', '6']],
    genre: ['Endless runner', 'Action'], players: [1, 1],
    sections: [
      { h: 'About Banana Dash', html: `
<p>Banana Dash takes your hero running through six worlds: 🌼 Banana Meadow, 🪁 Lahore Bazaar, 🏖️ Banana Beach, ❄️ Frosty Town, 🌙 Moon Base with floaty jumps, and 🧱 Cubehaven. In <strong>Levels</strong> mode each of the 12 levels has a finish line, a coin goal and up to three stars. Your level is saved, so the menu offers <em>Continue</em> next time. In <strong>Endless run</strong> you pick a world, or go on a World Tour through all of them.</p>` },
      { h: 'Controls', html: `
<ul>
<li><strong>Change lanes:</strong> swipe up or down, tap ▲ ▼, or use the arrow keys.</li>
<li><strong>Jump:</strong> tap, swipe right, press JUMP or Space.</li>
</ul>` },
      { h: 'Power-ups and bonuses', html: `
<ul>
<li>🧲 <strong>Coin magnet</strong> pulls coins to you.</li>
<li>🫧 <strong>Bubble shield</strong> saves you from one bump.</li>
<li>🚀 <strong>Banana jet</strong> lets you fly and smash through.</li>
<li>✨ <strong>Double coins</strong> for a short time.</li>
</ul>
<p>Collect coins one after another to build a 🔥 combo: every 10 in a row gives 5 bonus coins. In endless runs, look out for the letters B-A-N-A-N-A; spell the whole word over the day for a big coin prize.</p>` },
      { h: 'Who is it for?', html: `
<p>In 🐣 Little mode the run is slower and never ends, which is perfect for young children. 😺 Explorer gives you two hearts, and 🔥 Pro is faster with just one. Earn three stars on a level by finishing it, reaching the coin goal and not bumping into anything.</p>` },
      { h: 'Good to know', html: `
<p>Banana Dash lives at the Dash Track on Banana Island, and you can also reach it from <em>All games</em> on the main menu. Each level is a set distance with a finish flag, so a progress bar at the top shows how far there is to go. The coins you collect are added to your purse for spending in the shop, the garage or the home designer.</p>
<p>When you visit Lahore, look out for the Lahore Fun Run, which is a Banana Dash race through the busy bazaar. For more running and jumping, try designing your own course in Obby Maker.</p>` },
    ],
    gallery: [
      { img: 'dash-levels', alt: 'The Banana Dash menu with 12 numbered levels and a Start level 1 button', cap: 'Twelve levels, plus an endless run' },
    ],
    related: ['hill-rally', 'obby-maker', 'minigame-arcade', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Block Pop
  {
    slug: 'block-pop', kind: 'game', name: 'Block Pop', icon: '🧩', play: 'blockpop',
    title: 'Block Pop: free relaxing block puzzle online',
    description: 'Block Pop is a calm block puzzle with no timer. Drag pieces onto the board, fill rows and columns to pop them, and try the daily puzzle. Free online.',
    h1: 'Block Pop',
    lead: 'A calm block puzzle with no timer. Drag the three pieces onto the 8×8 board and fill a row or a column to pop it. Pop banana blocks for extra points and coins, and try the same daily puzzle as everyone else.',
    hero: { img: 'blockpop', alt: 'An empty 8 by 8 Block Pop board with three coloured pieces waiting in the tray' },
    facts: [['Players', '1'], ['Where', '🏠 My Home, games room'], ['Timer', 'None'], ['Daily puzzle', 'Yes']],
    genre: ['Puzzle'], players: [1, 1],
    sections: [
      { h: 'How to play Block Pop', html: `
<p>You get three pieces at a time. Place them anywhere they fit on the board. When a row or a column is full, it pops and frees up space. Clear several lines at once, or keep popping turn after turn, for combo points and a cheer of "Great!", "Perfect!" or "BANANAS!". The game ends when none of your pieces will fit.</p>
<ul>
<li><strong>Touch or mouse:</strong> drag a piece onto the board, or tap a piece and then tap where it should go.</li>
<li>A green shadow shows where a piece will land; a red one means it will not fit.</li>
<li>Drop a piece back on the tray to put it back.</li>
<li>↩️ <strong>Undo</strong> takes back your last move.</li>
</ul>` },
      { h: 'Banana blocks and the daily puzzle', html: `
<p>🍌 Banana blocks are worth extra points, and each one you pop is a coin to spend elsewhere in the game. 📅 <strong>Today's puzzle</strong> gives everyone the same pieces each day, so you can try to beat your own best on the same deal. Every 1,000 points also earns a free shuffle.</p>` },
      { h: 'Gentle for every age', html: `
<p>New pieces are chosen so that they fit whenever possible, so games do not end out of nowhere. In 🐣 Little mode the pieces are small, undo is unlimited and you get new pieces whenever you are stuck. 😺 Explorer has three undos and two shuffles, and 🔥 Pro gives you every shape and no shuffles for a proper challenge.</p>
<p>Block Pop is a lovely quiet game for winding down or a short break. It needs no typing and hardly any reading, so younger players can enjoy it too.</p>` },
      { h: 'Tips for bigger scores', html: `
<ul>
<li>Keep an empty row and column free for the long pieces.</li>
<li>Try to pop two or more lines with one piece; combos score far more than single lines.</li>
<li>Place the awkward pieces first and save the small ones to fill gaps.</li>
<li>Aim for lines with banana blocks in them to collect coins as you go.</li>
</ul>` },
    ],
    gallery: [],
    related: ['doodle-bridge', 'banana-garden', 'relaxing-games-online', 'minigame-arcade'],
  },

  // ─────────────────────────────── Party Pack
  {
    slug: 'party-pack', kind: 'game', name: 'Party Pack', icon: '🎉', play: 'party',
    title: 'Party Pack: free 1–4 player party games on one device',
    description: 'Play Party Pack with up to 4 friends on one phone or tablet: Banana Bumpers, Star Catch Party, Balloon Pump and Green Light. Computer players fill empty seats.',
    h1: 'Party Pack',
    lead: 'Quick party games for up to four players sharing one phone, tablet or computer. No internet play, no strangers and no chat: just friends and family around one screen. Computer bots fill any empty seats, so you can play alone too.',
    hero: { img: 'party-bumpers', alt: 'Three banana boats with cat riders bump each other on a round island in Banana Bumpers' },
    facts: [['Players', '1–4 on one device'], ['Where', '🏠 My Home, games room'], ['Games', '4'], ['Match', '3 rounds']],
    genre: ['Party', 'Multiplayer'], players: [1, 4],
    sections: [
      { h: 'The games', html: `
<ul>
<li>🍌 <strong>Banana Bumpers</strong> (one button): your banana boat spins by itself. Hold to aim and charge, let go to dash, and bump everyone into the sea. After 30 seconds the tide comes in and the island gets smaller.</li>
<li>⭐ <strong>Star Catch Party</strong> (◀ ▶): catch falling stars in your basket. Big 🌟 stars are worth three. Watch out for grumpy gloom-blobs: they make you dizzy.</li>
<li>🎈 <strong>Balloon Pump</strong>: tap PUMP as fast as you can for 20 seconds. Every balloon you blow up until it goes POP scores one.</li>
<li>🚦 <strong>Green Light</strong>: wait for the light to turn green, then tap first. Tap too early and you sit the round out.</li>
</ul>` },
      { h: 'How to set up a party', html: `
<p>Tap a seat to switch it between Player, Bot and Empty. Each player gets their own coloured buttons in a corner of the screen: 🔴 bottom left, 🔵 bottom right, 🟢 top left and 🟡 top right. On a keyboard the keys are 🔴 A and D, 🔵 ← and →, 🟢 J and L, and 🟡 4 and 6.</p>
<p>A match has three rounds. The higher you finish, the more points you get, and the winner wears the 👑 crown and earns Banana Stars.</p>` },
      { h: 'Why families like it', html: `
<p>Every game uses only one or two buttons, so even young children can join in with older brothers, sisters and grown-ups. Rounds are short, it is easy to explain, and a tablet on the table makes a great party screen. For a drawing game with up to eight players, try Draw & Guess.</p>` },
      { h: 'Tips', html: `
<ul>
<li><strong>Banana Bumpers:</strong> a short charge is quicker than a long one; dash just as a rival spins past.</li>
<li><strong>Star Catch Party:</strong> go for the big 🌟 stars and step aside from gloom-blobs.</li>
<li><strong>Green Light:</strong> keep your finger close, but wait for green!</li>
</ul>` },
    ],
    gallery: [
      { img: 'party-menu', alt: 'The Party Pack menu with four player seats and four games to pick from', cap: 'Pick players and bots, then a game' },
    ],
    related: ['draw-and-guess', 'family-party-games', 'minigame-arcade', 'block-pop'],
  },

  // ─────────────────────────────── Minigame Arcade
  {
    slug: 'minigame-arcade', kind: 'game', name: 'Minigame Arcade', icon: '🕹️', play: 'arcade',
    title: 'Minigame Arcade: five quick free arcade games',
    description: 'Replay the Cats and Bananas story minigames in the Minigame Arcade: Star Catch, Surf Contest, Rocket Flight, Mine Cart and Balloon Flight. Beat your best scores.',
    h1: 'Minigame Arcade',
    lead: 'Five arcade cabinets, each holding a favourite minigame from the Story Adventure. Jump in for a quick game and try to beat your best score.',
    hero: { img: 'arcade-star', alt: 'A cat on snowy ground under a night sky reaches for falling stars while an owl watches' },
    facts: [['Players', '1'], ['Where', '🏠 My Home, arcade corner'], ['Cabinets', '5'], ['Scores', 'Best scores saved']],
    genre: ['Arcade'], players: [1, 1],
    sections: [
      { h: 'The five cabinets', html: `
<ul>
<li>⭐ <strong>Star Catch:</strong> catch 15 falling stars as fast as you can, with Professor Hoot watching. Move with ◀ ▶ or tap where to go.</li>
<li>🏄 <strong>Surf Contest:</strong> ride the waves against Gully the seagull. Tap ▲ to hop and catch stars.</li>
<li>🚀 <strong>Rocket Flight:</strong> steer the Banana Rocket through an asteroid field with ▲ ▼ and grab the stars.</li>
<li>🛤️ <strong>Mine Cart:</strong> race through the Glimmer Caves, jumping gaps and ducking under beams.</li>
<li>🎈 <strong>Balloon Flight:</strong> fly a hot-air balloon over the Sky Islands.</li>
</ul>` },
      { h: 'How it works', html: `
<p>Pick a cabinet, read the one-line instructions and press Play. Each game takes a minute or two. Your best score is kept on the cabinet, and your bests count towards ⭐ Banana Stars, which make Banana Island grow.</p>
<p>All five cabinets are open, so you do not need to finish the story first. If you enjoy a minigame, you will find it again inside its story level, with characters and a bit of adventure around it.</p>` },
      { h: 'Good for short breaks', html: `
<p>The arcade is ideal when there are only a few minutes to play. Each game uses simple controls that work with a finger, a mouse or the keyboard, and there is nothing to lose: you can always try again straight away.</p>` },
      { h: 'Where the minigames come from', html: `
<p>Each cabinet comes from a level in the Story Adventure: Star Catch from Starlight Mountain (Level 4), the Surf Contest from Sunny Shore (Level 3), Rocket Flight from the trip to the Moon (Level 6), the Mine Cart from the Glimmer Caves (Level 10) and Balloon Flight from the Sky Islands (Level 11).</p>
<p>The arcade itself stands on Banana Island, and there is an arcade corner in your home in town as well.</p>` },
    ],
    gallery: [
      { img: 'arcade-surf', alt: 'A cat surfing on a blue wave beside a seagull on a surfboard', cap: 'Surf Contest' },
      { img: 'arcade', alt: 'The Minigame Arcade with five colourful cabinets', cap: 'Five cabinets to choose from' },
    ],
    related: ['story-adventure', 'banana-dash', 'party-pack', 'block-pop'],
  },

  // ─────────────────────────────── Squishy Studio
  {
    slug: 'squishy-studio', kind: 'game', name: 'Squishy Studio', icon: '🧸', play: 'squishy',
    title: 'Squishy Studio: free squishy toy game online',
    description: 'Design or draw your own squishy, dress it up, then press, poke and stretch it. Play dates, a photo booth, daily quests and a free mystery bag every day.',
    h1: 'Squishy Studio',
    lead: 'Make your own squishy toy and squeeze it as much as you like. Press it flat and watch a slow-rise squishy rise back up, poke a dent in the side, stretch a bunny ear or wobble a jelly cat. Save your favourites to your shelf and open a free mystery bag every day.',
    hero: { img: 'squishy', alt: 'A pink squishy cat with a gold crown and hearts being squashed flat on a craft table, with its eyes squeezed shut' },
    facts: [['Players', '1'], ['Where', '🏝️ Banana Island, and a door in the walkable town'], ['Shapes', '14, from a bun to a frog'], ['Shelf', 'Keep up to 30 squishies']],
    genre: ['Simulation', 'Casual'], players: [1, 1],
    sections: [
      { h: 'How to squish', html: `
<ul>
<li><strong>Press and hold</strong> to squash your squishy flat. It bulges out at the sides like a real one.</li>
<li><strong>Poke the edge</strong> from outside to push a dent into it.</li>
<li><strong>Drag</strong> to stretch an ear, a corner or a bunny ear, then let go and watch it spring back.</li>
<li>On a phone or tablet, <strong>pinch with two fingers</strong> to squeeze it from both sides. On a keyboard, press the space bar.</li>
</ul>
<p>Every squeeze earns a coin, up to 30 a day, and badges arrive at 10, 50, 100 and up to 5,000 squeezes.</p>` },
      { h: 'Four kinds of squish', html: `
<p>☁️ <strong>Soft</strong> squishies spring back quickly. 🐌 <strong>Slow rise</strong> squishies sink down and rise back slowly over a few seconds. 🍮 <strong>Jelly</strong> squishies wobble and boing. 🫠 <strong>Mega mush</strong> is the softest of all and melts in your hand.</p>` },
      { h: 'Design your own squishy', html: `
<p>Pick from 14 shapes (bun, mochi, kitty, heart, bear, bunny, star, cloud, banana, toast, donut, peach, froggy and cake), 16 colours, 11 patterns including sprinkles, galaxy and glitter, 10 faces, 10 toppings such as a bow, a cherry or a crown, 8 scents and 3 sizes. Give it a name, or tap 🎲 for a random one.</p>
<p>You can try any part on for free. Coins are only spent when you save a squishy that uses a new part, and then that part is yours to use again.</p>` },
      { h: 'Draw it, paint it, dress it up', html: `
<ul>
<li><strong>✏️ Draw your own:</strong> draw one big loop with your finger or mouse and it turns into a squishy that squashes and wobbles like all the others.</li>
<li><strong>🖍️ Paint on it:</strong> freckles, stripes or a face of your own, in 8 colours and 3 brush sizes. The paint squishes with it.</li>
<li><strong>🕶️ Accessories:</strong> 14 to wear, from glasses and a bow tie to headphones, a flower crown and a little backpack. Wear up to 3 and drag them into place.</li>
<li><strong>🌈 Two-tone colours</strong> (half & half, top & bottom, ombré, swirl or big dots), <strong>✨ effects</strong> such as a glow, bubbles, a sparkle trail or a rainbow shine, and <strong>🎵 6 squish sounds</strong>, from a squeaky toy to slime and boing.</li>
</ul>` },
      { h: 'Play date, photo booth, quests and share codes', html: `
<p>In a 🐾 <strong>play date</strong> your squishy and two friends from your shelf bounce about together: grab one and throw it. The 📸 <strong>photo booth</strong> has 6 backdrops and 12 stickers; save the picture to your device or keep it in the album. Three 🏆 <strong>quests</strong> each day pay a few coins, and a 🔁 <strong>share code</strong> lets a friend type in your squishy and try it on. Share codes work offline and nothing is sent anywhere.</p>` },
      { h: 'Your shelf, mystery bags and Squish Rush', html: `
<p>Saved squishies go on your shelf, which holds up to 30. Rename them, mark favourites with a star, or give them away to make room. Your favourites sit on the wall shelves in the studio; tap one to play with it. Everything is saved on your device.</p>
<p>A free 🎁 mystery bag opens every day with a common, rare or super rare squishy, and any new parts inside it are unlocked for your own designs. In ⏱️ <strong>Squish Rush</strong> you squeeze as many times as you can in 15 seconds to beat your best score.</p>` },
    ],
    gallery: [
      { img: 'squishy-design', alt: 'The squishy designer open beside a pink cat squishy, showing pattern choices such as spots, hearts, sprinkles and galaxy', cap: 'Designing a squishy' },
      { img: 'squishy-shelf', alt: 'A shelf of seven saved squishies: a crowned cat, a bunny, a donut, a frog, a star, a cake and a galaxy cloud', cap: 'Your squishy shelf' },
      { img: 'squishy-play', alt: 'A pink squishy cat with a crown sitting on a blue mat, with small squishies on the wall shelves behind it', cap: 'Ready to squeeze' },
    ],
    related: ['banana-garden', 'my-home-designer', 'relaxing-games-online', 'doodle-lab'],
  },

  // ─────────────────────────────── Horse Stables
  {
    slug: 'horse-stables', kind: 'game', name: 'Horse Stables', icon: '🐴', play: 'stables',
    title: 'Horse Stables: free horse care and riding game online',
    description: 'Look after your own pony: brush, wash, feed and dress it up, then go on trail rides, jump at the horse show and race your friends. Free in your browser.',
    h1: 'Horse Stables',
    lead: 'Your very own pony is waiting in the red barn on Pony Meadows. Brush off the mud, wash it with bubbles, feed it apples and pick out its hooves. Then saddle up for trail rides, show jumping and pony races.',
    hero: { img: 'stables', alt: 'A golden pony with a pink saddle, rainbow mane bows and a flower crown standing in a wooden stable beside a water bucket' },
    facts: [['Players', '1'], ['Where', '🐴 Pony Meadows (island 4)'], ['Horses', '8 to collect, including a unicorn'], ['Rides', '4 trails, 3 show classes and a race']],
    genre: ['Simulation', 'Casual'], players: [1, 1],
    sections: [
      { h: 'Look after your pony', html: `
<ul>
<li><strong>🪮 Brush:</strong> rub the brush over the mud spots until your pony sparkles.</li>
<li><strong>🧽 Wash:</strong> scrub on lots of bubbles, then rinse them all off with the shower.</li>
<li><strong>🍎 Feed:</strong> drag an apple, a carrot, some hay or oats to your pony's mouth. Every horse has a favourite food.</li>
<li><strong>💧 Water</strong> from the bucket, <strong>🦶 pick out the hooves</strong> one by one, and tap its head for a 💕 pat and a happy neigh.</li>
</ul>
<p>Care is gentle: while you are away your pony gets a little hungry and muddy, but never ill or sad. Looking after it earns a few coins each day.</p>` },
      { h: 'Dress it up', html: `
<p>Open 🎀 <strong>Style</strong> to choose a saddle, a saddle pad with stars or hearts, a bridle (even a sparkly one), mane bows in pink, blue, yellow or rainbow, a flower crown, an ear bonnet, a big rosette or a cosy rug. Turn on 🪢 <strong>braids</strong> and give your horse its own name.</p>` },
      { h: 'Eight horses to collect', html: `
<p>Start with <strong>Biscuit</strong> the pony, then welcome Pip the Shetland pony, Toffee the bay, Misty the dapple grey, Patches the paint horse, Midnight, Sultan the Arabian and <strong>Sparkle the unicorn</strong> with a rainbow mane. Every horse has its own coat, markings and favourite food.</p>` },
      { h: 'Trail rides', html: `
<p>Ride through <strong>Banana Meadow</strong>, along <strong>Sunny Beach</strong>, past the <strong>Punjab Canal Fields</strong> and up the <strong>Snowy Peak Path</strong>. Tap to jump the logs and hay bales, splash through puddles, hold 🏇 GALLOP to go faster and collect apples and coins on the way. Bumping a log just stops you for a moment.</p>` },
      { h: 'The horse show and the pony race', html: `
<p>In <strong>show jumping</strong> you tap JUMP just before each fence. A clear round wins the 🥇 gold rosette; a knocked pole or a refusal adds 4 faults. There are three classes: Little Jumpers, Club Class and the Champion Cup. In <strong>✨ Best Turned Out</strong> the judge looks at how clean, well fed and smart your horse is.</p>
<p>In the 🏁 <strong>Pony Race</strong> you race Clover, Dash and Ginger. Tap GALLOP in bursts, keep an eye on your puff bar, and jump the hurdles. On 🐣 Little mode your horse jumps by itself.</p>` },
    ],
    gallery: [
      { img: 'stables-trail', alt: 'A cat riding a golden pony along a green meadow trail with logs, coins and an apple ahead', cap: 'A trail ride' },
      { img: 'stables-show', alt: 'A cat on a pony at the horse show, with a red and white fence and a cheering crowd behind', cap: 'Show jumping' },
      { img: 'stables-horses', alt: 'The horse chooser with eight horses including a black horse, a paint horse and a white unicorn', cap: 'Eight horses to collect' },
    ],
    related: ['squishy-studio', 'banana-garden', 'relaxing-games-online', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Pet Vet
  {
    slug: 'pet-vet', kind: 'game', name: 'Pet Vet', icon: '🐾', play: 'vet',
    title: 'Pet Vet & Grooming: free animal doctor game online',
    description: 'Be the vet! Pull out thorns, cure the sniffles, bath muddy puppies and catch fleas, then groom pets with bows and hats. A free, kind game for all ages.',
    h1: 'Pet Vet & Grooming',
    lead: 'Kittens, puppies, bunnies and more are waiting at the Banana Pet Clinic. Choose the right tool for each step, make every pet feel better, then dress them up and send them home happy.',
    hero: { img: 'vet', alt: 'A cat on the exam table of a mint-green pet clinic, with a checklist of tools and a row of tool buttons' },
    facts: [['Players', '1'], ['Where', '🐴 Pony Meadows (island 4)'], ['Problems', '10 to fix'], ['Patients', '7 kinds of animal']],
    genre: ['Simulation', 'Casual'], players: [1, 1],
    sections: [
      { h: 'How a visit works', html: `
<p>Three pets wait on the bench with their owners. Each one has a speech bubble showing what is wrong. Tap a pet to bring it to the exam table. A checklist shows each step: pick the right tool from the tray, then tap, rub, hold or pull on the glowing spot. Every visit ends with a 🍪 treat.</p>` },
      { h: 'Ten problems to fix', html: `
<ul>
<li>🌵 <strong>A thorn in a paw:</strong> look, pull it out with the tweezers, add cream and a plaster.</li>
<li>🤧 <strong>The sniffles:</strong> take a temperature, listen with the stethoscope, wipe the nose and give medicine.</li>
<li>🟤 <strong>Very muddy:</strong> bubbles, a shower, the hair dryer and a brush.</li>
<li>🐜 <strong>Itchy fleas:</strong> tap the hopping fleas, then wash and rinse.</li>
<li>🦷 a sore tooth, 🤢 a tummy ache, 💅 long claws, a little scratch, 🌀 tangled fur and 🌧️ a pet that is feeling sad and needs cuddles.</li>
</ul>` },
      { h: 'Kind for every age', html: `
<p>Nobody fails: picking the wrong tool only costs a star. On 🐣 Little mode the right tool glows straight away, on Explorer it glows after a few seconds, and on Pro the later steps stay hidden until you get there.</p>` },
      { h: 'Grooming, coins and the patient book', html: `
<p>When a pet is better, add a bow tie, a heart necklace, a flower crown, a party hat, a top hat, a woolly hat or a crown. The owner pays you in coins. Fox cubs and chicks arrive after 4 patients, panda cubs and parrots after 9, and the 📒 patient book keeps a tick for every animal and problem you have helped.</p>` },
    ],
    gallery: [
      { img: 'vet-wait', alt: 'The waiting room with a bunny, a puppy and a kitten on a bench beside their owners, each with a speech bubble', cap: 'The waiting room' },
      { img: 'vet-groom', alt: 'A happy cat on the exam table wearing a flower crown and a bow tie, with a plaster on its paw', cap: 'All better and groomed' },
    ],
    related: ['horse-stables', 'squishy-studio', 'banana-garden', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Bakery
  {
    slug: 'bakery-cafe', kind: 'game', name: 'Bakery & Café', icon: '🧁', play: 'bakery',
    title: 'Bakery & Café: free baking game online for kids',
    description: 'Run your own bakery! Bake cupcakes, cookies, doughnuts, cake and pancakes until golden, add icing and sprinkles, pour drinks and serve happy customers.',
    h1: 'Bakery & Café',
    lead: 'Customers come to the counter with an order card. Bake their treat until it is golden, spread the icing, add the toppings, pour a drink to the line and ring the bell to serve.',
    hero: { img: 'bakery', alt: 'A mint-iced cupcake with cherries and sprinkles on a plate, next to a cup of hot chocolate, with a happy customer and three stars' },
    facts: [['Players', '1'], ['Where', '🐴 Pony Meadows (island 4)'], ['Treats', '5 to bake'], ['Day', '6 customers']],
    genre: ['Simulation', 'Casual'], players: [1, 1],
    sections: [
      { h: 'Read the order card', html: `
<p>Every customer shows a card with pictures: the treat, a coloured circle for the icing, the toppings, and sometimes a drink. No reading needed, so even the youngest bakers can play.</p>` },
      { h: 'Bake, ice, top and pour', html: `
<ul>
<li>🔥 <strong>Bake:</strong> take the treat out when the needle is in the golden zone.</li>
<li>🖐️ <strong>Ice:</strong> pick strawberry, vanilla, chocolate, lemon, blueberry or mint, and rub to spread it.</li>
<li>🍒 <strong>Top:</strong> sprinkles, cherries, choc chips, strawberries, banana slices and birthday candles.</li>
<li>🫗 <strong>Pour:</strong> hot chocolate, lemonade or a milkshake. Let go at the line!</li>
</ul>` },
      { h: 'Kind for every age', html: `
<p>Nothing fails: a mistake only costs a star. On 🐣 Little mode the right buttons glow and the golden zone is wide; on 🚀 Pro it is narrow and orders have more toppings. Six customers make a bakery day, and doughnuts, cake, pancakes, new toppings and drinks unlock as you go.</p>` },
    ],
    gallery: [
      { img: 'bakery-oven', alt: 'The oven with a cookie baking inside and a needle moving towards the golden zone', cap: 'Watch the golden zone' },
      { img: 'bakery-drink', alt: 'Pouring hot chocolate to the line next to an iced cupcake', cap: 'Pour to the line' },
    ],
    related: ['pet-vet', 'horse-stables', 'banana-garden', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Salon
  {
    slug: 'salon-dress-up', kind: 'game', name: 'Salon & Dress-up', icon: '💇', play: 'salon',
    title: 'Salon & Dress-up: free hair salon game online for kids',
    description: 'Run the Banana Salon! Shampoo, style and colour hair, choose outfits, crowns and face paint, and reveal each look in the mirror. Free, kind and for all ages.',
    h1: 'Salon & Dress-up',
    lead: 'Clients bring a wish card to the Banana Salon. Wash and rinse their hair, choose the style and colour, pick their top and something extra, then reveal the new look in the mirror.',
    hero: { img: 'salon', alt: 'A happy client in a yellow top and a flower crown in a lilac salon chair, with the look reflected in a big gold mirror' },
    facts: [['Players', '1'], ['Where', '🐴 Pony Meadows (island 4)'], ['Hairstyles', '6'], ['Extras', '10']],
    genre: ['Simulation', 'Dress-up'], players: [1, 1],
    sections: [
      { h: 'Read the wish card', html: `
<p>Each client shows a card with pictures: the hairstyle, a coloured circle for the hair, a T-shirt for the top colour and one extra. Ticks appear as each part matches, so no reading is needed.</p>` },
      { h: 'Wash, style and dress', html: `
<ul>
<li>🧴 <strong>Shampoo and rinse:</strong> rub to make bubbles, then rub again to wash them away.</li>
<li>💇 <strong>Style:</strong> short, long, curly, a bun, puffs or a buzz cut.</li>
<li>🎨 <strong>Colour:</strong> black, brown, blonde and ginger, then fun pink, blue, purple and silver.</li>
<li>✨ <strong>Extras:</strong> flower crowns, bow ties, glasses, necklaces, face paint, star stickers, a party hat and a crown.</li>
</ul>
<p>Clients who wear a hijab choose a new scarf colour instead of a new hairstyle.</p>` },
      { h: 'Free Style and the photo wall', html: `
<p>Switch to 🎨 Free Style to make any look you like with no wish card, then hang its photo on the salon wall. Nothing fails in the salon: a look that is different from the card still earns a star, and 🐣 Little mode makes the right buttons glow.</p>` },
    ],
    gallery: [
      { img: 'salon-wash', alt: 'Rubbing shampoo bubbles into a client\'s hair in front of the salon mirror', cap: 'Shampoo time' },
      { img: 'salon-scarf', alt: 'A client in a new scarf colour, an orange top, glasses and a bow tie, with three stars', cap: 'A new scarf colour' },
    ],
    related: ['bakery-cafe', 'pet-vet', 'horse-stables', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Dinosaur Dig
  {
    slug: 'dinosaur-dig', kind: 'game', name: 'Dinosaur Dig', icon: '🦕', play: 'dino',
    title: 'Dinosaur Dig: free fossil game online for kids',
    description: 'Dig up dinosaur fossils with a pick and a brush, then build six skeletons in the Dino Museum and watch them come to life. Free, for all ages.',
    h1: 'Dinosaur Dig',
    lead: 'Six empty stands wait in the Dino Museum. Dig up every fossil bone without cracking it, build the skeleton on its stand, and watch the dinosaur come to life.',
    hero: { img: 'dino', alt: 'A Tyrannosaurus skeleton on a museum stand with a green cartoon body appearing around it, saying ROAR' },
    facts: [['Players', '1'], ['Where', '🐴 Pony Meadows (island 4)'], ['Dinosaurs', '6'], ['Tools', '⛏️ pick, 🖌️ brush']],
    genre: ['Puzzle', 'Educational'], players: [1, 1],
    sections: [
      { h: 'Pick or brush?', html: `
<p>Each dig site is a grid of dirt and rocks. The ⛏️ pick clears a whole layer with one tap and smashes rocks, but it cracks a bone if it hits one. The 🖌️ brush is slow and always safe. When a bone starts to peek through the dirt, switch to the brush!</p>` },
      { h: 'Build the skeleton', html: `
<p>Drag every bone onto its faint outline on the stand: skulls, backbones, tails, ribs, legs, back plates, wings and armour. When the last one clicks in, the dinosaur comes to life with a roar and you learn a fun fact.</p>` },
      { h: 'Six dinosaurs to discover', html: `
<ul>
<li>🦖 <strong>Tyrannosaurus</strong>, 🦕 <strong>Triceratops</strong> and <strong>Stegosaurus</strong></li>
<li><strong>Brachiosaurus</strong>, the flying <strong>Pteranodon</strong> and the club-tailed <strong>Ankylosaurus</strong></li>
</ul>
<p>Finish one to open the next dig. On 🐣 Little mode the pick never cracks a bone, and on 🚀 Pro the dirt is one layer deeper.</p>` },
    ],
    gallery: [
      { img: 'dino-dig', alt: 'A dig site grid of dirt with a T. rex skull and backbone peeking through', cap: 'Bones peeking through' },
      { img: 'dino-museum', alt: 'The Dino Museum with a Tyrannosaurus and a Triceratops on their stands and more to dig', cap: 'Fill the museum' },
    ],
    related: ['salon-dress-up', 'bakery-cafe', 'pet-vet', 'horse-stables'],
  },

  // ─────────────────────────────── Rescue Heroes
  {
    slug: 'rescue-heroes', kind: 'game', name: 'Rescue Heroes', icon: '🚒', play: 'rescue',
    title: 'Rescue Heroes: free fire engine game online for kids',
    description: 'Join Banana Rescue: pick the fire engine, the ladder truck or the helicopter, spray out fires, help kittens down from trees and lift animals off flooded roofs. Free, for all ages.',
    h1: 'Rescue Heroes',
    lead: 'The radio crackles at Banana Rescue! Read the call, pick the right vehicle and race there with the lights flashing. Every pet gets home safe and happy.',
    hero: { img: 'rescue', alt: 'A red fire engine spraying a long arc of water at a burning toy shop window while a puppy waits in another window' },
    facts: [['Players', '1'], ['Where', '🎢 Fun Park (island 5)'], ['Vehicles', '🚒 🪜 🚁'], ['Ranks', 'Cadet to Chief']],
    genre: ['Simulation', 'Action'], players: [1, 1],
    sections: [
      { h: 'Which vehicle do we need?', html: `
<p>Each call tells you what's wrong. Smoke at the bakery? Take the 🚒 fire engine with its hose. A kitten up a tall tree? The 🪜 ladder truck. A river flood with animals on the roofs? Only the 🚁 rescue helicopter can help. Pick the wrong one and your team gives you a friendly hint.</p>` },
      { h: 'Three kinds of rescue', html: `
<ul>
<li><strong>🔥 Fires:</strong> hold your finger on each flame to spray water. When the fire is out, tap the pet in the window to help it down the ladder.</li>
<li><strong>🐱 Trees:</strong> hold the button to raise the ladder and let go when it reaches the kitten.</li>
<li><strong>🌊 Floods:</strong> fly the helicopter over each roof, lower the rope and carry every animal to the safe hill.</li>
</ul>
<p>Nobody is ever hurt: the pets wait happily, and a slow rescue only costs a star.</p>` },
      { h: 'From Cadet to Chief', html: `
<p>Every rescue earns stars and coins and moves you up the ranks: 🔰 Cadet, ⛑️ Rescuer, 🦸 Hero, 🎖️ Captain and 🏅 Chief. On 🐣 Little mode the right vehicle glows and fires don't grow back; on 🚀 Pro there are more flames and the helicopter rope sways in the wind.</p>` },
    ],
    gallery: [
      { img: 'rescue-tree', alt: 'A ladder truck with its ladder raised to a kitten up a big green tree', cap: 'Kitten up a tree' },
      { img: 'rescue-flood', alt: 'A green rescue helicopter lifting a cat on a rope from a flooded house roof', cap: 'Flood rescue' },
    ],
    related: ['go-karts', 'dinosaur-dig', 'pet-vet', 'horse-stables'],
  },

  // ─────────────────────────────── Go-Karts
  {
    slug: 'go-karts', kind: 'game', name: 'Go-Karts', icon: '🏎️', play: 'karts',
    title: 'Go-Karts: free kart racing game online for kids',
    description: 'Race go-karts against Ziggy, Pip and Bongo on four tracks. Gas is automatic, so you just steer. Hit boost pads, grab coins and open new tracks. Free, for all ages.',
    h1: 'Go-Karts',
    lead: 'Pick your kart colour, line up on the grid and race three friends round the Fun Park tracks. The gas is automatic, so all you do is steer!',
    hero: { img: 'karts', alt: 'Four go-karts racing round a curve on a grey track with a red and white kerb, trees and flowers on the grass' },
    facts: [['Players', '1'], ['Where', '🎢 Fun Park (island 5)'], ['Tracks', '4'], ['Rivals', '🦊 🐰 🐼']],
    genre: ['Racing'], players: [1, 1],
    sections: [
      { h: 'Just steer', html: `
<p>Hold ◀ or ▶ in the bottom corners, tap the left or right side of the screen, or use the arrow keys. The grass slows you down, so stay on the grey road. Drive over the yellow ⚡ pads for a burst of speed, and pick up 🪙 coins on the way round. A mini map shows where everyone is.</p>` },
      { h: 'Four tracks', html: `
<ul>
<li>🎡 <strong>Fun Park Loop:</strong> a friendly oval to learn on</li>
<li>🏖️ <strong>Sandy Wiggle:</strong> a bendy road through the beach</li>
<li>🥨 <strong>Pretzel Twist:</strong> a figure eight that crosses itself in the middle</li>
<li>🏔️ <strong>Mountain Zigzag:</strong> hairpin after hairpin, over 2 laps</li>
</ul>
<p>Finish in the top three to open the next track. 1st place earns 3 stars.</p>` },
      { h: 'For every age', html: `
<p>On 🐣 Little mode a gentle hand keeps the kart on the road and the rivals take it easy. On 🚀 Pro the karts are faster and the rivals race hard. If you get stuck on the grass, your kart pops back onto the road.</p>` },
    ],
    gallery: [
      { img: 'karts-menu', alt: 'The Fun Park Loop track with four karts on the starting grid and kart colour choices along the top', cap: 'Pick a colour and a track' },
      { img: 'karts-peak', alt: 'Karts racing on the Mountain Zigzag hairpins', cap: 'Mountain hairpins' },
    ],
    related: ['rescue-heroes', 'hill-rally', 'banana-dash', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Fishing & Aquarium
  {
    slug: 'fishing-aquarium', kind: 'game', name: 'Fishing & Aquarium', icon: '🎣', play: 'fishing',
    title: 'Fishing & Aquarium: free fishing game online for kids',
    description: 'Cast your line at a pond, a river and the sea, reel in 15 kinds of fish and keep them in your own aquarium, or let them swim free. Free, for all ages.',
    h1: 'Fishing & Aquarium',
    lead: 'Sit at the end of the dock, cast your line and wait for the big dip. Reel gently so the line never snaps, then keep your fish in your own aquarium or let it swim free.',
    hero: { img: 'fishing', alt: 'A cat sitting on a wooden dock with a fishing rod, a reel meter above the pond and a fish shadow on the line' },
    facts: [['Players', '1'], ['Where', '🎢 Fun Park (island 5)'], ['Fish', '15 kinds'], ['Spots', 'Pond, river and sea']],
    genre: ['Simulation', 'Casual'], players: [1, 1],
    sections: [
      { h: 'Cast, wait, tap, reel', html: `
<p>Tap the water to cast. The float wobbles when a fish nibbles, so wait for the big dip and the ❗, then tap. Now hold to reel the fish towards your bucket, but watch the line: when it turns red, let go for a moment, or it will snap!</p>` },
      { h: 'Your own aquarium', html: `
<p>Every fish you catch can go into your aquarium (up to 12), or you can let it swim free. In the tank, tap the water to sprinkle food and watch your fish race for it, tap a fish to meet it, and buy decorations: swaying weed, pink coral, a bubble chest, a little castle, a treasure chest and a tiny shipwreck.</p>` },
      { h: 'Fill the fish book', html: `
<ul>
<li>🌿 <strong>Lily Pond:</strong> Banana Guppy, Mud Minnow, Lily Perch, Bubble Puff and the legendary Golden Koi</li>
<li>🏞️ <strong>Rushy River</strong> (find 4 kinds): Speckled Trout, Pebble Carp, Stripy Sunfish, Mossy Whiskers and the Rainbow Darter</li>
<li>🌊 <strong>Sparkle Sea</strong> (find 8 kinds): Coral Snapper, Ocean Blue, Sunset Stripe, Moon Ray and the glowing Star Lantern</li>
</ul>
<p>On 🐣 Little mode the line never snaps and bites come quickly. On 🚀 Pro, tapping too soon scares the fish, and rare fish pull hard.</p>` },
    ],
    gallery: [
      { img: 'fishing-tank', alt: 'An aquarium with colourful cartoon fish, a little castle and swaying weed', cap: 'Your aquarium' },
      { img: 'fishing-book', alt: 'The fish book with caught fish in colour and missing ones as dark shapes', cap: 'The fish book' },
    ],
    related: ['go-karts', 'rescue-heroes', 'pet-vet', 'banana-garden'],
  },

  // ─────────────────────────────── Paint Studio
  {
    slug: 'paint-studio', kind: 'game', name: 'Paint Studio', icon: '🖌️', play: 'artstudio',
    title: 'Paint Studio: free drawing and painting game online for kids',
    description: 'Draw anything you like with 14 brushes, any colour, stamps, stickers, shapes and 16 papers, then bring your picture to life or turn it into a jigsaw. Free, for all ages.',
    h1: 'Paint Studio',
    lead: 'A whole art studio in your pocket. Pick a brush, pick any colour and draw whatever you like, then save it, share it, make it dance or turn it into a jigsaw.',
    hero: { img: 'artstudio', alt: 'A colourful cat colouring page filled in with a paint bucket, with rainbow lines, a heart stamp, a unicorn sticker and the brush tools down the side' },
    facts: [['Players', '1'], ['Where', '🌴 Sunny Isle'], ['Brushes', '14, plus bucket, stamps and stickers'], ['Papers', '16 in 4 sizes']],
    genre: ['Creative', 'Drawing'], players: [1, 1],
    sections: [
      { h: 'Brushes and colours', html: `
<p>Choose from 14 brushes: a smooth pen, a scratchy pencil, a see-through marker, a waxy crayon, a bristly paintbrush, soft watercolour, a spray can, dusty chalk, sparkly glitter, a rainbow brush that changes colour as you draw, a glowing neon pen, a calligraphy nib that goes thick and thin, a pattern brush that paints hearts, stars or paw prints, and an eraser.</p>
<p>There are 24 ready colours, a 🎲 surprise colour and a full colour chooser for any colour you can think of. Slide to make the brush bigger or smaller, or more see-through. You can also fill shapes with the 🪣 paint bucket, press ⭐ stamps and 🦄 stickers, draw lines, boxes, circles, stars, hearts and arrows, and write words in four fonts.</p>` },
      { h: 'Papers and colouring pages', html: `
<p>Paint on 16 kinds of paper: white, sketchbook, notebook lines, squared, dotted, brown paper, art canvas, watercolour paper, a chalkboard, black, pink or mint card, a blue sky, a sunset or a starry night. Pick landscape, portrait, square or a long banner.</p>
<p>Or choose a colouring page (a cat, a house, a fish, flowers, a rocket, a butterfly, a castle or a pattern). The outlines stay on top while you colour, and the paint bucket fills each part neatly.</p>
<p>Turn on 🦋 mirror, ❄️ 4-way mirror or 🔆 kaleidoscope, and one line becomes a butterfly or a snowflake. Made a mistake? Press ↩️ undo, as often as you like.</p>` },
      { h: 'Do whatever you want with it', html: `
<ul>
<li>💾 <strong>Save it</strong> to your own gallery (up to 40 paintings per player), and open it again later to keep painting.</li>
<li>✨ <strong>Bring it to life:</strong> your picture wobbles, bounces, dances, floats away on balloons, flips or has a party. You can cut it out from the paper too.</li>
<li>🧩 <strong>Make a jigsaw</strong> from your own picture, with 6, 12 or 24 pieces.</li>
<li>📤 <strong>Share or download</strong> it as a picture to print or keep.</li>
</ul>
<p>Your paintings stay on your device; nothing is uploaded. Whatever you were drawing is still there next time you open the studio.</p>` },
    ],
    gallery: [
      { img: 'artstudio-life', alt: 'A painted cat picture dancing on the screen with confetti falling', cap: 'Bring it to life' },
      { img: 'artstudio-paper', alt: 'The paper chooser with white paper, sketchbook, notebook, squared, dotted, brown paper, canvas and chalkboard', cap: 'Choose your paper' },
    ],
    related: ['doodle-lab', 'draw-and-guess', 'fishing-aquarium', 'banana-garden'],
  },

  // ─────────────────────────────── Doodle Lab
  {
    slug: 'doodle-lab', kind: 'game', name: 'Doodle Lab', icon: '🎨', play: 'doodle',
    title: 'Doodle Lab: draw a car and drive it, free online',
    description: 'In Doodle Lab you draw a car and drive it in Hill Rally, or draw a hat for your hero to wear in every game. A free creative drawing game for kids.',
    h1: 'Doodle Lab',
    lead: 'Draw it, and it comes alive! Sketch a car body, add wheels and watch it drive straight away. Or draw a hat on your hero\'s head and wear it in every game.',
    hero: { img: 'doodle-car', alt: 'The Doodle Car drawing page with colours, a dotted car outline to draw over, a stats panel and a test track' },
    facts: [['Players', '1'], ['Where', '🏠 My Home, art studio'], ['Make', 'Cars and hats'], ['Keeps', '3 cars and 3 hats each']],
    genre: ['Creative', 'Drawing'], players: [1, 1],
    sections: [
      { h: '🚗 Doodle Car', html: `
<p>Draw the body of your car with your finger or mouse, then tap to add two or three wheels in small, medium or big. Your car drives on the test track below at once. Its ⚡ speed, 🛞 grip, 🤸 balance and 🪶 weight all come from the shape you drew, so a long low car behaves differently from a tall wobbly one.</p>
<p>Give it a name and save it, and it joins your garage in Hill Rally, where you can upgrade it like any other car and chase its own best distance. However you draw it, the game makes it safe to drive: wheels always poke out below the body and very tiny or giant drawings are resized to fit the road.</p>` },
      { h: '🎩 Doodle Hat', html: `
<p>Draw a hat right on top of your hero's head. It might be a crown, a flower, a party hat or something nobody has ever seen. Your hero then wears it in every game, and it shows up in the 👗 Wardrobe as "My Doodle Hat".</p>` },
      { h: 'Drawing tools', html: `
<ul>
<li>10 colours and 3 brush sizes.</li>
<li>A rubber that really rubs out, and undo.</li>
<li>✨ <strong>Magic tidy</strong> smooths out wobbly lines.</li>
<li>A clean page to start again.</li>
</ul>
<p>Each player keeps up to three cars and three hats. Your first car and first hat earn coins, and every doodle is worth a ⭐ Banana Star.</p>` },
      { h: 'Who is it for?', html: `
<p>Doodle Lab is great for children who love drawing, because their own picture becomes something they can use. It is also a fun way to explore how shape changes the way a car moves.</p>` },
      { h: 'Try this', html: `
<p>Watch the four stat bars change while you draw, then press Drive to feel the difference on the test track. Draw the same car twice with small and then big wheels, or long and then tall, and see which climbs the hills best in Hill Rally.</p>` },
    ],
    gallery: [
      { img: 'doodle', alt: 'The Doodle Lab menu with empty slots for three cars and three hats', cap: 'Your cars and hats' },
    ],
    related: ['hill-rally', 'doodle-bridge', 'draw-and-guess', 'plane-hangar'],
  },

  // ─────────────────────────────── Banana Garden
  {
    slug: 'banana-garden', kind: 'game', name: 'Banana Garden', icon: '🌱', play: 'garden',
    title: 'Banana Garden: a relaxing gardening game online',
    description: 'Plant magic seeds, water them and sell your fruit in Banana Garden, a free relaxing gardening game. Plants grow in real time with weather and seasons.',
    h1: 'Banana Garden',
    lead: 'Plant magic seeds, water them, pick the fruit and sell it at your fruit stand. Your plants keep growing in real time, even while the game is closed, and the weather can turn your fruit Wet, Frozen, Golden or even Rainbow.',
    hero: { img: 'garden-full', alt: 'A snowy garden with a fence, fruit trees, strawberries and a fruit stand, and a cat standing beside the plots' },
    facts: [['Players', '1'], ['Where', '🌴 Sunny Isle, and the garden at My Home'], ['Plots', '6 to start, up to 12'], ['Seasons', 'Follow the real calendar']],
    genre: ['Simulation', 'Gardening'], players: [1, 1],
    sections: [
      { h: 'How to garden', html: `
<ol>
<li>Buy seeds in the 🛒 seed shop. Common seeds are always there, rare ones sometimes, and Legendary seeds only now and then. Stock changes every 5 minutes.</li>
<li>Tap empty soil to plant. Tap a growing plant to water it, which speeds it up by up to a third.</li>
<li>Pick the fruit when it is ready and sell it at your fruit stand for coins.</li>
<li>Spend coins on more plots: you start with 6 and can open up to 12.</li>
</ol>
<p>Carrots take a minute; a Star Fruit tree takes half an hour. Strawberries, chillies, grapes, Glow Mushrooms and the trees give fruit again and again.</p>` },
      { h: 'Weather surprises', html: `
<p>The weather changes every few minutes. ☀️ Sunny is normal. 🌧️ Rain makes plants grow faster and can make <strong>Wet</strong> fruit worth double. ❄️ Snow makes <strong>Frozen</strong> fruit (×3), 🌟 Golden Sun makes <strong>Golden</strong> fruit (×8), and the rare 🌈 Rainbow Shower makes <strong>Rainbow</strong> fruit (×20). At 🌙 night fruit can come out <strong>Glowing</strong>, and any fruit can grow <strong>Big</strong>. Surprises stack, so a big, golden, glowing fruit is a real treasure.</p>` },
      { h: 'Seasons', html: `
<p>The garden follows the real calendar. In spring the shop sells Basant marigolds, in summer mango trees, in autumn apple trees and in winter kinnow oranges, each with its own seasonal surprise, such as Blossom fruit in spring and Snowman fruit when it snows in winter. Seasonal plants never die, so a mango tree keeps fruiting all year.</p>` },
      { h: 'Tips', html: `
<ul>
<li>Plant something slow before bed and pick it in the morning.</li>
<li>The 📒 Garden Book records every plant and surprise you find; every three finds is a Banana Star.</li>
<li>Your pet brings a little extra luck, and 🐣 Little mode gardens grow twice as fast.</li>
</ul>
<p>Banana Garden is a gentle game with no way to fail, perfect for short visits through the day.</p>` },
      { h: 'Where to find the garden', html: `
<p>The garden is on 🌴 Sunny Isle, across the bridge from Banana Island, and you can also step into it through the garden door in your home in town. Everything you discover goes into the 📖 Banana Book too.</p>` },
    ],
    gallery: [
      { img: 'garden', alt: 'Newly planted seedlings growing in brown plots, with a timer above each one', cap: 'Freshly planted seeds' },
    ],
    related: ['my-home-designer', 'pets', 'relaxing-games-online', 'block-pop'],
  },

  // ─────────────────────────────── Doodle Bridge
  {
    slug: 'doodle-bridge', kind: 'game', name: 'Doodle Bridge', icon: '✏️', play: 'bridge',
    title: 'Doodle Bridge: free draw-a-line puzzle game',
    description: 'Draw bridges, ramps and bouncy lines, press GO and watch your hero walk on them. Doodle Bridge has 24 free puzzle levels from the Meadow to the Moon.',
    h1: 'Doodle Bridge',
    lead: 'A drawing puzzle game. Draw a line with your finger or mouse, press ▶ GO, and your hero walks along whatever you drew. Can you reach the banana using as little ink as possible?',
    hero: { img: 'bridge', alt: 'A cat stands on a grassy cliff beside a gap, with a star and a banana on the far side and drawing tools at the bottom' },
    facts: [['Players', '1'], ['Where', '🌴 Sunny Isle, the gaps'], ['Levels', '24 in 4 worlds'], ['Stars', 'Up to 3 a level']],
    genre: ['Puzzle', 'Drawing'], players: [1, 1],
    sections: [
      { h: 'How to play', html: `
<p>Each level has a gap, a hill or a tricky drop between your hero and a 🍌 banana. Draw lines to help them across, then press <strong>▶ GO</strong>. Your hero walks forward, climbs ramps, slides down slopes and turns around if they bump into a wall.</p>
<ul>
<li><strong>Pencil lines</strong> make bridges, ramps, slides and walls.</li>
<li><strong>🩷 Bouncy lines</strong> spring your hero up high.</li>
<li><strong>⏹ Stop</strong> keeps your drawing so you can fix it, and undo and clear are always there.</li>
<li><strong>💡 Hint</strong> shows a ghost line if you get stuck.</li>
</ul>` },
      { h: 'Four worlds', html: `
<p>The 24 levels are spread over 🌼 <strong>Banana Meadow</strong>, 🕌 <strong>Lahore Rooftops</strong>, 🌙 <strong>The Moon</strong>, where low gravity makes jumps long and floaty, and 🧱 <strong>Cubehaven</strong>, which adds bouncy lines and spikes to steer around.</p>` },
      { h: 'Earning stars', html: `
<p>Every level has three stars: one for reaching the banana, one for grabbing the ⭐ along the way and one for using no more ink than the orange mark on the ink bar. That last star is the real puzzle: the shortest, cleverest line wins. New stars earn coins, and every two stars add a Banana Star to your island.</p>` },
      { h: 'Who is it for?', html: `
<p>Doodle Bridge is a gentle physics puzzle for curious minds. Young children can simply draw a big bridge and cheer as their hero walks across, while older players can hunt for the three-star solution. In 🐣 Little mode you get one and a half times the ink and every level is open.</p>` },
      { h: 'Tips', html: `
<ul>
<li>Draw slowly and watch the ink bar; short, straight lines save ink.</li>
<li>A gentle ramp is easier to walk than a steep one.</li>
<li>Use a small wall to turn your hero around at the right moment.</li>
<li>On the Moon, a little bouncy line goes a very long way.</li>
</ul>` },
    ],
    gallery: [
      { img: 'bridge-levels', alt: 'The Doodle Bridge level menu with 24 levels in four worlds', cap: '24 levels in four worlds' },
    ],
    related: ['doodle-lab', 'block-pop', 'obby-maker', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Draw & Guess
  {
    slug: 'draw-and-guess', kind: 'game', name: 'Draw & Guess', icon: '🖍️', play: 'guess',
    title: 'Draw & Guess: free drawing party game, 2–8 players',
    description: 'Draw & Guess is a free drawing party game for 2 to 8 players on one phone or tablet. Over 340 kid-friendly words, no typing, no chat, no internet play.',
    h1: 'Draw & Guess',
    lead: 'A party game for 2 to 8 players sharing one phone, tablet or computer. One person draws a secret word, and everyone else shouts out their guesses. No typing, no chat and no strangers: just a room full of laughter.',
    hero: { img: 'guess', alt: 'The Draw & Guess setup screen with two players, word packs, a timer and a Start button' },
    facts: [['Players', '2–8 on one device'], ['Where', '🏠 My Home, games room'], ['Words', 'Over 340'], ['Rounds', '45, 60 or 90 seconds']],
    genre: ['Party', 'Drawing'], players: [2, 8],
    sections: [
      { h: 'How to play', html: `
<ol>
<li>Add everyone's names and choose a word pack, a timer and how many turns each.</li>
<li>Pass the device to the artist, who peeks at a secret word while everyone else looks away. Easy words come with a picture; with Medium and Hard words the artist picks one of two.</li>
<li>The artist draws while everybody else shouts out guesses.</li>
<li>When someone gets it, the artist taps their name. The guesser gets 2 points (3 if it is fast) and the artist gets 2. Nobody got it? Tap 😅 Nobody, or wait for the timer.</li>
</ol>
<p>Letter clues appear at half time and again with 15 seconds left.</p>` },
      { h: 'Word packs', html: `
<p>There are more than 340 kid-friendly words in four packs: 🐣 <strong>Easy</strong>, 😺 <strong>Medium</strong>, 🔥 <strong>Hard</strong> and 🍌 <strong>Banana Island</strong>, full of things from the game. Mix them to suit your group, from a four-year-old drawing a cat to grown-ups trying to draw "sneezing".</p>` },
      { h: 'The end of the game', html: `
<p>When everyone has had their turns, the winners stand on a 👑 podium and a 🖼️ gallery shows every drawing from the game, which is often the funniest part. Player names are remembered for next time; the drawings are not saved.</p>` },
      { h: 'Great for', html: `
<p>Family evenings, birthday parties, rainy days and classrooms with one tablet. Because guessing is done out loud, even children who cannot read yet can play as guessers, and the Easy pack shows a picture for young artists.</p>` },
      { h: 'Tips for artists', html: `
<ul>
<li>Start with one big, simple shape, then add the details.</li>
<li>Try not to write letters: it is more fun to draw.</li>
<li>Actions, such as "sneezing", are easier with a little stick figure.</li>
<li>Pick the 45-second timer for quick, giggly rounds with young children.</li>
</ul>` },
    ],
    gallery: [
      { img: 'guess-word', alt: 'The artist chooses between two secret words, scissors and sneezing', cap: 'The artist picks a word' },
    ],
    related: ['party-pack', 'family-party-games', 'doodle-lab', 'doodle-bridge'],
  },

  // ─────────────────────────────── Obby Maker
  {
    slug: 'obby-maker', kind: 'game', name: 'Obby Maker', icon: '🏃', play: 'obby',
    title: 'Obby Maker: build and play obstacle courses free',
    description: 'Build your own obstacle course with bouncy blocks, ice, lava and lifts, then beat it and share it with a code. Obby Maker also has 6 starter courses.',
    h1: 'Obby Maker',
    lead: 'Build your own obstacle course, test it, beat it, then share it with a friend using a code. Or race through six ready-made starter courses, from Banana Hop to Volcano Run.',
    hero: { img: 'obby', alt: 'A cat runs along a grassy obstacle course towards stone blocks, bananas and a red checkpoint flag' },
    facts: [['Players', '1'], ['Where', '🌴 Sunny Isle, Obby Park'], ['Starter courses', '6'], ['Your own', 'Up to 6 obbies']],
    genre: ['Platform', 'Level editor'], players: [1, 1],
    sections: [
      { h: 'Build an obby', html: `
<p>Courses are built on a grid. Paint with grass, stone, 🧊 slippery ice, 🟣 bouncy blocks, ⏩ conveyor belts, 💨 vanishing blocks, ↔️ sliders, ↕️ lifts, 🔥 lava, 🍌 bananas and 🚩 checkpoint flags, then place a 🟢 start and a 🏁 finish. Drag to paint, ↩ undo mistakes and choose a theme: Meadow, Candy, Snow, Volcano or Space. A course can be up to 120 blocks long.</p>` },
      { h: 'Test it and share it', html: `
<p>Press <strong>▶ Test</strong> to run your course. Lava and falls send you back to the last flag, never to the very start. Once you have beaten your own obby, it can be shared: tap <strong>📤 Share</strong> to get a code that starts with <code>OBBY-</code>. A friend pastes it into <strong>📥 A friend's obby</strong> to play it. Nothing goes online, because the whole course is packed inside the code.</p>` },
      { h: 'Controls', html: `
<ul>
<li><strong>Run:</strong> the ◀ ▶ buttons, or the arrow keys.</li>
<li><strong>Jump:</strong> the ⤒ button, or ↑ or Space.</li>
</ul>` },
      { h: 'Starter courses and stars', html: `
<p>The six starter courses, from Banana Hop and Boing Boing to Slippy Slide, Vanishing Bridge, Sky Lifts and Volcano Run, each give up to three stars: finish, grab every banana, and beat the par time. In 🐣 Little mode you get a double jump to make things easier.</p>
<p>Obby Maker is a brilliant first taste of level design for children who enjoy platform games, and a fun challenge to swap between friends.</p>` },
      { h: 'Design tips', html: `
<ul>
<li>Put a 🚩 checkpoint flag before every tricky part, so players are not sent back too far.</li>
<li>Test after every few blocks; it is easier to fix a small part.</li>
<li>Leave a trail of 🍌 bananas to show the way, or hide them as a bonus.</li>
<li>Start easy and get harder towards the finish.</li>
</ul>
<p>You can keep up to six obbies of your own. The starter courses give up to 18 Banana Stars, and every obby of your own that you beat adds one more.</p>` },
    ],
    gallery: [
      { img: 'obby-menu', alt: 'The Obby Maker menu with six starter courses, your own obbies and a box to paste a friend\'s code', cap: 'Starter courses, your obbies and friends\' codes' },
    ],
    related: ['build-world', 'banana-dash', 'doodle-bridge', 'story-adventure'],
  },

  // ─────────────────────────────── Sky Port Terminal
  {
    slug: 'sky-port-airport', kind: 'game', name: 'Sky Port Terminal', icon: '🛄', play: 'airport',
    title: 'Sky Port: a free airport game for kids online',
    description: 'Explore a whole airport in Sky Port: check in, scan bags at security, work in the café, take a passport photo, find your bag and board a flight.',
    h1: 'Sky Port Terminal',
    lead: 'A whole airport to explore. Check in, pick a window seat, help at security, make drinks in the café, take a passport photo, find your bag on the carousel, then board a flight to another island.',
    hero: { img: 'airport', alt: 'Inside the Sky Port terminal: a departures board, a check-in desk and planes outside the big windows' },
    facts: [['Players', '1'], ['Where', '✈️ Sky Port island'], ['Stamps', '10 passport stamps'], ['Flies to', 'The other islands']],
    genre: ['Simulation', 'Role play'], players: [1, 1],
    sections: [
      { h: 'Things to do in the terminal', html: `
<ul>
<li>🛫 Read the <strong>departures board</strong>.</li>
<li>🎫 <strong>Check in:</strong> choose where to go and your seat, and get a boarding pass.</li>
<li>🛃 <strong>Security:</strong> spot what is not allowed in each bag.</li>
<li>🛍️ <strong>Duty free:</strong> buy souvenirs for your passport shelf.</li>
<li>☕ <strong>Café:</strong> make each order right to earn coins.</li>
<li>📸 <strong>Photo booth</strong> and 🧳 <strong>baggage carousel</strong>: find your own bag.</li>
<li>Chat with travellers and wave at the planes outside.</li>
<li>🚪 <strong>Board at the gate</strong> and fly to Banana Island or Sunny Isle.</li>
</ul>` },
      { h: 'How to move around', html: `
<p>Tap where you want to go, or use the arrow keys. Walk up to a desk or a door and tap the button that appears. Flights between your islands cost a few of the coins you earn in the game, and changing your flight before you board gives the old ticket back.</p>` },
      { h: 'Passport stamps', html: `
<p>Collect all 10 📘 passport stamps around the terminal. Each one earns coins and a Banana Star, with a bonus for a full passport. A full passport also unlocks rocket parts in the Plane Hangar.</p>` },
      { h: 'Who is it for?', html: `
<p>Sky Port is a calm role-play game that is perfect before a real holiday: children can practise what happens at an airport, from check-in and security to boarding, in a friendly, unhurried way. Then they can build their own plane next door in the Plane Hangar, fly it in Fly! and run the whole airport from the Control Tower.</p>` },
      { h: 'Getting there', html: `
<p>Sky Port is the third island, past Sunny Isle. You can reach it by bridge, by the ⛴️ ferry from town or by plane. From the check-in desk you can fly to your islands, and the city of Lahore is free to visit right now.</p>` },
    ],
    gallery: [],
    related: ['plane-hangar', 'fly-planes', 'control-tower', 'lahore-city-trip'],
  },

  // ─────────────────────────────── Plane Hangar
  {
    slug: 'plane-hangar', kind: 'game', name: 'Plane Hangar', icon: '🛠️', play: 'hangar',
    title: 'Plane Hangar: build and paint your own plane',
    description: 'Build your own plane in the Plane Hangar: pick a body, wings, tail, engine and nose, paint it, add stickers and draw a picture for the tail. Free online.',
    h1: 'Plane Hangar',
    lead: 'Design your very own aeroplane. Choose the body, wings, tail, engine and nose, paint it, add stickers and draw a picture for the tail fin. Then take it for a test flight.',
    hero: { img: 'hangar', alt: 'A yellow passenger jet on a stand in the hangar, with a parts panel for body, wings, tail, engine and nose' },
    facts: [['Players', '1'], ['Where', '✈️ Sky Port island'], ['Planes', 'Keep up to 3'], ['Stickers', 'Up to 8 a plane']],
    genre: ['Creative', 'Simulation'], players: [1, 1],
    sections: [
      { h: 'Build your plane', html: `
<p>Pick from bodies such as a jet, a prop plane, a jumbo, a glider, a seaplane and a rocket, then add wings, a tail, an engine and a nose. Every part changes how your plane flies: ⚡ speed, 🪽 lift, 🔄 turning and 🚀 boost. Fancy parts cost some of the coins you earn in the game, and rocket parts unlock when your 📘 passport is full.</p>` },
      { h: 'Make it yours', html: `
<ul>
<li>🎨 <strong>Paint</strong> the body, stripe, wings and tail with 12 colours and 7 patterns, from stripes to flames.</li>
<li>🔢 Give it a <strong>tail number</strong>.</li>
<li>⭐ Stick on up to <strong>8 stickers</strong>.</li>
<li>✏️ <strong>Draw a picture</strong> for the tail fin.</li>
<li>🎲 Stuck for ideas? Tap <strong>Surprise me</strong>.</li>
</ul>` },
      { h: 'Test flight and beyond', html: `
<p>Press 🧪 <strong>Test flight</strong> to take off, loop the loop and land. Keep up to three planes and choose the one you fly. Your plane then waits outside the Terminal windows, flies you between the islands, appears as a VIP in the Control Tower and is the plane you steer in Fly!.</p>` },
      { h: 'Who is it for?', html: `
<p>The Hangar is a design studio for young engineers and artists. Children can see how a bigger engine or longer wings changes the stats, then feel the difference when they fly. Everything is done with taps and drags, so it works well on a tablet.</p>` },
      { h: 'Design ideas', html: `
<ul>
<li>A glider body with big wings floats beautifully and lands softly.</li>
<li>A jet with a powerful engine is fast but needs more care on the runway.</li>
<li>Match your stickers and tail picture to a theme: a banana jet, a space plane or a cat-faced plane.</li>
</ul>
<p>Your first plane earns coins, and planes and parts earn up to six Banana Stars.</p>` },
    ],
    gallery: [
      { img: 'hangar-paint', alt: 'The paint panel in the Plane Hangar with colours, patterns and a tail number', cap: 'Paint, patterns and a tail number' },
    ],
    related: ['fly-planes', 'sky-port-airport', 'control-tower', 'doodle-lab'],
  },

  // ─────────────────────────────── Fly!
  {
    slug: 'fly-planes', kind: 'game', name: 'Fly!', icon: '🛫', play: 'fly',
    title: 'Fly!: a free plane flying game for kids online',
    description: 'Fly the plane you built to six places, through rings, past kites and over mountains, all the way to the Moon. Then land it gently. Free in your browser.',
    h1: 'Fly!',
    lead: 'Take the plane you built in the Hangar and fly it to six places: through rings, past kites and birds, over mountains and all the way to the Moon. Then bring it down for a gentle landing.',
    hero: { img: 'fly', alt: 'A yellow plane flies low over the sea towards rings, bananas and birds' },
    facts: [['Players', '1'], ['Where', '✈️ Sky Port island'], ['Routes', '6'], ['Stars', 'Up to 3 a route']],
    genre: ['Flying', 'Arcade'], players: [1, 1],
    sections: [
      { h: 'Where can you fly?', html: `
<p>The six routes go to 🏝️ <strong>Banana Island</strong>, 🌴 <strong>Sunny Isle</strong>, 🕌 <strong>Lahore</strong>, 🏔️ <strong>Snowy Peak</strong>, 🦜 <strong>Jungle Falls</strong> and 🌙 <strong>the Moon</strong>. The Moon needs a plane with a 🚀 rocket engine. Reaching a place for the first time earns coins and a 📮 postcard for your passport.</p>` },
      { h: 'Controls', html: `
<ul>
<li><strong>Climb:</strong> hold anywhere on the screen, or hold Space, ↑ or W. Let go to glide down.</li>
<li><strong>Boost:</strong> the 🚀 button, or B, Shift or →.</li>
<li><strong>Pause:</strong> Esc.</li>
</ul>` },
      { h: 'How to score', html: `
<p>Fly through the rings; a chain of gold rings builds a combo. Grab 🍌 bananas and hidden ⭐ star coins, and dodge birds, kites, storms and asteroids. At the end, line up with the runway and touch down softly for a "Butter landing!". Each route gives up to three stars.</p>` },
      { h: 'Your plane matters', html: `
<p>The parts you chose in the Plane Hangar change how your plane flies: more lift makes it easier to stay up, more speed gets you there quicker, and better turning helps you thread the rings. Try a few designs and find your favourite. Fly! is a simple one-touch game that young children pick up in seconds, with plenty of stars to chase for older players.</p>` },
      { h: 'Tips for a butter landing', html: `
<ul>
<li>Near the end, let go a little at a time so the plane glides down gently.</li>
<li>Keep your wings level and touch down near the start of the runway.</li>
<li>Planes with more lift are easier to land softly.</li>
</ul>
<p>To reach the Moon you need a rocket engine. Rocket parts unlock in the <a href="plane-hangar.html">Plane Hangar</a> when your passport is full of stamps from the <a href="sky-port-airport.html">Sky Port Terminal</a>. Each new place you reach also opens flights there from the Terminal.</p>` },
    ],
    gallery: [
      { img: 'fly-routes', alt: 'The Where shall we fly? menu with six destinations including Lahore, Snowy Peak and the Moon', cap: 'Six places to fly to' },
    ],
    related: ['plane-hangar', 'control-tower', 'sky-port-airport', 'hill-rally'],
  },

  // ─────────────────────────────── Control Tower
  {
    slug: 'control-tower', kind: 'game', name: 'Control Tower', icon: '🗼', play: 'tower',
    title: 'Control Tower: a free air traffic game for kids',
    description: 'Be the air traffic controller: land planes, send them to gates, load bags and fuel, then clear them for take-off. 8 shifts, free online.',
    h1: 'Control Tower',
    lead: 'Be the controller and run the whole airport from above. Land planes, park them at gates, load bags and fuel, then send them off down the runway. Planes never crash, but they do get impatient!',
    hero: { img: 'tower', alt: 'A top-down view of Sky Port with a runway, two gates and a purple plane waiting to land' },
    facts: [['Players', '1'], ['Where', '✈️ Sky Port island'], ['Shifts', '8'], ['Stars', 'Up to 24']],
    genre: ['Strategy', 'Simulation'], players: [1, 1],
    sections: [
      { h: 'How to play', html: `
<ol>
<li><strong>Land:</strong> tap a plane in the sky to clear it to land. Only one plane can use a runway at a time.</li>
<li><strong>Park:</strong> tap a glowing gate to send the plane there.</li>
<li><strong>Get ready:</strong> tap 🧳 for bags and ⛽ for fuel. Passengers get on by themselves.</li>
<li><strong>Take off:</strong> tap the ready plane to push it back, then tap it at the runway to take off.</li>
</ol>
<p>Planes in the sky can only wait so long. If a plane's patience ring runs out it flies to another airport, so keep everyone happy and busy.</p>` },
      { h: 'Eight shifts', html: `
<p>Start with 🐣 <strong>First day</strong>, with two gates and one runway, and work up through Busy morning, Lunch rush, Stormy skies, Two runways!, Holiday crowds and VIP rush to 🏆 <strong>The Big Day</strong>, with two runways, four gates, storms and VIP planes. Your own plane from the Hangar arrives as a VIP from the third shift. Each shift gives up to three stars, and your first finished shift earns the 🏅 Controller badge in your passport.</p>` },
      { h: 'Who is it for?', html: `
<p>Control Tower is a gentle time-management game that teaches planning and taking turns. In 🐣 Little mode planes wait for ever, the trucks come by themselves and a hand shows what to tap next, so even young children can be the controller. In 🔥 Pro mode things move faster for a real test.</p>` },
      { h: 'Tips for a calm shift', html: `
<ul>
<li>Watch the patience rings and land the plane that has waited longest first.</li>
<li>Keep one gate free, so a landing plane always has somewhere to go.</li>
<li>Start the bags and fuel as soon as a plane parks; they happen at the same time.</li>
<li>Each take-off earns coins, and ✨ VIP planes earn double.</li>
</ul>` },
    ],
    gallery: [
      { img: 'tower-shifts', alt: 'The Control Tower menu with eight shifts from First day to The Big Day', cap: 'Eight shifts to master' },
    ],
    related: ['sky-port-airport', 'fly-planes', 'plane-hangar', 'banana-island'],
  },

  // ═══════════════════════════════ Places and features
  // ─────────────────────────────── Banana Island
  {
    slug: 'banana-island', kind: 'feature', name: 'Banana Island', icon: '🏝️', play: 'hub',
    title: 'Banana Island: the game map of Cats and Bananas',
    description: 'Banana Island is the sunny map at the heart of Cats and Bananas. Every building is a game, and Sunny Isle and Sky Port are just across the water.',
    h1: 'Banana Island',
    lead: 'The sunny island at the heart of Cats and Bananas. Every building is a game: tap one to play. Cross the bridge to Sunny Isle or fly on to Sky Port for even more.',
    hero: { img: 'hub', alt: 'Banana Island seen from above, with game buildings, a pool with a water slide, a lighthouse and a hot-air balloon' },
    facts: [['Islands', '5'], ['Games', '26'], ['Players per device', 'Up to 4'], ['Daily challenge', 'Yes']],
    genre: ['Adventure', 'Casual'], players: [1, 4],
    sections: [
      { h: 'Five islands, twenty-six games', html: `
<p>When you press ▶ Play you arrive on <strong>Banana Island</strong>. Along the paths stand the Story Tree for the 📖 Story Adventure, the 🏁 Hill Rally garage, the 🧱 Builder's Yard, the 🏃 Dash Track, the 🕹️ Minigame Arcade, 🧩 Block Pop, the 🎨 Doodle Lab and the 🎉 Party Pack tent. In the middle is the 🛄 Sky Port terminal.</p>
<p>Cross the bridge to <strong>🌴 Sunny Isle</strong> for the 🌱 Banana Garden, ✏️ Doodle Bridge, 🖍️ Draw & Guess, 🏃 Obby Maker and the 🖌️ Paint Studio. Go on to <strong>✈️ Sky Port</strong> for the airport terminal, the 🛠️ Plane Hangar, 🛫 Fly! and the 🗼 Control Tower, then over one more bridge to <strong>🐴 Pony Meadows</strong> for the Horse Stables, the Pet Vet clinic, the Banana Bakery, the Banana Salon and the Dino Museum. The fifth island, <strong>🎢 Fun Park</strong>, has the 🚒 Banana Rescue station and the 🏎️ kart track and the 🎣 fishing dock, with a theme park and sports on the way. Every building on every island is open from the start.</p>` },
      { h: 'Island life', html: `
<p>The island is busy and cheerful: there is a swimming pool with a twisty water slide, a playground with swings, flower beds and butterflies, an ice-cream cart, friends playing beach ball, a kite on a string and a jumping dolphin. Planes tow banners across the sky and little sailing boats drift past.</p>` },
      { h: 'Banana Stars make the island grow', html: `
<p>Every game gives ⭐ <strong>Banana Stars</strong>. As you collect them, the island grows: palm trees, a fountain, a lighthouse, a hot-air balloon, a golden banana statue, a rainbow and fireworks. A 📅 <strong>daily island challenge</strong> names two games to play for extra stars, and on Fridays a post box bobs on the island with a small present.</p>` },
      { h: 'The 📱 Phone', html: `
<p>Tap 📱 Phone on any island for one handy menu: a 🗺️ map, every game, 🗞️ Banana News headlines about the things <em>you</em> did, your 📒 passport, missions, friends, the wardrobe, pets, the shop, your journal and settings. <strong>▶ Keep playing</strong> jumps straight back to your last game. Grown-ups will find 👪 Parents here too, behind a grown-up question.</p>
<p>Prefer to explore on foot? Tap the big green <strong>🚶 Walk around town</strong> button.</p>` },
      { h: 'Who is playing?', html: `
<p>Up to four players can share one device, each with their own hero, age mode and progress. Tap your name at the top of the island to switch players. The age mode (🐣 Little, 😺 Explorer or 🔥 Pro) changes how gentle or tricky every game is.</p>` },
    ],
    gallery: [
      { img: 'studio', alt: 'The Character Studio with a big ginger tabby cat and choices for animal, pattern, colours and voice', cap: 'Make your hero first' },
    ],
    related: ['banana-island-town', 'story-adventure', 'sky-port-airport', 'kids-games-online-free'],
  },

  // ─────────────────────────────── Town
  {
    slug: 'banana-island-town', kind: 'feature', name: 'Walk around town', icon: '🚶', play: 'town',
    title: 'Walk around Banana Island town: an open world for kids',
    description: 'Walk around a living town in Cats and Bananas: neighbours with their own days, a café, a pet den, your own home and glowing doors into every game.',
    h1: 'Walk around Banana Island town',
    lead: 'Step off the map and walk around a real little town. Meet the neighbours, visit the café, feed your pet at home and walk through glowing doors into every game.',
    hero: { img: 'town', alt: 'A cat and a fox cub walking in the town near a pink house labelled My Home, with shops, trees and a panda neighbour' },
    facts: [['Players', '1'], ['Townsfolk', '12'], ['Clock', '1 real second = 1 town minute'], ['Photo mode', 'Yes']],
    genre: ['Open world', 'Adventure'], players: [1, 1],
    sections: [
      { h: 'A town that lives', html: `
<p>Twelve townsfolk live here, each with their own voice and their own day: home, work, the café and the plaza. Talk to them for chats, choices and little requests for help. Toy cars drive round the ring road and politely wait for you. The town clock runs at one town minute per real second, with day and night lights, its own music and the sounds of the sea, the fountain, birds and crickets.</p>` },
      { h: 'Places to visit', html: `
<ul>
<li>🏠 <strong>My Home</strong>: a pet corner, a bed, a wardrobe, a mirror for the Character Studio, a games room and a garden door.</li>
<li>☕ <strong>Banana Café</strong>, 🏛️ <strong>Town Hall</strong>, 🛒 <strong>Corner Shop</strong> and 🐾 <strong>Pet Den</strong>.</li>
<li>The bridge to Sunny Isle and the ⛴️ ferry to Sky Port.</li>
<li>Every Banana Island game is a building with a glowing door. Walk in to play; when you finish, you are back outside the same door.</li>
</ul>` },
      { h: 'How to move', html: `
<ul>
<li><strong>Touch:</strong> use the walk stick under your left thumb, or tap where you want to go.</li>
<li><strong>Keyboard:</strong> arrow keys or WASD. Space, Enter or E uses what is in front of you.</li>
<li>🧭 <strong>Map:</strong> tap a place to get a guide line on the ground, or tap "Follow my quest".</li>
<li>📷 <strong>Photo mode:</strong> freeze the world, zoom, pick a filter and snap a postcard.</li>
</ul>` },
      { h: 'The welcome tour', html: `
<p>New arrivals get a short, friendly welcome tour: feed your pet, walk to the plaza, help Nana Plum rescue Pudding the kitten from the Story Tree, appear in Banana News as a local hero and receive your Banana Passport from the mayor. You can skip it at any time. The weather follows the real seasons, and buildings, trees and people cast soft shadows that move with the sun.</p>` },
      { h: 'How to get there', html: `
<p>Tap the big green <strong>🚶 Walk around town</strong> button in the bottom corner of the island map, or open the 📱 Phone and choose Map. You can switch back to the island map at any time.</p>` },
    ],
    gallery: [
      { img: 'town-home', alt: 'Inside My Home: a hallway and pet corner with a pet bowl, a bed and a wardrobe', cap: 'Inside your home' },
      { img: 'town-cafe', alt: 'Inside the Banana Café with a counter and a Banana News screen', cap: 'The Banana Café' },
    ],
    related: ['banana-island', 'my-home-designer', 'pets', 'lahore-city-trip'],
  },

  // ─────────────────────────────── My Home
  {
    slug: 'my-home-designer', kind: 'feature', name: 'My Home designer', icon: '🏠', play: 'house',
    title: 'My Home: a free house decorating game for kids',
    description: 'Decorate four rooms with furniture from nine themed sets, choose wallpapers and floors, then invite a friend round. A free home designer in your browser.',
    h1: 'My Home designer',
    lead: 'Your very own home to decorate. Choose furniture from nine themed sets, pick wallpapers and floors for four rooms, then play in it: switch lamps on, play the piano, pat your pets and invite a friend round.',
    hero: { img: 'home', alt: 'A decorated living room with a pink sofa, a bookcase, a fish tank, a piano, a cuckoo clock and balloons' },
    facts: [['Players', '1'], ['Rooms', '4'], ['Furniture sets', '9'], ['Saved looks', '3 per room']],
    genre: ['Simulation', 'Decorating'], players: [1, 1],
    sections: [
      { h: 'Four rooms', html: `
<p>Your home has a <strong>living room</strong>, a <strong>bedroom</strong>, a <strong>kitchen</strong> and a <strong>garden yard</strong>. Switch between them with the tabs at the top. Open it from the 📱 Phone (My Home) or the 🛒 Shop's Home designer.</p>` },
      { h: 'How to decorate', html: `
<ol>
<li>Tap <strong>✏️ Decorate</strong>.</li>
<li>Pick a set along the bottom, such as Cosy home, Kitchen, Lahore truck-art, Paris café, London, Beach house, Space room or Garden and yard, and tap a piece to buy it with your coins.</li>
<li>Drag things to move them. You can also flip a piece, bring it to the front or put it away.</li>
<li>Change the wallpaper and floor in <strong>Walls and floors</strong>.</li>
<li>Tap <strong>Done</strong> when you are happy.</li>
</ol>
<p>Finish a set of four pieces in one room for a bonus of 150 coins. Each room can keep three saved looks, so you can try a new style and switch back.</p>` },
      { h: 'Play in your home', html: `
<p>When you are not decorating, your home comes alive. Tap things to use them: play the piano, switch the lamps on and off. Tap the floor to walk, and tap a pet to pat it. Press <strong>🔔 Invite a friend</strong> and a visitor pops round to tell you what they think of your home.</p>` },
      { h: 'Why children love it', html: `
<p>Decorating is calm, creative and endlessly changeable. Earn coins in any game, then spend them on the sofa or fish tank you have had your eye on. Some special prizes, such as a golden pet palace and a rainbow arch, come only from finishing pages in the Banana Book.</p>` },
      { h: 'Your home in town', html: `
<p>When you walk around Banana Island town, your home is the pink house marked MY HOME. Inside you will find your pet corner, a bed, a wardrobe, the mirror for the Character Studio and doors to the games room and the garden.</p>` },
    ],
    gallery: [
      { img: 'home-decorate', alt: 'Decorate mode with an empty room and a row of furniture to buy along the bottom', cap: 'Decorate mode: pick a set, tap to place' },
    ],
    related: ['banana-book', 'pets', 'banana-island-town', 'relaxing-games-online'],
  },

  // ─────────────────────────────── Banana Book
  {
    slug: 'banana-book', kind: 'feature', name: 'Banana Book', icon: '📖', play: 'house',
    title: 'The Banana Book: a sticker collection in Cats and Bananas',
    description: 'The Banana Book is one sticker book for everything you collect in Cats and Bananas: pets, garden finds, Lahore stamps, foods, words and more.',
    h1: 'The Banana Book',
    lead: 'One sticker book for everything you collect in Banana World. Fill a page and you win coins plus a special prize for your home that you cannot get anywhere else.',
    hero: { img: 'book', alt: 'The Banana Book open on twelve pages, including Pet pals, Growing up, Garden harvest, Games played and Home sets' },
    facts: [['Pages', '12'], ['Stickers', '168'], ['Page prize', 'Coins and a special item'], ['Open from', 'My Home or the Phone']],
    genre: ['Collecting'], players: [1, 1],
    sections: [
      { h: 'What is in the book?', html: `
<p>Every page collects something different from around the game:</p>
<ul>
<li>🐾 <strong>Pet pals</strong> and 🍼 <strong>Growing up</strong>: the pets you find and how big they grow.</li>
<li>🐱 <strong>Hidden kittens of Lahore</strong>, 📮 <strong>Lahore landmarks</strong>, 🍢 <strong>Taste of Lahore</strong> and 🗣️ <strong>Urdu words</strong> from your city trip.</li>
<li>🌱 <strong>Garden harvest</strong> and 🌈 <strong>Garden surprises</strong> from Banana Garden.</li>
<li>🎮 <strong>Games played</strong>, 🦄 <strong>Unicorn friends</strong>, 🏁 <strong>Hill Rally worlds</strong> and 🏠 <strong>Home sets</strong>.</li>
</ul>` },
      { h: 'How stickers work', html: `
<p>You do not have to do anything special: stickers appear by themselves as you play. Find a pet, grow a Rainbow fruit, try a new dish in Lahore or drive in a new rally world, and the matching sticker fills in. Each page shows a little hint about where to look for the stickers you are missing.</p>` },
      { h: 'Page prizes', html: `
<p>When a page is full, claim it for coins plus a prize you can only get there, such as the golden pet palace, an arcade machine, a rainbow arch or a rickshaw for your home. It is a lovely way to discover parts of the game you have not tried yet.</p>` },
      { h: 'Good for collectors', html: `
<p>The Banana Book gives curious players gentle goals that reach right across Banana World, without any timers or pressure. Open it from the Banana Book button in My Home or from the 📱 Phone.</p>` },
      { h: 'Where to look for stickers', html: `
<ul>
<li><strong>Garden pages:</strong> every new plant and every weather surprise you pick in Banana Garden, such as a Frozen or Rainbow fruit.</li>
<li><strong>Lahore pages:</strong> the 12 hidden kittens sitting by trees around the city, the 10 landmark stamps (each with a short fun fact), the dishes you taste and the Urdu words you learn and practise.</li>
<li><strong>Pet pages:</strong> each of the 13 pets you find, and each stage they grow to in the Pet Den.</li>
<li><strong>Home sets:</strong> finish a set of four matching pieces in one room of your home.</li>
</ul>
<p>Every sticker you collect makes the next prize a little closer, and a counter on the cover shows how many of the 168 stickers you have found so far.</p>` },
    ],
    gallery: [],
    related: ['pets', 'my-home-designer', 'banana-garden', 'lahore-city-trip'],
  },

  // ─────────────────────────────── Pets
  {
    slug: 'pets', kind: 'feature', name: 'Pets that grow up', icon: '🐾', play: 'house',
    title: 'Pets in Cats and Bananas: care for pets that grow up',
    description: 'Collect 13 pets in Cats and Bananas, each with a helper skill. Feed, bath, brush and play with them until they grow up and turn golden. No sad pets, ever.',
    h1: 'Pets that grow up',
    lead: 'Find and collect pets on your adventures. Your chosen pet follows you everywhere and has its own helper skill. Feed, bath, brush and play with your pets and watch them grow from a baby to a grown-up, and then golden.',
    hero: { img: 'pets', alt: 'The Pet Den with Kit the Fox Cub selected, a growing-up bar and buttons to feed, bath, play and brush' },
    facts: [['Pets', '13'], ['Stages', 'Baby, Junior, Grown-up, Golden'], ['Care', 'Feed, bath, play, brush, walk'], ['Sad pets', 'Never']],
    genre: ['Pet care', 'Collecting'], players: [1, 1],
    sections: [
      { h: 'Meet the pets', html: `
<p>There are 13 pets to collect. Most are found in the Story Adventure: 🦊 Kit the fox cub hides in the Whispering Forest, 🦀 Pinchy lives in a sandcastle on Sunny Shore, 🦉 Hootie is a gift from Professor Hoot, 🐶 Bean is rescued in the lab, 🐰 Mochi comes from the Moon, ⭐ Twinkle is a lonely little star, and 🪨 Pebble, 🐑 Puff and 🗿 Grum Jr. come from Cubehaven. 👾 Blip the baby alien, 🐞 the Banana Bug, 🦋 Flutter and 🐢 Turbo the racing turtle are found in other ways.</p>` },
      { h: 'Helper skills', html: `
<p>Every pet helps in its own way. The Banana Bug pulls coins towards you, Kit sniffs out hidden coins, Pinchy finds buried treasure, Hootie and Twinkle light up dark places, Bean barks a warning, Mochi makes you jump higher, Pebble helps you dig and Turbo gives your rally car a bigger juice tank. Choose your favourite in the 🐾 Pet Den and it follows you through every level, rides on the back of your rally car and walks beside you in town.</p>` },
      { h: 'Growing up', html: `
<p>In the Pet Den, tap <strong>Feed</strong>, <strong>Bath</strong>, <strong>Play</strong> and <strong>Brush</strong> to give your pet growing points. Walking together in town helps too. Pets grow from 🍼 Baby to 🌱 Junior to 🌳 Grown-up. Care for a grown-up pet on five different days and it turns ✨ <strong>Golden</strong>.</p>
<p>Most importantly, nothing ever goes down. Pets never get hungry or sad if you are away, so there is no guilt and no worry: your pet is always happy to see you.</p>` },
      { h: 'Why it is good for children', html: `
<p>Looking after a pet is a gentle way to practise routines and kindness. The care actions have short waits between them, which encourages coming back another day rather than tapping for hours.</p>` },
      { h: 'Finding the last few', html: `
<p>Some pets are found outside the story: the Banana Bug and Flutter can be bought in the 🛒 Shop, Blip comes from the surprise alien visit, and Turbo the racing turtle is a prize for doing 30 flips in Hill Rally.</p>` },
    ],
    gallery: [
      { img: 'pets-adventure', alt: 'Kit the fox cub following a cat through the Whispering Forest', cap: 'Your pet follows you on adventures' },
    ],
    related: ['story-adventure', 'banana-book', 'my-home-designer', 'cat-games-online'],
  },

  // ─────────────────────────────── Lahore
  {
    slug: 'lahore-city-trip', kind: 'feature', name: 'A trip to Lahore', icon: '🕌', play: 'town',
    title: 'A trip to Lahore: explore a city in Cats and Bananas',
    description: 'Visit Lahore in Cats and Bananas: ride rickshaws, make chai, fly kites, play cricket, learn Urdu words and explore gardens, bazaars and the old city.',
    h1: 'A trip to Lahore',
    lead: 'Fly from Sky Port to the city of Lahore in Pakistan and explore it on foot. Ride rickshaws, sip chai, fly kites in the park, play cricket, learn friendly Urdu phrases and meet a family who welcome you like one of their own.',
    hero: { img: 'lahore', alt: 'A Lahore street with a green rickshaw, a red bus, a zebra crossing and the Mall Road Hotel' },
    facts: [['Players', '1'], ['How to go', 'Phone ▸ Map ▸ Walk around Lahore'], ['People', '20 Lahoris'], ['Urdu phrases', '50']],
    genre: ['Open world', 'Educational'], players: [1, 1],
    sections: [
      { h: 'Getting there', html: `
<p>Lahore is the first city on Banana World's World Tour, and it is free to visit. Open the 📱 <strong>Phone</strong>, tap <strong>Map</strong>, then <strong>Walk around Lahore</strong>, or check in at the Sky Port terminal and fly there. Officer Hina greets you at the airport with "Assalam-o-Alaikum!" and stamps your passport, and your own room at the Mall Road Hotel is waiting.</p>` },
      { h: 'Explore the city', html: `
<p>Lahore is a big walkable city. Wander the brick lanes of the Walled City with its old gates and havelis, see the Badshahi Mosque and the Fort, smell the food on Food Street, shop in Anarkali Bazaar, stroll along Mall Road and visit Iqbal Park with the Minar-e-Pakistan. Further east are the terraced pools and fountains of the Shalimar Gardens, the Lahore Museum, the zoo and Liberty Market. The mosque is a calm visit from the outside, shown with respect.</p>
<p>Get around by 🛺 rickshaw (try asking "Kitnay ka hai?" for a better price), a 🐴 tonga ride past the old gates or the 🚇 Orange Line metro.</p>` },
      { h: 'Things to do', html: `
<ul>
<li>☕ Make chai at Chacha Akram's dhaba and 🍥 swirl jalebi at the sweet shop.</li>
<li>🪁 Fly kites in Iqbal Park and paint your own truck-art.</li>
<li>🏏 Play <strong>Banana Cricket</strong>: 10 levels on 4 grounds, up to the Lahore Cup final.</li>
<li>🍢 Taste 20 dishes and help cook golgappay, parathas, lassi and kulfi.</li>
<li>🎨 Design a kurta at the tailor and draw mirror-image mehndi.</li>
<li>Find 100 golden bananas, 12 hidden kittens and 10 landmark stamps.</li>
<li>Try four friendly jobs: police officer, detective, celebrity and mayor. The "villains" are silly and always say sorry.</li>
</ul>` },
      { h: 'Friendly and educational', html: `
<p>People teach you everyday Urdu phrases as you chat, shown in Roman letters and Urdu script, and you can practise them in a phrasebook. Visit Ayesha's family for dinner with Nani, play marbles with little Ali and help fix Abbu's rickshaw. A daily postcard suggests three small things to do, such as feeding the pigeons or saying "Shukriya". It is a warm, gentle way for children to discover another culture.</p>` },
    ],
    gallery: [
      { img: 'lahore-kite', alt: 'Kites flying above Iqbal Park with the Minar-e-Pakistan in the background', cap: 'Kites in Iqbal Park' },
      { img: 'lahore-chai', alt: 'A pot of water heating on a stove in the chai-making game', cap: 'Chai with Chacha Akram' },
      { img: 'lahore-cricket', alt: 'The Banana Cricket menu with quick play and the Road to the Lahore Cup levels', cap: 'Banana Cricket' },
    ],
    related: ['banana-island-town', 'sky-port-airport', 'fly-planes', 'banana-book'],
  },

  // ═══════════════════════════════ Helpful guides (topic pages)
  {
    slug: 'kids-games-online-free', kind: 'topic', name: 'Free games for kids', icon: '🧒', play: 'hub',
    title: 'Free online games for kids: safe, calm and ad-free',
    description: 'A guide to the free kids\' games in Cats and Bananas: no ads on the web, no chat, no accounts and gentle age modes for children from 4 years old.',
    h1: 'Free online games for kids',
    lead: 'Looking for something safe and fun for your children to play in the browser? Cats and Bananas brings 16 free games together in one gentle world, with no ads on the website, no chat and no sign-up.',
    hero: { img: 'town', alt: 'A cheerful town with houses, shops and trees where a cat walks with a fox cub' },
    facts: [['Price', 'Free'], ['Ads on the web', 'None'], ['Chat or accounts', 'None'], ['Ages', '4 and up']],
    sections: [
      { h: 'What makes it good for children?', html: `
<ul>
<li><strong>No strangers:</strong> there is no online chat and no way to message or meet other players. Multiplayer games are played together on one device.</li>
<li><strong>No accounts:</strong> nothing to sign up for. Progress is saved on your own device.</li>
<li><strong>No ads on the web version</strong> and nothing to buy. Coins are pretend money earned by playing.</li>
<li><strong>No scary game overs:</strong> heroes take a nap instead of dying, and villains are silly.</li>
<li><strong>Age modes:</strong> 🐣 Little (4–6) has big buttons and a gentle pace, 😺 Explorer (7–11) is the normal game, and 🔥 Pro (12+) is faster and harder.</li>
</ul>` },
      { h: 'Best games for younger children (4–6)', html: `
<p>Start with <a href="banana-garden.html">Banana Garden</a> (plant, water and pick fruit), <a href="block-pop.html">Block Pop</a> in Little mode, <a href="fly-planes.html">Fly!</a> (hold to climb, let go to glide) and <a href="banana-dash.html">Banana Dash</a>, which never ends in Little mode. Decorating in <a href="my-home-designer.html">My Home</a> and caring for <a href="pets.html">pets</a> are lovely calm activities too.</p>` },
      { h: 'Best games for older children (7–11)', html: `
<p>Try the <a href="story-adventure.html">Story Adventure</a> with its three chapters, <a href="hill-rally.html">Hill Rally</a> for driving, <a href="doodle-bridge.html">Doodle Bridge</a> for clever drawing puzzles, <a href="obby-maker.html">Obby Maker</a> to design obstacle courses, the <a href="control-tower.html">Control Tower</a> for planning and <a href="build-world.html">Build World</a> for endless building.</p>` },
      { h: 'Learning along the way', html: `
<p>Many games build real skills without feeling like lessons: planning in the Control Tower, shapes and physics in Doodle Bridge and Doodle Lab, design in the Plane Hangar and Obby Maker, and a taste of another culture and language on the <a href="lahore-city-trip.html">trip to Lahore</a>, where friendly characters teach everyday Urdu phrases.</p>` },
      { h: 'For parents', html: `
<p>Read our <a href="parents-guide.html">parents' guide</a> for the settings that help: Calm mode, Read words aloud, Less flashing and shaking, a gentle break reminder and save backups.</p>` },
      { h: 'Getting started', html: `
<p>Press <a href="../index.html">Play</a>, help your child make a hero and choose an age mode together. Banana Island then shows every game as a building to tap.</p>` },
    ],
    list: ['banana-garden', 'block-pop', 'fly-planes', 'banana-dash', 'story-adventure', 'doodle-bridge', 'my-home-designer', 'pets'],
    related: ['parents-guide', 'relaxing-games-online', 'family-party-games', 'cat-games-online'],
  },
  {
    slug: 'cat-games-online', kind: 'topic', name: 'Cat games online', icon: '🐱', play: 'hub',
    title: 'Cat games online: play as a cat for free',
    description: 'Play as a cat in Cats and Bananas: design your own cat, explore a story adventure, drive, run and fly. Free cat games for kids and cat lovers in your browser.',
    h1: 'Cat games online',
    lead: 'Love cats? In Cats and Bananas your hero can be a cat you design yourself: tabby, calico or plain, in any colours you like. Your cat then stars in every game, from a forest adventure to the Moon.',
    hero: { img: 'studio', alt: 'The Character Studio showing a big ginger tabby cat with choices for pattern, colours and voice' },
    facts: [['Play as', 'A cat (or 7 other heroes)'], ['Patterns', 'Plain, Tabby, Calico'], ['Price', 'Free'], ['Ages', 'All ages']],
    sections: [
      { h: 'Make your own cat', html: `
<p>When you start, choose a cat and pick a pattern (plain, tabby or calico) and up to three colours. Give your cat a name and even a voice, from squeaky to deep. You can change it any time in the Character Studio, which you find through the mirror in your home. Not a cat person? You can also be a Chicken Banana, a dog, a bunny, a panda, a fox, a parrot or a person.</p>` },
      { h: 'Cats have special skills', html: `
<p>In the <a href="story-adventure.html">Story Adventure</a>, cats can <strong>climb</strong> rocky walls: just hold ▲ against them. (Chicken Bananas glide instead.) Your cat also swims, sprints and uses the four powers of Earth, Wind, Water and Space.</p>` },
      { h: 'Your cat in every game', html: `
<p>Your cat drives the buggy in <a href="hill-rally.html">Hill Rally</a>, runs the lanes in <a href="banana-dash.html">Banana Dash</a>, walks across your lines in <a href="doodle-bridge.html">Doodle Bridge</a>, flies planes from <a href="sky-port-airport.html">Sky Port</a> and strolls around <a href="banana-island-town.html">town</a>, where cats and kittens are everywhere. In Lahore there are even 12 hidden kittens to find.</p>` },
      { h: 'Cosy, not scary', html: `
<p>Cats and Bananas is gentle from start to finish. Your cat never comes to harm: if they get too hungry or thirsty they curl up for a nap and wake at the last checkpoint. It is a game for cat lovers of every age.</p>` },
      { h: 'How to start as a cat', html: `
<ol>
<li>Press <a href="../index.html">Play</a>. The game opens in your browser.</li>
<li>Choose the cat, then pick its pattern and colours.</li>
<li>Type a name for your cat.</li>
<li>Choose an age mode, and start exploring Banana Island.</li>
</ol>
<p>Then try the <a href="pets.html">pets</a>: you can collect 13 of them, from a fox cub to a moon bunny, and they follow your cat around.</p>` },
    ],
    list: ['story-adventure', 'hill-rally', 'banana-dash', 'doodle-bridge', 'banana-island-town', 'pets'],
    related: ['story-adventure', 'pets', 'kids-games-online-free', 'relaxing-games-online'],
  },
  {
    slug: 'relaxing-games-online', kind: 'topic', name: 'Relaxing games', icon: '🌸', play: 'hub',
    title: 'Relaxing games online: cosy, calm and free',
    description: 'Calm, cosy games with no timers and nothing to lose: grow a garden, pop blocks, decorate your home and build with blocks. Free in your browser.',
    h1: 'Relaxing games online',
    lead: 'Sometimes you just want to unwind. These cosy games in Cats and Bananas have no timers, no pressure and nothing to lose: just gentle music, soft colours and something pleasant to do.',
    hero: { img: 'garden-full', alt: 'A peaceful snowy garden with fruit trees and strawberries growing in neat plots' },
    facts: [['Timers', 'None in these games'], ['Price', 'Free'], ['Ads on the web', 'None'], ['Good for', 'Winding down']],
    sections: [
      { h: 'Grow a garden', html: `
<p><a href="banana-garden.html">Banana Garden</a> is the cosiest place in Banana World. Plant seeds, water them, and come back later to pick the fruit, because plants keep growing in real time even while the game is closed. Rain, snow and rainbows bring surprise fruit, and the shop changes with the real seasons.</p>` },
      { h: 'Pop some blocks', html: `
<p><a href="block-pop.html">Block Pop</a> is a calm puzzle with no timer: place pieces, fill lines, watch them pop. There is a daily puzzle, undo, and pieces are chosen so they fit whenever possible.</p>` },
      { h: 'Decorate and build', html: `
<p>Make your home just right in <a href="my-home-designer.html">My Home</a>, with four rooms and nine furniture sets, or build whatever you like with endless blocks in <a href="build-world.html">Build World</a>. Both save by themselves.</p>` },
      { h: 'Look after your pets', html: `
<p>In the Pet Den you can feed, bath, brush and play with your <a href="pets.html">pets</a>. They never get sad or hungry, so it is all joy and no worry.</p>` },
      { h: 'Make it even calmer', html: `
<p>In ⚙️ Settings, turn on 🌙 <strong>Calm mode</strong> for a gentler pace and 🐢 <strong>Less flashing and shaking</strong> to turn off screen shake and bouncy effects. Or simply take a stroll around <a href="banana-island-town.html">Banana Island town</a> and watch the day turn to night.</p>
<p>If you like drawing, the slow, thoughtful puzzles of <a href="doodle-bridge.html">Doodle Bridge</a> are relaxing too: there is no clock, and you can stop, fix your line and try again as often as you like.</p>` },
      { h: 'A calm routine', html: `
<p>Many players like a little routine: plant a few seeds, do today's Block Pop puzzle, give the pets a cuddle in the Pet Den, then come back later to pick the fruit. In town, 📷 photo mode freezes the world so you can take a peaceful snapshot with a soft filter. And in Lahore, a secret rooftop shows the old city lit up at night, with its own calm music.</p>` },
    ],
    list: ['banana-garden', 'block-pop', 'my-home-designer', 'build-world', 'pets', 'banana-island-town'],
    related: ['kids-games-online-free', 'cat-games-online', 'banana-book', 'doodle-lab'],
  },
  {
    slug: 'family-party-games', kind: 'topic', name: 'Family party games', icon: '👨‍👩‍👧', play: 'party',
    title: 'Family party games on one device: free, no chat',
    description: 'Play together on one phone or tablet: Party Pack for 1–4 players and Draw & Guess for 2–8. Free family party games with no chat and no strangers.',
    h1: 'Family party games on one device',
    lead: 'No need for extra controllers or accounts. Pass one phone, tablet or computer around, or gather round it, and play together with family and friends.',
    hero: { img: 'party-bumpers', alt: 'Banana boats with cat riders bumping each other on a round island in Banana Bumpers' },
    facts: [['Party Pack', '1–4 players'], ['Draw & Guess', '2–8 players'], ['Online play', 'None, one device only'], ['Price', 'Free']],
    sections: [
      { h: 'Party Pack: up to 4 players', html: `
<p><a href="party-pack.html">Party Pack</a> gives each player their own corner of the screen with one or two big buttons. Play 🍌 Banana Bumpers, ⭐ Star Catch Party, 🎈 Balloon Pump and 🚦 Green Light. A match is three quick rounds, and computer bots fill any empty seats. On a computer, players share the keyboard.</p>` },
      { h: 'Draw & Guess: 2 to 8 players', html: `
<p><a href="draw-and-guess.html">Draw & Guess</a> is the classic drawing party game. One artist draws a secret word, everybody shouts guesses and the artist taps the winner's name. Over 340 kid-friendly words in four packs, letter clues, and a gallery of every drawing at the end.</p>` },
      { h: 'Taking turns', html: `
<p>Up to four players can each have their own hero and progress on one device. Tap your name at the top of Banana Island to switch, then pass it on. It is handy for brothers and sisters who want to take turns in the <a href="story-adventure.html">Story Adventure</a> or compare best scores in <a href="hill-rally.html">Hill Rally</a> and the <a href="minigame-arcade.html">Minigame Arcade</a>.</p>` },
      { h: 'Why one device?', html: `
<p>Playing side by side keeps things friendly and safe. There is no internet play, no chat and no strangers, just people in the same room laughing together.</p>
<p>On a computer, Party Pack players share the keyboard: 🔴 A and D, 🔵 the ← and → arrows, 🟢 J and L, and 🟡 4 and 6. On a tablet, each player simply taps the buttons in their own corner, so a tablet laid flat on a table works brilliantly.</p>` },
      { h: 'Ideas for a games night', html: `
<ol>
<li>Warm up with 🎈 Balloon Pump: everyone tapping as fast as they can.</li>
<li>Play a full match of 🍌 Banana Bumpers and crown the winner.</li>
<li>Switch to <a href="draw-and-guess.html">Draw & Guess</a> with the Easy pack, so the youngest can join in.</li>
<li>Finish calmly: take turns at today's <a href="block-pop.html">Block Pop</a> puzzle and compare scores, since everyone gets the same pieces.</li>
</ol>` },
    ],
    list: ['party-pack', 'draw-and-guess', 'minigame-arcade', 'hill-rally'],
    related: ['kids-games-online-free', 'parents-guide', 'relaxing-games-online', 'banana-island'],
  },
  {
    slug: 'parents-guide', kind: 'topic', name: 'Parents\' guide', icon: '👪', play: 'hub',
    title: 'Parents\' guide to Cats and Bananas',
    description: 'What parents should know about Cats and Bananas: no chat, no accounts, no ads on the web, age modes, Calm mode, a break reminder and save backups.',
    h1: 'A parents\' guide to Cats and Bananas',
    lead: 'Cats and Bananas was made to be a calm, kind and safe place for children to play. Here is what grown-ups need to know, and the settings that can help.',
    hero: { img: 'hub', alt: 'The colourful Banana Island map, the starting point of Cats and Bananas' },
    facts: [['Chat', 'None'], ['Accounts', 'None'], ['Ads on the web', 'None'], ['Saved', 'On your device']],
    sections: [
      { h: 'Safety and privacy', html: `
<ul>
<li>There is <strong>no chat</strong> and no way for children to contact or meet other players.</li>
<li>There are <strong>no accounts</strong> or sign-ups, and we do not ask for names or emails. The hero's name stays on your device.</li>
<li>Progress is <strong>saved on your device</strong>, in the browser.</li>
<li>The <strong>website has no ads</strong> and nothing to buy. Coins are pretend money earned by playing.</li>
<li>Sharing an Obby Maker course uses a code you copy and paste yourselves; nothing is uploaded.</li>
</ul>
<p>You can read the full <a href="../privacy.html">privacy policy</a>.</p>` },
      { h: 'Age modes', html: `
<p>Each player chooses an age mode, which you can change at any time. 🐣 <strong>Little</strong> (4–6) has big buttons, a gentle pace and no game over. 😺 <strong>Explorer</strong> (7–11) is the normal game. 🔥 <strong>Pro</strong> (12+) is faster and harder.</p>` },
      { h: 'Helpful settings', html: `
<ul>
<li>🌙 <strong>Calm mode:</strong> slower hunger and thirst, and gentler surprises.</li>
<li>👽 <strong>Alien invasions:</strong> a surprise alien visit can happen in Level 2 or 3 of the story; you can switch these visits off.</li>
<li>🗣️ <strong>Read words aloud</strong> for children who are still learning to read.</li>
<li>🐢 <strong>Less flashing and shaking</strong> turns off screen shake, camera flashes and bouncy animations.</li>
</ul>` },
      { h: 'Play time and breaks', html: `
<p>Open the in-game 📱 Phone and tap 👪 <strong>Parents</strong>. After a quick grown-up question you can see today's play time and set a gentle break reminder after 30, 45 or 60 minutes. Pets never get sad when children are away, so there is no pressure to come back.</p>` },
      { h: 'Backups and sharing a device', html: `
<p>Up to four players can share one device, each with their own progress. In ⚙️ Settings, 💾 <strong>Backup code</strong> creates a code that holds every player's progress; keep it somewhere safe and use 📥 <strong>Restore</strong> to bring it back, even on another device. Clearing the browser's data removes the save, so make a backup first.</p>` },
      { h: 'The iPhone and iPad app', html: `
<p>The free iPhone and iPad app has been sent to the App Store and is waiting for review. To keep it free, it will show some non-personalised, family-rated adverts at calm moments, never during play and never on 🐣 Little profiles. The web version stays ad-free. If you have a question, see our <a href="../support.html">support page</a>.</p>` },
    ],
    list: [],
    related: ['kids-games-online-free', 'family-party-games', 'relaxing-games-online', 'banana-island'],
  },
];

// The order of the games grid on the home page
export const GAME_ORDER = ['story-adventure', 'hill-rally', 'build-world', 'banana-dash', 'block-pop', 'party-pack', 'minigame-arcade', 'doodle-lab', 'squishy-studio',
  'banana-garden', 'doodle-bridge', 'draw-and-guess', 'obby-maker', 'sky-port-airport', 'plane-hangar', 'fly-planes', 'control-tower'];
