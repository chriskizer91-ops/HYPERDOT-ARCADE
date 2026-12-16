/* =====================================================================================
   CABINETS FROM THE CABINET LAB (cabinet-lab/, at the repo's root)
   A Lab cabinet is one object: screens, signs, lights, build(mb) for what stands still and animate(mb,t,L) for what moves,
   all in the arcade's own mesh builder. build.py lifts each one out of its file in cabinet-lab/builds/ and wraps it in a
   function of its own (so its helpers' names can't meet the arcade's), as LAB.<id>.
   LabCabinet makes a Machine of one: walking up, the prompt, the camera move and the ← Arcade button all work as for any other.
   ===================================================================================== */
/* the two Lab helpers the back room didn't already have (zCyl and roundSlab are in m6_parts.js) */
/* a cylinder whose axis runs along x, from x0 to x1 */
function xCyl(mb,x0,x1,y,z,r,col,e=0,seg=16){mb.push();mb.tr(x0,y,z);mb.rz(-Math.PI/2);mb.cyl(0,0,0,r,x1-x0,seg,col,e);mb.pop();}
/* a turned shape round the y axis through (x,z): profile is [radius,y] points from bottom to top */
function lathe(mb,x,z,profile,seg,col,e=0){
  for(let i=0;i<profile.length-1;i++){const [r0,y0]=profile[i],[r1,y1]=profile[i+1];
    for(let k=0;k<seg;k++){const a0=k/seg*TAU,a1=(k+1)/seg*TAU,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1);
      const A=[x+c0*r0,y0,z+s0*r0],B=[x+c1*r0,y0,z+s1*r0],C=[x+c1*r1,y1,z+s1*r1],D=[x+c0*r1,y1,z+s0*r1];
      if(r0<1e-6)mb.tri(A,C,D,col,e);else if(r1<1e-6)mb.tri(A,B,C,col,e);else mb.quad(A,B,C,D,col,e);}}
}
/* a sign's lettering, drawn the way the Lab's viewer draws it */
function labSignTex(s){
  const W=512,H=Math.max(16,Math.round(512*s.h/s.w)),c=mkCanvas(W,H),g=c.getContext('2d');
  if(s.bg!=='none'){g.fillStyle=s.bg||'#10061e';g.fillRect(0,0,W,H);}
  const lines=String(s.text).split('\n');let fs=H*.62/lines.length;g.textAlign='center';g.textBaseline='middle';
  const font=z=>g.font=(s.weight||800)+' '+z+'px '+(s.font||'system-ui,"Segoe UI",sans-serif');
  font(fs);const mw=Math.max(...lines.map(l=>g.measureText(l).width));if(mw>W*.9){fs*=W*.9/mw;font(fs);}
  g.fillStyle=s.col||'#58e8ff';g.shadowColor=s.col||'#58e8ff';g.shadowBlur=fs*.25;lines.forEach((l,i)=>g.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*fs*1.15));
  return texFrom(c,false);
}
/* the floor a cabinet covers, whichever way it's turned: its rectangle laid as small blocks, so a turned one doesn't
   block the square round it (and the floor's contact shadow follows its real shape) */
function labBlock(a,x0,z0,x1,z1,cell=.45){
  const nx=Math.max(1,Math.ceil((x1-x0)/cell)),nz=Math.max(1,Math.ceil((z1-z0)/cell)),dx=(x1-x0)/nx,dz=(z1-z0)/nz;
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const P=[[0,0],[1,0],[0,1],[1,1]].map(([u,v])=>a.W(x0+(i+u)*dx,0,z0+(j+v)*dz)),xs=P.map(p=>p[0]),zs=P.map(p=>p[2]);
    block(Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs));}
}
function LabCabinet(o){
  const C=o.cab,a=Machine(Object.assign({useZ:C.useZ??1.5},o)),T=a.T;
  if(o.game.panel)a.verb='LOOK';
  (C.screens||[]).forEach((s,i)=>a.addScreen(i?o.game.id+'-'+(i+1):o.game.id,o.res||[384,216],s.c,s.tilt||0,s.w,s.h,
    {gain:2.3,ry:s.ry,col:o.col,noLoop:o.loop!==true}));
  /* its lights: the cabinet's own copies are what animate() changes; the room's follow them */
  const LL=(C.lights||[]).slice(0,6).map(l=>({p:l.p.slice(),col:l.col.slice(),range:l.range,k:l.k}));
  const RL=LL.map(l=>{const p=a.W(...l.p);return lightAt(p[0],p[1],p[2],l.range,l.col,l.k);});
  a.build=mb=>{
    /* once on its own, to measure it; then into the room */
    const m0=new MB();C.build(m0);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
    for(let i=0;i<m0.d.length;i+=14){if(m0.d[i+1]>1.2)continue;x0=Math.min(x0,m0.d[i]);x1=Math.max(x1,m0.d[i]);z0=Math.min(z0,m0.d[i+2]);z1=Math.max(z1,m0.d[i+2]);}
    mb.push();mb.m=mmul(mb.m,T);C.build(mb);mb.pop();
    for(const s of C.signs||[]){
      const M=chain(mT(s.c[0],s.c[1],s.c[2]),mRX(s.tilt||0),mRY(s.ry||0),mS(s.w,s.h,1));
      texQuad(T,[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([u,v])=>xf(M,u,v,0)),labSignTex(s),s.emi??1.6);}
    /* what you can't walk through: what stands below 1.2 m, pulled in a little (thin things poke out of most cabinets),
       and never as far forward as where the player stands */
    const k=o.inset??.15;labBlock(a,x0+k,z0+k,x1-k,Math.min(z1-k,(C.useZ??1.5)-.45));
  };
  /* the moving parts, rebuilt into one mesh: every frame when you're near, a few times a second from across the room */
  let dyn=null,lastT=-1;
  if(C.animate){
    a.onDraw=()=>{
      const t=W_.t;
      if(!dyn){dyn={vao:gl.createVertexArray(),b:gl.createBuffer(),n:0};gl.bindVertexArray(dyn.vao);gl.bindBuffer(gl.ARRAY_BUFFER,dyn.b);
        [[0,3,0],[1,3,12],[2,3,24],[3,1,36],[4,2,40],[5,2,48]].forEach(([i,n,off])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,56,off);});gl.bindVertexArray(null);}
      const d=Math.hypot(CH_.x-a.x,CH_.z-a.z),every=d<10?0:d<26?.085:.5;
      if(lastT<0||t-lastT>every||t<lastT){lastT=t;
        const mb=new MB();C.animate(mb,t,LL);
        gl.bindBuffer(gl.ARRAY_BUFFER,dyn.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mb.d),gl.DYNAMIC_DRAW);dyn.n=mb.d.length/14;
        LL.forEach((l,i)=>{const R=RL[i],p=a.W(...l.p);R.p[0]=p[0];R.p[1]=p[1];R.p[2]=p[2];R.col=l.col;R.range=l.range;R.k=l.k;});}
      if(dyn.n)drawLit(dyn,T);
    };
  }
  return a;
}
