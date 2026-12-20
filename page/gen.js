// Generates static SVG figures for the formal write-up: no client-side script.
function enumerate(n, all){
  const W=n+2, SZ=W*W, CAP=2*n+8;
  const st=new Uint8Array(SZ), buf=new Int32Array((n+2)*CAP);
  const counts=new Array(n+1).fill(0), found=[], cur=[0];
  st[0]=1;
  function rec(size,depth,len){
    counts[size]++;
    if(size===n) found.push(cur.slice());
    if(size===n) return;
    const base=depth*CAP, nb=(depth+1)*CAP;
    for(let i=0;i<len;i++){
      const c=buf[base+i];
      if(st[c]!==2) continue;
      if(!all){
        const x=c%W; let k=0;
        if(x>0&&st[c-1]===1)k++;
        if(x<W-1&&st[c+1]===1)k++;
        if(c>=W&&st[c-W]===1)k++;
        if(c+W<SZ&&st[c+W]===1)k++;
        if(k!==1) continue;
      }
      st[c]=1; cur.push(c);
      let nn=0;
      for(let j=i+1;j<len;j++) buf[nb+nn++]=buf[base+j];
      const x=c%W, y=(c/W)|0;
      let a1=-1,a2=-1;
      if(x+1<W&&st[c+1]===0){st[c+1]=2;buf[nb+nn++]=c+1;a1=c+1;}
      if(y+1<W&&st[c+W]===0){st[c+W]=2;buf[nb+nn++]=c+W;a2=c+W;}
      rec(size+1,depth+1,nn);
      if(a1>=0)st[a1]=0; if(a2>=0)st[a2]=0;
      st[c]=2; cur.pop();
    }
  }
  let len=0; st[1]=2; buf[0]=1; len++; st[W]=2; buf[1]=W; len++;
  rec(1,0,len);
  return {counts,found,W};
}
function tile(cells,W,px,pad){
  const xs=cells.map(c=>c%W), ys=cells.map(c=>(c/W)|0);
  const x0=Math.min(...xs), y0=Math.min(...ys);
  const w=Math.max(...xs)-x0+1, h=Math.max(...ys)-y0+1;
  let r='';
  for(const c of cells){
    const x=(c%W)-x0, y=h-1-(((c/W)|0)-y0);
    r+=`<rect x="${x*px+pad}" y="${y*px+pad}" width="${px-1.2}" height="${px-1.2}" rx="0.8"/>`;
  }
  return `<svg width="${w*px+2*pad}" height="${h*px+2*pad}" viewBox="0 0 ${w*px+2*pad} ${h*px+2*pad}" class="an" aria-hidden="true">${r}</svg>`;
}
const plate = (n,px) => {
  const r = enumerate(n,false);
  return {svg: r.found.map(c=>tile(c,r.W,px,2)).join(''), count: r.counts[n]};
};
const out = {};
for (const n of [4,5,6]) out['p'+n] = plate(n, n<=5?15:12);
// loop figure: the single excluded 4-cell animal (2x2 block) drawn next to a counted one
const W=6;
const blk=[0,1,W,W+1];
const tre=[0,1,W+1,2*W+1];
out.blk = tile(blk,W,26,2);
out.tre = tile(tre,W,26,2);
require('fs').writeFileSync('figures.json', JSON.stringify(out));
console.log('n=4:',out.p4.count,'n=5:',out.p5.count,'n=6:',out.p6.count);
