# Build a showpiece arcade cabinet in 3D: Dirt Sleeper

I'm building Hyperdot Arcade, a walkable 3D arcade that runs in the browser. You walk a dark, neon-lit floor in third person, and every machine on it opens a real game. I'd like you to model one new machine for it. This is a trial: I'm finding out whether cabinets built this way are good enough to put on the floor, so the thing I'm judging is how good the model looks and how well it suits its game.

## What I mean by a cabinet

The best machines in the arcade aren't boxes with a screen. They're sculptures of their game that happen to have a screen in them. Three that are already on the floor, to show the bar:

- A mech game plays inside its own mech. A recon mech crouches on a timber skid with its chest hatch dropped as a ramp, wolf-headed, orange over gunmetal, a lance on one arm. You climb the ramp and the screen is in the cockpit.
- A forging game is a brick forge with a glowing mouth, an anvil and a rack of tongs.
- An off-road game is the front half of the truck, sunk to its axles in a patch of mud, its winch line run out to a post. The windshield is the screen.

Each one reads from across the room by its outline and its light, turns out to be full of things from the game when you walk up, and still puts a screen squarely in front of the player. That's what I'm after here.

## The machine to build

**The game.** Dirt drag racing on a ranch. You take a bronze-grey, mid-2000s luxury SUV, a boxy thing nobody would look at twice, and build it into a sleeper that beats purpose-built cars over a dirt eighth-mile. Runs last seconds: stage, watch the lights come down, launch. There are seven rivals to beat and a sixteen-trophy case to fill. The ranch also has a burnout pad, a rock garden, a mud bog and a hill called Red Hill. Everything is home-made: corrugated tin sheds, a hand-painted scoreboard, tyres stacked as barriers.

**Its look.** Daylight colours gone dusty, seen at night under work lights. Red dirt (`#9a4a2a`, `#6e3220`), galvanised tin (`#8a9098`) with rust (`#7a3a1c`), weathered timber (`#5a4634`), the SUV's bronze-grey paint (`#6e6658`), hand-painted sign white (`#efe6cf`) and red (`#c8281e`). The lights that matter are the starting tree's: amber (`#ffb020`), green (`#30ff60`), red (`#ff2a20`), and blue-white staging bulbs.

**The cabinet I have in mind.** The starting line. In the middle of the composition stands a drag-racing starting tree, a full-size one, about 2.3 m tall: a post with a pair of small staging bulbs at the top of each side, then three big amber lamps, a green and a red down each side, every lamp in its own hooded housing, cables running down the post into a battery box at its foot. Behind it is the timing shack: a small lean-to of timber and corrugated tin with a sagging roof, and the screen is its front window, under a hand-painted scoreboard. Bolted to the shack is the trophy case, a shallow glazed cabinet with shelves of small gold cups, some shelves still empty. The floor is a pad of red dirt with two deep launch ruts dug through it and a line of white lime across it. Round it: a short stack of old tyres, a jerry can, a floor jack, a folding chair, a string of bare bulbs sagging from the shack to a pole.

The player stands at a control post on the start line: a steel post with a big launch button and a hand-brake lever. Please don't build the SUV itself; there are already two truck cabinets on the floor, and this one should be about the place.

If you see a stronger composition that keeps the starting tree, the shack and the trophy case, take it.

**Must have.** The starting tree with all its lamps; the tin-and-timber timing shack with the screen as its window; the scoreboard; the trophy case with cups; the rutted dirt pad and the lime line; the tyre stack.

**What could move.** The tree running its countdown on a loop (staging bulbs, three ambers in turn, green, a pause, then red), with a light that follows it; the string of bulbs swaying; one bulb with a bad connection.

**The machine.** The player stands. `id:'dirtsleeper'`, `name:'DIRT SLEEPER'`. One screen, 16:9, 1.1 m wide by 0.62 m tall, centred about 1.45 m up, leaning back slightly. The name is the hand-painted board on the shack (`font:'"Arial Black",Impact,sans-serif'`, red on off-white), and the scoreboard carries a line such as `EIGHTH MILE · 7 TO BEAT`. Limits: `max:{w:3.2,d:2.8,h:3.2}`, `useZ` about 1.5. It stands with its back to a wall.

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
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cabinet Lab</title>
<style>
html,body{margin:0;height:100%;background:#07050c;color:#e6dcf6;font:13px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden}
canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}
#hud{position:fixed;left:14px;top:12px;pointer-events:none;text-shadow:0 1px 3px #000}
#hud b{font-size:16px;letter-spacing:.04em}#hud span{opacity:.75}#hud .bad{color:#ff7a7a;opacity:1}
#bar{position:fixed;left:0;right:0;bottom:12px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;padding:0 8px}
button{font:inherit;color:#e6dcf6;background:#1a1228cc;border:1px solid #4a3a6a;border-radius:999px;padding:6px 12px;cursor:pointer}
button.on{background:#5a2fd8;border-color:#9f8cff}
#err{position:fixed;inset:60px 14px auto 14px;margin:0;padding:12px;background:#2a0a12;border:1px solid #ff5a7a;color:#ffd0d8;white-space:pre-wrap;font:12px/1.4 ui-monospace,monospace;border-radius:8px}
</style></head><body>
<canvas id="c"></canvas><div id="hud"></div><div id="bar"></div><pre id="err" hidden></pre>
<script>
"use strict";
/* =====================================================================================
   THE KIT. This is Hyperdot Arcade's own mesh builder, copied unchanged, plus a few helpers.
   Do not edit this section. Everything a cabinet is made of is built with it.
   Units are metres. y is up. The floor is y = 0. The player stands on the +z side, facing -z.
   ===================================================================================== */
const TAU=Math.PI*2,PI=Math.PI;
const lin=c=>Math.pow(c/255,2.2);
/* a colour from '#rrggbb'; k scales its brightness */
const hex=(h,k=1)=>{const n=parseInt(h.slice(1),16);return [lin(n>>16&255)*k,lin(n>>8&255)*k,lin(n&255)*k];};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
function m4(){const m=new Float32Array(16);m[0]=m[5]=m[10]=m[15]=1;return m;}
function mmul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o;}
function mT(x,y,z){const m=m4();m[12]=x;m[13]=y;m[14]=z;return m;}
function mS(x,y,z){const m=m4();m[0]=x;m[5]=y;m[10]=z;return m;}
function mRY(a){const m=m4(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m;}
function mRX(a){const m=m4(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m;}
function mRZ(a){const m=m4(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m;}
function chain(...ms){let o=ms[0];for(let i=1;i<ms.length;i++)o=mmul(o,ms[i]);return o;}
function xf(m,x,y,z){return [m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];}
const Z2=[0,0],QUV=[[0,0],[1,0],[1,1],[0,1]];
function triangulate(pts){
  let area=0;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];area+=a[0]*b[1]-b[0]*a[1];}
  const idx=pts.map((_,i)=>i);if(area<0)idx.reverse();
  const out=[];let guard=0;
  const inTri=(p,a,b,c)=>{const d1=(p[0]-b[0])*(a[1]-b[1])-(a[0]-b[0])*(p[1]-b[1]),d2=(p[0]-c[0])*(b[1]-c[1])-(b[0]-c[0])*(p[1]-c[1]),d3=(p[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(p[1]-a[1]);return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0));};
  while(idx.length>3&&guard++<2000){
    let cut=false;
    for(let i=0;i<idx.length;i++){
      const ia=idx[(i+idx.length-1)%idx.length],ib=idx[i],ic=idx[(i+1)%idx.length],a=pts[ia],b=pts[ib],c=pts[ic];
      if((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])<=1e-9)continue;
      let ok=true;for(const j of idx){if(j===ia||j===ib||j===ic)continue;if(inTri(pts[j],a,b,c)){ok=false;break;}}
      if(!ok)continue;out.push([ia,ib,ic]);idx.splice(i,1);cut=true;break;
    }
    if(!cut)break;
  }
  if(idx.length===3)out.push(idx.slice());
  return out;
}
class MB{
  constructor(){this.d=[];this.m=m4();this.st=[];this.mat=[0,0];}
  /* the finish for what's built next: gloss 0..1, metal 0..1 */
  fin(g=0,m=0){this.mat=[g,m];return this;}
  push(){this.st.push(this.m);return this;}
  pop(){this.m=this.st.pop();return this;}
  tr(x,y,z){this.m=mmul(this.m,mT(x,y,z));return this;}
  ry(a){this.m=mmul(this.m,mRY(a));return this;}
  rx(a){this.m=mmul(this.m,mRX(a));return this;}
  rz(a){this.m=mmul(this.m,mRZ(a));return this;}
  sc(x,y,z){this.m=mmul(this.m,mS(x,y??x,z??x));return this;}
  tri(a,b,c,col,e=0,ta=Z2,tb=Z2,tc=Z2){
    const A=xf(this.m,a[0],a[1],a[2]),B=xf(this.m,b[0],b[1],b[2]),C=xf(this.m,c[0],c[1],c[2]);
    const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2];
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz);if(l<1e-12)return;nx/=l;ny/=l;nz/=l;
    const d=this.d,g=this.mat[0],mt=this.mat[1];
    d.push(A[0],A[1],A[2],nx,ny,nz,col[0],col[1],col[2],e,ta[0],ta[1],g,mt);
    d.push(B[0],B[1],B[2],nx,ny,nz,col[0],col[1],col[2],e,tb[0],tb[1],g,mt);
    d.push(C[0],C[1],C[2],nx,ny,nz,col[0],col[1],col[2],e,tc[0],tc[1],g,mt);
  }
  quad(a,b,c,d,col,e=0,uv=QUV){this.tri(a,b,c,col,e,uv[0],uv[1],uv[2]);this.tri(a,c,d,col,e,uv[0],uv[2],uv[3]);}
  /* a box centred on (x,y,z), w wide (x), h tall (y), dp deep (z). top: another colour for its top face */
  box(x,y,z,w,h,dp,col,e=0,top){
    const x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2,z0=z-dp/2,z1=z+dp/2;
    this.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],col,e);
    this.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],col,e);
    this.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],top||col,e);
    this.quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],col,e);
    this.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],col,e);
    this.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],col,e);
  }
  /* an upright cylinder: its BASE is at (x,y,z), radius r, height h. r2 is the radius at the top (0 makes a cone) */
  cyl(x,y,z,r,h,seg,col,e=0,r2,caps=true,capCol){
    if(r2===undefined)r2=r;
    for(let i=0;i<seg;i++){
      const a0=i/seg*TAU,a1=(i+1)/seg*TAU,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
      this.quad([x+c0*r,y,z+s0*r],[x+c1*r,y,z+s1*r],[x+c1*r2,y+h,z+s1*r2],[x+c0*r2,y+h,z+s0*r2],col,e);
      if(caps){this.tri([x,y+h,z],[x+c1*r2,y+h,z+s1*r2],[x+c0*r2,y+h,z+s0*r2],capCol||col,e);if(r>0)this.tri([x,y,z],[x+c0*r,y,z+s0*r],[x+c1*r,y,z+s1*r],col,e);}
    }
  }
  /* a sphere centred on (x,y,z). sub: 0 = 20 faces, 1 = 80, 2 = 320. sy squashes or stretches it in y */
  sphere(x,y,z,r,col,e=0,sub=1,sy=1){
    const t=(1+Math.sqrt(5))/2;
    let V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(v=>{const l=Math.hypot(...v);return v.map(c=>c/l);});
    let F=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
    for(let s=0;s<sub;s++){
      const nf=[],cache={};
      const mid=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(cache[k]!=null)return cache[k];const p=V[a].map((c,i)=>(c+V[b][i])/2),l=Math.hypot(...p);V.push(p.map(c=>c/l));return cache[k]=V.length-1;};
      for(const [a,b,c] of F){const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);nf.push([a,ab,ca],[b,bc,ab],[c,ca,bc],[ab,bc,ca]);}
      F=nf;
    }
    for(const [a,b,c] of F)this.tri([x+V[a][0]*r,y+V[a][1]*r*sy,z+V[a][2]*r],[x+V[b][0]*r,y+V[b][1]*r*sy,z+V[b][2]*r],[x+V[c][0]*r,y+V[c][1]*r*sy,z+V[c][2]*r],col,e);
  }
  /* a side profile, as [z,y] points, pushed out from x0 to x1: cabinet sides, fins, wedges, any shape with a silhouette */
  extrudeX(poly,x0,x1,col,e=0){
    for(const [a,b,c] of triangulate(poly)){
      const A=poly[a],B=poly[b],C=poly[c];
      this.tri([x1,A[1],A[0]],[x1,B[1],B[0]],[x1,C[1],C[0]],col,e);
      this.tri([x0,A[1],A[0]],[x0,C[1],C[0]],[x0,B[1],B[0]],col,e);
    }
    for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length];this.quad([x0,A[1],A[0]],[x1,A[1],A[0]],[x1,B[1],B[0]],[x0,B[1],B[0]],col,e);}
  }
  /* a floor plan, as [x,z] points, raised from y0 to y1: plinths, stages, odd-shaped bases */
  extrudeY(poly,y0,y1,col,e=0,topCol){
    for(const [a,b,c] of triangulate(poly)){
      const A=poly[a],B=poly[b],C=poly[c];
      this.tri([A[0],y1,A[1]],[B[0],y1,B[1]],[C[0],y1,C[1]],topCol||col,e);
      this.tri([A[0],y0,A[1]],[C[0],y0,C[1]],[B[0],y0,B[1]],col,e);
    }
    for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length];this.quad([A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]],col,e);}
  }
  /* a rod from point a to point b, radius r. sides 4 is square; 8 or more looks round */
  tube(a,b,r,col,e=0,sides=4){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz);if(l<1e-6)return;
    const d=[dx/l,dy/l,dz/l];let u=Math.abs(d[1])<.9?[0,1,0]:[1,0,0];
    let p=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];const pl=Math.hypot(...p);p=p.map(c=>c/pl);
    const q=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]];
    const ring=(c,k)=>{const a2=k/sides*TAU+Math.PI/sides,cs=Math.cos(a2)*r,sn=Math.sin(a2)*r;return [c[0]+p[0]*cs+q[0]*sn,c[1]+p[1]*cs+q[1]*sn,c[2]+p[2]*cs+q[2]*sn];};
    for(let k=0;k<sides;k++){this.quad(ring(a,k),ring(a,k+1),ring(b,k+1),ring(b,k),col,e);this.tri(a,ring(a,k+1),ring(a,k),col,e);this.tri(b,ring(b,k),ring(b,k+1),col,e);}
  }
  /* a flat rectangle: centre c, half-width vector u, half-height vector v */
  plane(c,u,v,col,e=0,uv=QUV){
    const p=(s,t)=>[c[0]+u[0]*s+v[0]*t,c[1]+u[1]*s+v[1]*t,c[2]+u[2]*s+v[2]*t];
    this.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),col,e,uv);
  }
}
const CHROME=hex('#c3c9d6'),BLACK=hex('#050407'),DARKM=hex('#0b0a12');
/* helpers built on the builder. Write more like these in your own section whenever a shape repeats. */
/* a cylinder whose axis runs along z, from z0 to z1 (buttons, lenses, rounded corners) */
function zCyl(mb,x,y,z0,z1,r,col,e=0,seg=16){mb.push();mb.tr(x,y,z0);mb.rx(Math.PI/2);mb.cyl(0,-(z1-z0),0,r,z1-z0,seg,col,e);mb.pop();}
/* a cylinder whose axis runs along x, from x0 to x1 (axles, rollers, barrels lying down) */
function xCyl(mb,x0,x1,y,z,r,col,e=0,seg=16){mb.push();mb.tr(x0,y,z);mb.rz(-Math.PI/2);mb.cyl(0,0,0,r,x1-x0,seg,col,e);mb.pop();}
/* a slab with rounded corners in the x-y plane, from z0 to z1 (screens' bezels, plaques, a handheld's body) */
function roundSlab(mb,cx,cy,w,h,r,z0,z1,col,e=0){
  const zc=(z0+z1)/2,d=z1-z0;
  mb.box(cx,cy,zc,w-2*r,h,d,col,e);mb.box(cx,cy,zc,w,h-2*r,d,col,e);
  for(const sx of [-1,1])for(const sy of [-1,1])zCyl(mb,cx+sx*(w/2-r),cy+sy*(h/2-r),z0,z1,r,col,e,14);
}
/* a turned shape round the y axis through (x,z): profile is [radius,y] points from bottom to top (domes, bells, urns, posts) */
function lathe(mb,x,z,profile,seg,col,e=0){
  for(let i=0;i<profile.length-1;i++){const [r0,y0]=profile[i],[r1,y1]=profile[i+1];
    for(let k=0;k<seg;k++){const a0=k/seg*TAU,a1=(k+1)/seg*TAU,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
      const A=[x+c0*r0,y0,z+s0*r0],B=[x+c1*r0,y0,z+s1*r0],C=[x+c1*r1,y1,z+s1*r1],D=[x+c0*r1,y1,z+s0*r1];
      if(r0<1e-6)mb.tri(A,C,D,col,e);else if(r1<1e-6)mb.tri(A,B,C,col,e);else mb.quad(A,B,C,D,col,e);}}
}

/*@@CABINET@@*/
/* =====================================================================================
   YOUR CABINET. Replace everything between the two @@ markers.
   What is here now is only a demonstration of the builder, not a design to copy.
   ===================================================================================== */
const CABINET={
  id:'demo',name:'BUILDER DEMO',
  /* the most floor it may cover (w across, d front to back) and its greatest height, in metres */
  max:{w:1.6,d:1.6,h:2.6},
  /* where the player stands to use it (z, in front), or sits: seat:{p:[x,y,z]} is the top of the seat cushion */
  useZ:1.3,
  /* the screens the game plays on. The first is the main one. c is the centre; w and h are metres;
     tilt is radians about x (negative leans the top back, the way an upright's screen faces up at your eyes); ry turns it */
  screens:[{c:[0,1.45,.2],w:.64,h:.36,tilt:-.12}],
  /* lettering and art panels: the viewer draws the text; face them with tilt and ry the same way as a screen */
  signs:[{text:'BUILDER DEMO',c:[0,2.0,.345],w:.8,h:.2,col:'#58e8ff',bg:'#10061e'}],
  /* up to 6 small lights the cabinet throws on itself and the floor: p position, col [r,g,b], range in metres, k strength */
  lights:[{p:[0,1.4,.9],col:[.3,.8,1],range:3,k:.7}],
  /* everything that stands still. Called once. */
  build(mb){
    const body=hex('#221a36'),trim=hex('#58e8ff');
    mb.fin(.7,0);mb.extrudeY([[-.6,-.5],[.6,-.5],[.75,.3],[0,.6],[-.75,.3]],0,.12,BLACK);                    // a plinth from a floor plan
    mb.fin(.35,0);mb.extrudeX([[-.4,.12],[.3,.12],[.3,.9],[.12,1.2],[.2,1.75],[.34,1.85],[.34,2.15],[-.4,2.15]],-.42,.42,body); // a body from a side profile
    mb.fin(.5,0);roundSlab(mb,0,1.45,.74,.46,.04,.14,.18,BLACK);                                             // a bezel
    mb.fin(.9,1);for(const sx of [-1,1])mb.tube([sx*.44,.12,.32],[sx*.44,2.15,.32],.015,CHROME,0,8);         // chrome rails
    mb.fin(0,0);mb.tube([-.42,.14,.31],[.42,.14,.31],.008,trim,2.6);                                         // a line of light (e > 1 glows)
    mb.fin(.6,0);mb.push();mb.tr(0,1.0,.3);mb.rx(.35);mb.box(0,0,0,.84,.04,.3,BLACK);                        // a control deck, tilted
      zCyl(mb,.2,.05,-.02,.0,.03,hex('#ff3a6a'),.6);mb.pop();
    mb.fin(.8,1);lathe(mb,.55,-.2,[[.1,.12],[.12,.16],[.03,.3],[.03,1.9],[.09,2.0],[0,2.2]],12,hex('#c8a24a')); // a turned post
  },
  /* optional: the few parts that move. Called every frame with the time in seconds; keep it under about 2,000 triangles.
     L is this.lights, so a light can flicker or pulse with the part it belongs to. */
  animate(mb,t,L){
    mb.fin(0,0);mb.sphere(.55,2.3+.04*Math.sin(t*2),-.2,.07,hex('#ffb347'),2.2+Math.sin(t*5)*.4,1);
    L[0].k=.7+.1*Math.sin(t*1.3);
  }
};
/*@@END CABINET@@*/

/* =====================================================================================
   THE VIEWER. Do not edit below this line.
   Drag to orbit, wheel or pinch to zoom, two fingers or right-drag to pan. The buttons choose a view.
   ?view=front|side|back|top|play|walk|turn  &light=arcade|studio  &person=0|1  &t=<seconds> (freezes time) in the address.
   ===================================================================================== */
(()=>{
const cv=document.getElementById('c'),hud=document.getElementById('hud'),errBox=document.getElementById('err');
const fail=m=>{errBox.hidden=false;errBox.textContent+=(errBox.textContent?'\n\n':'')+m;};
addEventListener('error',e=>fail((e.message||e)+(e.lineno?'  (line '+e.lineno+')':'')));
const gl=cv.getContext('webgl2',{antialias:false,alpha:false});
if(!gl){fail('This viewer needs WebGL 2.');return;}
const Q=new URLSearchParams(location.search);
const C=CABINET,SCREENS=C.screens||[],SIGNS=C.signs||[],LIGHTS=(C.lights||[]).slice(0,6),MAXB=C.max||{w:3,d:3,h:3},USEZ=C.useZ??1.2;
/* ---- programs ---- */
function prog(vs,fs){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))fail(gl.getShaderInfoLog(sh));gl.attachShader(p,sh);}
  gl.linkProgram(p);const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const nm=gl.getActiveUniform(p,i).name.replace('[0]','');u[nm]=gl.getUniformLocation(p,nm);}return {p,u};}
const VS=`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec3 aC;layout(location=3) in float aE;layout(location=4) in vec2 aT;layout(location=5) in vec2 aM;
uniform mat4 uVP;out vec3 vW;out vec3 vN;out vec3 vC;out float vE;out vec2 vT;out vec2 vM;
void main(){vW=aP;vN=aN;vC=aC;vE=aE;vT=aT;vM=aM;gl_Position=uVP*vec4(aP,1.);}`;
/* the arcade's own surface maths: gloss and metal from the mesh, point lights, a neon room to reflect, emissive on top */
const FS=`in vec3 vW;in vec3 vN;in vec3 vC;in float vE;in vec2 vT;in vec2 vM;
uniform vec3 uCam;uniform vec4 uL[32];uniform int uNL;uniform vec3 uAmbT;uniform vec3 uAmbB;uniform vec3 uFog;uniform float uFogD;uniform float uEnv;uniform sampler2D uTex;uniform float uTexK;
out vec4 o;
vec3 envR(vec3 r){
  float up=r.y,az=atan(r.z,r.x);
  vec3 c=mix(vec3(.016,.01,.03),vec3(.04,.025,.06),smoothstep(-.3,.5,up));
  float band=exp(-pow((up-.1)/.07,2.0)),tubes=smoothstep(.45,.95,sin(az*7.0)*.5+.5);
  c+=mix(vec3(1.,.12,.5),vec3(.12,.8,1.),.5+.5*sin(az*3.0+1.0))*band*(.18+tubes*.8);
  c+=vec3(1.,.9,.8)*step(.55,up)*smoothstep(.75,.97,sin(az*9.0)*sin(up*23.0))*1.4;
  c+=vec3(.9,.3,1.)*exp(-pow((up+.25)/.12,2.0))*.12;
  return c;}
void main(){
  if(uTexK>0.){vec3 t=texture(uTex,vT).rgb;o=vec4(pow(t,vec3(2.2))*uTexK,1.);return;}
  vec3 base=vC;vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
  vec3 V=normalize(uCam-vW);
  float gs=clamp(vM.x,0.,1.),mt=clamp(vM.y,0.,1.);
  vec3 dif=base*(1.0-mt*.85);
  vec3 col=dif*mix(uAmbB,uAmbT,n.y*.5+.5);
  float pw=mix(48.0,420.0,gs*gs),sk=mix(.35,2.2,gs);vec3 sc=mix(vec3(1),base*3.0+.05,mt);
  for(int i=0;i<16;i++){
    if(i>=uNL)break;
    vec4 a=uL[i*2],b=uL[i*2+1];vec3 d=a.xyz-vW;float dist=length(d);vec3 l=d/max(dist,1e-4);
    float att=clamp(1.0-dist/a.w,0.0,1.0);att*=att;
    float nd=max(dot(n,l),0.0);vec3 hv=normalize(l+V);float sp=pow(max(dot(n,hv),0.0),pw)*sk*step(0.0,dot(n,l));
    col+=(dif*nd+sp*sc)*b.rgb*b.a*att;
  }
  if(gs>0.0){float fv=max(dot(n,V),0.0),F=mix(.04+.96*pow(1.0-fv,5.0),1.0,mt);col+=envR(reflect(-V,n))*F*gs*sc*uEnv;}
  col+=base*vE;
  float f=1.0-exp(-length(uCam-vW)*uFogD);col=mix(col,uFog,f);
  o=vec4(col,1.);}`;
const VSP=`out vec2 vT;void main(){vec2 p=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.;vT=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const FSD=`in vec2 vT;uniform sampler2D uS;uniform vec2 uPx;uniform float uThr;out vec4 o;
void main(){vec3 c=texture(uS,vT).rgb*.5;for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)*uPx;c+=texture(uS,vT+d).rgb*.125;}
  if(uThr>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uThr*.7,uThr*1.6,l);c=min(c,vec3(12.));}o=vec4(c,1.);}`;
const FSU=`in vec2 vT;uniform sampler2D uS;uniform vec2 uPx;out vec4 o;
void main(){vec3 c=vec3(0);for(int i=0;i<8;i++){float a=float(i)*.785398;c+=texture(uS,vT+vec2(cos(a),sin(a))*uPx*(1.+float(i&1))).rgb;}o=vec4(c/8.,1.);}`;
const FSC=`in vec2 vT;uniform sampler2D uS;uniform sampler2D uB;uniform float uExp;out vec4 o;
void main(){vec3 c=texture(uS,vT).rgb+texture(uB,vT).rgb*.55;c*=uExp;
  c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  vec2 q=vT-.5;c*=1.-dot(q,q)*.55;o=vec4(pow(c,vec3(1./2.2)),1.);}`;
const P=prog(VS,FS),PD=prog(VSP,FSD),PU=prog(VSP,FSU),PC=prog(VSP,FSC);
const HDR=!!gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
/* ---- meshes ---- */
const S=56;
function mkMesh(dynamic){const vao=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);
  [[0,3,0],[1,3,12],[2,3,24],[3,1,36],[4,2,40],[5,2,48]].forEach(([i,n,off])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,S,off);});
  gl.bindVertexArray(null);return {vao,b,n:0,dynamic};}
function fill(m,mb){const a=new Float32Array(mb.d);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bufferData(gl.ARRAY_BUFFER,a,m.dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);m.n=a.length/14;return a;}
const draw=m=>{if(!m.n)return;gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.n);};
/* the cabinet */
const mCab=mkMesh(),mDyn=mkMesh(true),mFloor=mkMesh(),mMan=mkMesh();
let B={x0:-.5,x1:.5,y0:0,y1:2,z0:-.5,z1:.5},tris=0,bad=[];
try{
  const mb=new MB();C.build(mb);const a=fill(mCab,mb);tris=mCab.n/3;
  if(a.length){B={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(let i=0;i<a.length;i+=14){B.x0=Math.min(B.x0,a[i]);B.x1=Math.max(B.x1,a[i]);B.y0=Math.min(B.y0,a[i+1]);B.y1=Math.max(B.y1,a[i+1]);B.z0=Math.min(B.z0,a[i+2]);B.z1=Math.max(B.z1,a[i+2]);}}
  for(let i=0;i<a.length;i++)if(!Number.isFinite(a[i])){bad.push('the mesh has a NaN or infinite number in it');break;}
  if(mb.st.length)bad.push('push() without a matching pop()');
}catch(e){fail('CABINET.build threw: '+(e.stack||e));}
const BW=B.x1-B.x0,BD=B.z1-B.z0,BH=B.y1;
if(BW>MAXB.w+.01)bad.push('wider than the '+MAXB.w+' m allowed');if(BD>MAXB.d+.01)bad.push('deeper than the '+MAXB.d+' m allowed');if(BH>MAXB.h+.01)bad.push('taller than the '+MAXB.h+' m allowed');
if(B.y0<-.011)bad.push('goes '+(-B.y0).toFixed(2)+' m under the floor');if(tris>60000)bad.push('over 60,000 triangles');
if(!SCREENS.length)bad.push('no screen');
/* the floor: glossy black, a metre grid, and the box the cabinet has to fit in */
{const mb=new MB();mb.fin(.55,0);mb.box(0,-.05,0,40,.1,40,hex('#0a0810'));mb.fin(0,0);
  const g=hex('#3a2a5e');for(let i=-6;i<=6;i++){mb.box(i,.001,0,.012,.002,12,g,.5);mb.box(0,.001,i,12,.002,.012,g,.5);}
  const k=hex('#ff4fa3'),w=MAXB.w/2,d=MAXB.d/2,cz=(B.z0+B.z1)/2,cx=(B.x0+B.x1)/2;
  for(const [p,q] of [[[cx-w,cz-d],[cx+w,cz-d]],[[cx+w,cz-d],[cx+w,cz+d]],[[cx+w,cz+d],[cx-w,cz+d]],[[cx-w,cz+d],[cx-w,cz-d]]])mb.tube([p[0],.004,p[1]],[q[0],.004,q[1]],.006,k,1.2);
  fill(mFloor,mb);}
/* a 1.75 m player for scale, standing at the use point or sitting on the seat */
{const mb=new MB(),c=hex('#8a86a0'),e=.12;mb.fin(.1,0);
  if(C.seat){const [x,y,z]=C.seat.p;mb.push();mb.tr(x,y,z);mb.ry(C.seat.ry||0);
    for(const s of [-1,1]){mb.box(s*.1,.07,-.2,.13,.14,.46,c,e);mb.box(s*.1,-.17,-.4,.11,.46,.12,c,e);mb.box(s*.25,.52,-.14,.09,.09,.5,c,e);}
    mb.box(0,.4,.04,.4,.62,.22,c,e);mb.sphere(0,.87,.03,.115,c,e,1);mb.pop();
  }else{mb.push();mb.tr(0,0,USEZ);
    for(const s of [-1,1]){mb.box(s*.1,.43,0,.13,.86,.15,c,e);mb.box(s*.25,1.13,0,.09,.6,.11,c,e);}
    mb.box(0,1.17,0,.4,.62,.22,c,e);mb.sphere(0,1.63,0,.115,c,e,1);mb.pop();}
  fill(mMan,mb);}
/* screens and signs: flat textured quads */
function texOf(cvs){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cvs);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}
const flatM=s=>chain(mT(s.c[0],s.c[1],s.c[2]),mRX(s.tilt||0),mRY(s.ry||0),mS(s.w,s.h,1));
function flat(s,cvs,emi){const mb=new MB();mb.m=flatM(s);mb.quad([-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0],[1,1,1],0,QUV);const m=mkMesh();fill(m,mb);return {m,cvs,tex:texOf(cvs),emi,s};}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const WHITE=texOf(mk(2,2));
const FLATS=[];
SIGNS.forEach(s=>{const W=512,H=Math.max(16,Math.round(512*s.h/s.w)),c=mk(W,H),g=c.getContext('2d');
  if(s.bg!=='none'){g.fillStyle=s.bg||'#10061e';g.fillRect(0,0,W,H);}
  const lines=String(s.text).split('\n');let fs=H*.62/lines.length;g.textAlign='center';g.textBaseline='middle';
  const font=z=>g.font=(s.weight||800)+' '+z+'px '+(s.font||'system-ui,"Segoe UI",sans-serif');
  font(fs);const mw=Math.max(...lines.map(l=>g.measureText(l).width));if(mw>W*.9){fs*=W*.9/mw;font(fs);}
  g.fillStyle=s.col||'#58e8ff';g.shadowColor=s.col||'#58e8ff';g.shadowBlur=fs*.25;lines.forEach((l,i)=>g.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*fs*1.15));
  FLATS.push(flat(s,c,s.emi??1.6));});
const SCR=SCREENS.map((s,i)=>{const W=384,H=Math.max(16,Math.round(384*s.h/s.w)),c=mk(W,H);const f=flat(s,c,2.0);f.i=i;FLATS.push(f);return f;});
function paintScreen(f,t){const c=f.cvs,g=c.getContext('2d'),W=c.width,H=c.height;
  const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#1b0a3a');gr.addColorStop(.5,'#0a2a4a');gr.addColorStop(1,'#3a0a3a');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(88,232,255,.16)';for(let i=0;i<7;i++){const x=((t*40+i*90)%(W+120))-60;g.fillRect(x,0,28,H);}
  g.fillStyle='#ffffff';g.textAlign='center';g.textBaseline='middle';g.font='800 '+Math.round(H*.16)+'px system-ui,sans-serif';g.fillText(f.i?'SCREEN '+(f.i+1):(C.name||'SCREEN'),W/2,H*.44,W*.9);
  g.font='600 '+Math.round(H*.075)+'px system-ui,sans-serif';g.fillStyle='#9ff1ff';g.fillText('the game plays here · '+f.s.w.toFixed(2)+' × '+f.s.h.toFixed(2)+' m',W/2,H*.64,W*.9);
  g.fillStyle='rgba(0,0,0,.22)';for(let y=0;y<H;y+=3)g.fillRect(0,y,W,1);
  gl.bindTexture(gl.TEXTURE_2D,f.tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);}
/* ---- render targets ---- */
let VW=1,VH=1,SS=1,FB=null;
function target(w,h,depth){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,HDR?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,HDR?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);let r=null;
  if(depth){r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r);}
  return {t,f,r,w,h};}
function resize(){const dpr=Math.min(devicePixelRatio||1,2),w=Math.max(2,Math.round(cv.clientWidth*dpr)),h=Math.max(2,Math.round(cv.clientHeight*dpr));if(w===VW&&h===VH&&FB)return;
  VW=cv.width=w;VH=cv.height=h;SS=dpr>=2?1:2;
  if(FB)for(const x of [FB.s,...FB.b]){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f);if(x.r)gl.deleteRenderbuffer(x.r);}
  FB={s:target(w*SS,h*SS,true),b:[]};let bw=w>>1,bh=h>>1;for(let i=0;i<5&&bw>8&&bh>8;i++){FB.b.push(target(bw,bh));bw>>=1;bh>>=1;}}
/* ---- camera ---- */
const mid=[(B.x0+B.x1)/2,BH*.5,(B.z0+B.z1)/2],rad=Math.max(1.2,Math.hypot(BW,BH,BD)*.5);
const CAM={yaw:.6,pitch:.22,dist:rad*2.9,tgt:mid.slice(),fov:40,auto:true};
const S0=SCREENS[0];
const VIEWS={
  turn:()=>Object.assign(CAM,{yaw:.6,pitch:.22,dist:rad*2.9,tgt:mid.slice(),fov:40,auto:true}),
  front:()=>Object.assign(CAM,{yaw:0,pitch:.06,dist:rad*2.7,tgt:mid.slice(),fov:40,auto:false}),
  side:()=>Object.assign(CAM,{yaw:PI/2,pitch:.06,dist:rad*2.7,tgt:mid.slice(),fov:40,auto:false}),
  back:()=>Object.assign(CAM,{yaw:PI,pitch:.1,dist:rad*2.7,tgt:mid.slice(),fov:40,auto:false}),
  top:()=>Object.assign(CAM,{yaw:0,pitch:1.35,dist:rad*3.0,tgt:mid.slice(),fov:40,auto:false}),
  /* how it looks as you walk up to it across the floor */
  walk:()=>Object.assign(CAM,{yaw:.85,pitch:.1,dist:Math.max(3.6,rad*2.2),tgt:[mid[0],1.25,mid[2]],fov:55,auto:false}),
  /* what the arcade's camera shows while you play: square to the main screen */
  play:()=>{if(!S0)return VIEWS.front();const tl=S0.tilt||0,ry=S0.ry||0;const fy=40*PI/180,fx=2*Math.atan(Math.tan(fy/2)*VW/VH),d=Math.max((S0.h/2)/Math.tan(fy/2),(S0.w/2)/Math.tan(fx/2))*1.9;
    Object.assign(CAM,{yaw:Math.atan2(Math.sin(ry),Math.cos(tl)*Math.cos(ry)),pitch:Math.asin(-Math.sin(tl)*Math.cos(ry)),dist:d,tgt:S0.c.slice(),fov:40,auto:false});}
};
let view=Q.get('view')||'turn';(VIEWS[view]||VIEWS.turn)();
let studio=Q.get('light')==='studio',person=Q.get('person')!=='0';
const bar=document.getElementById('bar'),btn={};
function mkBtn(id,label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{fn();sync();};bar.appendChild(b);btn[id]=b;}
for(const [id,label] of [['turn','Turntable'],['front','Front'],['side','Side'],['back','Back'],['top','Top'],['walk','Walking up'],['play','Playing']])mkBtn(id,label,()=>{view=id;VIEWS[id]();});
mkBtn('light','Studio light',()=>{studio=!studio;});mkBtn('man','Player',()=>{person=!person;});
function sync(){for(const k in VIEWS)btn[k].classList.toggle('on',view===k);btn.light.classList.toggle('on',studio);btn.man.classList.toggle('on',person);}
sync();
const ptr=new Map();let pinch=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY,e.button]);CAM.auto=false;view='';sync();});
cv.addEventListener('pointerup',e=>{ptr.delete(e.pointerId);pinch=0;});cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);pinch=0;});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
  const pan=()=>{const k=CAM.dist*.0016,cy=Math.cos(CAM.yaw),sy=Math.sin(CAM.yaw);CAM.tgt[0]-=cy*dx*k;CAM.tgt[2]+=sy*dx*k;CAM.tgt[1]+=dy*k;};
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)CAM.dist=clamp(CAM.dist*pinch/d,.3,30);pinch=d;dx*=.5;dy*=.5;pan();}
  else if(p[2]===2||e.shiftKey)pan();
  else{CAM.yaw-=dx*.006;CAM.pitch=clamp(CAM.pitch+dy*.005,-.2,1.5);}});
cv.addEventListener('wheel',e=>{e.preventDefault();CAM.dist=clamp(CAM.dist*Math.exp(e.deltaY*.001),.3,30);},{passive:false});
function persp(fy,as,n,f){const t=1/Math.tan(fy/2),m=new Float32Array(16);m[0]=t/as;m[5]=t;m[10]=(f+n)/(n-f);m[11]=-1;m[14]=2*f*n/(n-f);return m;}
function lookAt(e,t){let zx=e[0]-t[0],zy=e[1]-t[1],zz=e[2]-t[2],l=Math.hypot(zx,zy,zz);zx/=l;zy/=l;zz/=l;let xx=zz,xz=-zx,xl=Math.hypot(xx,xz)||1;xx/=xl;xz/=xl;
  const yx=zy*xz,yy=zz*xx-zx*xz,yz=-zy*xx,m=new Float32Array(16);
  m[0]=xx;m[4]=0;m[8]=xz;m[12]=-(xx*e[0]+xz*e[2]);m[1]=yx;m[5]=yy;m[9]=yz;m[13]=-(yx*e[0]+yy*e[1]+yz*e[2]);m[2]=zx;m[6]=zy;m[10]=zz;m[14]=-(zx*e[0]+zy*e[1]+zz*e[2]);m[15]=1;return m;}
/* ---- the frame ---- */
const T0=performance.now(),TFIX=Q.has('t')?+Q.get('t'):null;let last=0,scrT=-1,dynErr=false,dynTris=0,dynTop=0;
const LU=new Float32Array(32*4);
function frame(now){
  requestAnimationFrame(frame);resize();
  const t=TFIX??(now-T0)/1000,dt=Math.min(.1,t-last);last=t;
  if(CAM.auto)CAM.yaw+=dt*.35;
  /* the moving parts */
  if(C.animate&&!dynErr){try{const mb=new MB();C.animate(mb,t,LIGHTS);fill(mDyn,mb);dynTris=mDyn.n/3;for(let i=1;i<mb.d.length;i+=14)if(mb.d[i]>dynTop)dynTop=mb.d[i];}catch(e){dynErr=true;fail('CABINET.animate threw: '+(e.stack||e));}}
  if(Math.floor(t*8)!==scrT){scrT=Math.floor(t*8);for(const f of SCR)paintScreen(f,t);}
  const cp=Math.cos(CAM.pitch),eye=[CAM.tgt[0]+Math.sin(CAM.yaw)*cp*CAM.dist,Math.max(.05,CAM.tgt[1]+Math.sin(CAM.pitch)*CAM.dist),CAM.tgt[2]+Math.cos(CAM.yaw)*cp*CAM.dist];
  const VP=mmul(persp(CAM.fov*PI/180,VW/VH,.05,80),lookAt(eye,CAM.tgt));
  /* lights: the room's own (pink and cyan house light, a warm fill; or a bright studio), then the cabinet's */
  const room=studio?[[3,4,4,14,1,.97,.92,2.4],[-4,3,2,14,.75,.85,1,1.5],[0,3.5,-4,14,1,1,1,1.3]]
                   :[[-3.2,3.6,2.6,9,1,.25,.6,.75],[3.2,3.6,2.2,9,.2,.75,1,.7],[0,3.8,-2.5,9,.7,.4,1,.5],[.6,2.6,3.4,7,1,.85,.7,.32]];
  let n=0;for(const L of room)LU.set(L,n++*8);for(const L of LIGHTS)LU.set([L.p[0],L.p[1],L.p[2],L.range,L.col[0],L.col[1],L.col[2],L.k],n++*8);
  gl.bindFramebuffer(gl.FRAMEBUFFER,FB.s.f);gl.viewport(0,0,FB.s.w,FB.s.h);
  const fog=studio?[.05,.05,.06]:[.012,.008,.02];gl.clearColor(fog[0],fog[1],fog[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  gl.useProgram(P.p);const u=P.u;gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uCam,eye);gl.uniform4fv(u.uL,LU);gl.uniform1i(u.uNL,n);
  const am=studio?2.6:1;gl.uniform3fv(u.uAmbT,[.24*am,.2*am+(studio?.1:0),.32*am]);gl.uniform3fv(u.uAmbB,[.07*am,.055*am+(studio?.03:0),.1*am]);
  gl.uniform3fv(u.uFog,fog);gl.uniform1f(u.uFogD,.03);gl.uniform1f(u.uEnv,studio?.7:.96);gl.uniform1f(u.uTexK,0);gl.uniform1i(u.uTex,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,WHITE);
  draw(mFloor);draw(mCab);draw(mDyn);if(person&&view!=='play')draw(mMan);
  gl.activeTexture(gl.TEXTURE0);for(const f of FLATS){gl.bindTexture(gl.TEXTURE_2D,f.tex);gl.uniform1f(u.uTexK,f.emi);draw(f.m);}
  /* bloom: down the chain, back up, then onto the picture */
  gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(null);
  const pass=(p,src,dst,px,thr)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:VW,dst?dst.h:VH);gl.useProgram(p.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform1i(p.u.uS,0);
    if(p.u.uPx)gl.uniform2f(p.u.uPx,px/src.w,px/src.h);if(p.u.uThr)gl.uniform1f(p.u.uThr,thr||0);gl.drawArrays(gl.TRIANGLES,0,3);};
  const b=FB.b;
  if(b.length){pass(PD,FB.s,b[0],SS,HDR?1.0:.82);for(let i=1;i<b.length;i++)pass(PD,b[i-1],b[i],1,0);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=b.length-1;i>0;i--)pass(PU,b[i],b[i-1],1.2);gl.disable(gl.BLEND);}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,VW,VH);gl.useProgram(PC.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,FB.s.t);gl.uniform1i(PC.u.uS,0);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,b.length?b[0].t:FB.s.t);gl.uniform1i(PC.u.uB,1);gl.uniform1f(PC.u.uExp,studio?1.0:1.25);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);
  const warn=bad.concat(dynTris>2500?['the moving parts are over 2,500 triangles']:[],dynTop>MAXB.h+.01?['a moving part reaches '+dynTop.toFixed(2)+' m, over the '+MAXB.h+' m allowed']:[]);
  hud.innerHTML='<b>'+(C.name||C.id||'CABINET')+'</b><br><span>'+BW.toFixed(2)+' m wide · '+BD.toFixed(2)+' m deep · '+BH.toFixed(2)+' m tall · '+Math.round(tris).toLocaleString()+' triangles'+(dynTris?' + '+Math.round(dynTris)+' moving':'')+(dynTop>BH+.005?' · moving parts reach '+dynTop.toFixed(2)+' m':'')+'</span>'
    +(warn.length?'<br><span class="bad">⚠ '+warn.join(' · ')+'</span>':'');
  window.__lab={tris,dynTris,w:BW,d:BD,h:BH,dynTop,warn,errors:errBox.textContent};
}
requestAnimationFrame(frame);
})();
</script>
</body></html>
```
