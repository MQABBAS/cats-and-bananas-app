// 🔎 SEO part 2b: Lahore (places, games, food, people, careers) and the Urdu phrasebook. Every
// game description below matches the real minigame in js/games/lahore/*.js; the stamp facts,
// foods, phrases and people come straight from the game's data files.
import { PHRASES } from '../js/world/Phrases.js';
import { FOODS } from '../js/world/Food.js';
import { STAMP_FACTS, PEOPLE_LHR } from '../js/world/data/lahore.js';
import { slugify } from './seo-more.mjs';

const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const link = (slug, text) => `<a href="${slug}.html">${text}</a>`;
const P = [], add = p => (P.push(p), p);
const lahoreNote = '<p>Lahore is the first World Tour city in Cats and Bananas. You fly there from ✈️ Sky Port with a return ticket bought with coins you earn by playing, get your passport stamped, and then walk, ride a rickshaw or take the Orange Line around the city.</p>';
const RESPECT = '<p>Real places in Lahore are drawn in a friendly cartoon style and shown with respect. Religious buildings are visit-only: calm, quiet and never a game.</p>';

// ─────────────────────────────────────────────────────────────── 🕌 places (and the games in them)
// [slug, name, icon, img, short, play paragraphs, stamp, [game title, how to play], extra gallery]
const PLACES = [
  ['lahore-airport', 'Lahore Airport', '✈️', 'g-p-airport', 'Where every trip to Lahore begins: passport control, your first Urdu greeting and a rickshaw stand outside.',
    'When your plane lands, Officer Hina at passport control stamps your Banana Passport and greets you with "Assalam-o-Alaikum!", your first Urdu phrase. Your visa clock starts here, and the airport is also where you fly home from.', 'passport'],
  ['lahore-badshahi-mosque', 'Badshahi Mosque', '🕌', 'g-p-badshahi', 'A calm, respectful visit to one of the most famous buildings in Lahore.',
    'The Badshahi Mosque is a quiet zone. As you walk up, the music fades and a gentle "please walk calmly" sign appears. You can visit outside and collect its passport stamp, but there are no games here, out of respect.', 'badshahi'],
  ['lahore-fort', 'Lahore Fort', '🏰', 'g-p-fort', 'Old walls, the Elephant Steps, an evening light show and a secret lantern trail.',
    'The Fort stretches along the north of the city. Listen to the story of the <strong>Elephant Steps</strong>, the wide old stairs that elephants once climbed; come back in the evening for the <strong>light show</strong>; find the mirror palace, the <a href="lahore-sheesh-mahal.html">Sheesh Mahal</a>; and look for a small door in the wall that opens onto the <a href="lahore-fort-lantern-trail.html">lantern trail</a>.', 'fort'],
  ['lahore-minar-e-pakistan', 'Minar-e-Pakistan and Iqbal Park', '🗼', 'g-p-minar', 'A tall white tower in a big green park full of kites, picnics and a friendly goat.',
    'Iqbal Park is the city\'s big green space. The tall white Minar stands in the middle, families picnic under the trees, and the sky is full of kites. Nearby are the Kite Field, the Park Kite Cup, the park cricket ground, the kabaddi circle and a goat who follows you if you are kind.', 'minar'],
  ['lahore-food-street', 'Food Street', '🍢', 'g-p-food', 'Lahore\'s famous food street, where you can order, eat and drink with coins.',
    'Food Street sits under the walls of the old city. Walk up to a stall and order seekh kebabs, chicken tikka, biryani, naan, golgappay, fruit chaat, kulfi, mango lassi, rose sherbet or fresh lime soda. Each dish fills your little tummy meter, and new dishes tick off the "Taste of Lahore" sticker book. You can also make golgappay, chaat, kulfi and lassi yourself.'],
  ['lahore-shalimar-gardens', 'Shalimar Gardens', '🌸', 'g-l-fountains', 'Terraced gardens with a fountain-music memory game.',
    'Baba Fazal the gardener plays a little tune on five singing fountains in the long pool. Play it back by tapping the fountains in the same order. There are three tunes, each a bit longer, and in the evening the jets light up in colours.', 'shalimar', ['Fountain music', 'Watch and listen, then tap the fountains in the same order. A great little memory game.']],
  ['lahore-museum', 'Lahore Museum', '🏛️', 'g-l-museum', 'A treasure hunt through the halls, with the big old cannon outside.',
    'Miss Rubina the guide shows you a picture list of 8 treasures hidden among the halls. Walk along the gallery (drag or use the arrows) and tap each treasure to find it. Every one becomes a sticker for your book.', 'museum', ['Museum treasure hunt', 'Find all 8 treasures on the picture list.']],
  ['lahore-zoo', 'Lahore Zoo', '🦒', 'g-l-zoo', 'Spot the animals, count the ducks and feed the giraffe with Keeper Imran.',
    'The zoo visit has three parts. First, animals peek out of the bushes and you tap each one for your sticker book. Then you count the ducks on the pond (a little maths game). Finally you move the giraffe\'s head to catch the leaves falling from the tree.', 'zoo', ['Zoo day', 'Three short games: spotting, counting and catching.']],
  ['lahore-cricket', 'Banana Cricket', '🏏', 'g-l-cricket', 'Short, friendly cricket matches with 10 levels on 4 grounds.',
    'Banana Cricket is a quick game of cricket. Batting is about timing (tap when the ball reaches you) and aim (swipe, or swipe up for a six!); a shadow and a ring show where the ball will bounce. Bowling is about line and length: pick fast, spin or slow, then tap twice. When the batter hits the ball up in the air, tap quickly to catch it: Howzat! There are 10 levels on 4 grounds, from lane cricket in the old city to the big stadium, and the teams are all made up.', 'stadium', ['Banana Cricket', 'Choose a quick match (bat or bowl) or the Road to the Lahore Cup.']],
  ['lahore-liberty-market', 'Liberty Market', '🛍️', 'g-l-bargain', 'Bargain with Uncle Tariq using real Urdu phrases.',
    'Pick something you like and ask "Kitnay ka hai?" (how much?), then say "Bohat mehenga!" (too expensive!) and meet in the middle. Ask too low too often and Uncle Tariq gets grumpy; be friendly and he gives you a good price. The better your Urdu, the better the deal. You shop with pretend market money, never your real coins.', 'liberty', ['Bargaining', 'A friendly haggling game that teaches Urdu shopping words.']],
  ['lahore-paper-boat-races', 'Paper-boat races on the canal', '⛵', 'g-l-boats', 'Fold a paper boat and race it down the canal.',
    'Fold your boat with one tap, then race three other boats down the canal. Drag (or use ← →) to steer round floating leaves and ducks, and catch the little breezes for a puff of speed. First to the bridge wins!', null, ['Paper-boat races', 'A gentle steering race on the water.']],
  ['lahore-tonga-ride', 'Tonga rides', '🐴', 'g-l-tonga', 'A horse-cart ride round the old Walled City gates.',
    'Chacha Bashir drives you round the old Walled City in his tonga. Hold to trot and let go to slow down. Stop gently at each old gate, inside the glowing zone, and Chacha tells you a little story about it. Clip-clop, clip-clop.', null, ['Tonga ride', 'A timing game: stop gently at each gate.']],
  ['lahore-orange-line-metro', 'The Orange Line metro', '🚇', 'g-l-metro', 'Ride inside a city train between four stations.',
    'The Orange Line is the first city train you ride inside. Pick a station, sit by the window, watch Lahore slide past, hear the announcements in Urdu and English and chat with the passenger next to you. Then get off at your stop and you come out of that station in the city. The stations are Airport Road, Anarkali, Minar-e-Pakistan and Shalimar.', 'metro'],
  ['lahore-chai-dhaba', 'Chacha Akram\'s chai dhaba', '☕', 'g-l-chai', 'Make a cup of milky chai in three steps.',
    'Chacha Akram teaches you to make doodh patti chai. First boil the water (tap when the bubbles are just right), then add things in the order he calls (tea leaves, milk, sugar, cardamom), then pour from up high for the froth: hold to pour and let go at the line. Three steps, up to three stars. His dhaba also serves aloo paratha, and nihari and halwa puri on Sunday mornings.', null, ['Make chai', 'Boil, add and pour, for up to three stars.']],
  ['lahore-jalebi-sweet-house', 'Jalebi Sweet House', '🍥', 'g-l-jalebi', 'Swirl jalebi into the pan with Hafeez Sahib.',
    'Draw a spiral with your finger (about two and a half turns) to swirl the batter into the hot oil, then lift each jalebi out when it turns golden and dip it in syrup. Three jalebi, up to three stars. The shop also sells gulab jamun, barfi and ladoo.', null, ['Make jalebi', 'Draw a spiral, then time the dip.']],
  ['lahore-kite-flying', 'Kite flying in Iqbal Park', '🪁', 'g-l-kite', 'Fly a kite, catch stars on the wind and play a friendly kite match.',
    'Hold to pull the string (the kite climbs) and let go to give it string (it drifts down and along). Catch stars and bananas on the wind. In the friendly "string against string" game, cross a rival kite\'s string to win it: "Bo kata!" In the game, kites use cotton string only and fly in the open park, never from roofs. Bilal\'s Kite Shop sells kites, and you can paint your own.', null, ['Kite flying', 'Hold and let go to fly; enter the Park Kite Cup.'], [['g-l-kitepaint', 'Painting your own kite at Bilal\'s shop']]],
  ['lahore-truck-art', 'Sana\'s truck-art workshop', '🎨', 'g-l-truckart', 'Paint a rickshaw panel in bright Pakistani truck-art style.',
    'Pick a background, stamp flowers, peacocks, eyes and stars, and add a border of chains and bells. Your panel is saved, and the rickshaws you ride in Lahore show it off.', null, ['Truck art', 'A creative painting game; your design appears on rickshaws.']],
  ['lahore-tailor', 'Master Saleem the tailor', '🧵', 'g-l-tailor', 'Design your own kurta and wear it in every game.',
    'Choose a colour, pattern and embroidery, stand still while Master Saleem measures you (a cute little tape-measure moment), and it is stitched! You can then wear your "Lahore Kurta" from the 👕 Wardrobe in every game.', null, ['Design a kurta', 'Pick colour, pattern and embroidery.']],
  ['lahore-mehndi-designer', 'Mehndi designer', '✋', 'g-l-mehndi', 'Draw a henna pattern with a mirror brush.',
    'Draw a henna pattern on one hand and the other hand copies it, so every design comes out beautifully balanced. Your mehndi is saved as a sticker.', null, ['Mehndi', 'A symmetry drawing game.']],
  ['lahore-ayeshas-family', 'Ayesha\'s family home', '🏡', 'g-p-ayesha', 'Cook kheer with Nani, play marbles with Ali and fix Abbu\'s rickshaw.',
    'Once Ayesha invites you home you can help her family: cook kheer with Nani step by step (keep stirring so it does not stick!), flick your shooter to knock marbles out of the ring with Ali, and help Abbu fix his rickshaw by pumping the tyre, tightening the bolts and wiping the lamp. Each helps the family and counts towards a rooftop sleepover.', null, ['Family games', 'Kheer, marbles and a rickshaw fix.'], [['g-l-kheer', 'Cooking kheer with Nani'], ['g-l-marbles', 'Marbles with Ali'], ['g-l-fixride', 'Fixing Abbu\'s rickshaw']]],
  ['lahore-kabaddi', 'Kabaddi in the park', '🤼', 'g-l-kabaddi', 'A friendly tag game in the kabaddi circle.',
    'Kabaddi is played here as a gentle tag game: hold where you want to run, tag the other team and get back over the line before your breath runs out. No tackles and nobody falls.', null, ['Kabaddi', 'A gentle tag game.']],
  ['lahore-polo', 'Pony polo', '🐎', 'g-l-polo', 'Ride a pony and tap the ball into the goal.',
    'A side-view polo game on a pony: hold left or right to ride and tap when the ball is by your mallet to hit it towards the goal. Nobody falls off; you can only score fewer stars.', null, ['Polo', 'Ride and time your swing.']],
  ['lahore-gilli-danda', 'Gilli-danda', '🥢', 'g-l-gilli', 'Flick the little stick up, then hit it as far as you can.',
    'Gilli-danda is a classic street game. Tap to flick the gilli (the little stick) up, then tap again to hit it far down the lane while it is in the air. Measure your distance and try to beat it.', null, ['Gilli-danda', 'A two-tap timing game.']],
  ['lahore-fort-lantern-trail', 'The Old Fort lantern trail', '🏮', 'g-l-lantern', 'A friendly secret tunnel under the Fort.',
    'Through a small door in the Fort wall is a gentle maze lit by your lantern: warm, never scary. Light the lanterns on the walls as you pass, pick up the old coins (pretend museum copies, each a sticker) and find the treasure room at the end.', null, ['Lantern trail', 'A cosy maze.']],
  ['lahore-sheesh-mahal', 'Sheesh Mahal mirror puzzle', '✨', 'g-l-mirrors', 'Bounce a beam of light around the mirror palace.',
    'Turn the little mirrors so a beam of light bounces all the way to the lamp, and the whole palace sparkles. A clever logic puzzle in the Fort\'s mirror palace.', null, ['Mirror puzzle', 'Turn mirrors to guide the light.']],
  ['lahore-fun-park', 'Fun park', '🎡', 'g-l-funpark', 'A Ferris wheel, bumper cars and candyfloss.',
    'Pick a ride: the Ferris wheel with a view over the city, the bumper cars, or a stop at the candyfloss stand.', null, ['Fun park', 'Choose your ride.']],
  ['lahore-hockey', 'Hockey shoot-out', '🏑', 'g-l-hockey', 'Field hockey penalties, Pakistan\'s national game.',
    'Tap where you want to shoot in the goal. The keeper slides from side to side, so aim for the gap! Five shots per round.', null, ['Hockey shoot-out', 'Aim for the gap.']],
  ['lahore-flower-market', 'The flower market', '🌺', 'g-l-garland', 'Thread a garland by following a colour pattern.',
    'Follow the pattern on the card and tap the next flower to thread it: marigold, rose and more. A lovely pattern game for younger players.', null, ['Garlands', 'A pattern-following game.']],
  ['lahore-school-day', 'A school day with Ayesha', '🏫', 'g-l-school', 'Trace your first Urdu letters, a Lahore quiz and lunch-box swaps.',
    'Spend a day at Ayesha\'s school: trace the first letters of the Urdu alphabet by dragging through the dots, answer a quiz about Lahore and swap lunch boxes at break time.', null, ['School day', 'Letter tracing and a quiz.']],
  ['lahore-talent-night', 'Talent night at the community hall', '🎤', 'g-l-talent', 'Sing a song, tell a joke or show a drawing.',
    'Pick your act for talent night: sing a song, tell a joke or show a drawing, then take a bow to the audience.', null, ['Talent night', 'Choose your act.']],
  ['lahore-street-food-games', 'Make your own street food', '🥟', 'g-l-cook-golgappay', 'Golgappay, paratha, lassi, kulfi and chaat cooking games.',
    'Five quick cooking games: <strong>golgappay</strong> (hold to pour the tangy water and let go at the line, without spilling), <strong>paratha</strong> (flip it when the bottom turns golden), <strong>lassi</strong> (shake to the beat of the dhol), <strong>kulfi</strong> (remember the flavours the customer wants, in order) and <strong>chaat</strong> (add exactly the toppings asked for).', null, ['Cooking games', 'Five dishes, five different skills.'], [['g-l-cook-paratha', 'Flipping a paratha'], ['g-l-cook-lassi', 'Shaking lassi to the beat'], ['g-l-cook-kulfi', 'Kulfi flavours in order'], ['g-l-cook-chaat', 'Chaat toppings']]],
  ['lahore-bangle-stall', 'Anarkali bangle stall', '💍', 'g-p-bangles', 'Mix and match glass bangles with Auntie Rukhsana.',
    'Auntie Rukhsana sells red, green, blue and golden glass bangles, and a rainbow set. Mix and match colours and wear them, or give a set to a friend.'],
  ['lahore-animals', 'Animals of Lahore', '🕊️', 'g-p-seeds', 'Pigeons to feed, Mithu the fortune parrot, Raja the peacock and a friendly goat.',
    'Scatter seeds and a whole flock of pigeons swoops in. Mithu the fortune parrot picks a card with a fun riddle. Raja the old peacock waits in the east of the city, and a friendly goat in Iqbal Park follows you if you are kind. There are also 12 hidden kittens by the trees to find.'],
];
const lahoreImg = new Set();
for (const [slug, name, icon, img, short, body, stamp, game, gal] of PLACES) {
  lahoreImg.add(slug);
  add({
    slug, kind: 'item', parent: 'lahore-places', name, icon, play: 'town',
    title: `${name} in Lahore | Cats and Bananas`.replace(' in Lahore in Lahore', ' in Lahore'),
    description: `${short} Visit ${name} in the free Cats and Bananas game, a kind, cartoon trip to Lahore, Pakistan, in your browser.`.slice(0, 158),
    h1: name, lead: short,
    hero: { img, alt: `${name} in the Lahore part of Cats and Bananas` },
    facts: [['City', 'Lahore, Pakistan 🇵🇰'], ...(game ? [['Game', game[0]]] : []), ...(stamp ? [['Passport stamp', 'Yes']] : []), ['Ages', 'All ages']],
    sections: [
      { h: 'What you do here', html: `<p>${body}</p>` },
      ...(game ? [{ h: 'How to play', html: `<p>${game[1]} Every Lahore game gives up to three ⭐ stars and some coins, and you can play again as often as you like.</p>` }] : []),
      ...(stamp ? [{ h: 'Passport stamp and fun fact', html: `<p>Visiting gives you a 📮 stamp for your Banana Passport, with a fun fact: <em>${STAMP_FACTS[stamp]}</em></p>` }] : []),
      { h: 'Getting there', html: lahoreNote + RESPECT },
    ],
    gallery: (gal || []).map(([g, c]) => ({ img: g, alt: c, cap: c })),
    related: ['lahore-places', 'lahore-city-trip', 'learn-urdu', 'lahore-food'],
  });
}

// ─────────────────────────────────────────────────────────────── 💼 careers
const CAREERS = [
  ['police', '👮 Police officer', 'g-p-police', 'Cadet, Constable, Sergeant, Inspector, Chief', 'Help people, find lost things and catch the silly Velvet Paw Gang. Missions include "First day at the station", "The bazaar bangle theft", "Lost at Anarkali", "Kite string chaos", "Stadium security" and "Food Street fakes". There are no weapons, ever: a whistle, a net and bubble-cuffs.'],
  ['detective', '🕵️ Detective', 'g-p-detective', 'Junior Sleuth, Detective, Senior Detective, Master Detective, Smartest Detective', 'Solve cosy mysteries: "The Shalimar fountains run dry" (a pipe puzzle), "The copied truck art" (spot the differences), "The secret biryani recipe" and "The Sheesh Mahal light riddle". Opens after your first police rank or after solving small mysteries.'],
  ['celebrity', '🌟 Celebrity', 'g-p-studio', 'New Face, Rising Star, Star, Superstar, Legend', 'Films, TV, music and fans at the Banana TV Studio: "Overnight star", a "Film City dance number", a "TV cooking show" and "Celebrity cricket for charity". Bodyguards walk with you, and the friendly Banana News crew wants an interview whenever you step out.'],
  ['mayor', '🏛️ Mayor', 'g-p-townhall', 'Candidate, Mayor', 'Win a friendly election at the Town Hall, then make the city happier: "Green Lahore" (plant shady trees), "The night food market" and a whole Mayor\'s story with a budget, a power cut, a monsoon flood, a heatwave, a Twin Cities summit and finally Mayor of the Year. Opens when Lahore loves you enough.'],
];
for (const [id, name, img, ranks, body] of CAREERS) add({
  slug: 'lahore-career-' + id, kind: 'item', parent: 'lahore-places', name: name.slice(name.indexOf(' ') + 1) + ' career', icon: name.split(' ')[0], play: 'town',
  title: `${name.slice(name.indexOf(' ') + 1)} career in Lahore | Cats and Bananas`,
  description: `Be a ${name.slice(name.indexOf(' ') + 1).toLowerCase()} in Lahore in Cats and Bananas: ranks, missions and how it works. Kind, silly and with no weapons, for all ages.`.slice(0, 158),
  h1: `Be a ${name.slice(name.indexOf(' ') + 1).toLowerCase()} in Lahore`, lead: body.split('. ')[0] + '.',
  hero: { img, alt: `The ${name.slice(name.indexOf(' ') + 1)} building in Lahore in Cats and Bananas` },
  facts: [['Ranks', ranks], ['Where', 'South of Mall Road, Lahore'], ['Ages', 'All ages']],
  sections: [
    { h: 'What you do', html: `<p>${body}</p>` },
    { h: 'How missions work', html: '<p>Pick a mission at the desk, and a tracker and a GPS line on the ground take you through it step by step: report to someone, go somewhere, then play a short game. Missions earn coins, ⭐ fame and Lahore\'s love, and finishing them moves you up the ranks.</p>' },
    { h: 'Kind by design', html: '<p>Villains are silly, say sorry and give things back. Chases end with a net, never a crash. There are four career buildings side by side: the Police Station, Detective Office, Banana TV Studio and Town Hall.</p>' },
  ],
  related: ['lahore-places', ...CAREERS.filter(c => c[0] !== id).slice(0, 2).map(c => 'lahore-career-' + c[0]), 'lahore-city-trip'],
});

// ─────────────────────────────────────────────────────────────── 🍛 food
const FOOD_INFO = {
  seekh: 'Seekh kebabs are spiced minced meat shaped onto long skewers and grilled over charcoal. They are one of the classic smells of Lahore\'s food streets in the evening.',
  tikka: 'Chicken tikka is chicken marinated in yoghurt and spices, then grilled until slightly charred. It is a favourite at barbecue stalls all over Pakistan.',
  naan: 'Naan is a soft, fluffy flatbread baked by slapping the dough onto the hot inside wall of a clay tandoor oven. It is eaten with almost everything.',
  biryani: 'Biryani is a festive rice dish layered with spiced meat or vegetables, often with saffron and fried onions. In Pakistan it is a must at weddings and family dinners.',
  golgappay: 'Golgappay (also called pani puri) are tiny crisp hollow puris filled with chickpeas and potato, then dunked in tangy spiced water and eaten in one bite.',
  chaat: 'Fruit chaat is a bowl of chopped fruit sprinkled with chaat masala, a tangy, slightly salty spice mix. It is sweet, sour and refreshing all at once.',
  lassi: 'Lassi is a cold yoghurt drink. Mango lassi blends yoghurt with ripe mango, which makes it creamy and sweet, perfect on a hot day.',
  sherbet: 'Rose sherbet is a sweet, bright pink drink flavoured with rose syrup and served very cold. It is popular in summer and during Ramadan.',
  limesoda: 'Fresh lime soda is fizzy water with squeezed lime and either sugar or salt. A simple, refreshing street drink.',
  kulfi: 'Kulfi is a dense, creamy frozen milk dessert, often flavoured with pistachio, cardamom or mango, sold on a stick or in little clay pots.',
  chai: 'Doodh patti chai means "milk and leaf tea": tea leaves boiled in milk with sugar and often cardamom. It is the everyday drink of Pakistan.',
  paratha: 'An aloo paratha is a flaky, buttery flatbread stuffed with spiced mashed potato and cooked on a griddle. A favourite breakfast.',
  jalebi: 'Jalebi are bright orange spirals of batter, deep-fried until crisp and soaked in sugar syrup. Sticky, crunchy and very sweet.',
  gulabjamun: 'Gulab jamun are soft fried milk-dough balls soaked in a rose- and cardamom-scented syrup. A favourite at celebrations.',
  barfi: 'Barfi is a milky fudge-like sweet, often cut into squares or diamonds and sometimes decorated with nuts or edible silver.',
  ladoo: 'Ladoo are round, golden sweets made from gram flour, sugar and ghee, shared out at happy occasions.',
  kheer: 'Kheer is a creamy rice pudding cooked slowly with milk, sugar and cardamom and topped with nuts. In the game, Nani makes the best.',
  nihari: 'Nihari is a rich, slow-cooked stew, traditionally simmered overnight and eaten for breakfast with naan. In the game it is only served on Sunday mornings.',
  halwapuri: 'Halwa puri is a much-loved weekend breakfast: puffy fried puris served with sweet semolina halwa and spiced chickpeas. Sunday mornings only in the game.',
  mango: 'Chaunsa is one of Pakistan\'s most famous mango varieties, very sweet and juicy. In the game it is only on sale in mango season, May to August.',
};
const WHERE = { food: link('lahore-food-street', 'Food Street'), dhaba: link('lahore-chai-dhaba', 'Chacha Akram\'s dhaba'), sweets: link('lahore-jalebi-sweet-house', 'the Jalebi Sweet House'), ayesha: link('lahore-ayeshas-family', 'family dinner at Ayesha\'s') };
const GAME_FOR = { golgappay: 'lahore-street-food-games', chaat: 'lahore-street-food-games', lassi: 'lahore-street-food-games', kulfi: 'lahore-street-food-games', paratha: 'lahore-street-food-games', chai: 'lahore-chai-dhaba', jalebi: 'lahore-jalebi-sweet-house', kheer: 'lahore-ayeshas-family' };
const FIMG = { golgappay: 'g-l-cook-golgappay', chaat: 'g-l-cook-chaat', lassi: 'g-l-cook-lassi', kulfi: 'g-l-cook-kulfi', paratha: 'g-l-cook-paratha', chai: 'g-l-chai', jalebi: 'g-l-jalebi', kheer: 'g-l-kheer' };
const foodSlug = id => 'lahore-food-' + slugify(FOODS[id].name.replace(/\(.*\)/, ''));
const foodIds = Object.keys(FOODS).filter(id => FOODS[id] && FOOD_INFO[id]);
for (const id of foodIds) {
  const f = FOODS[id], plain = f.name.replace(/\s*\(.*\)/, '');
  add({
    slug: foodSlug(id), kind: 'item', parent: 'lahore-food', name: plain, icon: f.icon, play: 'town',
    title: `What is ${plain}? Lahore food guide | Cats and Bananas`,
    description: `${FOOD_INFO[id].split('. ')[0]}. Try ${plain.toLowerCase()} in the free Cats and Bananas game, in Lahore.`.slice(0, 158),
    h1: `${f.icon} ${plain}`, lead: FOOD_INFO[id],
    hero: { img: FIMG[id] || 'g-p-food', alt: `${plain} in the Lahore part of Cats and Bananas` },
    facts: [['Type', f.drink ? 'Drink' : 'Food'], ['Price in the game', f.price ? `🪙 ${f.price}` : 'Free (a family treat)'], ['Where', f.where.map(w => ({ food: 'Food Street', dhaba: 'Chai dhaba', sweets: 'Sweet house', ayesha: "Ayesha's home" })[w]).join(', ')], ...(f.when ? [['When', f.when === 'sunday' ? 'Sunday mornings' : 'Mango season (May–August)']] : [])],
    sections: [
      { h: `About ${plain.toLowerCase()}`, html: `<p>${FOOD_INFO[id]}</p>` },
      { h: 'In the game', html: `<p>You can order it at ${f.where.map(w => WHERE[w]).join(' and ')}${f.price ? ` for 🪙 ${f.price}` : ''}. When you eat it your hero says <em>"${f.say}"</em>, it fills your tummy meter a little (${f.full} points) and ticks it off the 🍛 Taste of Lahore sticker book. Eat too much and your hero just says "I'm SO full!" and waddles for a moment. Nobody ever gets ill.${GAME_FOR[id] ? ` You can also make it yourself: see ${link(GAME_FOR[id], 'the cooking game')}.` : ''}</p>` },
    ],
    related: ['lahore-food', 'lahore-food-street', GAME_FOR[id] || 'lahore-chai-dhaba', 'learn-urdu'],
    faq: [[`What is ${plain.toLowerCase()}?`, FOOD_INFO[id]], ...(f.when ? [[`When can I get ${plain.toLowerCase()} in the game?`, f.when === 'sunday' ? 'On Sunday mornings, before noon (real time).' : 'In mango season, May to August (real time).']] : [])],
  });
}

// ─────────────────────────────────────────────────────────────── 👫 people
const ROLES = {
  akram: ['Chacha Akram', 'the chai-stall uncle', 'He runs the chai dhaba from early morning until late at night, and teaches you to make chai the proper way: boil, add, then pour from high up for the froth.', 'lahore-chai-dhaba'],
  ayesha: ['Ayesha', 'your first friend in Lahore', 'Ayesha shows you round the city, invites you home to meet her family once you have helped people, and takes you to school with her.', 'lahore-ayeshas-family'],
  ali: ['Ali', 'Ayesha\'s little brother', 'Ali loves lane cricket and marbles. You will usually find him playing cricket in the lane, and he challenges you to marbles at home.', 'lahore-cricket'],
  nani: ['Nani', 'Ayesha\'s grandma', 'Nani tells stories about old Lahore and cooks kheer with you step by step. Keep stirring!', 'lahore-ayeshas-family'],
  javed: ['Abbu Javed', 'Ayesha\'s dad, a rickshaw driver', 'He drives his rickshaw between the airport and Mall Road. Help him fix it and he is very grateful.', 'lahore-ayeshas-family'],
  bilal: ['Bilal', 'the kite maker', 'Bilal runs the kite shop and flies kites in the park in the afternoon. He teaches you to fly, and you can paint your own kite at his shop.', 'lahore-kite-flying'],
  sana: ['Sana', 'the truck artist', 'Sana paints bright truck art at her workshop and lets you paint a rickshaw panel of your own.', 'lahore-truck-art'],
  hina: ['Officer Hina', 'the police officer at passport control', 'She stamps your passport at the airport, then works around Mall Road during the day.', 'lahore-airport'],
  hafeez: ['Hafeez Sahib', 'the sweet-shop owner', 'He runs the Jalebi Sweet House from morning to night and shows you how to swirl jalebi.', 'lahore-jalebi-sweet-house'],
  rukhsana: ['Auntie Rukhsana', 'the bangle seller', 'She runs the bangle stall in Anarkali, and one day she needs help finding a lost bangle.', 'lahore-bangle-stall'],
  zain: ['Zain', 'a cricket-mad kid', 'Zain plays in the lanes and on the cricket pitch in the afternoon.', 'lahore-cricket'],
  fatima: ['Fatima', 'a kid from the neighbourhood', 'Fatima plays around the square and the lanes.', 'lahore-places'],
  omar: ['Omar', 'a kid from the neighbourhood', 'Omar plays in the lanes and the park.', 'lahore-places'],
  dada: ['Dada Ji', 'a grandfather', 'Dada Ji sits in the square in the morning and walks in the park in the afternoon. He loves a chat.', 'lahore-minar-e-pakistan'],
  shazia: ['Auntie Shazia', 'a busy shopper', 'She sometimes needs help carrying her shopping.', 'lahore-places'],
};
const SPOT = { home: 'at home', dhaba: 'at the chai dhaba', chowk: 'in the square (chowk)', kites: 'at the kite shop', lane: 'in the lane', airport: 'at the airport', mall: 'on Mall Road', park: 'in the park', truckart: 'at the truck-art workshop', bazaar: 'in the bazaar', sweets: 'at the sweet shop', bangles: 'at the bangle stall', pitch: 'at the cricket pitch' };
const hr = h => h === 0 ? 'midnight' : h < 12 ? `${h} am` : h === 12 ? 'noon' : `${h - 12} pm`;
for (const p of PEOPLE_LHR) {
  const r = ROLES[p.id]; if (!r) continue;
  const day = (p.day || []).filter(([, s]) => SPOT[s]);
  add({
    slug: 'lahore-people-' + slugify(r[0]), kind: 'item', parent: 'lahore-people', name: r[0], icon: p.face || '🙂', play: 'town',
    title: `${r[0]}, ${r[1]} | Lahore people in Cats and Bananas`.slice(0, 70),
    description: `Meet ${r[0]}, ${r[1]} in the Lahore part of Cats and Bananas: who they are, where to find them at each time of day and what you do together.`.slice(0, 158),
    h1: `${p.face || ''} ${r[0]}`.trim(), lead: `${r[0]} is ${r[1]}. ${r[2]}`,
    hero: { img: { akram: 'g-p-dhaba', ayesha: 'g-p-ayesha', bilal: 'g-p-kites', sana: 'g-p-truckart', hina: 'g-p-airport', hafeez: 'g-p-sweets', rukhsana: 'g-p-bangles', nani: 'g-l-kheer', javed: 'g-l-fixride', ali: 'g-l-marbles' }[p.id] || 'g-p-seeds', alt: `${r[0]} in Lahore in Cats and Bananas` },
    facts: [['Who', r[1][0].toUpperCase() + r[1].slice(1)], ['Voice', `${p.voice?.flavour || 'friendly'} babble`]],
    sections: [
      { h: 'Where to find them', html: day.length ? `<p>Lahore has a real clock, and everyone has a daily routine:</p>${ul(day.map(([h, s]) => `From ${hr(h)}: ${SPOT[s]}`))}` : '<p>Around the city.</p>' },
      { h: 'Talking in the game', html: `<p>Walk up and tap to talk. Every character speaks in their own babble voice (${p.voice?.flavour || 'friendly'}, at their own pitch and speed) with speech bubbles, and many people use everyday Urdu phrases you can learn. See ${link(r[3], 'what you do together')}.</p>` },
    ],
    related: ['lahore-people', r[3], 'learn-urdu', 'lahore-places'],
  });
}

// ─────────────────────────────────────────────────────────────── 🗣️ Urdu phrases
// q: the search phrase · say: an easy sound-it-out guide · use: when people say it · game: where you hear it
const PX = {
  salaam: ['hello', 'ah-SAH-lahm oh ah-LAY-koom', 'The everyday greeting used by Muslims around the world, and in Pakistan by almost everyone. It means "peace be with you".', 'Officer Hina says it at passport control: it is the very first phrase you learn.'],
  walaikum: ['reply to assalam o alaikum', 'wah-ah-LAY-koom ah-sah-LAHM', 'The polite reply when someone greets you with "Assalam-o-Alaikum". It means "and peace be with you too".', 'People in Lahore expect it back when you are greeted.'],
  shukriya: ['thank you', 'SHOOK-ree-yah', 'The most useful word to know. Say it in shops, at the chai stall and whenever someone helps you.', 'Shopkeepers smile when you say it, and it is one of the first phrases in your phrasebook.'],
  theek: ['i am fine', 'TEEK hoon', 'The usual answer to "Kya haal hai?" (how are you?).', 'A quick answer in chats around the city.'],
  kyahaal: ['how are you', 'kyah HAAL hay', 'A friendly, everyday way to ask how someone is.', 'Lahoris ask you this as you walk around.'],
  jee: ['yes', 'jee', 'A polite "yes", also used to show you are listening. Pakistanis use it all the time.', 'Used in many chats.'],
  chalo: ['lets go', 'CHAH-loh', 'Means "let\'s go!" or "come on!". Rickshaw drivers and friends say it a lot.', 'Your rickshaw driver says "Chalo! We\'re here!" when you arrive.'],
  bohatacha: ['very good', 'bo-HUT ah-CHAH', 'Means "very good" or "great". Use it to praise something.', 'The museum guide and others say it when you do well.'],
  kitnay: ['how much is it', 'KIT-nay kah hay', 'The question to ask in any shop or market. Great for bargaining.', 'The key phrase in the Liberty Market bargaining game.'],
  mazaydar: ['delicious', 'mah-ZAY-dahr', 'Means "delicious" or "tasty". Say it after a good meal and the cook will be delighted.', 'Heard at Food Street and when trying new dishes.'],
  ekchai: ['one tea please', 'ayk CHAI', 'Literally "one tea". The easiest way to order a cup of chai.', 'Order your chai at Chacha Akram\'s dhaba.'],
  khushamdeed: ['welcome', 'KHOOSH ahm-DEED', 'A warm word of welcome for guests and visitors.', 'You are welcomed to Lahore and into people\'s homes with it.'],
  shabash: ['well done', 'shah-BAHSH', 'Means "well done!" or "bravo!". Grown-ups say it to children, and coaches to players.', 'Heard in Banana Cricket and the sports games.'],
  chakka: ['six in cricket', 'CHUK-kah', 'A "six" in cricket: the ball goes over the boundary without bouncing. Everyone shouts it!', 'Banana Cricket: swipe up for a chakka.'],
  mubarak: ['congratulations', 'moo-BAH-ruk HO', 'Means "congratulations!". Used for good news, birthdays, Eid and weddings.', 'Said when you win or finish something big.'],
  khudahafiz: ['goodbye', 'khoo-DAH HAH-fiz', 'A common way to say goodbye. It means "may God keep you".', 'Say goodbye to people in the city.'],
  kiddan: ['how are you in punjabi', 'KID-dahn', 'A friendly Punjabi greeting meaning "how are you?". Lahore is in Punjab, so you hear Punjabi everywhere.', 'Some Lahoris greet you in Punjabi.'],
  kahan: ['where is it', 'kah-HAHN hay', 'Ask "Kahan hai?" to find something: "where is it?".', 'Useful when you are looking for a place.'],
  mehenga: ['too expensive', 'bo-HUT meh-HEN-gah', 'Means "very expensive!". Said with a smile while bargaining.', 'Use it in the bargaining game to get a better price.'],
  theekhai: ['ok', 'TEEK hay', 'Means "OK", "fine" or "all right". Very common in everyday talk.', 'Used in many chats.'],
  wah: ['wow', 'wah', 'An expression of delight: "wow!" or "amazing!".', 'People say it when you show them something impressive.'],
  agla: ['next station', 'UG-lah STAY-shun', 'Means "next station". You hear it on trains and the metro.', 'The Orange Line announcements.'],
  pani: ['water', 'PAH-nee', 'The word for water. Very handy on a hot day.', 'A useful word around the city.'],
  dost: ['friend', 'dohst', 'The word for friend.', 'People call you dost once you have helped them.'],
  meetha: ['sweet', 'MEE-tah', 'Means sweet, as in sugary. "Meetha" is also a word for dessert.', 'At the sweet shop.'],
  garam: ['hot', 'GUH-rum', 'Means hot, for food, drinks and weather.', 'For hot chai and hot summer days.'],
  thanda: ['cold', 'TUN-dah', 'Means cold, for drinks and weather.', 'For cold lassi and kulfi.'],
  subah: ['good morning', 'SOO-bah ba-KHAIR', 'A polite "good morning".', 'Morning greetings around the city.'],
  shab: ['good night', 'SHUB ba-KHAIR', 'A polite "good night".', 'Said at the end of the day.'],
  phirmilenge: ['see you again', 'pheer mi-LEN-gay', 'Means "we\'ll meet again!": a friendly, casual goodbye.', 'Said when friends wave you off.'],
  maaf: ['sorry', 'MAAF kee-jee-ay', 'A polite "sorry" or "excuse me".', 'Use it if you bump into someone in the bazaar.'],
  khoobsurat: ['very beautiful', 'bo-HUT KHOOB-soo-rut', 'Means "very beautiful!". A lovely compliment for a place, a design or an outfit.', 'Say it about the Badshahi Mosque or the Shalimar Gardens.'],
  aao: ['come here', 'AH-oh', 'Means "come!" or "come here!".', 'Friends wave you over with it.'],
  meranaam: ['my name is', 'MAY-rah NAHM … hay', 'Put your name in the gap to introduce yourself: "Mera naam Mango hai".', 'Introducing yourself to new friends.'],
  kahani: ['story', 'kah-HAH-nee', 'The word for a story.', 'Nani tells you a kahani about old Lahore.'],
};
const phraseSlug = (p, x) => 'how-to-say-' + slugify(x[0]) + '-in-urdu';
const URDU = PHRASES.ur;
for (const p of URDU) {
  const x = PX[p.id]; if (!x) continue;
  add({
    slug: phraseSlug(p, x), kind: 'item', parent: 'learn-urdu', name: `${p.roman}: ${p.en}`, icon: '🗣️', play: 'town',
    title: `How to say "${x[0]}" in Urdu: ${p.roman} (${p.urdu})`.slice(0, 70),
    description: `"${p.en}" in Urdu is ${p.roman} (${p.urdu}), said "${x[1]}". When to use it, with a free game for kids that teaches Urdu phrases.`.slice(0, 158),
    h1: `How to say "${x[0]}" in Urdu`,
    lead: `<strong>${p.roman}</strong> <span lang="ur" dir="rtl" class="urdu">${p.urdu}</span> means <em>${p.en}</em>.`,
    hero: { img: 'g-l-school', alt: 'Tracing the first Urdu letter, alif, on a blackboard in Cats and Bananas' },
    facts: [['Urdu', p.urdu], ['In English letters', p.roman], ['Say it', x[1]], ['Meaning', p.en]],
    sections: [
      { h: 'Meaning and when to use it', html: `<p>${x[2]}</p>` },
      { h: 'How to say it', html: `<p>Sound it out like this: <strong>${x[1]}</strong>. The capital letters show which part to stress a little. Urdu is written from right to left in a flowing script called Nastaliq: <span lang="ur" dir="rtl" class="urdu">${p.urdu}</span>.</p>` },
      { h: 'Learn it by playing', html: `<p>${x[3]} In Cats and Bananas you learn Urdu phrases by hearing them in real moments on a trip to Lahore. They are saved in the 📱 Phone's passport phrasebook, and later people ask you to pick the right phrase. That is spaced practice: after 1 day, then 3, then 7. Each phrase grows from 🌱 to 🌿 to 🌳 as you master it. ${link('learn-urdu', 'See all the phrases')}.</p>` },
    ],
    related: ['learn-urdu', 'urdu-numbers-1-to-10', 'urdu-colours', 'lahore-city-trip'],
    faq: [[`How do you say "${x[0]}" in Urdu?`, `${p.roman} (${p.urdu}), pronounced "${x[1]}".`]],
  });
}
const nums = URDU.filter(p => /^n\d+$/.test(p.id)), cols = URDU.filter(p => ['laal', 'neela', 'peela', 'hara', 'gulabi'].includes(p.id));
add({
  slug: 'urdu-numbers-1-to-10', kind: 'item', parent: 'learn-urdu', name: 'Urdu numbers 1 to 10', icon: '🔢', play: 'town',
  title: 'Urdu numbers 1 to 10 for kids: ek, do, teen… | Cats and Bananas',
  description: 'Count from 1 to 10 in Urdu: ek, do, teen, chaar, paanch, chay, saat, aath, nau, das. With Urdu script and a free game where you use them.',
  h1: 'Counting 1 to 10 in Urdu', lead: 'Ek, do, teen! Here are the Urdu numbers from one to ten, in English letters and in Urdu script.',
  hero: { img: 'g-l-zoo', alt: 'Lahore Zoo in Cats and Bananas, where you count the ducks' },
  sections: [
    { h: 'The numbers', html: `<table class="tbl"><thead><tr><th>Number</th><th>Say it</th><th>Urdu</th></tr></thead><tbody>${nums.map(p => `<tr><td>${p.en.match(/\d+/)[0]}</td><td><strong>${p.roman}</strong></td><td lang="ur" dir="rtl" class="urdu">${p.urdu}</td></tr>`).join('')}</tbody></table>` },
    { h: 'Use them in the game', html: '<p>In Cats and Bananas you pay for things and count the ducks at Lahore Zoo. The numbers are in the 📱 Phone\'s phrasebook alongside everyday phrases.</p>' },
  ],
  related: ['learn-urdu', 'urdu-colours', 'lahore-zoo', 'lahore-city-trip'],
});
add({
  slug: 'urdu-colours', kind: 'item', parent: 'learn-urdu', name: 'Colours in Urdu', icon: '🎨', play: 'town',
  title: 'Colours in Urdu for kids: laal, neela, peela, hara | Cats and Bananas',
  description: 'Learn colours in Urdu: laal (red), neela (blue), peela (yellow), hara (green) and gulabi (pink), with Urdu script. Use them at the bangle stall.',
  h1: 'Colours in Urdu', lead: 'Five bright colour words, perfect for the bangle stall and the truck-art workshop.',
  hero: { img: 'g-l-truckart', alt: 'The truck-art painting workshop in Cats and Bananas' },
  sections: [{ h: 'The colours', html: `<table class="tbl"><thead><tr><th>Colour</th><th>Say it</th><th>Urdu</th></tr></thead><tbody>${cols.map(p => `<tr><td>${p.en}</td><td><strong>${p.roman}</strong></td><td lang="ur" dir="rtl" class="urdu">${p.urdu}</td></tr>`).join('')}</tbody></table>` }],
  related: ['learn-urdu', 'urdu-numbers-1-to-10', 'lahore-bangle-stall', 'lahore-truck-art'],
});

// ─────────────────────────────────────────────────────────────── hubs for this part
const kids = parent => P.filter(p => p.parent === parent).map(p => p.slug);
add({
  slug: 'lahore-places', kind: 'hub', parent: 'lahore-city-trip', name: 'Places and games in Lahore', icon: '🗺️', play: 'town',
  title: 'Lahore guide: every place and game | Cats and Bananas',
  description: 'Every place to visit in the Lahore part of Cats and Bananas: Badshahi Mosque, the Fort, Food Street, Shalimar Gardens, the zoo, cricket, kites and 30 more.',
  h1: 'Every place and game in Lahore', lead: 'Lahore in Cats and Bananas is a whole walkable city with landmarks, minigames, shops, homes and careers. Here is everything there is to do.',
  hero: { img: 'lahore', alt: 'A busy Lahore street with a rickshaw and a red bus' },
  sections: [{ h: 'About the city', html: lahoreNote + RESPECT }],
  list: kids('lahore-places'), related: ['lahore-city-trip', 'lahore-food', 'learn-urdu', 'lahore-people'],
});
add({
  slug: 'lahore-food', kind: 'hub', parent: 'lahore-city-trip', name: 'Lahore food guide', icon: '🍛', play: 'town',
  title: 'Lahore food guide for kids: 20 dishes and drinks | Cats and Bananas',
  description: 'Biryani, nihari, golgappay, jalebi, kulfi, lassi and more: what each Pakistani dish is, and where to try it in the Cats and Bananas Lahore trip.',
  h1: 'A taste of Lahore', lead: 'Lahore is famous for its food. These are the dishes and drinks you can try in the game, with a little about each one.',
  hero: { img: 'g-p-food', alt: 'Food Street in Lahore in Cats and Bananas' },
  sections: [{ h: 'The Taste of Lahore sticker book', html: '<p>Every new dish you try ticks off a sticker in the 🍛 Taste of Lahore book. Some are only served at certain times: nihari and halwa puri on Sunday mornings, and Chaunsa mangoes in mango season. For kids there is no paan, ever.</p>' }],
  list: kids('lahore-food'), related: ['lahore-food-street', 'lahore-street-food-games', 'lahore-chai-dhaba', 'lahore-jalebi-sweet-house'],
});
add({
  slug: 'lahore-people', kind: 'hub', parent: 'lahore-city-trip', name: 'People of Lahore', icon: '👫', play: 'town',
  title: 'Meet the people of Lahore | Cats and Bananas',
  description: 'Chacha Akram, Ayesha, Nani, Bilal the kite maker, Sana the truck artist and more: who lives in the game\'s Lahore and where to find them.',
  h1: 'The people of Lahore', lead: 'More than 20 named Lahoris live in the city, each with a home, a job, a daily routine and their own voice.',
  hero: { img: 'g-p-dhaba', alt: 'The square near the chai dhaba with people in Lahore' },
  sections: [{ h: 'A living city', html: '<p>Lahore runs on a real clock. Shops open and close, kids go to the lanes to play, and families go home in the evening. Walk up to anyone and tap to talk.</p>' }],
  list: kids('lahore-people'), related: ['lahore-places', 'learn-urdu', 'lahore-ayeshas-family', 'lahore-city-trip'],
});
add({
  slug: 'learn-urdu', kind: 'hub', parent: 'lahore-city-trip', name: 'Learn Urdu phrases', icon: '🗣️', play: 'town',
  title: 'Learn Urdu for kids: 50 easy phrases | Cats and Bananas',
  description: 'Easy Urdu phrases for children: hello, thank you, how are you, numbers and colours, with Urdu script, pronunciation and a free game to practise them.',
  h1: 'Learn Urdu phrases', lead: 'Cats and Bananas teaches 50 everyday Urdu words and phrases (and a little Punjabi) on a trip to Lahore. Each page shows the Urdu script, how to say it and when to use it.',
  hero: { img: 'g-l-school', alt: 'Tracing the Urdu letter alif in Ayesha\'s school' },
  sections: [
    { h: 'All the phrases', html: `<table class="tbl"><thead><tr><th>English</th><th>Urdu (say it)</th><th>Urdu script</th></tr></thead><tbody>${URDU.map(p => `<tr><td>${PX[p.id] ? link(phraseSlug(p, PX[p.id]), p.en) : p.en}</td><td><strong>${p.roman}</strong></td><td lang="ur" dir="rtl" class="urdu">${p.urdu}</td></tr>`).join('')}</tbody></table>` },
    { h: 'How the game teaches them', html: '<p>You hear a phrase in a real moment (someone says it, or you choose it in a chat) and it goes into your phrasebook. Later people ask you to pick the right one, after 1 day, then 3 and then 7. Each phrase grows 🌱 → 🌿 → 🌳. Using Urdu also gets you better prices when bargaining and big smiles from shopkeepers.</p>' },
  ],
  list: kids('learn-urdu'), related: ['lahore-city-trip', 'lahore-liberty-market', 'lahore-school-day', 'lahore-people'],
});

export const MORE_B = P;
