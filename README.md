# 🎣 SUNREEL — Reef Fishing Championship

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Ktktkte/best-fishing-game-v2-20261214/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Ktktkte/best-fishing-game-v2-20261214/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A bright, big, high-contrast tropical reef fishing game in vanilla JS + canvas.
No assets, no network — every fish, palm and splash is drawn in code, every
sound is synthesized with WebAudio. Built for the make.fun
"Best Fishing Game" bounty ($100, top 50).

![SUNREEL title](screenshots/1-start.jpg)

## How to play

1. **Cast** — hold `SPACE` or mouse to charge the power meter, release in the
   green **PERFECT** zone. Farther casts reach deeper, rarer fish.
2. **Hook** — watch the bobber: nibbles telegraph, then a big **!** appears.
   Press fast for **PERFECT / GREAT / GOOD** hook grades and combo multipliers.
   Too early or too late and the fish escapes, resetting your combo.
3. **Fight** — hold to reel, release to ease off. Keep line tension in the
   **green zone** to drain fish stamina fastest; sit in the red and the line
   snaps. Fish run, dive and leap clear of the water.
4. **Catch card** — species art, weight, rarity stars, coins, NEW SPECIES and
   personal-best badges; everything lands in your log and album.

## Features

- **12 original species** from Sunny Perch to the legendary **GOLDEN SUNREEL**,
  each with its own silhouette, colors, size range, depth, fight pattern & value
- **3 spots** — Sunny Pier, Coral Cove, Deep Drop (`1`/`2`/`3`) with different
  palettes, depth bands and species pools
- **Weather** — sunny / breezy / rain squall changes bite rates; day cycle with
  clock, late-day sunset tint and an end-of-day summary
- **Tackle shop** (`B`) — 4 upgrade tracks × 5 tiers (rod, line, reel, bait)
  that widen the green zone, resist snaps, reel faster and attract rarer fish
- **3 rotating daily quests** with progress bars and coin rewards
- **Species album** (`C`) — 12-slot collection grid with best weights
- **Achievements, combo multiplier, catch log, localStorage save**
- **Synth SFX + music arpeggio** (`M` mute), pause (`P`), help overlay (`H`)
- Keyboard + mouse/touch, 1280×480 canvas that scales to the window

## Run it

```bash
node serve.ts        # then open http://localhost:8080/
# or just open game/index.html in a browser
```

Package the make.fun entry (copies `game/` + `screenshots/`, writes dossier):

```bash
MAKEFUN_OUTPUT_DIR=/tmp/sunreel-out node main.ts
```

## Layout

- `game/index.html` — shell + CSS
- `game/src/data.js` — species, spots, weather, upgrades, quests, achievements
- `game/src/render.js` — scene, angler, fish, HUD and panel drawing
- `game/src/main.js` — state machine: cast → bite → fight → catch, shop, save
- `game/src/audio.js` — WebAudio synth SFX/music
- `main.ts` — entry packager + dossier writer
- `serve.ts` — tiny static server for local play

<sub>Entered on [make.fun](https://make.fun/?ref=md2m7pb0&utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
