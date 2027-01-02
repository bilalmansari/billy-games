# Billy Games Arcade

A small local web arcade with three Three.js games behind one navigation bar:

1. **Five Dots** — catch five shrinking glossy black dots before ten get away.
2. **Endless Riding** — an endless seven-lane mountain race up Alpine Pass.
3. **Billy Ball** — a 3D bat-and-ball battle arena: you and five bots hold bats while a mystery thrower fires a ball at someone and vanishes.

## Run locally

```bash
npm install
npm start
```

Then open <http://localhost:5173>.

Three.js is loaded through an import map from the vendored copies in `vendor/three/` (`three.module.js`, `three.core.js` and `utils/BufferGeometryUtils.js`), so the same files work locally and on GitHub Pages. Because browsers block ES modules on `file://`, the games still need to be opened through a web server (or hosted) rather than directly from `index.html`. The local server binds to `127.0.0.1` by default; set `PORT` or `HOST` if you want to change that:

```bash
PORT=8080 npm start
```

### Hosting on GitHub Pages

This repository is ready to serve as a static site from the repo root:

- `index.html` is the entry point, and all asset/module paths are relative (`./vendor/three/...`), so it works from a project URL like `https://<user>.github.io/billy-games/`.
- `vendor/three/` contains the only Three.js files needed at runtime; `node_modules/` and `server.mjs` are not needed for hosting.
- `.nojekyll` tells GitHub Pages to serve the files as-is.
- To publish: push `main`, then in GitHub go to **Settings → Pages → Build and deployment → Deploy from a branch**, choose **`main`** and **`/(root)`**. The site will be available at `https://<user>.github.io/billy-games/`.
- Navigation uses hash links (`#endless-riding`), so deep links work on Pages without any rewrite rules. Note that GitHub Pages sites are public.

## Five Dots

- Click or tap a black dot before it shrinks away for **+1 point**.
- When a dot vanishes (caught or missed), a fresh identical dot replaces it in a clear spot.
- Every missed dot lights a red pip in the top bar. Miss **10** and the round ends.
- **Try Again** resets the score, misses and dots. Each round starts fresh when you switch back to the tab.
- New dots always start at full size and shrink for 12 seconds; the five starting dots are staggered in age so they do not all disappear together.

## Billy Ball

A 3D arena battle built with Three.js. You are a guy with a bat in his hand, standing in a ring with five bot rivals who all hold bats too. A hooded **mystery thrower** appears at the centre of the arena, **auto-locks onto any fighter he wants**, throws the ball at them and **immediately vanishes** in a puff of purple smoke.

### Controls

| Action | Keyboard / mouse | Touch |
| --- | --- | --- |
| Move your fighter | `W` `A` `S` `D` or the arrow keys | drag the blue **MOVE** joystick, bottom left |
| Aim your next parry | `Q` / `E`, the `‹` `›` arrows in the **AIM** chip, or click a roster name | tap a roster name, the `‹` `›` aim arrows, or drag the joystick |
| Parry the ball | **Click** anywhere in the arena, press **Space** / **Enter**, or click the glowing **PARRY!** button | Tap anywhere in the arena or tap **PARRY!** |
| Bot difficulty | **Bots** picker in the top centre: **Easy / Medium / Hard / Impossible** | tap a difficulty button |
| Bots move / stay still | **Move** / **Still** toggle at the end of the Bots picker row | tap the toggle |
| Pause / resume | `P` or `Esc` (or the pause button) | pause button, top right |
| Mute / unmute | speaker button, top right | speaker button |
| Try Again | button on the result card | button on the result card |

### How a match works

- **Six fighters:** **You** (3 hearts) and five bots — **Blaze**, **Nova**, **Venom**, **Volt** and **Comet** (2 hearts each). Everyone has a bat and a coloured ring on the floor.
- **Movement:** you can run around the court with **WASD / arrow keys** (or the touch joystick on phones). The **bots move too** — each one wanders between random spots around the ring, turning to face where it walks, bouncing into a little run animation, stopping at the centre keep-out circle (where the thrower appears) and never leaving the court. Fighters softly push apart so nobody walks through anyone else. Movement works during the countdown's aftermath and the whole rally (waiting, windup and ball flight) but freezes while paused or on the result card.
- **Stay-still option:** bots don’t have to walk all the time. Even while they are allowed to move, each bot **chooses to stay still roughly 40% of the time** when it picks its next action (holding position for 0.7–2.1 s, plus a short rest after reaching a walking spot) while other bots keep moving. There is also a **Move / Still** toggle in the Bots picker row: click it once to show **Still** and **all bots freeze in place** for as long as you like; click **Move** to let them roam (and idle) again. The choice is saved in `localStorage` and the banner confirms *“Bots will stay still!”* / *“Bots can move again — and can choose to stay still.”*
- **The thrower:** after a short countdown (**3, 2, 1**) and between rallies, a mysterious man in a wide-brimmed hat rises out of a glowing purple rune at the centre. A pink **aim beam** and a spinning target reticle lock onto his chosen target (any living fighter — bots or you), a warning banner names the target, then he hurls a glowing ball. **The instant he throws, he disappears** in smoke and particles.
- **Auto-locked ball:** the ball always homes onto its locked target (a glowing baseball with a gold trail, light and spinning reticle over the target). The roster at the top highlights the current target.
- **Bots parry and target each other:** when the ball locks onto a bot, that bot tries to **hit it with his bat** according to his skill (set by the difficulty picker). On a successful parry, his swing sends the ball on to a **different living person**, **auto-locked** onto them (it tries not to send it straight back to whoever just hit it, and prioritises someone else over itself — and bots leave you alone while your deflect is cooling down if they have another bot to target). Bots can therefore send the ball to other bots **or to you**, and bots can damage and eliminate each other.
- **Aiming your parry:** the **AIM** chip in the top-left shows which living bot your next parry will be sent to (the default is the first living bot; when your target is eliminated it auto-switches to the next one). Change it with **`Q` / `E`**, the `‹` `›` arrows in the chip, or by clicking/tapping any bot's roster card at the top. That bot gets a glowing gold **aim ring** around their feet and a `◎` on their roster chip. When you parry, the ball **auto-locks onto your aimed target** instead of a random one.
- **Your parry, and the 2 s cooldown for missed swings:** when the ball is locked onto **you**, the incoming prompt appears (`GET READY TO CLICK`), a pulsing halo shrinks around your fighter and the **PARRY!** button starts to glow. When the ring closes (`NOW! CLICK TO PARRY!`) **click / tap / press Space** to swing your bat and parry it. **A clean deflect is free — it does NOT trigger the cooldown**, so you can parry return balls back-to-back. Only a **missed swing** (clicking too early or swinging while the ball is not coming at you) starts a **2 second cooldown**: the button greys out with a live countdown (`2.0` → `0.0`), `aria-label` reports the remaining seconds, and extra clicks / Space presses / PARRY taps are ignored until it is ready. That stops click-spamming: if the ball reaches you while a missed-swing cooldown is still running, the prompt switches to **DEFLECT COOLDOWN — BRACE YOURSELF!** and the halo turns red so you know you cannot parry that ball. While paused the cooldown freezes; Try Again resets it.
- **Bot difficulty UI:** the **BOTS** picker in the top centre has four buttons with tooltips/descriptions showing exactly how good the bots are, and the selection is saved in `localStorage`:
  - **Easy** — bots consistently miss (18% deflect chance)
  - **Medium** — bots miss a little more rarely (45% deflect chance; default)
  - **Hard** — bots deflect consistently (80% deflect chance)
  - **Impossible** — bots deflect every time (100% deflect chance). On Impossible the bots never miss, so you cannot eliminate them — it is a pure survival challenge until you miss three times.
  Changing difficulty applies immediately (even to a bot already waiting for an incoming ball) and shows the current skill description underneath the picker; on phones the description is hidden to save space but the buttons and their tooltips remain. The **Move / Still** bots toggle sits at the end of the same row.
- **Damage:** each hit costs **1 heart** and knocks off particles with a camera shake; the roster updates its heart pips. Lose all hearts and you are **knocked out** (your placement is the number of fighters alive when you fell, e.g. 6th if you go out first). When a bot reaches 0 hearts it is **OUT**, falls over, disappears and is skipped by all future targeting. If you are the last one standing, you win.
- **Rallies & ball speed:** every successful parry adds 1 to the current **rally** count and speeds the ball up by a slight margin — **+0.55 m/s per parry** (thrown at 10.5 m/s, rising 11.05 → 11.60 → … up to 17 m/s). Your **best rally** and total **parries** are tracked in the HUD and on the result card. After every hit the ball dies and a new thrower rises for the next rally.
- **Pause / mute:** `P` or `Esc` freezes the thrower, ball, bots and timers behind a Paused card; clicking the canvas while paused does not parry. The speaker button mutes all synthesised sound effects (countdown beeps, thrower rise, throw whoosh, bat clangs, whiffs, hits, eliminations, victory/defeat jingles).
- **Try Again / leaving the tab:** Try Again starts a brand new match with all six fighters back at full hearts. Switching to another arcade tab stops Billy Ball; returning starts a fresh match.

### Presentation & sound

- A low-poly neon night arena: glowing court rings and spokes, a laser-lit rim, six light pylons with coloured bulbs and glow sprites, distant stand silhouettes and a star dome, lit by a shadow-casting key light plus cyan, pink and warm point lights.
- Six hand-built low-poly fighters with shirts, caps, faces, animated breathing/swings, bats with grips and accent bands, hit wobble, and a cyan **YOU** ground ring + bobbing gold marker arrow so you always know which one is you.
- The thrower model (robe, collar, pale mask, glowing eyes, wide-brimmed hat, outstretched arm, rotating double rune ring), glowing baseball with point light and trail, spinning lock-on reticle, aim beam, billboard parry halo, additive particle bursts and camera shake.
- Fully synthesised Web Audio sound effects with no audio files.
- Responsive HUD for desktop, tablets and phones: status card with hearts, stats and the **AIM** selector, centre banner, **Bots** difficulty picker with its **Move / Still** toggle, tappable roster chips, incoming prompt with cooldown state, parry button with live cooldown countdown (moved bottom-right in short landscape so it never covers your fighter), a blue **MOVE** joystick on touch screens, pause/resume and result overlays.
- Extra 3D feedback: a pulsing gold **aim ring** with a pointer marks your chosen target on the floor; fighters lean/bounce when running and turn to face the way they walk; the parry halo turns red while your deflect is cooling down.
- Deep link: `#billy-ball` (or `#ball`).

## Endless Riding

An endless, procedurally generated mountain road at 7 lanes wide, with the mountain wall on the left and a real cliff drop on the right. You race five Billy Games rival cars; one of the seven lanes is left open on the starting grid.

### Controls

| Action | Keyboard | Touch / mouse |
| --- | --- | --- |
| Accelerate | `↑` | orange up arrow, bottom right |
| Brake | `↓` | down arrow, bottom right |
| Change lane | `←` / `→` | left / right arrows, bottom right |
| Class ability (Max Speed / Limit Breaker) | `B` | star button, bottom right (top-left of the D-pad) |
| Super Halt | `↓` + `S` (hold both) | hold down arrow + red stop-sign button, bottom right (top-right of the D-pad) |
| Pause / resume | `P` (press `P` or `Esc` to resume) | round pause button beside the speaker icon (Resume button on the pause card) |
| Time Master: Slow Time / Warp / Save Spot / Black Hole | `T` / `W` / `B` / `H` | 2 × 2 ability dock above the D-pad: clock, warp, bubble and black-hole buttons |
| Troll: Prank Swap / Portal / Charged move | `E` / `Q` / `R` | 3-button dock above the D-pad: swap, portal and charge buttons |
| The Singularity: Gravity Whip / Apocalypse Warp | `G` / `X` | 2-button dock above the D-pad: whip and wormhole buttons |
| Sid: Haha EZ U Suck / Lock In Music / I'm Not Ur Friend | `Z` / `L` / `I` | 3-button dock above the D-pad: taunt, lock-in and friend buttons |
| Ahmet: I am goated at gaming / The Ahmet Curse / You're a Nerd | `V` / `C` / `N` | 3-button dock above the D-pad: warp, curse and big-brain buttons |
| Billy: Hey Deepseek / Admin Abuse | `Y` / `U` | 2-button dock above the D-pad: DeepSeek prompt and admin class picker |

- The touch arrows support multiple simultaneous presses (e.g. accelerate + steer), and also work with a mouse.
- **Super Halt** is a two-input power brake: hold the brake **and** `S` (or the red stop-sign button) together. It cuts speed far harder than braking alone (with a tyre chirp, camera shake and a pulsing stop button). Holding the stop sign or `S` by itself does nothing; let go of either input and you are back to normal braking.
- **Pause** freezes the entire ride — your car, every rival, the signals, hazards, timers, camera and engine sound all stop exactly where they were. Press `P` or the HUD pause button during a countdown or a live ride; resume with the **Resume** button, `P`, or `Esc`. Driving keys are ignored while paused, and a paused countdown picks up from the same number.
- Hold **↑** during the countdown to launch the moment the lights hit **GO!**
- Steer right one lane too far from the rightmost lane and you drive clean off the cliff.

### How the race works

- **Countdown:** every round starts at 3 — 3, 2, 1, GO! Five bots and the player hold on the grid until GO.
- **Bots:** Blaze, Nova, Venom, Volt and Comet each have their own top speed, acceleration, braking, reaction time and lane-changing skill. They plan overtakes, avoid stopped traffic, brake for amber/red hazard signals (avalanche, flood or landslide depending on the map), queue at the line and race each other (and you) for position all the way up the mountain. A gentle pack-speed adjustment keeps the field competitive over long runs. Rivals are not perfect, though — now and then one zones out, holds its line and ploughs into a hazard.
- **Nearest bot bar:** top right. The text tells you how far the nearest bot is and whether it is ahead, behind or alongside, while the coloured dots on the bar plot all five rivals relative to you (up to ±55 m).
- **Place:** top left, updated live out of 6 cars.
- **Hazards started easy and ramp up with distance:**
  - **Rocks** — map-coloured boulders (snow-capped in the Alps, mossy in the tropics, sandstone in the desert) blocking a lane.
  - **Roadblocks** — striped barricades blocking a lane.
  - **Red-light / green-light hazard** — overhead gantries with a three-lamp signal, a map-specific sign and a lit stop line. **Green:** drive through. **Amber:** stop if you can, or commit and clear the line before red. **Red:** the hazard sweeps across the whole road; cross the red stop line and you are caught. The HUD chip at the top centre always shows the hazard's name, the next signal's colour and its distance. Lamps cycle independently for every gantry, so some approaches are clear and some force a stop. Each map has its own hazard:
    - **Alpine Pass — Avalanche:** the gantry reads **AVALANCHE**, the HUD chip says **Avalanche**, and snow-covered boulders tumble across the road. Crossing on red ends the ride as *“Caught by an avalanche — Buried.”*
    - **Tropic Coast — Flood:** the gantry reads **FLOOD**, the HUD chip says **Flood**, and a foaming wall of turquoise water surges across the road. Crossing on red ends the ride as *“Caught by a flood — Washed away.”*
    - **Dust Canyon — Landslide:** the gantry reads **LANDSLIDE**, the HUD chip says **Landslide**, and sandstone boulders crash across the road. Crossing on red ends the ride as *“Caught by a landslide — Buried.”*
- **Car-to-car contact:** trading paint with a rival — a side-swipe during a lane change or a rear-end bump — **slows both cars down but never ends your ride**. Your car and the rival lose a chunk of speed, the bump gives a light camera shake, a scuff sound and a **“Bumped! Both cars slowed.”** toast, and both cars get a short cooldown before another bump can slow them again. Bots bump each other the same way.
- **Rivals smashing hazards:** bots can hit rocks and roadblocks. When a rival does, the hazard **shatters into flying debris and is gone**, and the bot loses most of its speed and takes a moment to recover. Bots normally dodge hazards, but lower-skill rivals sometimes misjudge one, and a bump can also leave a rival with nowhere to go. Bots still obey red hazard signals (avalanche, flood or landslide) and never smash through those.
- **Losing:** for you, hitting any rock or roadblock, being caught by the map's red-light hazard (avalanche, flood or landslide), or falling off the cliff ends the ride (unless an unused **Revive** class catches you). The result card shows **how far you got (distance)**, **your finishing place out of 6**, the reason, your personal best, and cash earned. **Try Again** starts a fresh countdown.
- Obstacle rows start at one blocked lane roughly every 100 m and grow to up to three blocked lanes at much shorter gaps, while hazard gantries get closer together as you climb. The course never ends.

### Distance stages

Every ride is split into seven stages by distance. Each new stage is announced with a toast and its effect **stacks on top of the previous ones for the rest of that ride**; everything resets on **Try Again**.

| Stage | Starts at | Name | What happens |
| --- | --- | --- | --- |
| 1 | 0 m | **Open Road** | Normal map, car and class. |
| 2 | **2,500 m** | **Nightfall** | The 3D scene turns noticeably darker and grittier (dimmed, cooler lighting with a dark vignette) — slightly harder to read the road. |
| 3 | **5,000 m** | **Eternal Fog** | Dense fog closes in permanently: scene fog tightens to 14–118 m, the distant skyline/backdrop disappears and a thick haze veil covers the view. |
| 4 | **10,000 m** | **Color Inversion** | The whole 3D scene’s colors are inverted. The HUD, toasts and pause/preview overlays stay readable and are **not** inverted. |
| 5 | **15,000 m** | **Car Conversion** | Your car instantly converts into a **random car you own** (a different owned car if you have more than one). The model, engine sound and top speed switch to that car. |
| 6 | **20,000 m** | **Rusty Curse** | Instant downgrade: you are forced into the free **Rusty** (160 km/h, 2-cylinder sputter). |
| 7 | **25,000 m** | **Rookie Reset** | Your class is instantly swapped to **Rookie** for the rest of the ride: no star ability, no Limit Breaker bonus and no revives left. **Billy overrides this stage** — he keeps his class (and any Admin Abuse transformation / DeepSeek effects) instead of being swapped to Rookie. |

- Stages trigger the moment your distance reaches the mark (2,500 m, 5,000 m, and so on), no matter which map, car or class you started with.
- **9 Lives and stages:** Car Conversion turns the cat car into a random owned car (ending the 50% cat-car pace, while keeping any revives); Rusty Curse forces Rusty; Rookie Reset removes the rest of your lives. Starting a new ride with 9 Lives equipped gives you the cat car and all nine revives back. (**Billy** is the one exception to Rookie Reset — see the stages table and Billy section.)
- Garage unlock choices (equipped car and class) are **not** changed by in-run stages — only that ride is affected.

### Garage, cars, classes & cash

The retry screen is split into three tabs on its right-hand side (below the result on phones), sharing one **Bank** chip:

- **Choose Your Car** (opens first) — preview, buy and equip cars.
- **Classes** — buy and equip Rookie, Revive, Max Speed, Limit Breaker, 9 Lives, Time Master, Troll, The Singularity, Sid, Ahmet and Billy.
- **Maps** — preview, buy and equip the snow, tropical and desert courses.

Every ride earns cash at a fixed **money : metres ratio of 1 : 1** — **$1 for every completed metre** of distance (so 82 m earns $82, and 1,000 m earns $1,000; place bonuses are not added). Unlocks are permanent, and you can switch freely between owned items. Your cash, owned classes, equipped class, owned cars, equipped car, owned maps and equipped map are saved in `localStorage`. Whatever is equipped applies to your next ride (**Try Again**).

#### Rebirth

A **Rebirth** panel sits in the result column of the retry screen, under the cash earned. It stays locked until you have literally bought everything in the game **and** still have cash left over:

- **All 7 cars** owned (Rusty, Spark, Neon, Apex GT, Vortex RS, Phantom X, Billy Hyper)
- **All 11 classes** owned (Rookie, Revive, Max Speed, Limit Breaker, 9 Lives, Time Master, Troll, The Singularity, Sid, Ahmet, Billy)
- **All 3 maps** owned (Alpine Pass, Tropic Coast, Dust Canyon)
- **$100,000 cash** on hand *after* buying all of that (the ∞ Bank testing flag counts as meeting the cash requirement)

While locked, the panel shows your progress — e.g. `cars 1/7 · classes 1/11 · maps 1/3 · cash $0 / $100,000` — and updates live as you buy things. When every requirement is met the button turns purple, glows and becomes clickable.

Clicking **Rebirth** asks **“Reset everything?”** for confirmation:

- **Cancel**, `Esc` or clicking the dimmed backdrop backs out with nothing changed.
- **Rebirth — reset everything** wipes the whole profile back to a brand-new start: **$0 cash**, **every car, class and map removed** except the free starters (**Rusty**, **Rookie** and **Alpine Pass**), **personal best reset to 0**, and the infinite-money testing flag switched off. Your saved `localStorage` profile is rewritten to that starter state immediately.
- The retry card changes to **“Reborn.”** with a summary, the garage refreshes to show everything locked again, and **Try Again** starts a fresh ride as Rookie in the Rusty on Alpine Pass.
- Rebirth gives no extra currency or reward — it only resets you to the very beginning.

#### Choose Your Car

Rusty is free and ready from the very first ride. Every car above it is faster and looks and sounds meaner than the last:

| Car | Cost | Top speed | Look | Engine sound |
| --- | --- | --- | --- | --- |
| **Rusty** | Free | 160 km/h | Rust-textured starter with a roof rack, pale stripes and steel rims | Sputtering 2-cylinder |
| **Spark** | **$100** | 180 km/h | Zippy yellow hatchback with a lip spoiler | Buzzy 4-cylinder |
| **Neon** | **$300** | 200 km/h | Metallic teal coupe with magenta stripes, mirrors and lip spoiler | Raspy V6 |
| **Apex GT** | **$750** | 220 km/h | Deep metallic blue grand tourer with white stripes and a rear wing | Throaty V8 |
| **Vortex RS** | **$1,500** | 240 km/h | Low crimson widebody track car with gold rims, roof scoop and GT wing | Twin-turbo V6 |
| **Phantom X** | **$2,800** | 260 km/h | Satin-black stealth hyper-coupe with violet underglow, violet accents and a giant wing | Screaming V10 |
| **Billy Hyper** | **$5,000** | 285 km/h | Pearl-white and navy flagship hypercar with gold rims, cyan glow and nose canards | Hybrid V12 + EV whine |

- Tap a thumbnail in the seven-car strip to preview it in the feature card (name, description, top speed, engine sound and price). Tiles show **In use**, **Owned** or the price; the strip also supports `←` / `→` / `Home` / `End`.
- The action button changes with ownership: **Buy · $price** (deducts cash and equips it immediately), **Equip** (free for an owned car) or **Equipped** (disabled). If you are short on cash, the hint tells you exactly how much more you need and nothing is charged.
- **View 360°** opens a dedicated studio viewer overlay for the selected car on a rotating podium. It auto-spins, drag left/right (or use `←` / `→`) for a full 360° look, and **Auto-spin: on/off** pauses or resumes the turn. The same buy/equip action is available inside the viewer, and keyboard focus stays inside the dialog until it closes. Close with the **×** button, `Esc` or a click on the dimmed backdrop; focus returns to the button that opened it.
- Bots scale their speed, acceleration, braking and overtaking to the equipped car's **base** top speed, so buying a faster car keeps the field competitive.

#### Maps

| Map | Cost | What makes it different |
| --- | --- | --- |
| **Alpine Pass** | Free | The classic snow course: deep blue mountain sky, snow-capped peaks, pine slopes, snowy boulders, cloud banks drifting under the cliff and **Avalanche** signals (snow boulders). |
| **Tropic Coast** | **$1,000** | A bright cyan island sky and big sun over emerald jungle slopes and palms; turquoise sea shelves and a surf line sit far below the cliff, with volcanic islands on the horizon, a **TROPIC COAST** start banner, mossy rocks, warm dusty road shoulders and **Flood** signals (a wall of foaming turquoise water). |
| **Dust Canyon** | **$2,500** | A blazing orange sunset sky with a huge desert sun, terracotta canyon walls, flat-topped mesas, saguaro cacti and scrub, sandy shoulders, sandstone rocks, a **DUST CANYON** start banner, dusty canyon haze and **Landslide** signals (a cascade of sandstone boulders). |

- Tap a map thumbnail to preview it in the feature card (name, description, surface, price and state). Tiles show **In use**, **Owned** or the price, and the strip supports `←` / `→` / `Home` / `End` just like the car strip.
- The action button works exactly like cars: **Buy · $price** deducts cash and equips the map for your next ride, **Equip** switches to an owned map for free, and **Equipped** is disabled. If you are short on cash, the hint tells you how much more you need.
- Changing the equipped map rebuilds the course on **Try Again**: sky dome colours, fog and sun/hemisphere lighting, distant backdrop (peaks / islands / mesas), terrain and rock palette, flora (pines / palms / cacti), road texture, start banner, hazard rocks, the red-light hazard itself (avalanche boulders, flood wave or landslide) and its name on the gantry, HUD and result card, plus scenery chunks — all switch together. The countdown banner shows the map name.
- Maps work with every car and class; bots, obstacles, payouts and controls are identical on all three.

#### Classes

| Class | Cost | Model / icon | Ability |
| --- | --- | --- | --- |
| **Rookie** | Free | Steering wheel | The default free class — **no abilities**. |
| **Revive** | **$3,000** | Ghost | Once per ride, the first loss doesn't end the run: you respawn 50 m before where you crashed, stationary in a lane that is clear of obstacles (and stepped back from any hazard gantry zone — avalanche, flood or landslide). You get 1.6 s of ghostly spawn protection, then the retry screen only appears on your next loss. |
| **Max Speed** | **$7,500** | F1 driver | Press **B** or tap the ★ button to jump straight to the equipped car's top speed (max speed in under a second). 10-second cooldown shown on the button. |
| **Limit Breaker** | **$12,000** | Broken speed-limit bar | Same **B** / ★ instant max-speed boost with a 10-second cooldown, plus **+100 km/h** to the equipped car's speed limit. For example, Rusty goes from 160 to 260 km/h and Billy Hyper from 285 to 385 km/h. The speed card shows a broken-limit row while this class is equipped. |
| **9 Lives** | **$20,000** | Cat face / cat car | You drive a special **cat car** (ears, whiskers, tail, tabby stripes, Purring V12 engine) whose top speed is **50% faster than your best owned car** — e.g. 240 km/h with only Rusty owned, 330 km/h with Apex GT, 428 km/h with Billy Hyper. You also get **9 revives** per ride: each loss respawns you 50 m back in a clear lane with 1.6 s of spawn protection, and the run only ends after the ninth revive is spent. The speed card shows a cat icon with lives remaining. |
| **Time Master** | **$30,000** | Clock face / 4 ability buttons | Four time-bending abilities driven by `T`, `W`, `B` and `H` (or the four buttons in the dock above the D-pad): **Slow Time** (clock), **Warp** (portal), **Save Spot** (bubble) and a once-per-ride **Black Hole**. He drives whichever garage car you have equipped. See below for details. |
| **Troll** | **$100,000** | Grinning troll face / 3 ability buttons | A prankster with three abilities driven by `E`, `Q` and `R` (or the three buttons in the dock above the D-pad): **Prank Swap** (rivals knocked back 100 m while you jump 1000 m ahead), **Prank Portal** (mark a spot, then yank every rival back to it) and a **three-step charged move** that ends in a glowing rainbow button. He drives whichever garage car you have equipped. See below for details. |
| **The Singularity** | **$250,000** | Purple-black vortex / boost bar + 2 buttons | A cosmic predator with two passives and two actives: **Event Horizon Aura** shreds hazards within 20 m into dark matter that fills a new **boost bar** (a full bar fires a Singularity Surge), **Void Bridge** spawns a solid dark-energy bridge whenever you drive off the cliff, **Gravity Whip** (`G`) steals half the speed of every rival in range and flings them off the cliff, and **Apocalypse Warp** (`X`) jumps 300 m ahead and leaves a giant wormhole that swallows every rival who follows. Drives your equipped garage car. See below for details. |
| **Sid** | **$400,000** | Smug purple-capped face / 3 ability buttons | A certified menace with three abilities driven by `Z`, `L` and `I` (or the three buttons in the dock above the D-pad): **Haha EZ U Suck** taunts and stuns rivals you have passed for 10 seconds, **Lock In Music** has a **1% chance per click** to lock in and buff his other two abilities for the rest of the ride, and **I'm Not Ur Friend** teleports to a random rival to spam obstacles at them for 15 seconds (or, while locked in, ram them off the cliff — once per ride). His passive **Bro I Suck** activates when he is revived: **+100% speed** and he cannot fall off the edge. He also gets one revive. Drives your equipped garage car. See below for details. |
| **Billy** | **$1,000,000,000,000** | Crowned sunglasses face / 2 ability buttons | The trillion-dollar owner class: **Hey Deepseek** (`Y`) opens a prompt where whatever you type happens — e.g. **autopilot infinite** gives infinite autopilot, **nerd** grants nerd abilities, **god mode**, **warp 5000**, **slow time**, **money 1000000** and more — and **Admin Abuse** (`U`) lets you pick **any class** from a dedicated picker and become it for **1 minute** before turning back to Admin Abuse. While transformed, once-per-ride ultimates get a **10 second cooldown** instead of one use. Drives your equipped garage car. See below for details. |
| **Ahmet** | **$600,000** | Smiling headset-and-crown face / 3 ability buttons | A gaming prodigy with three abilities driven by `V`, `C` and `N` (or the three buttons in the dock above the D-pad): **I am goated at gaming** warps 500 m up to **50 times** (the first 10 warps have no cooldown), **The Ahmet Curse** is a 30-second flow state with **+200% speed and infinite lives** where respawns only cost 100 km/h of momentum, and **You're a Nerd** hands over to an autopilot for 20 seconds that dodges hazards, stops at red lights and cannot fall off the edge. Drives your equipped garage car. See below for details. |

- Class abilities apply to whichever car you drive: Max Speed reaches the car's own top speed, and Limit Breaker adds **+100 km/h** on top of it. 9 Lives replaces your car with the cat car for the ride. Bots scale to whichever base top speed you are running (including the cat car's boosted pace).
- Revive's single charge and 9 Lives' nine charges are per run and refresh on Try Again. Bots keep racing while you're falling, so a revive costs you track position.
- The Limit Breaker price wasn't specified in the request; it's set to **$12,000** (continuing the $3,000 → $7,500 → $12,000 pattern). The **9 Lives** price also wasn't specified and is set to **$20,000** as the top-tier class. **Troll** ($100,000), **The Singularity** ($250,000), **Sid** ($400,000) and **Ahmet** ($600,000) also had no price given and were set to sit at the top of the shop. **Billy**'s $1,000,000,000,000 (one trillion) price was specified by the request. All are single entries in `CLASS_DEFS` in `riding.js` if you want to change them.
- The star ability button lives in the empty top-left corner of the touch D-pad. It shows a countdown ring and number while cooling down, and a small **B** key hint on desktop. The **Classes** / **Choose Your Car** / **Maps** tabs also respond to `←` / `→` / `Home` / `End` when focused.

#### Time Master abilities

Buy and equip **Time Master** in the Classes tab ($30,000 — price chosen to sit above 9 Lives). He drives your equipped garage car and replaces the single star button with a 2 × 2 dock of ability buttons (clock **T**, warp **W**, bubble **B**, black hole **H**) floating directly above the D-pad, each with a live countdown/cooldown and state glow.

| Ability | Key / button | What it does | Cooldown / uses |
| --- | --- | --- | --- |
| **Slow Time** | `T` / clock button | Slows the whole world to **35% speed for 4.5 seconds** — rivals, green/amber/red signal timers and the sweeping avalanche/flood/landslide animation all crawl — while **you keep moving at full speed**. A blue time-warp veil tints the screen. | 12 s cooldown from activation |
| **Warp** | `W` / warp button | Teleports you **100 metres ahead** and makes you **intangible for 1.3 s** so nothing can hit you (no obstacle, signal or rival collisions). Any hazard sitting exactly at the landing spot is shattered on arrival. A bright warp flash and ghostly blink show the jump. | 8 s cooldown |
| **Save Spot** | `B` / bubble button | First press drops a glowing cyan **time bubble** at your current spot. Press it again (or during a cliff fall or within the crash window before the retry screen) to **snap straight back to that bubble**, safe from whatever danger you were in — a cliff fall is cancelled or the crash is undone, your speed resets and you get 1.4 s of protection. Also usable proactively to jump back. | 6 s recharge after a recall |
| **Black Hole** | `H` / black-hole button | Opens a roaming black hole ahead of you for **10 seconds** that sucks **all five rivals** into its spiral: they disappear from the race, cannot collide with you or smash hazards, and you hold 1st place while it is open. When it collapses, every rival is spat back out behind you, spread across the lanes and back up to speed. | **Once per ride** (button shows × when spent; refreshes on Try Again) |

- While paused, the black hole/time effects freeze too; Try Again clears every Time Master effect and restores all cooldowns and the once-per-ride black hole.
- **Time Master and stages:** Slow Time stacks with stage visuals (the stage fog/inversion stay in effect); if the **Rookie Reset** stage (25,000 m) swaps him to Rookie, any active Slow Time/black hole is cancelled, trapped rivals are released, and the ability dock disappears for the rest of that ride.
- Other classes ignore `T`, `W` and `H`; `B` still triggers Max Speed / Limit Breaker for those classes. For Time Master, `B` is Save Spot instead.

#### Troll abilities

Buy and equip **Troll** in the Classes tab for **$100,000**. Like Time Master, he drives your equipped garage car and replaces the single star button with a 3-button dock above the D-pad (swap **E**, portal **Q**, charge **R**) with key badges, cooldown clocks, an armed glow and charge pips.

| Ability | Key / button | What it does | Cooldown / uses |
| --- | --- | --- | --- |
| **Prank Swap** | `E` / orange swap button | Knocks **every rival 100 m backwards** and teleports you **1000 m ahead** in the same instant. Any hazard at your landing spot is shattered, you get 1.2 s of protection and a warp flash. Can jump straight across stage thresholds. | 8 s cooldown |
| **Prank Portal** | `Q` / green-purple portal button | First press drops a glowing lime/purple **portal marker** at your current spot (the button glows armed). Press it again anywhere ahead: **every rival is yanked back to the portal marker** (spread across the lanes, rolling slowly), while you **end up right back where you were** with a 1 s shield. | 6 s recharge after triggering |
| **Troll Charge** | `R` / purple charge button with 3 pips | A three-step charged move. Each press advances one step and triggers that step’s effect plus a charge pip:<br>**1/3 — Obstacles:** spawns a fresh obstacle 7–9 m in front of every rival (alternating roadblocks and rocks; never on top of the player).<br>**2/3 — Stop:** all rivals are completely **stopped for 10 seconds**.<br>**3/3 — 50 km/h cap:** all rivals’ max speed is capped at **50 km/h for 15 seconds**, and the charge button **glows rainbow** with a live countdown and all three pips lit. | Steps 1 and 2 can be chained freely. Once at 3/3 the button stays rainbow and locked for the 15 s; when the cap ends the rainbow fades and the charge resets to 0/3. |

- Slow effects and freeze/cap timers run on real time, pause freezes them, and **Try Again** resets every Troll cooldown, portal, pip and timer.
- **Troll and stages:** if **Rookie Reset** (25,000 m) swaps Troll to Rookie, any set portal is removed, charge resets to 0/3, any rivals still stopped are released immediately and the Troll dock disappears for the rest of the ride. Prank Swap and the portal can leap across distance stages normally.
- Other classes ignore `E`, `Q` and `R`; Time Master keeps `T/W/B/H` and Max Speed / Limit Breaker keep `B`.

#### The Singularity abilities

Buy and equip **The Singularity** in the Classes tab for **$250,000** (price chosen to sit above Troll). It drives your equipped garage car and adds a **BOOST** bar to the speed card plus a 2-button dock above the D-pad (whip **G**, wormhole **X**).

| Ability | Type / input | What it does |
| --- | --- | --- |
| **Event Horizon Aura** | Passive | A swirling purple-black gravity field permanently surrounds your car (visible on the grid and throughout the ride). Every boulder, roadblock or spawned trap whose distance from your car is **20 m or less is instantly shredded** into purple-black dark matter before it can hit you — even hazards in other lanes. Each shredded hazard adds **34%** to your **boost bar**. When the bar hits **100%**, it empties and fires a **Singularity Surge**: **35% higher top speed** and stronger acceleration for **3.5 seconds**, with purple flames and a violet veil (the bar shows `SURGE` + countdown while active). |
| **Void Bridge** | Passive | Steer right off the edge of the road (from lane 6 into lane 7) and a solid **bridge of dark energy** automatically spawns beneath your tires: a glowing purple deck with cyan rails that follows the road out over the cliff. You can drive across lanes 7, 8 and 9 (up to 24 m right of the road centre) at full speed, **skipping rocks, roadblocks, rival traffic and red/green avalanche/flood/landslide gantries** entirely; steering right at lane 9 simply stops at the bridge edge instead of falling. Steer back left to lane 6 and the bridge retracts. |
| **Gravity Whip** | Active — `G` or whip button | Pulls **every rival within 250 m** (all five rivals in the game — the arcade has 5 bots, not 7) violently toward your rear bumper, **steals 50% of each one’s current speed** and adds the total to your own speed (temporarily allowing up to 35% over your normal top speed via a 2.4 s surge), then **flings them sideways off the cliff** in a tumbling arc. Flung rivals are out of the race for about 5 seconds, then rejoin on the road behind you, spread across lanes and rolling slowly. If nobody is in range the move still goes on cooldown and says so. **14 s cooldown**. |
| **Apocalypse Warp** | Ultimate — `X` or wormhole button, **once per ride** | Tears open a wormhole and teleports you **300 m forward** down the track (shattering any hazards at the landing point, with 1.3 s of protection and a bright warp flash), leaving a **massive stationary black hole** just ahead of where you were. Any rival that enters the hole’s pull zone (about 12 m behind to 16 m ahead of it) is **swallowed** — spiralling in, shrinking and never coming back. Rivals further behind drive into it as they try to follow and are swallowed too. The wormhole stays for the rest of the ride; the button shows **×** once spent. |

- **Boost bar details:** the bar lives inside the speed card and shows `BOOST 0%` → `100%`; hazards add 34% each, so three hazards normally fill it (any extra shredded in the same instant start the next bar). Gravity Whip does not add to the bar; its 2.4 s surge is shown the same way as a full-bar surge.
- **Stages & cleanup:** **Try Again** clears the boost bar, surge, whip cooldown, wormhole, swallowed rivals and bridge. If **Rookie Reset** (25,000 m) swaps The Singularity to Rookie, the aura and bridge vanish, any wormhole is removed, swallowed/flung rivals are returned behind you, and if you were out on the bridge lanes you are pulled safely back to lane 5.
- Trees are non-colliding scenery on the mountainside in this game, so the aura shreds every actual hazard (boulders, roadblocks and any obstacles spawned by Troll) — there are no tree obstacles to destroy.
- Other classes ignore `G` and `X` and do not see The Singularity's dock or boost bar.

#### Sid abilities

Buy and equip **Sid** in the Classes tab for **$400,000** (price chosen to sit above The Singularity). He drives your equipped garage car and replaces the single star button with a 3-button dock above the D-pad (taunt **Z**, lock-in **L**, friend **I**) with key badges, cooldown clocks and glow states.

| Ability | Type / input | What it does |
| --- | --- | --- |
| **Haha EZ U Suck** | Active — `Z` / taunt button | Taunts and **stuns every rival you have recently passed** — rivals behind you within **200 m** — for **10 seconds**. Stunned rivals stop dead, stay frozen in place, cannot steer or smash hazards, and count as out of the way while stunned. The button glows while at least one passed rival is in reach; pressing it with nobody to taunt does not waste the cooldown. **12 s cooldown.** **Locked in:** no pass is needed — it stuns **every rival on the track** (even those ahead of you) for 10 seconds. |
| **Lock In Music** | Active — `L` / lock-in button | Every press (keyboard or tap) has a **1% chance** (`Math.random() < 0.01`) to **LOCK IN** for the rest of the ride. Failed attempts play a dull thud and show the attempt number; there is no cooldown, so keep clicking. Once locked in, a gold shimmer veil covers the screen, a looping synth melody plays, the lock button turns gold and the other two abilities upgrade: **Haha EZ U Suck** no longer needs a pass, and **I'm Not Ur Friend** becomes **Lock-In Ram**. |
| **I'm Not Ur Friend** | Active — `I` / friend button | Normal: teleports you right beside a **random rival**, spawns a rock or striped roadblock in front of them every **0.5 s for 15 seconds straight** (about 30 obstacles, alternating rocks and roadblocks), then teleports you **back to exactly where you were**, same spot and lane, with a short shield. You are shielded for 1.2 s on arrival too. **18 s cooldown** from activation. **Locked in — Lock-In Ram:** teleports to a random rival, **rams them off the cliff edge and removes them from the ride for good** (they do not respawn). The 15-second sabotage version is replaced while locked in, and Lock-In Ram can only be used **once per ride** (button shows ×). |
| **Bro I Suck** | Passive — activates on revive | Sid has **one built-in revive** (shown as *Sid · revive ready* in the speed card). The first loss in a ride — hazard, red signal, or driving off the cliff — revives him 50 m back with normal spawn protection, and **Bro I Suck** switches on for the rest of the ride: **+100% top speed** (2× the car’s base top speed) with stronger acceleration, and he **cannot fall off the edge** — steering right at lane 6 simply stops at the road edge. There is no Lock In Music variation of Bro I Suck; the passive is always the same. The speed card shows *Bro I Suck · +100% speed* while active. |

- **Trying again & stages:** **Try Again** clears the lock-in, the attempt counter, both cooldowns, any active sabotage, all stuns, the once-per-ride Lock-In Ram, and Bro I Suck, and refreshes Sid's revive. If **Rookie Reset** (25,000 m) swaps Sid to Rookie, the dock and Sid row disappear, active sabotage ends, rammed rivals are returned behind you, stuns are released and Bro I Suck is cleared.
- **Notes / assumptions:** Sid’s price ($400,000) and keys (`Z` / `L` / `I`) were not specified. The game has **5 rivals**, so "every rival" means all five; and because the Lock-In Ram removes a rival for good, a ride can end with fewer than five rivals on the road.
- Other classes ignore `Z`, `L` and `I` and do not see Sid's dock.

#### Ahmet abilities

Buy and equip **Ahmet** in the Classes tab for **$600,000** (price chosen to sit above Sid). He drives your equipped garage car and replaces the single star button with a 3-button dock above the D-pad (warp **V**, curse **C**, nerd **N**) with key badges, live clocks, a warp counter badge and glow states.

| Ability | Type / input | What it does |
| --- | --- | --- |
| **I am goated at gaming** | Active — `V` / warp button | Warps you **500 metres forward** per press, up to **50 warps per ride** (the button badge counts down from 50). The **first 10 warps have no cooldown at all** — you can chain them as fast as you can press. Starting with warp **11**, each warp puts the button on a **6 s cooldown** (shown as a countdown; pressing during cooldown does nothing). Any hazard sitting at the landing point is shattered and you get 1.1 s of protection. |
| **The Ahmet Curse** | Active — `C` / curse button | Enters a **30 second flow state**: Ahmet goes **200% faster** (3× his car's top speed, with stronger acceleration) and has **infinite lives** — hazard crashes, red-signal crashes and cliff falls all respawn him 50 m back in a clear lane without consuming anything, for as long as the flow state lasts. **Respawn momentum:** when he respawns during the curse his momentum speed is reduced by **only 100 km/h** instead of resetting to zero (e.g. crashing at 250 km/h respawns him at 150 km/h; below 100 km/h he respawns stationary), with the usual 1.6 s spawn shield. Outside the curse Ahmet has no ordinary revives. **45 s cooldown** from activation (so 15 s once the 30 s flow ends). |
| **You're a Nerd** | Active — `N` / nerd button | Ahmet gains **infinite knowledge for 20 seconds**: an **autopilot** takes over the throttle, brake and steering. Like a perfect bot, it reads the road up to the horizon, changes lanes to **dodge every rock and roadblock** (it also avoids running into slower rivals), and **stops right at the stop line for red lights** (it also slows for amber when there is room, and uses the green timer to avoid arriving on red). While active, manual steering and throttle are ignored, **he cannot fall off the edge**, and if he is stopped at a red light he sets off again automatically when it turns green. **30 s cooldown** from activation (10 s after it ends). |

- **Stacking:** the three abilities are independent — you can chain warps, turn on The Ahmet Curse and You're a Nerd in the same ride (the autopilot's stopping maths scales with the curse's higher speed and braking power).
- **Warps and distance stages:** 50 warps × 500 m is exactly 25,000 m, so if you warp all the way without driving you will land on the **Rookie Reset** stage (25,000 m) on warp #50, which swaps Ahmet to Rookie for the rest of that ride — the same stage rule as every other class (except Billy, who overrides it). Driving forward between warps means the stage arrives a little earlier.
- **Trying again & stages:** **Try Again** restores all 50 warps, clears cooldowns and ends any active curse or autopilot. **Rookie Reset** at 25,000 m removes the Ahmet dock and speed row, ends the curse (losing the 3× speed and infinite lives), turns the autopilot off and resets his ability state.
- **Notes / assumptions:** Ahmet's price ($600,000), keys (`V` / `C` / `N`) and the two cooldowns (6 s per warp after the 10 free warps; 45 s for the curse, 30 s for You're a Nerd) were not specified and were chosen to fit the other classes. "200% faster" is implemented as +200% (3× top speed), matching Sid's "+100%" = 2×.
- Other classes ignore `V`, `C` and `N` and do not see Ahmet's dock.

#### Billy abilities

Buy and equip **Billy** in the Classes tab for **$1,000,000,000,000** (one trillion dollars — use the Bank chip or `?infinite=1` to try him without grinding). He drives your equipped garage car and replaces the star button with a 2-button dock above the D-pad: **Hey Deepseek** (`Y`) and **Admin Abuse** (`U`).

##### Hey Deepseek (`Y` or the chat-bubble button)

Opens a DeepSeek prompt card and **freezes the ride** while you type. Type a command (or tap one of the example chips), then press **Enter** / **Make it happen**. **Esc** or the × closes the prompt without changing anything. Commands ignore capitals, extra spaces, punctuation and commas in numbers, and accept `k` / `m` / `b` / `t` suffixes (`money 2k`, `warp 5k`). Unknown text keeps the prompt open with a hint and does nothing.

| What you type | What happens |
| --- | --- |
| `autopilot infinite`, `auto pilot infinite`, `infinite autopilot`, `infinite nerd`, `infinite knowledge` | **Infinite autopilot** for the rest of the ride: the same self-driving brain as Ahmet's *You're a Nerd* — it accelerates, changes lanes to dodge rocks and roadblocks, avoids slower rivals, **stops at the stop line for red lights** (cautious with amber, uses the green timer), sets off on green, ignores manual steering/throttle, and **cannot fall off the edge**. The speed card shows `DeepSeek autopilot · ∞`. |
| `nerd`, `autopilot`, `auto pilot`, `nerd 30`, `autopilot 45` | **Nerd abilities** for **20 seconds** by default (or the number of seconds you type, up to 600): the same autopilot described above, plus `DeepSeek autopilot · 19s` countdown in the speed card. `autopilot off` / `stop autopilot` / `nerd off` cancels it. |
| `god mode`, `invincible`, `invulnerable`, `immortal`, `infinite lives`, `cannot die` | **God mode** for the rest of the ride: crashes into hazards, red lights and the cliff are all ignored, and steering right at the last lane can no longer drop you off. `god mode off` turns it back off. |
| `warp 5000`, `teleport 2000`, `jump 250`, `skip 1000`, or a bare number like `123` | Warps that many **metres forward** (default **500 m** if you just type `warp`), shatters hazards at the landing spot, gives 1 s of protection and can cross distance stages. |
| `money 1000000`, `cash 2k`, `add $500` | Adds that much cash to your bank (default **$1,000,000**), saved immediately. `infinite money` switches on the ∞ Bank testing flag. |
| `slow time`, `slow motion`, `bullet time`, `slow down` | Slows the whole world to 35% for **4.5 seconds** while you keep full speed. |
| `freeze`, `freeze rivals`, `stop bots` | Freezes every rival in place for **10 seconds**. |
| `remove rivals`, `kill bots`, `ban rivals`, `begone` | Flings **all rivals** off the cliff and removes them from the ride (they stay gone until Try Again). |
| `clear obstacles`, `clear road`, `remove hazards` | Shatters every rock and roadblock currently on the road. |
| `extra life`, `revive`, `heal` | Grants **+1 revive** (stacks; uses the normal revive system and stacks on top of any class lives). |
| `reset cooldowns`, `refresh cooldowns`, `no cooldown` | Resets every ability cooldown to zero. |
| `boost`, `nitro`, `speed`, `max speed`, `turbo` | Instantly sets you to your current top speed with a boost flash. |
| `become time master`, `be the singularity`, `become ahmet`, `become sid`, `become troll`, `become 9 lives`, `become revive`, `become max speed`, `become limit breaker`, `become rookie`, `class troll` (or just the class name: `time master`, `troll`, `the singularity`, `sid`, `ahmet`, `9 lives`, `limit breaker`, `rookie`) | Starts a 60-second **Admin Abuse** transformation into that class (see below) straight from the prompt. |
| `nothing`, `do nothing`, `cancel` | Does nothing (as requested). |

- While the DeepSeek prompt is open the world, timer, rivals, gates and engine audio freeze exactly like Pause. The animation behind it keeps rendering.
- An active **Admin Abuse** transformation hides the Billy dock (you are that class for the minute), so `Y` and `U` only work while Billy is himself.

##### Admin Abuse (`U` or the crown button)

Opens a dedicated **Admin Abuse class picker** — a separate modal from the garage Classes tab — showing **every class except Billy** (Rookie, Revive, Max Speed, Limit Breaker, 9 Lives, Time Master, Troll, The Singularity, Sid, Ahmet) with its icon, name, tag and description. The three classes with once-per-ride ultimates (Time Master, The Singularity and Sid) are highlighted in gold and labelled **Ultimate · 10 s CD**.

- Pick any card and Billy **becomes that class for 60 seconds**: you get its full kit, its dock/buttons/keys, its HUD, its speed or car (9 Lives swaps to the cat car and gives 9 revives; Revive and Sid bring their revive; Max Speed / Limit Breaker bring the ★ `B` ability; Ahmet brings 50 warps, the curse and nerd; Singularity brings the aura, Void Bridge, Gravity Whip and Apocalypse Warp; Troll and Time Master bring their full docks; Rookie gives plain driving). The Admin Abuse picker closes and the ride resumes.
- **10 second ultimates:** while transformed, each once-per-ride ultimate becomes reusable on a **10 second cooldown** instead of once per ride:
  - **Time Master — Black Hole:** cast, wait for the 10 s black hole/cooldown, cast again; the button shows the cooldown instead of ×.
  - **The Singularity — Apocalypse Warp:** warp 300 m, wait 10 s, warp again (each warp leaves its own giant wormhole at its origin); the button counts down from 10 instead of showing ×.
  - **Sid — Lock-In Ram:** while locked in, ram a rival off the cliff, wait 10 s, ram another; the button shows a countdown instead of ×.
  - Normal classes played from the garage keep their original once-per-ride ultimates — only Admin Abuse transforms them.
- After **60 seconds** the transformation ends: the ride returns to Billy, the borrowed class's active effects are cleaned up (black holes collapse, wormholes close and swallowed rivals are released, Sid's rammed rivals are returned, catapulted/sabotage states end, portals/stop effects clear), any borrowed cat car swaps back to your equipped car, and any DeepSeek-granted revives are restored. The toast says **“Admin Abuse ended — Billy is back!”** and Admin Abuse is **ready again immediately** (no cooldown).
- **DeepSeek effects survive the transformation:** infinite/finite autopilot, god mode and extra revives keep running while transformed (except god mode/cliff immunity still applies), and rivals deleted with `remove rivals` stay gone.
- **Rookie Reset override:** **Stage 7 · Rookie Reset** (25,000 m) cannot touch Billy. Because the trillion-dollar admin outranks the reset, he stays **Billy** — keeping his dock, DeepSeek autopilot/god mode/extra revives and Billy kit — instead of being swapped to Rookie. That also applies while an **Admin Abuse** transformation (or a DeepSeek `become …` command) is active: the borrowed class keeps running for the rest of its minute and then returns to Billy as normal. A toast announces *“Stage 7 · Rookie Reset — Billy overrides it! Still Billy.”* (or *“… Still Time Master for now.”* while transformed). Every other class is still swapped to Rookie as usual. **Rusty Curse** (Stage 6, 20,000 m) still applies normally.
- **Trying again & stages:** **Try Again** clears autopilot, god mode, revives, Admin Abuse state and restores 50 warps etc. **Rookie Reset** does not affect Billy (see above).


- **Notes / assumptions:** Billy's price was specified ($1,000,000,000,000); the keys (`Y` / `U`), the 60 s Admin Abuse duration, the 10 s ultimate cooldown and the list of DeepSeek commands were not. "Whatever he types happens" is implemented as a broad keyword command parser (autopilot/nerd, god mode, warps, money, slow time, freeze, remove rivals, clear hazards, revives, cooldown reset, boost, class transformations) with a helpful fallback for unrecognised text. During the 1-minute transformation the whole class/dock becomes the chosen class, so Hey Deepseek is unavailable until Billy returns.
- Other classes ignore `Y` and `U` and do not see Billy's dock.

### Testing: infinite money & stage jumps

- **Infinite money:** click the **Bank** chip in the retry garage header (it toggles a persisted testing flag; when on, the Bank shows **∞** with a small **TEST** badge and every car, class and map — including the $100,000 Troll, $250,000 The Singularity, $400,000 Sid, $600,000 Ahmet and $1,000,000,000,000 Billy — is free to buy; your stored cash value isn't changed). Click it again to turn it off. You can also open the game with `?infinite=1` (and `?infinite=0` to force it off), or set `localStorage['billy-games-endless-riding-infinite'] = '1'`.
- **Stage jumps (developer helper):** `window.EndlessRidingGame.debugSetDistance(2500)` moves the live ride to a distance so you can jump straight to a stage without driving there.

### Presentation & sound

- Seven distinct low-poly "Billy Games" cars built from Three.js geometry, with progressive upgrades: rust texture, roof rack, lip spoiler, stripes, mirrors, rear wings, gold rims, roof scoop, widebody kits, glowing underlight/accent strips, nose canards, exhaust flames and real-time shadows.
- Each car has its own synthesised engine in Web Audio (no audio files): four detuned oscillator slots through a soft-clipping shaper plus a filtered noise bed (exhaust rumble, intake hiss, turbo whistle or EV whine), with per-car idle/throttle pitch, filter and gain curves, sputter modulation for Rusty, simulated gear changes and throttle response.
- Garage previews are rendered from the actual 3D cars (offscreen Three.js thumbnails), and the **View 360°** viewer uses its own lit studio scene with a podium, accent ring, soft shadows and touch/mouse drag rotation.
- **9 Lives cat car:** the same low-poly car builder with an added cat kit — orange tabby paint and roof stripes, triangular ears with pink inners, cream whiskers, a pink nose, a curling question-mark tail with a dark tip, cream rims and a warm underglow — plus its own synthesized Purring V12 engine.
- Three complete map themes sharing one procedural engine: a custom shader sky dome, sun bloom, distant skyline, terrain palette, local flora, road surface and hazard colours all come from the active map palette. Scenery chunks recycle forever, and the tropical sea is built into each chunk below the cliff.
- Red-light hazard barriers are merged, vertex-coloured 3D meshes that sweep across the road when the light turns red: snow-covered boulders on Alpine Pass, sandstone boulder piles on Dust Canyon, and a white-foamed turquoise flood wave built from surging swells and crests on Tropic Coast.
- Hand-drawn SVG class models: a ghost for Revive, a helmeted F1 driver for Max Speed, a lightning-snapped limit bar for Limit Breaker, a ginger cat face for 9 Lives, a golden clock face for Time Master, a grinning green troll face for Troll, a glowing purple-black vortex for The Singularity, a smug purple-capped Sid face for Sid, a headset-and-crown gaming face for Ahmet, a crowned sunglasses face for Billy, and a steering wheel for the free Rookie class.
- **Stage effects:** Nightfall dims the 3D canvas with a brightness/saturation/contrast filter and dark vignette; Eternal Fog tightens Three.js fog, hides the distant backdrop and adds a haze veil; Color Inversion flips the canvas with `invert(1)` while the HUD stays untouched. Stage 5–7 swap the live car model, engine sound and class HUD mid-ride; each stage triggers a chime and a toast with a lightning-bolt icon.
- **Time Master effects:** a pulsing cyan 3-D time bubble left at the save spot; a roaming black hole (dark sphere, rotating purple/cyan accretion rings and halo) with rivals spiralling in and shrinking; blue/violet time-slow, warp-flash and black-hole veils; four glowing dock buttons with live clocks/cooldowns and key badges.
- **Troll effects:** a lime-and-purple rotating portal ring, light beam and ground glow left at the marker; rocks and striped roadblocks popping in ahead of rivals; 3 charge pips; and a spinning conic-gradient **rainbow** charge button with live countdown while the 50 km/h cap is active.
- **The Singularity effects:** an orbiting aura of purple and cyan rings, glowing swirl plane and dark tetrahedron shards around the car; a modular 26-segment dark-energy Void Bridge with glowing rails and lane stripes; tilting rivals flung off the cliff; a giant wormhole (dark sphere with three huge accretion rings and halo) left behind by Apocalypse Warp; rivals spiralling into it and shrinking; a violet surge veil; and a boost bar with animated fill inside the speed card.
- **Sid effects:** a 3-button dock with a gold *armed* glow on the taunt button when a passed rival is in reach, a hot pink glow while sabotaging and a gold locked-in lock button; a gold-and-pink lock-in veil; teleport/warp flashes on arrival and return; obstacles popping in ahead of the sabotaged rival; and rivals flung sideways off the cliff by Lock-In Ram.
- **Ahmet effects:** a 3-button dock with a live warps-left badge, a pulsing orange curse button, an active green big-brain button and a warp-flash on every 500 m jump; a warm orange vignette while The Ahmet Curse is active and a teal-green knowledge veil while You're a Nerd is active.
- **Billy effects:** a 2-button dock (blue chat-bubble DeepSeek button, gold crown Admin Abuse button) with active glows; a frosted-glass DeepSeek prompt dialog with quick-command chips and a scrollable 10-class Admin Abuse picker with gold ultimate badges; a cool blue-violet veil during DeepSeek autopilot and a gold veil during god mode; and a full class swap with the chosen class's own visuals while Admin Abuse is active.
- Pause overlay: a blurred backdrop card with **Paused**, a **Resume** button and a `P / Esc` hint; the HUD pause button shows a play icon while paused.
- In-race feedback: a ghost toast and ghost-speed-card row for Revive, a pulsing star button with cooldown ring for the speed classes, boosted exhaust flames and camera pull-back on activation, and a live "Limit broken" readout. Car bumps show a warning toast, camera shake and a scuff sound; rivals smashing a hazard throw coloured debris; Super Halt makes the stop button pulse, shakes the camera slightly and plays a skid chirp.
- Countdown beeps, impact crunches, a cliff-fall whoosh, revive chimes, boost sweeps, car-bump scuffs, hazard-shatter crunches, distinct avalanche, flood and landslide crash rumbles, the Super Halt tyre chirp, Time Master's slow-motion sweep, warp chirp, time-bubble chimes and a deep black-hole rumble, plus Troll's prank-swap zap, portal drop/yank tones and rising charge arpeggios, plus The Singularity's void-bridge hum, gravity-whip down-sweep, surge chime and deep apocalypse wormhole rumble, plus Sid's taunt blips, lock-in fail thuds, locked-in jingle and looping melody, teleport sweeps and Lock-In Ram crunch, plus Ahmet's warp sweep, curse ignition sweep and rising big-brain chimes, and Billy's DeepSeek command warble, god-mode shimmer and Admin Abuse transformation stinger are also synthesised. Audio starts on your first interaction and can be muted with the speaker button in the HUD.
- Reduced-motion preference is respected (no countdown pop animation, no exhaust flicker, no star pulse, no Super Halt pulse, softer transitions, and the 360° viewer starts with auto-spin off).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Arcade shell, navigation, both game views |
| `styles.css` | Five Dots and shared arcade styles |
| `riding.css` | Endless Riding HUD, controls, countdown, retry garage and 360° viewer |
| `game.js` | Five Dots (Three.js) |
| `riding.js` | Endless Riding (Three.js scene, cars, simulation, bots, audio, garage and viewer) |
| `riding.css` | Endless Riding styles |
| `billyball.js` | Billy Ball (Three.js arena, fighters, thrower, ball physics, bots, audio) |
| `billyball.css` | Billy Ball HUD, overlays and responsive styles |
| `nav.js` | Tab switching, deep links, pausing the inactive game |
| `server.mjs` | Tiny zero-dependency static file server |
| `vendor/three/` | Vendored Three.js runtime files for GitHub Pages |
