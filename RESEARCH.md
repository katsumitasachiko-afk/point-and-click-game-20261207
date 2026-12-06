# When the Tide Remembers — research and build record

Research completed before the first game source write, 6 December 2026.

## Contract studied

Read the supplied requirements.json, competition.json, all of kit/RULES.txt,
competition.yaml, kit.json, the starter entrypoint and server, the unchanged
dossier library, HTML and directory layout, shots.json and screenshot layout.
The kit is already present; no kit download is needed or performed. The builder
writes files only; the coordinator handles repository creation and submission.

- Node 22.18+ standard-library `main.ts`, resolving input relative to itself,
  copies `game/` and `screenshots/` into MAKEFUN_OUTPUT_DIR (default /output).
  The kit's exact `vendor/makefun-game.ts` generates dossier.json with
  buildDossier. No dependency installation, network, clock or randomness in
  hand-in; both runs must produce identical bytes, within 10 seconds.
- Static browser game with all references inside game/ or data: URIs. No
  external images, fonts, sound files, libraries, services or build step.
  Original Canvas artwork and synthesized WebAudio only.
- game/: plain files/directories, at most 993 entries, 48 MiB total, paths at
  most 1,000 UTF-8 bytes, index.html at most 1 MiB. Aim below 30 files / 2 MiB.
- 3–4 whole JPEG/PNG browser renders, each at most 262,144 bytes, long side at
  most 1,280 pixels, short side at least 480. Use 1,280 × 720 genuine CDP JPEGs.
- Dossier: canonical library output, at most 1.5 MiB, source text 163,840 bytes.
  Its judge view has 1,536 input tokens: a contact sheet (cover large, other
  shots small below), followed by a short file/declaration outline. The images
  carry most of the evidence. MIT license and wallet owner file are required.
- The actual game and main.ts must be authored in this session, tested, then
  genuinely revised and tested again. At least five assistant text turns.
  Existing session logs must remain intact. No commit, push or GitHub creation.

## Leaderboard and evidence limits

GET https://make.fun/api/competitions/best-point-and-click-game-20261206-2000/leaderboard
returned a blind Development leaderboard: placements and entries are hidden
until published. The coordinator's competition snapshot reports 0 submissions.
No readable rival game or winner currently exists for this new competition;
no claim about rival quality or winning rate is possible. The first blind round
cutoff is 2026-12-07T02:00:00Z; final entries close 2026-12-07T20:00:00Z.

## Judge criteria — verbatim, in priority order

1. A complete point and click game, shown in screenshots of the game itself: a painted scene with a character, three hotspots that look usable, a dialogue line, and an inventory strip with two objects in it. An entry that is not a playable game loses to one that is.
2. Fun and depth: puzzles solved from the story rather than by combining everything with everything, an NPC who remembers what you did, and a scene worth re-reading.
3. Feel and polish: walking and using that answer at once, a cursor that says what answers back, and pacing that never leaves you waiting.
4. Look and originality: backgrounds drawn with a clear focal point, characters who read by silhouette, and an art voice of its own. An entry copying an existing commercial game's names, characters, art, music or levels loses to an original one.
5. Structure: the outline shows the game's own source split into files with one clear job each, named for what they do.

## House game #2: minimum bar, layout only

The starter is a complete plain 2D canvas dodge/collect game, not an adventure.
Its layout is root main.ts/serve.ts, vendor/, game/index.html with relative ES
modules in game/src/, root shots.json and three numbered JPEGs in screenshots/.
The cover is a flat dark playfield with geometric obstacles and an instructional
title panel. It establishes the packaging and a playable start/play/end loop.
No starter game logic, artwork, names or story is reused here. A richer original
adventure should demonstrate the first four criteria much more clearly: people
in an inhabited painted space, visible affordances and inventory, a causal
story puzzle, responsive movement, remembered dialogue and an actual resolution.
This is a design hypothesis, not a measured head-to-head result.

## Previous entry: The Quiet Atlas

Studied our previous README and game/ structure at
../space-exploration-game-20261204. It has original procedural worlds, survey
missions, navigation, a journal and physical flight. The README describes a
complete expedition with eight voices and several interdependent upgrades;
source separates geography, physics, missions, input, art, instruments and shots.
The coordinator supplied round 3: rank 5,731 / 13,116, score 558,015
(approximately 55.8% win rate). This is mid-field, not evidence of a winning
presentation. It used the same screenshot-plus-source-outline judging format.

Lessons for this entry:

- The cover must visibly contain every requested element simultaneously.
  A title screen hides too much. The default game begins in the actual scene.
- Four screenshots must read as one complete adventure: stocked cottage,
  relit lantern / discovered key, recovered logbook, dawn resolution.
- Large readable silhouettes, an unmistakable lamp and contrasting amber/blue
  scenes should survive reduction better than many small space instruments.
- Use short descriptive modules and meaningful first function declarations.
  Avoid a giant renderer or an elaborate subsystem invisible in the screenshots.
- Keep a small complete story with immediate interactions and specific feedback.
  Completion should be demonstrable through actual input, not just staged flags.

## Design decision — recorded before implementation

**Title:** When the Tide Remembers. **Place:** Morrowglass lighthouse, on the
night before it is retired. **Player:** Iona, a visiting apprentice in a rust-red
oilskin and pale scarf. **NPC:** Mara, the keeper, with white hair and a dark
blue shawl. Mara waits for a supply boat carrying her daughter; she has confused
the lighthouse's closure with the end of her usefulness. The recovered last
entry shows that her daughter has come to bring her home, not replace her.

Two connected rooms: a warm, rain-lashed keeper's cottage (stove, worktable,
Mara's chair, sea-chest, tall door), and the blue-green glass lantern gallery
(great brass lens, burner, lens housing, balcony and sea). A small distant boat
becomes visible when the lamp burns; the ending brings dawn and Mara upstairs.

Three story chapters, with a short explicit causal chain:

1. **Wake the light.** Talk to Mara. Collect the oil can and flint from the
   worktable. Her practical clue says to feed the wick before striking it.
   Go upstairs, oil the burner, then use the flint. Lighting reveals a brass
   key caught in the great lens housing.
2. **Find the last watch.** Take the revealed key. Return to the cottage,
   unlock the sea-chest, and recover the logbook. Its embossed lighthouse
   repeats the lock's motif, making the connection visual as well as textual.
3. **Bring the keeper home.** Give Mara the logbook. Her remembered lines
   change after talk, each pickup, oil, ignition, key and book. She reads the
   last entry; the boat arrives through the light. Dawn tableau, elapsed time,
   three chapters completed, and restart finish the game.

No combination lottery: correct uses are motivated by the story; wrong uses
explain what the relevant object needs, consume nothing, and never softlock.
Spent oil can and reusable flint remain in the strip, preserving a legible
inventory across later stages. Optional inspections add details about Mara and
the approaching boat. A journal records discoveries and offers graduated hints.

**Art voice:** original procedural illustration like a maritime storybook:
layered painterly gradients, fine hatching, weathered wood and brass, rain on
arched glass, decorative tide-chart details, soft amber bloom, cold turquoise
sea. Strong silhouette characters with scarves, boots and readable profiles.
The stove/window balance the cottage; the great lens anchors the second room.
All drawing is Canvas code, including inventory icons and character portraits.

**Interaction:** click to walk/interact; response and item use happen immediately
while Iona walks. Hover verb labels, persistent hotspot glints, hand/eye/use
cues, selected-item caption. Tab / Shift+Tab cycles hotspots and carried items;
Enter/Space activates. Esc pauses, M mutes, J opens journal, H gives a contextual
hint. Synthesized pickup notes, ignition chime and quiet ambient chord. No wait
for typewriter text, no death timer, no unskippable transitions.

**Source plan:** game/index.html, style.css; src/main.js (boot/loop), config.js
(palette/layout), world.js (puzzle transitions), dialogue.js (NPC memory),
inventory.js (selection/strip), input.js (mouse/keyboard), audio.js (synth),
shots.js (deterministic replays through actual actions), render.js (composition),
paint.js (drawing primitives), cottage.js / lantern.js (scene paintings),
characters.js (silhouettes), interface.js (dialogue/journal/menus).

Screenshot states replay the same public interaction function as live play,
with a frozen animation time. The cover is after normal talk and two pickups:
both inventory objects, both characters, at least three glowing usable hotspots
and a line from Mara. The other views prove puzzle, discovery and completion.

## Verification record

The initial authored build was opened in HeadlessChrome 140.0.7339.186 through
CDP using the requested installed headless shell. All 14 game JavaScript modules
parsed, the whole puzzle was completed by actual mouse/keyboard events, and the
initial main.ts wrote a canonical dossier to the work directory. No console
errors, failed asset loads or external requests occurred.

The initial screenshot repeat check exposed antialiased accumulation in a
one-pixel gap between dialogue and inventory. A genuine second edit to the
renderer now paints an opaque base every frame; dialogue covers the full gap.
Each authored game source file (including HTML and CSS) and main.ts received a
real revision after that initial test, then was exercised again in Chrome or
the hand-in. Revisions also enlarged inventory icons, moved Mara's label away
from her face, turned Iona toward Mara at dawn, improved speaker portraits,
added a calendar and lamp reflections, made spent-oil inspection accurate,
cleaned up completed audio nodes, supported reduced motion and screen-reader
instructions, and added screenshot-count/output-location checks to main.ts.
The kit library was copied as bytes and never edited.

Final screenshot set is three images: cottage / relit gallery / completed dawn.
The optional discovery replay remains reachable for development, while the
three submitted renders show both rooms and the conclusion without redundancy.
They were captured directly by Page.captureScreenshot as JPEG quality 91,
1280 × 720. No editing, image processing or compositing was applied. Each was
decoded for dimensions, checked for full JPEG markers and nonblank pixels,
opened with the image read tool and visually inspected. Each also reproduced
byte for byte on a fresh navigation to its deterministic staged state.

| File | Bytes | Dimensions | Shown state |
| --- | ---: | --- | --- |
| 1-start.jpg | 156,309 | 1280 × 720 | Iona and Mara, five usable hotspots, Mara's line, lamp oil + flint |
| 2-puzzle.jpg | 151,108 | 1280 × 720 | Relit great lens, following boat, Iona, key + oil can + flint |
| 3-solved.jpg | 155,451 | 1280 × 720 | Dawn, both characters facing each other, ending and time, two objects |

The cover visibly contains every required element at once. Mara, the sea-chest,
lantern doorway, stove and tide chart have persistent glints and labels; the
hovered action is explicit. The characters are not obscured by labels.

The final CDP play-through passed 15 recorded state checkpoints:

1. Talk to Mara.
2. Collect oil; inventory and Mara's line change immediately.
3. Collect flint; both objects appear and Mara explains their order.
4. Go upstairs.
5. Try a spark on the dry wick: clear clue, no consumption, no false progress.
6. Use the oil on the burner; reservoir state and dialogue update.
7. Return to Mara: she remembers the fed wick.
8. Use flint on the burner; the lamp lights and the next chapter starts.
9. Return to Mara: she remembers the restored light and points to the lens.
10. Take the brass key from the lit lens; inventory and clue update.
11. Talk to Mara: she remembers the key and the matching chest mark.
12. Use the key on the chest; exchange it for the last-watch log.
13. Talk to Mara: she recognizes her last watch.
14. Disconnect the browser network, give her the book and reach the dawn win.
15. Restart from the ending; the cottage and empty starting inventory return.

Also passed: visible walking after a floor click, hover cursor, forward/reverse
Tab selection, Enter and Space activation, sound toggle, journal close/open,
pause freezing the clock, and restart from pause. Nine distinct keeper-memory
lines were asserted. The final browser report has zero console errors, zero
failed requests, zero HTTP errors and zero external requests. Every requested
game URL is local or a data: URI. Completion works with the network disconnected.

Hand-in tests:

- First: `MAKEFUN_OUTPUT_DIR=out node main.ts`, working directory the repository.
- Second: `MAKEFUN_OUTPUT_DIR=out2 node /home/hatch/workspace/makefun/point-and-click-game-20261207/main.ts`,
  working directory the separate `point-and-click-game-20261207-work` directory.
- Recursive diff between repository/out and work/out2: exit 0, empty stdout and
  stderr. An independent file walk confirmed identical bytes and modes (files
  0644, directories 0755). Both invocations finished within their 10-second
  command timeout. Inputs resolve relative to main.ts, not the invocation cwd.
- Each output holds only game/, screenshots/ and dossier.json. The dossier
  equals a fresh buildDossier call byte for byte. No absolute local path occurs
  in its source text.

Final published-limit checks, using a local checker and the kit library:

| Measurement | Result | Limit |
| --- | ---: | ---: |
| Game files / entries including src directory | 16 / 17 | 993 entries |
| Game bytes | 64,340 | 50,331,648 |
| Longest game-relative path | 17 bytes | 1,000 |
| Screenshots | 3, each below 256 KiB | 3–4, each ≤262,144 bytes |
| Dossier bytes | 684,194 | 1,572,864 |
| Dossier source text | 65,414, entirely included | 163,840 |
| Total output bytes | 1,211,402 | 67,108,864 |
| Static references validated | 37, all local or data: | all |
| Parsed / reachable JS modules | 14 / 14 | all parse |

The local checker additionally verifies plain files (no links), image file names,
all static module specifiers and HTML resources, MIT license, the three live
README badges, the exact ownership claim, and output mode normalization.
This is local validation of the published contract; the server's sealed gate
and competition ranking are not run or claimed here.

Unchanged library SHA-256:
`dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

Detailed evidence is in the separate work directory: browser-initial.json,
browser-final.json, browser-final.log and verification.json. Test scripts also
stay in that work directory. OpenCode build session:
`ses_db30b153fffeLaXO6oNrWwNe0j`.
