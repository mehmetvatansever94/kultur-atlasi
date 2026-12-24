// Kelime listesinden kare bulmaca yerleşimi üretir (belirlenimci, en iyi denemeyi seçer).
window.buildCross = function (list) {
  const attempt = order => {
    const g = new Map(), placed = [], K = (r,c) => r+','+c;
    const fit = (w,r,c,d) => {
      const dr = d?1:0, dc = d?0:1; let cross = 0;
      if (g.has(K(r-dr,c-dc)) || g.has(K(r+dr*w.length,c+dc*w.length))) return -1;
      for (let i=0;i<w.length;i++){
        const y=r+dr*i, x=c+dc*i, cur=g.get(K(y,x));
        if (cur){ if (cur.ch!==w[i] || cur.d[d]) return -1; cross++; }
        else if (g.has(K(y-dc,x-dr)) || g.has(K(y+dc,x+dr))) return -1;
      }
      return cross;
    };
    const box = extra => { const p=[...g.keys()].map(k=>k.split(',').map(Number)).concat(extra);
      const ys=p.map(a=>a[0]), xs=p.map(a=>a[1]);
      return [Math.min(...ys),Math.min(...xs),Math.max(...ys),Math.max(...xs)]; };
    const put = (w,clue,r,c,d) => {
      [...w].forEach((ch,i)=>{const k=K(r+(d?i:0),c+(d?0:i)); const cell=g.get(k)||{ch,d:{}}; cell.d[d]=true; g.set(k,cell);});
      placed.push({a:w,clue,r,c,d});
    };
    put(order[0][0],order[0][1],0,0,0);
    let rest = order.slice(1), moved = true;
    while (moved && rest.length){
      moved = false;
      for (const [w,clue] of [...rest]){
        let best=null;
        for (const [k,cell] of g) for (let i=0;i<w.length;i++){
          if (w[i]!==cell.ch) continue;
          const [y,x]=k.split(',').map(Number);
          for (const d of [0,1]){
            const r=y-(d?i:0), c=x-(d?0:i), n=fit(w,r,c,d);
            if (n<1) continue;
            const b=box([[r,c],[r+(d?w.length-1:0),c+(d?0:w.length-1)]]);
            const W=b[3]-b[1]+1, H=b[2]-b[0]+1;
            if (W>10 || H>12) continue;
            const score=n*20-W*H;
            if (!best||score>best.score) best={r,c,d,score};
          }
        }
        if (best){ put(w,clue,best.r,best.c,best.d); rest=rest.filter(e=>e[0]!==w); moved=true; }
      }
    }
    const b=box([]);
    placed.forEach(p=>{p.r-=b[0];p.c-=b[1];});
    return {words:placed, rows:b[2]-b[0]+1, cols:b[3]-b[1]+1};
  };
  let best=null, seed=7;
  const rnd = () => (seed = (seed*48271) % 2147483647) / 2147483647;
  for (let s=0;s<300;s++){
    const o=[...list];
    for (let i=o.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; }
    const t=attempt(o), score=t.words.length*1000-t.rows*t.cols;
    if (!best||score>best.score) best={...t,score};
  }
  const starts=[...new Set(best.words.map(w=>w.r*100+w.c))].sort((a,b)=>a-b);
  best.words.forEach(w=>w.no=starts.indexOf(w.r*100+w.c)+1);
  best.words.sort((a,b)=>a.d-b.d||a.no-b.no);
  return best;
};
