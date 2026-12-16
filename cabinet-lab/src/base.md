# Build a showpiece arcade cabinet in 3D: {{TITLE}}

I'm building Hyperdot Arcade, a walkable 3D arcade that runs in the browser. You walk a dark, neon-lit floor in third person, and every machine on it opens a real game. I'd like you to model one new machine for it. This is a trial: I'm finding out whether cabinets built this way are good enough to put on the floor, so the thing I'm judging is how good the model looks and how well it suits its game.

## What I mean by a cabinet

The best machines in the arcade aren't boxes with a screen. They're sculptures of their game that happen to have a screen in them. Three that are already on the floor, to show the bar:

- A mech game plays inside its own mech. A recon mech crouches on a timber skid with its chest hatch dropped as a ramp, wolf-headed, orange over gunmetal, a lance on one arm. You climb the ramp and the screen is in the cockpit.
- A forging game is a brick forge with a glowing mouth, an anvil and a rack of tongs.
- An off-road game is the front half of the truck, sunk to its axles in a patch of mud, its winch line run out to a post. The windshield is the screen.

Each one reads from across the room by its outline and its light, turns out to be full of things from the game when you walk up, and still puts a screen squarely in front of the player. That's what I'm after here.

## The machine to build

{{BRIEF}}

## How it has to be built

The arcade has its own small renderer and its own way of making models: a mesh builder that you call from JavaScript to lay down boxes, cylinders, spheres, extruded outlines, rods and loose triangles, each with a flat colour, a finish and a glow. There are no model files, no image textures and no libraries. I need the cabinet written in that builder so I can drop it straight onto the floor.

The file at the end of this message is a viewer for exactly that. It holds the arcade's mesh builder (copied unchanged), a short demonstration cabinet, and a viewer that lights the model the way the arcade does. The comments in it explain every builder call. Your work goes between the `/*@@CABINET@@*/` and `/*@@END CABINET@@*/` markers, replacing the demonstration; the kit above the markers and the viewer below them stay exactly as they are, because the arcade has the same kit and I'll be lifting your section out as is.

The things to know that the comments don't cover:

- **Space.** Metres, y up, floor at y = 0. Build the cabinet round the origin, with its front toward +z, where the player is. The back usually stands against a wall, but people walk past both sides, so the sides and the top need to be finished too.
- **Colour, finish and glow.** A colour is `hex('#rrggbb')`. `mb.fin(gloss, metal)` sets the finish for whatever is built next: `fin(.2,0)` is matte paint, `fin(.7,0)` glossy plastic or lacquer, `fin(.9,1)` chrome, `fin(.5,1)` worn steel, `fin(0,0)` for anything that glows. The last number most calls take is the glow, `e`: 0 is unlit, about .3 to .8 is a lit panel or a warm window, 1.5 to 3 is neon and blooms. The room is dark, so a cabinet is mostly seen by its own light and by reflections. Use glow for the few things that should draw the eye, and let the rest be shaped by the `lights` you place and by gloss.
- **The screen.** `screens[0]` is where the game plays, and when someone plays, the camera sits square in front of it, so nothing may come between it and the player. Set it into the model, with a frame or a reason to be there. Give it the shape and size the brief asks for. Don't build a mesh for the picture itself; the viewer draws a stand-in.
- **Lettering.** You can't draw text with the builder. Put the game's name and any other words in `signs`, which the viewer draws as flat lit panels, and build the frame or signboard round them yourself.
- **Budget.** At most 60,000 triangles standing still, and about 2,000 in `animate`, which is rebuilt every frame. The viewer shows the count and warns if the model is over, bigger than the brief allows, below the floor, or broken. A sphere at `sub` 2 is 320 triangles and a 24-sided cylinder about 100, so the budget is generous, and a rich model usually lands between 8,000 and 40,000.
- **Your own helpers.** Write any functions you like inside your section (a wheel, a rivet row, a brick course, a tree), as long as they end in builder calls. Good models here are mostly made that way. Everything must be deterministic: if you want scatter, use a small seeded random function, not `Math.random()`.
- **No outside resources.** No imports, fetches, images, fonts or external scripts. The file has to work opened straight from disk.

## What makes one good

Work out the outline first. Seen as a black shape from the front and from a three-quarter view, it should already say what the game is, and it shouldn't be a rectangle. Then the large forms and the two or three objects from the game that carry the theme, at their real sizes. Then the small things that reward walking up: fixings, cables, switches, seams, wear, something left lying on it.

Some things that separate a model that looks made from one that looks stacked:

- Shaped parts come from `extrudeX`, `extrudeY`, `lathe`, tapered cylinders and loose `quad`s, so that surfaces slope, taper and curve. A model built only from axis-aligned boxes looks like blocks whatever its subject.
- Edges are broken: a chamfer, a trim strip, a lip, a plinth that's wider than what stands on it. Panels sit a little proud of what they're fixed to.
- Colour is held to a small palette (the brief gives it), with one accent, and matte, gloss and metal are set against each other.
- It isn't perfectly symmetrical. Something leans, hangs, is open or has been put down.
- Parts touch what holds them up. Nothing floats unless it's meant to, and anything heavy has a visible support.
- A little movement brings it to life: something that turns, sways, flickers or breathes, with a light that follows it.

It also has to work as a machine. A standing player's eyes are at about 1.6 m, so a screen played standing is centred between 1.3 and 1.6 m and leans back a little; a seated player's screen is centred nearer 1.1 to 1.3 m above the floor. Controls, if the cabinet shows any, sit at 0.95 to 1.05 m for a standing player. There has to be a clear way to walk up to `useZ`, or onto the seat. The grey figure in the viewer is a 1.75 m player for scale; check the machine against them.

## How to go about it

Before writing code, write a short plan: the idea in a sentence, the outline, then a parts list with rough sizes and positions in metres, and what will move. Check the plan against the footprint and the screen position, then build it.

If you can run the file and look at it, do, and look at every view the buttons offer, in both lights, before you call it done: the turntable, the walk-up view, and the playing view most of all. Fix what you see: parts that float or poke through each other, a screen that's hidden or tipped the wrong way, glow that washes everything out, a flat back or a bare side. If you can't run it, read your coordinates through once against the plan, part by part, checking that neighbours actually meet.

## What to send back

1. The whole file, complete and ready to open, with only the cabinet section changed.
2. A few lines after it: the parts list as built, what moves, the triangle count if you saw it, and anything you'd add with more time. If you couldn't check something, such as how it looks when rendered, say so plainly rather than guessing.

## The file

```html
{{HARNESS}}
```
