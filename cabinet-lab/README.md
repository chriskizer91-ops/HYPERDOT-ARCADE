# Cabinet Lab

A trial: can another model build cabinets good enough for the arcade floor?

The arcade's cabinets aren't model files. Each one is JavaScript that calls the arcade's own mesh builder (`MB` in `v2/src/arcade/shell.html`) to lay down boxes, cylinders, extruded outlines and so on. So the lab asks for cabinets in that same builder, and what comes back can be lifted onto the floor as it is.

## What's here

| | |
|---|---|
| `harness.html` | The viewer. It holds the arcade's mesh builder (copied unchanged), a short demonstration cabinet, and a renderer with the arcade's surface maths, lights and glow. One file, no server needed: open it from disk. |
| `prompts/` | One prompt per cabinet, ready to paste into another model. Each stands on its own: the brief, the rules, and the whole of `harness.html`. |
| `src/base.md` | The part every prompt shares. |
| `src/briefs/` | One brief per cabinet: the game, its look, the cabinet in mind, the screen and the size limits. |
| `build.py` | Joins the three into `prompts/`. Run `python3 cabinet-lab/build.py` after changing a brief, the base or the harness. |
| `builds/` | Cabinets that came back, each a copy of the harness with its cabinet section filled in. `builds/shots/` has pictures of them. |

## The prompts

| Prompt | Game | Where the game is |
|---|---|---|
| `01-hollow-crown-3d.md` | The Hollow Crown: Lantern of the Deep, the first-person 3D remake | `light-in-the-dark`, branch `floor-4-ruins`, `dist/hollow-crown-3d.html` |
| `02-signal-run.md` | Signal Run: Canyon Observatory | `Signal-run-crystal-cavern-`, `game/signal-run.html` |
| `03-city-limits.md` | City Limits | `cargames`, branch `city-limits/published`, `city-limits/dist/city-limits.html` |
| `04-dirt-sleeper.md` | Dirt Sleeper | `cargames`, branch `dirt-sleeper/tuning-and-sound`, `dirt-sleeper/dist/dirt-sleeper.html` |
| `05-fishing-island.md` | Fishing Island | `Fishing-island-`, branch `claude/youthful-babbage-nfnfjt` (needs `npm run build`) |
| `06-arcane-chess.md` | Arcane Chess 3D | `arcane-chess-`, branch `pass-2-polish`, `Arcane-Chess-3D.html` |

None of these games is in the arcade yet.

## Running the trial

1. Open a prompt in `prompts/`, copy all of it, and give it to the model.
2. The model sends back one HTML file. Save it in `builds/` and open it.
3. Look at it with the buttons along the bottom: Turntable, Front, Side, Back, Top, Walking up (how it looks from across the floor), Playing (what the arcade's camera shows while you play). Studio light shows the shapes without the dark; Player shows or hides the 1.75 m figure.
4. The line under the name gives the size and the triangle count, and turns red if the cabinet is too big, too heavy, under the floor, or has no screen.

Drag turns the view, the wheel or a pinch zooms, and right-drag or two fingers moves it.

## Putting one on the floor

A build's cabinet section is the part between `/*@@CABINET@@*/` and `/*@@END CABINET@@*/`. Its `build(mb)` and `animate(mb,t,L)` use only builder calls the arcade already has, plus four small helpers from the harness (`zCyl`, `xCyl`, `roundSlab`, `lathe`; the back room already has `zCyl` and `roundSlab`). `LabCabinet` in `backroom/src/arcade/src/m10_lab.js` turns one into a machine in the back room: its screens, its signs, its lights, its moving parts and the floor it covers. To add a build:

1. Add its id and file name to `LABS` in `backroom/src/arcade/build.py`. The build lifts the section out of the file here, so there is one copy.
2. Give it a line in the floor plan, `backroom/src/arcade/src/m4_backroom.js`: `LabCabinet({name, sub, x, z, ry, res:[384,216], cab:LAB.<id>, game:...})`. `game` is `G_('<id>','<TITLE>',{bridge:false,deluxe:true})` with the game's file in `backroom/games/`, or `soon(...)` for a card until the game is in.
3. Run `python3 backroom/src/arcade/build.py`.

**Signal Run** went in this way. It stands in the back room's Lab room and plays the game.
