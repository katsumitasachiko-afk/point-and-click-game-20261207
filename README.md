# When the Tide Remembers

[![make.fun · Make the best point and click game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/katsumitasachiko-afk/point-and-click-game-20261207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/katsumitasachiko-afk/point-and-click-game-20261207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**One last light. One small promise. Someone coming home.**

On the last night of Morrowglass lighthouse, apprentice Iona finds keeper Mara
waiting beside a dying stove. The lamp is dark, her daughter is on the dawn
boat, and something has been left unsaid. Restore the light, discover what it
reveals, and bring the keeper her last-watch log.

A complete, original point-and-click adventure in two connected illustrated
rooms. All artwork, characters, weather and inventory icons are painted by the
game's Canvas code. The quiet soundscape and interaction sounds use WebAudio
synthesis. No dependencies, external assets, fonts, installation or build step.
After the local files load, play works entirely offline.

![Iona and Mara in the keeper's cottage](screenshots/1-start.jpg)

Run with Node.js 22.18 or newer:

```sh
node serve.ts
```

Open **http://localhost:8080** in desktop Chrome. Any static server rooted at
`game/` works too. The game opens directly into the cottage.

| Control | Action |
| --- | --- |
| Mouse click | Walk, talk, inspect, collect or go to the other room |
| Hover an object | See its name and the action your click will take |
| Click an inventory item, then a hotspot | Use that object there |
| Click the selected item again | Put it away |
| Tab / Shift+Tab | Cycle scene hotspots and carried objects |
| Enter / Space | Activate the highlighted object |
| Escape | Put away an item, close the journal, or pause/resume |
| J / Journal button | Read discoveries and the current clue |
| H | Show a contextual hint |
| M / Sound button | Mute/unmute the synthesized soundscape |
| R in the pause or ending screen | Begin another watch |

Talk to Mara and look at her tide chart. Take the oil and striker from the
worktable. Her instructions explain the order: feed the wick, then strike it.
The light reveals the next clue. The key and sea-chest share a lighthouse mark;
the logbook inside belongs with its keeper. Wrong uses consume nothing. Mara
remembers your discoveries, and the journal keeps the thread of the story.

Walking begins immediately while dialogue and item use respond to the click.
There is no death timer or waiting for text. A dawn ending completes all three
chapters, shows your elapsed play time, and lets you restart.

Source in `game/src/` is split by purpose: puzzle transitions, NPC memory,
inventory, input, synthesized audio, scene painting, character silhouettes,
interface, rendering, screenshot replay and the animation loop. `shots.json`
names reproducible states reached through the same puzzle actions as live play.
The three JPEGs are unedited browser captures of those states at 1280 × 720.

For the static hand-in:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
diff -r out out2
```

`main.ts` locates the shipped files relative to itself, copies `game/` and
`screenshots/`, normalizes file modes, and writes the canonical `dossier.json`
using the kit's unchanged `vendor/makefun-game.ts`. `MAKEFUN_OUTPUT_DIR`
defaults to `/output` in the grader. It uses only Node's standard library and
produces the same bytes on repeated runs.

Research, the design decision made before implementation, and local validation
results are recorded in [RESEARCH.md](RESEARCH.md).

MIT licensed. Built for make.fun's “Make the best point and click game” bounty.
