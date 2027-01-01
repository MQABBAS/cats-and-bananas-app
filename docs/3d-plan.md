# 🧊 Cats and Bananas 3D: the full plan

**The goal:** the whole game, every island, all 26 games and Lahore, becomes a real 3D game you can walk, drive, fly and play in. It should still run smoothly on an ordinary iPhone, stay small to download, stay kid-safe, and keep every save.

---

## 1. The big decisions

| Decision | Choice | Why |
|---|---|---|
| 3D engine | **Three.js** (MIT licence), shipped inside the app (no download from the internet) | The most used web 3D library. Works in the iPhone web view (WebGL 2). No build tools needed, which matches how the game is made today. |
| Look | **Stylised PBR**: cute cartoon shapes and proportions with real materials and light (see section 2b); outlines optional | Readable for small kids, fast on phones, and it can be **made in code** like today's art, so the app stays small. It's our own style, not copied from any game. |
| Models | Made in code from simple shapes (capsules, spheres, boxes, rounded extrusions), cached once | No big model files. The app grows by about 1–3 MB instead of hundreds. |
| Characters | Cat, chicken, dog, bunny, panda, fox, parrot and people, each built from simple parts with code animation (walk, run, jump, sit, wave, dance, eat, ride, drive, swim) | Every hat, outfit and colour you already own carries over. |
| Physics | Our own light physics for walking, jumping and karts; a small car-physics module for Hill Rally | No heavy physics engine needed. |
| Game rules | **Kept.** Almost every game already has its rules in a separate file (`Karts.js`, `Fishing.js`, `Rescue.js`, `Bakery.js`, `js/sim/` …). Only the *drawing* changes. | Much less risk: the games already work and are already tested. |
| Menus and buttons | **Kept** as they are (the HUD, panels, phone), drawn over the 3D view | Big, clear, tested buttons stay the same. |
| Saves | **Kept.** Same save data, nothing lost | Players keep coins, pets, stars, paintings and progress. |
| 2D or 3D | **Players choose.** Both versions stay, permanently. See section 1b. | Some players love the cosy 2D look, some want 3D. Nobody is forced. |
| iPhone | Ships as **version 2.0**, an app update, after the 3D versions are live and tested on the website | The build under review now stays untouched. |

---

## 1b. Play in 3D or 2D: the player chooses

Both the 2D game (as it is today) and the new 3D game stay **complete, permanent choices**, not a fallback.

- **First time you open the game** (or after the update), a big friendly choice: **🧊 Play in 3D** or **🖼️ Play in 2D**, each with a little moving preview. Little mode shows pictures only, no reading.
- **Switch any time:**
  - in ⚙️ Settings and on the 📱 Phone (**View: 3D / 2D**);
  - a **2D ⇄ 3D** button on the hub top bar;
  - on each game's card: **▶ Play in 3D** or **▶ Play in 2D**, so you can play karts in 3D but Block Pop in 2D.
- **Remembers your choice** for each player profile, and for each game if you pick per game.
- **Same progress in both:** coins, stars, pets, unlocks, paintings and saves are shared. Switching mid-way loses nothing; you come back at the same door or place.
- **Old or slow devices** start in 2D automatically (3D can still be tried); if 3D runs badly, the game offers to switch.
- **How this stays easy to keep up:** each game's rules live in one shared file, with a **2D view** and a **3D view** on top of the same rules. A fix or new feature in the rules reaches both views at once.
- **New games** (🎡 Theme Park Builder, 🏅 Mini Sports and anything later) are made with both views.
- **Tests:** every bot runs each game in both 2D and 3D, and checks that switching keeps the save identical.

---

## 2. The 3D engine (built first)

All in `js/three/` (new):

- **Renderer:** one shared WebGL view under the HUD. Handles resizing, the phone notch, and pausing when the app is in the background. When iOS takes the graphics away (this happens), it rebuilds the scene.
- **Camera rig:** a friendly third-person camera that follows the player, never goes inside walls, and can't spin wildly. Plus modes for driving, flying, top-down (puzzles), side-on (platform games), first person (fishing rod, baking bench) and cutscenes.
- **Controls:** a thumb joystick and tap-to-walk on phones, WASD/arrows on computers, and game controllers. One "action" button. Pinch to zoom, two fingers to turn the camera.
- **Look:** a toon shader (flat colour bands plus an outline), soft real-time sun shadow, sky with sun and moon, fog, day/night, weather (rain, snow, the Lahore monsoon), water that ripples, particles (sparkles, splashes, confetti, smoke), bloom on lights.
- **Kit of parts:** rounded boxes, capsules, trees, palms, flowers, fences, lamps, roads, houses, shop fronts, stalls, water, bridges; each built once and reused (instancing), so a whole island can have thousands of plants and still be fast.
- **Characters:** `Char3D` builds any hero or pet from the save (kind, colours, pattern, hat, outfit, accessories). Animations are done in code: walk, run, jump, fall, swim, sit, ride, drive, wave, cheer, dance, eat, sleep.
- **Picking:** tap anything in 3D (a fish, a customer, a block, a door).
- **The 2D/3D switch:** `Nav` opens a game's 3D view or 2D view from the player's choice; both views share the game's rules and the save.
- **Graphics levels:** **Low / Medium / High**, set automatically from a quick speed test and changeable in Settings (shadows, draw distance, particles, resolution).
- **Comfort:** no camera shake or head-bob for Little; a "reduce motion" switch; stable frame rate before fancy effects.

**Performance targets:** a steady 60 fps on High for iPhone 12 and newer, and 30 fps or more on Low for iPhone 8 / iPad 6. No more than 150 draw calls per frame, and about 300 MB of memory at most.

---

## 2b. Graphics features the user asked for (recorded, not built yet)

Every item below is part of the 3D plan. **Nothing here is built until the user says go.** Heavy effects go in the higher graphics levels so phones stay smooth. The art style becomes **"stylised PBR"**: cute cartoon shapes and proportions, lit with real, physically based materials and light (toon outlines become optional).

### 🌍 World and terrain
| Feature | How it's used |
|---|---|
| Procedural noise, fractal noise | Shapes the ground, rocks, clouds, water, grass colour and wear, so nothing looks copy-pasted |
| Terrain displacement | Hills, beaches, riverbanks and the Hill Rally mountains raised from noise maps |
| Wave function collapse | Builds varied places from small tiles that fit together by rules: village layouts, Lahore's winding lanes and rooftops, caves, castle rooms, gardens, obby and story level sections. Seeded, so the same seed always gives the same place, and every place is checked so it can be walked from start to end |
| Domain warping | Noise bent by more noise, for natural swirly shapes: coastlines, river bends, mountain ridges, marble and wood grain, clouds and lava-lamp-style magic effects |
| Procedural snow, slope-based snow | Snow that builds up on upward-facing surfaces (roofs, trees, ground) in winter and on Snowy Peak, and melts away. **Slope-based:** thick on flat ground and gentle slopes, thin on steep ones, none on cliffs, with drifts in sheltered corners and on the windward side |
| Procedural instancing, instancing | Thousands of grass tufts, flowers, trees, rocks, fences and crowd people drawn cheaply |
| Wind animations | Grass, trees, palms, flags, kites, washing lines and hair sway with the wind |
| Surface imperfections | Scratches, dirt, smudges and wear on materials, so surfaces look real |
| Track decals | Tyre marks, skid marks and footprints left on the road, sand, mud and snow |

### ☀️ Light and atmosphere
| Feature | How it's used |
|---|---|
| Golden hour light | A warm, low sun at sunrise and sunset, with long soft shadows |
| Blue hour lighting | The calm deep-blue time just before sunrise and after sunset: soft shadowless light, city lights coming on, windows glowing, Food Street lighting up |
| Alpenglow | The pink-orange glow on snowy mountain tops just after sunset and before sunrise, on Snowy Peak, the Hill Rally mountains and the story's high levels |
| HDRI lighting | Sky-based light so objects pick up the colours of the sky around them |
| HDRI sky | A real, detailed sky dome you can see (not just flat colour): a sunny morning, golden evening, stormy monsoon, snowy winter and a starry night, blended smoothly through the day and used for the lighting and reflections too |
| Soft shadows, contact shadows | Soft sun shadows, plus small dark shadows where things touch the ground |
| Ambient occlusion | Soft natural darkening in corners, under furniture, between bricks and leaves, under cars and trains and in narrow Lahore lanes, so objects look grounded and solid. Baked into buildings and props where they don't move, plus screen-space AO on higher levels |
| Rim light | A bright outline of light on characters so they stand out from the background |
| Volumetric light, volumetric fog | God rays through trees and windows, morning mist, fog over water and in valleys |
| Aerial perspective | Distant hills and buildings fade into the blue-grey air |
| Atmospheric scattering | A physically correct sky: blue by day, orange and pink near the horizon at sunrise and sunset, deep colours at dusk, haze near the ground, all worked out from the sun's position and matching the HDRI sky |
| Cloud layer, volumetric clouds | Real 3D volumetric clouds with depth: fluffy cumulus, thin high wisps, tall monsoon storm towers, that drift, cast shadows, glow at sunset and that you can fly through in Fly! |
| Emissive bloom | Glowing lamps, neon, screens, Food Street lights and fireworks |
| Flow maps | Water that actually flows the right way: rivers running downhill and around rocks, the canals, waterfalls, fountains, streams after rain and the Ravi's slow current; also used for moving lava in the story, drifting fog and flowing hair |
| Water shader | One proper water material for the sea, lagoons, rivers, the Ravi, canals, fountains, pools, puddles and the aquarium: moving waves, foam at shores and around objects, see-through shallows and deep colour further out, sparkles in the sun, caustic light patterns on the pool floor and sea bed, refraction, and the ripple simulation and planar reflections on top |
| Planar reflection | Real mirror-like reflections in the pool, lakes, the sea near the shore, canals, puddles, shiny floors, station platforms, car paint and the aquarium glass |
| God rays | Beams of sunlight streaming through trees, clouds, windows, station canopies and mosque arches, and sun shafts under the sea |
| Heat haze distortion | Air that wobbles over hot roads in a Lahore summer, above railway tracks, behind jet and train engines, over barbecues, tandoors and fires |
| Ripple simulation | Real ripples in water: raindrops in puddles, fish jumping, the fishing float, footsteps in the shallows, boats and ducks leaving wakes, and the pool when someone jumps in |

### 🎨 Materials
| Feature | How it's used |
|---|---|
| PBR materials, PBR textures | Real-looking metal, wood, plastic, fabric, glass, fur and water (made in code, so the download stays small) |
| Normal maps | Fine detail (bricks, bark, fabric weave, fur) without extra shapes |
| Subdivision | Smooth, rounded characters and objects up close; simpler versions far away |
| Subsurface scattering | Soft light glowing through skin, ears, leaves, petals and wax |
| Textures | A full texture set for every surface: grass, sand, soil, rock, snow, brick, wood, tiles, marble, metal, rust, fabric, fur, paint and glass. Each has colour, normal, roughness and wear maps, mostly **made in code** (procedural) so the download stays small, with an optional small pack of real photo-based textures for the Ultra level. They tile without visible repeats (mixed with noise) and stay sharp up close. |

### 🐱 Characters
| Feature | How it's used |
|---|---|
| Proportions | Carefully set, friendly cartoon proportions for every kind (cat, dog, bunny, people…) |
| Hair cards | Layered strips for hair, manes, tails and fur tufts that move |
| Corneal reflection | A shiny highlight in the eyes that makes characters look alive |
| Blend shapes | Faces that smile, blink, laugh, look surprised, and mouths that move when talking |
| Inverse kinematics | Feet planted properly on hills and steps, hands reaching for things, riders sitting on horses |
| Cloth simulation (Verlet cloth) | Capes, dupattas, skirts, flags, sails, kites' tails, curtains and washing lines that flow and flutter, made with Verlet cloth (points joined by springy links), which is fast enough for phones, reacts to wind and bumps into the character's body |

### 🚗 Physics and motion
| Feature | How it's used |
|---|---|
| Suspension physics | Karts, rally cars, fire engines and rickshaws bounce and lean on their springs |
| Particle system, particle physics | Dust, sparks, splashes, smoke, leaves, snowflakes, confetti and bubbles that fall, bounce and blow in the wind |
| Motion blur (camera) | A speed feel when the camera moves fast in karts, rally, trains and Fly! |
| Per-object motion blur | Only fast things blur: spinning wheels, a kart zooming past, a swinging bat, a train rushing through, propellers, while everything else stays sharp |
| | Both are off in Little mode and with reduce-motion |

### 🎥 Camera and finishing
| Feature | How it's used |
|---|---|
| Drone camera | Zoom out and the camera lifts up into a drone view over the world; zoom in and it swoops back down to the player |
| 360° view | An option that slowly circles all the way round the player or a place, so you can see everything |
| Telephoto compression | A long-lens camera look that pulls far things closer, so the Minar, a mountain, the moon or a train feel huge behind the player. Used in cutscenes, the drone camera, the 360° view and photo mode |
| Depth of field | A soft blur on things far away or very close while what matters stays sharp: talking to someone, the 360° view, cutscenes, close-ups in the salon, bakery and vet, photo mode (with a focus slider), and a miniature "tiny world" look in the drone camera. Never during fast driving or while you need to see clearly |
| Colour grading | A film-like colour look for each time of day, season, island and city (warm Lahore evenings, cool winter mornings) |

### Graphics levels
| Level | What's on |
|---|---|
| **Low** | Basic PBR, baked ambient occlusion, the HDRI sky (low resolution), a simple water shader, a soft sun shadow, instancing, a light particle system, colour grading. For older phones. |
| **Medium** | Everything in Low, plus blue hour, alpenglow, slope-based snow, telephoto camera, simple depth of field in cutscenes and photo mode, normal maps, contact shadows, rim light, wind, a cloud layer, golden hour, bloom, track decals, procedural snow and simple ripples |
| **High** | Everything in Medium, plus volumetric clouds, atmospheric scattering, flow maps, Verlet cloth, screen-space ambient occlusion, full depth of field, full HDRI lighting, the full water shader (foam, caustics, refraction), high-resolution textures, planar reflections, subsurface scattering, hair cards, cloth, volumetric light and fog, god rays, heat haze, full ripple simulation, aerial perspective and surface imperfections |
| **Ultra** (new phones and computers) | Everything in High, plus camera and per-object motion blur, higher shadow and reflection quality, more particles and the highest draw distance |

The 2D version is unchanged by all this.

### 🐱 The cat (the main hero), its own detailed look

The cat is the face of the game, so it gets extra care on top of everything above:

| Feature | How it's used on the cat |
|---|---|
| Sculpted geometry | A properly sculpted cat body and head, not simple blocks: round cheeks, a soft muzzle, a tummy, paw pads, ear shapes with an inner fold, a tail that tapers, all with cute cartoon proportions. A smooth, subdivided version is used up close, with lighter versions further away |
| Shell fur | Real-looking soft fur made from many thin see-through layers ("shells") over the body. It's fluffy on the cheeks, chest and tail, short on the nose and paws, moves in the wind, gets pressed down where the cat is touched or wearing a hat, and gets ruffled after a roll or a jump. Fewer layers on lower graphics levels |
| Procedural textures | The coat patterns are made in code from your cat's choices: tabby stripes, calico patches, tuxedo, spots, ginger, grey, black, white, and the golden variant. Each pattern follows the body's shape, with paler fur underneath, freckles on the nose and pink paw pads. This keeps every colour and pattern you already chose |
| Neon lighting | The cat's fur and eyes pick up coloured neon light in the night scenes (Food Street, the arcade, the theme park, city signs), with pink, blue and green glows on the fur edges |
| Wet reflection | When it rains or the cat splashes through water, the fur looks damp and darker, then dries; the cat is reflected in wet streets, puddles and shiny floors, with neon colours shimmering in the wet ground |
| Volumetric fog | The cat walks through soft fog and mist: misty mornings, rainy neon nights and spooky (but friendly) story levels, with light beams around the cat |

**It also uses** corneal reflections in the eyes, blend-shape faces (blinks, smiles, surprise, meows), whiskers that twitch, rim light to make the fur edge glow, subsurface scattering in the ears (pink when the sun is behind them), inverse kinematics on stairs and slopes, and Verlet cloth for capes and outfits.

**The same methods** are used for the other animals (dog, bunny, panda, fox, pets, horses) with their own fur length and shapes.

**Graphics levels:**
- **Low:** sculpted shape, procedural patterns and a simple fur edge.
- **Medium:** shell fur with fewer layers, plus wet look and neon.
- **High and Ultra:** full shell fur, wet reflections, volumetric fog and everything else.

---

## 3. The world in 3D

### 🏝️ The islands become one connected 3D world
Today each island is a picture with buildings on it. In 3D:
- **Banana Island, Sunny Isle, Sky Port, Pony Meadows and Fun Park** become real 3D islands joined by bridges, with a ferry and planes. You walk, run, ride a bike or scooter, swim at the beach and jump on trampolines.
- Every game is a **real building with a door**. Walk in to play, and when you come out you're standing at the same door.
- **Decorations come alive:** the pool with the twisty slide, the playground, the balloon, the rainbow, the dolphins, kites, the airshow planes, the Ferris wheel.
- **Banana Stars still grow the island:** the fountain, lighthouse, golden statue and fireworks appear in 3D.
- **The phone, favourites, the daily challenge, All Games and fast travel** all still work, and quick play is still one tap.

### 🏠 My Home in 3D
The house designer becomes a walk-through 3D house. You place furniture in 3D, hang your **Paint Studio** pictures on the walls, and your pets roam.

### 🇵🇰 Lahore in 3D
The walkable city becomes 3D streets: the Walled City lanes, havelis with wooden balconies, the Fort and the mosque (visited respectfully, outside only), Food Street at night with lights, rickshaws and truck-art buses you can ride, kites in the sky and the Orange Line train. The careers, missions, phrases and minigames move across with it. The city's map data and the sim (`js/sim/`, `js/world/data/`) already work without any drawing, so the 3D view sits on top of them.

### 🚆 Lahore trains: real trains, a proper station and proper track (user request)

The trains in Lahore become **real, rideable 3D trains**, built with **every graphics feature in section 2b**. Recorded only: nothing is built until the user says go.

**🏛️ The railway station** (a grand old red-brick station with towers and arches, *inspired by* Lahore's historic station: our own design, no real logos or railway branding)
- **Outside:** a forecourt with rickshaws, taxis and tongas dropping people off, a clock tower, porters in red shirts, fruit and chai stalls.
- **Inside the main hall:** ticket windows, a departures board (Urdu and English), benches, a waiting room, a bookstall, and a tea stall with steam.
- **Platforms:** 4–6 long platforms with covered canopies on iron pillars, platform numbers, a footbridge over the tracks, water coolers, benches, luggage trolleys, pigeons.
- **People:** crowds of travellers (instancing), families with luggage, a station master with a whistle and flag, a ticket checker, vendors walking along the train windows.
- **Sound:** announcements in Urdu and English, whistles, the horn, the clack of wheels, the busy crowd.

**🛤️ The track** (built properly, not painted on the ground)
- **Rails:** real rail shapes in shiny worn steel (PBR metal with a polished top), on **wooden and concrete sleepers**, sitting on a **stone ballast bed**, all made from procedural instancing.
- **Junctions and points** that visibly switch, crossings, buffer stops at the platform ends.
- **Signals** (coloured lights and semaphore arms) that change as trains come and go.
- **Level crossings** with barriers, bells and flashing lights, with rickshaws and cars waiting.
- **Embankments, cuttings and bridges** over the canal and the Ravi, raised with terrain displacement.
- **Wear:** oil stains, rust, dust and weeds between sleepers (surface imperfections, track decals, fractal noise).
- **Lines going somewhere:** out of the city through fields and villages, so a ride feels like a real journey.

**🚂 The trains**
- **Diesel locomotives** in bright, made-up liveries (green and cream, red and yellow), plus passenger carriages of different classes, a dining car and a goods train with wagons.
- **Rolling properly:** the carriages sit on bogies with **suspension physics**, so they sway, lean on curves and bump over points; the couplings stretch and squash as the train starts and stops.
- **Effects:**
  - exhaust smoke and heat shimmer (particle system);
  - sparks from the brakes, and dust kicked up on the ballast;
  - headlight beams in fog (volumetric light and fog), and god rays through the station canopies;
  - heat haze above the rails and behind the diesel engines in summer;
  - ripples in the platform puddles as the train rumbles past;
  - per-object motion blur on the spinning wheels and on trains rushing through;
  - glowing windows at night (emissive bloom);
  - reflections in the platform puddles after the monsoon (planar reflection).
- **Inside the carriage:**
  - seats, luggage racks and fans, with passengers to chat with;
  - a chai seller walking the aisle;
  - out of the window: fields, villages, canals and sunsets sliding past, with golden hour, aerial perspective, the cloud layer and wind in the crops.
- **Riding:**
  - buy a ticket at the window (say "Ek ticket, please!");
  - find your platform and carriage, get on, then ride and get off at another station;
  - a timetable, with trains that arrive and leave on time (mostly!);
  - optionally, drive the locomotive yourself as a fun driving game: speed, braking at stations and obeying signals. It stays kid-safe: no crashes, and trains always stop safely.
- **Cameras:**
  - the **drone camera** follows the train from above as you zoom out;
  - **360° view** slowly circles the station or the moving train;
  - plus views from the window and the driver's cab.

**🚇 The Orange Line metro** also becomes a proper 3D elevated metro: a raised concrete viaduct, modern stations with lifts and escalators, platform screen doors and sleek electric trains. It gets the same effects, with reflections on the shiny floors and bloom on the station lights.

**Graphics levels:** on Low, the train and station keep the basic PBR, shadows, smoke and colour grade. On High and Ultra they get everything: volumetric light in the station hall, reflections, cloth flags and the station master's flag, subsurface scattering on people, hair cards and motion blur at speed.

**Culture and safety:** no real railway names or logos; the design is kind and accurate to Lahore; kids are always safe (no one on the tracks, barriers at crossings).

---

## 4. Every game in 3D

"Rules kept" means the existing rules file is reused and only the view is new.

| # | Game | In 3D | Rules |
|---|---|---|---|
| 1 | 📖 Story Adventure | A 3D platform adventure: run, jump and collect through each level's world, with the story scenes done as 3D cutscenes. **The user will give a fuller Story plan later; this row gets replaced by it.** Its worlds use all the section 2b features, especially wave function collapse, domain warping, flow maps, volumetric clouds, alpenglow and telephoto shots | Levels rebuilt as 3D paths using the same story and order (to be expanded) |
| 2 | 🏁 Hill Rally | 3D hills with a side-following camera (the classic feel) or a chase camera; real suspension bounce; flips and wheelies | Physics kept, then tuned |
| 3 | 🧱 Build World | Real 3D block building (place, paint, stack), then walk inside what you built | New |
| 4 | 🏃 Banana Dash | 3D runner: three lanes, jump and slide, worlds flying past | Kept |
| 5 | 🧩 Block Pop | 3D chunky blocks that pop with bounce and sparkle, in a top-down camera | Kept |
| 6 | 🎉 Party Pack | Each party game as a 3D mini-arena for 1–4 players on one screen | Kept |
| 7 | 🕹️ Minigame Arcade | Walk into a 3D arcade; each cabinet is a 3D minigame | Kept |
| 8 | 🎨 Doodle Lab | Draw a car or a hat, then it is **puffed up into 3D** and drives or is worn in 3D | Drawing kept, 3D shape new |
| 9 | 🧸 Squishy Studio | Squeeze, stretch and decorate soft 3D toys | View new |
| 10 | 🌱 Banana Garden | A 3D garden: dig, plant, water, watch plants grow, seasons | Kept |
| 11 | ✏️ Doodle Bridge | Draw a bridge and 3D vehicles drive over it | Kept |
| 12 | 🖍️ Draw & Guess | A 3D party room around a big easel | Kept |
| 13 | 🏃 Obby Maker | Build and play obstacle courses in 3D (the game that gains the most) | Rebuilt in 3D |
| 14 | 🐴 Horse Stables | Groom, feed, and **ride in 3D** through meadows and jumps | Kept |
| 15 | 🐾 Pet Vet | A 3D clinic: check, clean, bandage and brush pets | Kept |
| 16 | 🧁 Bakery & Café | A 3D kitchen and café counter; serve customers | Kept |
| 17 | 💇 Salon & Dress-up | 3D hair styling and outfits on 3D characters, with the same respectful hijab options | Kept |
| 18 | 🦕 Dinosaur Dig | Brush and dig in 3D sand, build a skeleton, 3D museum | Kept |
| 19 | 🚒 Rescue Heroes | Drive the fire engine through the town, spray fires, raise the ladder, fly the helicopter | Kept |
| 20 | 🏎️ Go-Karts | Proper 3D kart racing with a chase camera, boost pads and 4 tracks | Kept (the 2D track shape becomes the 3D road) |
| 21 | 🎣 Fishing & Aquarium | Cast from a 3D dock, then a 3D aquarium with swimming fish | Kept |
| 22 | 🖌️ Paint Studio | Paint at an easel in a 3D studio, plus a new **paint a 3D model** mode (a mug, a T-shirt, a kite, your plane); pictures hang in your 3D home | Drawing kept |
| 23 | 🛄 Sky Port Terminal | Walk a 3D airport: check-in, security, café, shop, gate | Kept |
| 24 | 🛠️ Plane Hangar | Build and paint your plane in 3D | Kept |
| 25 | 🛫 Fly! | Fly your own plane in 3D over all the islands and to the world cities | Rebuilt in 3D |
| 26 | 🗼 Control Tower | A 3D airfield seen from the tower | Kept |
| + | 🎡 Theme Park Builder (new) | **Built with 3D and 2D views from the start:** place rides, paths and stalls, then ride them | New |
| + | 🏅 Mini Sports (new) | **Built with 3D and 2D views from the start:** football, basketball, tennis, bowling, golf | New |
| + | Lahore minigames (about 40) | Chai, jalebi, kites, cricket, tonga, metro, polo, kabaddi, careers and the rest | Kept, redone as 3D scenes in groups |

---

## 5. Build order (every step goes live on the website when it's done)

| Step | What | Rough time |
|---|---|---|
| **3D-0 Engine** | Three.js in, renderer, camera, controls, toon look, kit of parts, graphics levels, the **3D/2D choice screen and switches**, test tools | 1 long session |
| **3D-1 Characters** | All hero and pet kinds in 3D, hats and outfits, animations, 3D Character Studio | 1 session |
| **3D-2 Banana Island** | The first 3D island, with doors into every game (they open in 2D until converted), the phone, stars, the daily challenge | 1–2 sessions |
| **3D-3 All islands** | Sunny Isle, Sky Port, Pony Meadows, Fun Park, bridges, ferry, My Home | 1–2 sessions |
| **3D-4 Racing and driving** | Go-Karts, Hill Rally, Banana Dash, Rescue Heroes | 2 sessions |
| **3D-5 Animals and caring** | Horse Stables (riding), Pet Vet, Fishing & Aquarium, Banana Garden | 2 sessions |
| **3D-6 Shops and making** | Bakery, Salon, Dinosaur Dig, Squishy Studio, Paint Studio 3D, Doodle Lab 3D | 2 sessions |
| **3D-7 Building and puzzles** | Build World, Obby Maker, Doodle Bridge, Block Pop | 2 sessions |
| **3D-8 Sky Port** | Terminal, Hangar, Fly! over the 3D world, Control Tower | 2 sessions |
| **3D-9 Party and story** | Party Pack, Arcade, Draw & Guess, Story Adventure | 2–3 sessions |
| **3D-10 New games** | 🎡 Theme Park Builder and 🏅 Mini Sports, built straight in 3D | 2 sessions |
| **3D-11 Lahore** | The 3D city, **the railway station, track and real trains**, the Orange Line, rides, careers, then the minigames in groups | 3–4 sessions |
| **3D-12 Polish and 2.0** | Performance on real iPhones, accessibility, new App Store screenshots and video, submit **version 2.0** | 1–2 sessions |

**In total:** about 25–30 working sessions, shipped in 13 steps. After step 3D-2 the game is already "a 3D game" for players: the world is 3D and each game switches over as its step lands.

### ⏱️ Time estimate for everything (updated with all the graphics requests)

| Part | Sessions |
|---|---|
| 3D engine base, controls, cameras (drone, 360°), 3D/2D choice | 2–3 |
| Graphics pipeline (section 2b): sky, scattering, volumetric clouds and fog, water shader, flow maps, ripples, reflections, AO, DOF, bloom, god rays, heat haze, motion blur, colour grading, textures, snow, WFC and noise tools, Verlet cloth, the 4 graphics levels | 8–12 |
| Characters, including the detailed cat (sculpted shape, shell fur, faces, IK) and every other kind | 3–5 |
| The 5 islands and My Home | 4–6 |
| The 26 games in 3D (as well as keeping 2D) | 20–26 |
| Theme Park Builder and Mini Sports (3D and 2D) | 2–3 |
| Lahore: city, railway station, track, trains, Orange Line, careers | 6–8 |
| Lahore's ~40 minigames | 6–10 |
| Story mode (to be expanded by the user's Story plan) | 3–6 |
| Performance on real iPhones, polish, App Store 2.0 | 3–4 |
| **Total** | **about 57–83 sessions** |

One session is about 3–5 hours of continuous building, testing and shipping, so the whole thing is roughly **200–350 hours of work**. Every step goes live on the website as soon as it's done, so the game improves the whole way.

### 🗓️ Phase timeline (at about 1 session a day, 5 days a week)

| Phase | What | Sessions | Finished by (from start) |
|---|---|---|---|
| P1 | 3D engine, cameras (drone, 360°), controls, 3D/2D choice | 2–3 | week 1 |
| P2 | Graphics pipeline: every effect in section 2b, and the Low/Medium/High/Ultra levels | 8–12 | week 3 |
| P3 | Characters, including the detailed cat | 3–5 | week 4 |
| P4 | 3D islands and My Home (**the game now feels 3D**) | 4–6 | week 5–6 |
| P5 | Racing: Hill Rally, Go-Karts, Banana Dash, Rescue Heroes | 4–5 | week 7 |
| P6 | Animals: Stables, Vet, Fishing, Garden | 3–4 | week 8 |
| P7 | Shops and making: Bakery, Salon, Dino Dig, Squishy, Paint Studio, Doodle Lab | 4–5 | week 9–10 |
| P8 | Building and puzzles: Build World, Obby, Doodle Bridge, Block Pop | 3–4 | week 11 |
| P9 | Sky Port: Terminal, Hangar, Fly!, Tower | 3–4 | week 12 |
| P10 | Party and arcade: Party Pack, Arcade, Draw & Guess | 2–3 | week 13 |
| P11 | New games: Theme Park Builder, Mini Sports | 2–3 | week 13–14 |
| P12 | Lahore: city, station, track, trains, Orange Line, careers | 6–8 | week 15–16 |
| P13 | Lahore's ~40 minigames | 6–10 | week 17–18 |
| P14 | Story mode (after the user's Story plan) | 3–6 | week 19 |
| P15 | Real-iPhone performance, polish, App Store 2.0 | 3–4 | **week 20** |

At about 2 sessions a day, the same phases take **about 10–12 weeks**.

---

## 6. Testing (every step)

- **Node tests:** the existing rules tests keep passing (the rules don't change).
- **Playwright bots** in a real browser with WebGL: walk the 3D world to every door, play each converted game to the end, and check the frame rate, the 2D fallback and that there are no console errors, at phone and computer sizes and in Little, Explorer and Pro.
- **Save test:** an old save opens in 3D with everything kept.
- **Performance test:** frame time and memory on Low, Medium and High; iOS losing the graphics and getting them back.
- **Screenshots** sent after every step, and live on the website to try.
- **Before 2.0:** a TestFlight check on a real older iPhone and a new one.

---

## 7. Risks and how we handle them

| Risk | Plan |
|---|---|
| Slow on older phones | Automatic Low/Medium/High, instancing, the shadow only near the player, and starting in 2D on old devices |
| iOS drops the 3D graphics in the background | Rebuild the scene automatically when it comes back |
| Motion sickness for small kids | A calm camera, no shake in Little, the reduce-motion switch, and an option for a slower camera |
| Bigger download | Art made in code; the app grows by about 1–3 MB |
| Bugs in games that work today | The rules files are reused, the bots test every game in both views, and the 2D version always stays |
| App Review for 2.0 | Same content and kids rules; still no ads during play and no chat; only the look changes |
| It's a very big job | Shipped step by step, so the game is always working and getting better |

---

## 8. What stays exactly the same
- Kid safety: no chat, no strangers, no ads during play, none for Little.
- Every game's rules, coins, stars, unlocks and saves.
- The culture rules (visit-only mosque, cotton kite strings, no real brands or logos).
- The full 2D game, as a choice for anyone who prefers it.
- Free on the website; the App Store gets it as the 2.0 update.
