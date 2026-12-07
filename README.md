# The Saltlight Inn — Third Bell

[![Make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/hioraeriska/point-and-click-game-v3/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/hioraeriska/point-and-click-game-v3/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete point-and-click adventure for the make.fun bounty
**[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000)**.

Wren, a courier with a sealed letter for the harbormaster, must light the
Saltlight Inn's storm lamp so the ferry can find the shore in a storm.
Feed the inn cat Moss to find the brass key, unlock the cellar hatch, take
the striker and oil, light the lamp, take the tideglass the lamplight
reveals, climb to the lamp room, set the tideglass in the great lens,
turn the beam onto the ferry — then ring the rope bell and bring her in.

Three painted scenes (common room, cellar, lamp room), 20 hotspots, two
NPCs who remember what you did (Bram the innkeeper, Jory the ferryman),
walk-then-act in one click, predictive cursor labels, synthesized bell and
chime sounds, and a win banner when the ferry answers.

## Play

Open `game/index.html` in a desktop browser. No network, no build step.

- Click a hotspot to walk there and use it.
- Click an item in your pack, then a hotspot, to use it on that thing.
- Tab cycles hotspots, Enter uses the focused one, arrow keys walk.
- H shows help, M mutes sound, Esc puts an item away.

## Build

`MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/`
into the output directory and writes `dossier.json`.
