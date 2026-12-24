const $ = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let save = {stamps:{}};
try { save = JSON.parse(localStorage.getItem('atlas')) || save; } catch {}
const persist = () => { try { localStorage.setItem('atlas', JSON.stringify(save)); } catch {} };
save.best = save.best || {};
let st = {screen:'home'};
// --- oyun hissi: ses, titreşim, konfeti, puan ---
let audio;
function beep(notes, type='sine'){
  if (save.mute) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    notes.forEach((f,i)=>{ const o=audio.createOscillator(), g=audio.createGain(), t=audio.currentTime+i*.09;
      o.type=type; o.frequency.value=f; g.gain.setValueAtTime(.12,t); g.gain.exponentialRampToValueAtTime(.001,t+.16);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t+.17); });
  } catch {}
}
const sfx = { tap:()=>beep([520]), good:()=>beep([523,659,784]), bad:()=>beep([200,150],'square'), win:()=>beep([523,659,784,1047,784,1047]) };
const buzz = ms => { try { navigator.vibrate?.(ms); } catch {} };
function addScore(n){
  st.points = (st.points||0) + n;
  const f = document.createElement('div'); f.className='float'; f.textContent=(n>0?'+':'')+n; document.body.append(f); setTimeout(()=>f.remove(),900);
}
function confetti(){
  for (let i=0;i<60;i++){ const c=document.createElement('i'); c.className='confetti';
    c.style.cssText=`left:${Math.random()*100}vw;background:${['#1E3A8A','#14858A','#C8432B','#E5A43A'][i%4]};animation-delay:${Math.random()*.6}s`;
    document.body.append(c); setTimeout(()=>c.remove(),3200); }
}
// --- ilerleme ---
const key = (c,t) => c.id+t.id;
const playable = c => (c.topics||[]).filter(t=>t.cards);
const stampCount = () => Object.keys(save.stamps).length;
const starsOf = k => save.stamps[k] === true ? 1 : save.stamps[k] || 0;
const unlocked = i => save.open || i===0 || playable(CONTENT[i-1]).some(t=>save.stamps[key(CONTENT[i-1],t)]);
const total = () => Object.values(save.best).reduce((a,b)=>a+b,0) + (save.bonus||0);
const rank = () => [['Yeni gezgin',0],['Kaşif',1],['Kültür dostu',3],['Kültür elçisi',5],['Kültür ustası',8]].filter(r=>stampCount()>=r[1]).pop()[0];
const starRow = n => `<span class="stars" aria-label="${n} yıldız">${[1,2,3].map(i=>`<span class="${i<=n?'on':''}">★</span>`).join('')}</span>`;
const country = () => CONTENT.find(c => c.id === st.c);
const topic = () => country().topics.find(t => t.id === st.t);
const go = (screen, extra={}) => { st = {...st, screen, ...extra}; render(); window.scrollTo(0,0); };

const art = (key, image) =>
  `<div class="art"><svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[key]||''}</svg>` +
  ((window.GORSELLER||[]).includes(image) ? `<img src="${image}" alt="" onerror="this.remove()">` : '') + `</div>`;
const back = (to, label) => `<button class="back" data-go="${to}">← ${label}</button>`;
const shuffle = a => { for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
function newWord(i){
  const a = topic().words[i].a;
  const extra = shuffle([...'ABDEIKLMNRSTU']).slice(0,2);
  go('word', {i, letters:shuffle([...a, ...extra]), picked:[]});
}
function newCross(){
  const x = buildCross(topic().cross);
  const cells = {};
  x.words.forEach((w,wi)=>[...w.a].forEach((ch,i)=>{
    const k=(w.r+(w.d?i:0))+','+(w.c+(w.d?0:i));
    cells[k] = cells[k] || {ch, val:'', w:[]}; cells[k].w.push(wi);
    if (!i) cells[k].no = w.no;
  }));
  go('cross', {x, cells, sel:0, pos:0});
}
const keysOf = w => [...w.a].map((_,i)=>(w.r+(w.d?i:0))+','+(w.c+(w.d?0:i)));
const solvedWord = w => keysOf(w).every(k => st.cells[k].val === st.cells[k].ch);

const options = (q, attr) => {
  const done = st.ans!=null;
  return mix(q.o.map((_,i)=>i), seeded(q.q)).map(i=>`<button class="option ${done&&i===q.r?'ok':done&&i===st.ans?'bad':''}" ${attr}="${i}">${q.o[i]}${done&&i===q.r?' ✓':done&&i===st.ans?' ✕':''}</button>`).join('');
};
// yanlış bilinen sorular tekrar listesine girer
const remember = (q, right) => {
  const rest = (save.wrong||[]).filter(x=>x!==q.q);
  save.wrong = right ? rest : [...rest, q.q]; persist();
};
// yarım kalan bölüm: içerik değiştiyse eski kayıt kullanılmaz
const RUN = ['cards','word','quiz','cross'];
const signature = t => seeded(JSON.stringify([t.cards,t.words,t.quiz,t.cross]))();
const savedRun = (c,t) => { const r=save.run?.[c.id+t.id]; return r && r.v===signature(t) && (r.s.screen!=='cards'||r.s.i>0) ? r.s : null; };

const screens = {
  home(){
    return `<header class="row between"><div><p>${rank()} · ${total()} puan</p><h1>Bugün nereyi keşfedelim?</h1></div>
    <button class="icon" data-act="mute" aria-label="Ses ${save.mute?'kapalı':'açık'}">${save.mute?'🔇':'🔊'}</button></header>
    ${dailyCard()}
    ${save.wrong?.length?`<button class="passport review" data-act="review"><b>Yanlışlarını tekrar et</b><em>${save.wrong.length} soru →</em></button>`:''}
    ${CONTENT.map((c,i)=>{ const open=unlocked(i), done=playable(c).filter(t=>save.stamps[key(c,t)]).length;
      return open ? `<button class="country" data-country="${c.id}"><div class="thumb">${art(c.art,c.image)}</div><span><b>${c.name}</b><small>${done}/${playable(c).length} damga</small></span><i>${done?'Devam':'Başla'}</i></button>`
      : `<div class="country locked"><div class="thumb">🔒</div><span><b>${c.name}</b><small>${CONTENT[i-1].name} damgası alınca açılır</small></span></div>`; }).join('')}
    <button class="topic open" data-act="freeLink"><s class="mosaic"><i></i><i></i><i></i><i></i></s><span><b>Bağlantı</b><small>16 kelimeyi 4 ülkeye ayır</small></span></button>
    <button class="passport" data-go="passport"><b>Kültür pasaportun</b><em>${stampCount()} damga →</em></button>
    <label class="trial"><input type="checkbox" data-open ${save.open?'checked':''}> Deneme modu: tüm ülkeleri aç</label>`;
  },
  passport(){
    const all = CONTENT.flatMap(c=>playable(c).map(t=>({c,t,k:key(c,t)})));
    return `${back('home','Atlas')}<h1>Pasaportun</h1><p>${rank()} · ${total()} puan</p><div class="pages">${all.map(({c,t,k})=>save.stamps[k]
      ? `<div class="mini got"><b>${c.name}</b><small>${t.name}</small>${starRow(starsOf(k))}</div>`
      : `<div class="mini"><b>${c.name}</b><small>${t.name}</small><small>boş</small></div>`).join('')}</div>
    <h2>Rozetler</h2><div class="pages">${badges().map(([name,how,got])=>`<div class="mini badge ${got?'got':''}"><b>${got?'🏅 ':''}${name}</b><small>${how}</small></div>`).join('')}</div>`;
  },
  topics(){
    const c = country();
    return `${back('home','Atlas')}<h1>${c.name}</h1><p>Önce gör ve oku, sonra bulmacayla pekiştir.</p>` +
    c.topics.map(t => t.cards
      ? (savedRun(c,t)?`<button class="restart" data-restart="${t.id}">${t.name}: baştan başla</button>`:'') + `<button class="topic open" data-topic="${t.id}"><s>${art(t.cards[0].art)}</s><span><b>${t.name}</b><small>${savedRun(c,t)?'Kaldığın yerden devam et':save.stamps[key(c,t)]?'En iyi: '+(save.best[key(c,t)]||0)+' puan':'Kartlar · kelimeler · sorular · kare bulmaca'}</small></span>${save.stamps[key(c,t)]?starRow(starsOf(key(c,t))):''}</button>`
      : `<div class="topic"><s style="background:${t.color}"></s><span><b>${t.name}</b><small>Yakında</small></span></div>`).join('');
  },
  cards(){
    const list = topic().cards, c = list[st.i];
    return `${back('topics','Bölümler')}<div class="bar">${list.map((_,i)=>`<span class="${i<=st.i?'on':''}"></span>`).join('')}</div>
    <article class="${c.surprise?'surprise':''}">${art(c.art,c.image)}<div><h1>${c.title}</h1><strong>${c.sub}</strong><p>${c.text}</p></div></article>
    <button class="primary bottom" data-act="nextCard">${st.i<list.length-1?'Sıradaki kart':'Bulmacaya geç'}</button>`;
  },
  word(){
    const list = topic().words, w = list[st.i];
    const typed = st.picked.map(i=>st.letters[i]).join(''), full = typed.length===w.a.length, ok = typed===w.a;
    return `${back('cards','Kartlar')}<p>Kelime bulmaca · ${st.i+1} / ${list.length}</p><div class="pic">${art(w.art)}</div><h2>${w.clue}</h2>
    <div class="slots ${ok?'ok':full?'bad':''}">${[...w.a].map((_,i)=>`<span>${typed[i]||''}</span>`).join('')}</div>
    <p class="msg" role="status">${ok?'Doğru!':full?'Olmadı, sil ve tekrar dene.':''}</p>
    <div class="letters">${st.letters.map((l,i)=>`<button data-letter="${i}" ${st.picked.includes(i)?'disabled':''}>${l}</button>`).join('')}</div>
    ${ok?`<button class="primary bottom" data-act="nextWord">Devam</button>`
        :`<div class="row bottom"><button data-act="erase">Sil</button><button data-act="hint">İpucu</button></div>`}`;
  },
  quiz(){
    const list = topic().quiz, q = list[st.i], done = st.ans!=null;
    return `${back('topics','Bölümler')}<p>Bilgi sorusu · ${st.i+1} / ${list.length}</p><h1>${q.q}</h1>
    ${options(q,'data-answer')}
    ${done?`<p role="status">${q.e}</p><button class="primary bottom" data-act="nextQ">${st.i<list.length-1?'Devam':'Büyük bulmacaya geç'}</button>`:''}`;
  },
  cross(){
    const {x,cells,sel} = st, w = x.words[sel], active = keysOf(w), cur = active[st.pos];
    const all = x.words.every(solvedWord);
    let grid = '';
    for (let r=0;r<x.rows;r++) for (let c=0;c<x.cols;c++){
      const k=r+','+c, cell=cells[k];
      if (!cell){ grid+='<span></span>'; continue; }
      const cls=[cell.w.some(i=>solvedWord(x.words[i]))?'ok':'', active.includes(k)?'act':'', k===cur&&!all?'cur':''].join(' ');
      grid+=`<button class="${cls}" data-cell="${k}" aria-label="Satır ${r+1}, sütun ${c+1} ${cell.val}">${cell.no?`<sup>${cell.no}</sup>`:''}${cell.val}</button>`;
    }
    const wrong = !solvedWord(w) && active.every(k=>cells[k].val);
    return `<div class="row between">${back('topics','Bölümler')}<b>Büyük bulmaca · ${x.words.filter(solvedWord).length}/${x.words.length}</b></div>
    <div class="grid" style="--cols:${x.cols}">${grid}</div>
    <div class="clue"><button data-act="prev" aria-label="Önceki ipucu">‹</button><p><b>${w.no} ${w.d?'yukarıdan aşağı':'soldan sağa'}</b><br>${w.clue}${wrong?' <em>— yanlış harf var</em>':''}</p><button data-act="next" aria-label="Sonraki ipucu">›</button></div>
    ${all?`<button class="primary bottom" data-act="stamp">Damganı al</button>`
      :`<div class="keys bottom">${['ERTYUIOPĞÜ','ASDFGHJKLŞİ','ZCVBNMÖÇ'].map(row=>`<div>${[...row].map(l=>`<button data-key="${l}">${l}</button>`).join('')}${row[0]==='Z'?'<button class="wide" data-act="del" aria-label="Sil">⌫</button><button class="wide" data-act="reveal">İpucu</button>':''}</div>`).join('')}</div>`}`;
  },
  done(){
    return `<div class="center"><div class="stamp"><b>${country().name.toLocaleUpperCase('tr')}</b><span>${topic().name}</span></div>${starRow(st.stars)}<h1>${st.points} puan</h1>
    <p>${topic().quiz.length} sorudan ${st.score} tanesini bildin, ${st.hints} ipucu kullandın.</p><p><b>Unvanın: ${rank()}</b></p></div>
    <button class="primary bottom" data-go="home">Atlasa dön</button>`;
  }
};
let shown = '';
function render(){
  if (RUN.includes(st.screen)) { save.run = save.run||{}; save.run[st.c+st.t] = {v:signature(topic()), s:st}; persist(); }
  const id = [st.screen, st.i, st.t, st.c].join(); // giriş animasyonu yalnız yeni ekranda
  $.innerHTML = screens[st.screen](); $.className = st.screen + (id===shown?'':' enter'); shown = id;
}

function type(letter){
  const keys = keysOf(st.x.words[st.sel]), cell = st.cells[keys[st.pos]];
  const before = st.x.words.filter(solvedWord).length;
  if (!cell.w.some(i=>solvedWord(st.x.words[i]))) cell.val = letter;
  if (st.pos < keys.length-1) st.pos++;
  const gained = st.x.words.filter(solvedWord).length - before;
  if (gained) { addScore(50*gained); sfx.good(); buzz(30); } else sfx.tap();
  // kelime çözülünce sıradaki çözülmemiş ipucuna geç
  if (solvedWord(st.x.words[st.sel])) {
    const n = st.x.words.length;
    for (let d=1; d<n; d++){ const j=(st.sel+d)%n; if (!solvedWord(st.x.words[j])) { st.sel=j; st.pos=0; break; } }
  }
  render();
}
function pick(j){
  const a = topic().words[st.i].a;
  if (j<0 || st.picked.length>=a.length) return;
  st.picked.push(j);
  if (st.picked.length===a.length){
    if (st.picked.map(i=>st.letters[i]).join('')===a){ addScore(100); sfx.good(); buzz(30); }
    else { sfx.bad(); buzz(120); }
  } else sfx.tap();
  render();
}
const acts = {
  nextCard(){ st.i < topic().cards.length-1 ? go('cards',{i:st.i+1}) : newWord(0); },
  nextWord(){ st.i < topic().words.length-1 ? newWord(st.i+1) : go('quiz',{i:0,ans:null,score:0}); },
  erase(){ st.picked.pop(); render(); },
  hint(){
    const a = topic().words[st.i].a; let n = 0;
    while (n < st.picked.length && st.letters[st.picked[n]] === a[n]) n++;
    st.picked.length = n; st.hints++;
    pick(st.letters.findIndex((l,j)=>l===a[n] && !st.picked.includes(j)));
  },
  nextQ(){ st.i < topic().quiz.length-1 ? go('quiz',{i:st.i+1,ans:null}) : newCross(); },
  prev(){ const n=st.x.words.length; st.sel=(st.sel+n-1)%n; st.pos=0; render(); },
  next(){ st.sel=(st.sel+1)%st.x.words.length; st.pos=0; render(); },
  del(){
    const keys = keysOf(st.x.words[st.sel]);
    if (!st.cells[keys[st.pos]].val && st.pos) st.pos--;
    const cell = st.cells[keys[st.pos]];
    if (!cell.w.some(i=>solvedWord(st.x.words[i]))) cell.val='';
    render();
  },
  reveal(){
    const keys = keysOf(st.x.words[st.sel]);
    const i = keys.findIndex(k=>st.cells[k].val!==st.cells[k].ch);
    if (i<0) return acts.next();
    st.pos = i; st.hints++; type(st.cells[keys[i]].ch);
  },
  mute(){ save.mute=!save.mute; persist(); sfx.tap(); render(); },
  stamp(){
    const k = st.c+st.t, stars = st.hints<=1 && st.score===topic().quiz.length ? 3 : st.hints<=4 ? 2 : 1;
    save.stamps[k] = Math.max(starsOf(k), stars);
    save.best[k] = Math.max(save.best[k]||0, st.points); delete save.run?.[k]; persist();
    go('done',{stars}); sfx.win(); buzz([40,60,80]); confetti();
  }
};
$.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.go) return go(d.go, d.go==='cards'?{i:0,points:0,hints:0}:{});
  if (d.country) return go('topics',{c:d.country});
  if (d.topic) {
    const run = savedRun(country(), country().topics.find(t=>t.id===d.topic));
    if (run) { st = run; render(); return window.scrollTo(0,0); }
    return go('cards',{t:d.topic,i:0,points:0,hints:0});
  }
  if (d.restart) { delete save.run[st.c+d.restart]; persist(); return render(); }
  if (d.act) return acts[d.act]();
  if (d.letter) return pick(+d.letter);
  if (d.answer && st.ans==null) { st.ans=+d.answer; remember(topic().quiz[st.i], st.ans===topic().quiz[st.i].r); if (st.ans===topic().quiz[st.i].r) { st.score++; addScore(100); sfx.good(); } else { sfx.bad(); buzz(120); } return render(); }
  if (d.cell) {
    const ids = st.cells[d.cell].w;
    const cur = keysOf(st.x.words[st.sel])[st.pos];
    if (!ids.includes(st.sel)) st.sel = ids[0];
    else if (cur===d.cell && ids.length>1) st.sel = ids.find(i=>i!==st.sel);
    st.pos = keysOf(st.x.words[st.sel]).indexOf(d.cell); return render();
  }
  if (d.key) type(d.key);
});
$.addEventListener('change', e => { if (e.target.matches('[data-open]')) { save.open=e.target.checked; persist(); render(); } });
// --- günlük görev, seri ve Bağlantı ---
const dayKey = (d=new Date()) => [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
const yesterday = () => { const d=new Date(); d.setDate(d.getDate()-1); return dayKey(d); };
const streak = () => { const s=save.streak; return s && (s.last===dayKey() || s.last===yesterday()) ? s.n : 0; };
const doneToday = () => save.streak?.last === dayKey();
// aynı gün herkeste aynı görev çıksın diye tarihten tohumlanan rastgele sayı
function seeded(text){ let h=2166136261; for (const ch of text) h=Math.imul(h^ch.charCodeAt(0),16777619);
  return () => { h=Math.imul(h^(h>>>15),2246822507); h=Math.imul(h^(h>>>13),3266489909); return ((h^=h>>>16)>>>0)/4294967296; }; }
const mix = (a, rnd) => { const o=[...a]; for (let i=o.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } return o; };
const allQuestions = () => CONTENT.flatMap(c=>playable(c).flatMap(t=>t.quiz.map(q=>({...q, country:c.name}))));
function makeLink(rnd){
  const tiles = mix(Object.entries(GRUPLAR).flatMap(([c,words])=>mix(words,rnd).slice(0,4).map(w=>({w,c}))), rnd);
  return {tiles, sel:[], found:[], miss:0, msg:''};
}
function dailyCard(){
  const n = streak();
  const half = save.daily?.day===dayKey() && save.daily.answers.length;
  return doneToday()
    ? `<button class="daily done" data-go="streak"><span><b>Bugünkü görev tamam ✓</b><small>Sonucunu gör ve paylaş</small></span><em>🔥 ${n} gün</em></button>`
    : `<button class="daily" data-act="startDaily"><span><b>Günün görevi</b><small>${half?'Kaldığın yerden devam et':'3 soru + 1 Bağlantı'}</small></span><em>🔥 ${n} gün</em></button>`;
}
const countryName = id => CONTENT.find(c=>c.id===id).name;
screens.dq = () => {
  const q = st.qs[st.i], done = st.ans!=null;
  return `${back('home','Atlas')}<p>Günün görevi · soru ${st.i+1} / 3 · ${q.country}</p><h1>${q.q}</h1>
  ${options(q,'data-da')}
  ${done?`<p role="status">${q.e}</p><button class="primary bottom" data-act="nextDq">${st.i<2?'Devam':'Bağlantıya geç'}</button>`:''}`;
};
screens.link = () => {
  const L = st.link, lost = L.miss>=4, won = L.found.length===4, over = lost||won;
  const groups = lost ? Object.keys(GRUPLAR) : L.found;
  return `${back('home','Atlas')}<h1>Bağlantı</h1><p>Aynı ülkeye ait 4 kelimeyi seç.</p>
  ${groups.map(c=>`<div class="group g-${c}"><b>${countryName(c)}</b><span>${L.tiles.filter(t=>t.c===c).map(t=>t.w).join(' · ')}</span></div>`).join('')}
  <div class="tiles">${over?'':L.tiles.map((t,i)=>L.found.includes(t.c)?'':`<button data-tile="${i}" class="${L.sel.includes(i)?'sel':''}" aria-pressed="${L.sel.includes(i)}">${t.w}</button>`).join('')}</div>
  <p class="msg" role="status">${won?'Dört grubu da buldun!':lost?'Hakkın bitti, doğru gruplar yukarıda.':L.msg}</p>
  ${over
    ? `<button class="primary bottom" data-act="${L.daily?'finishDaily':'freeLink'}">${L.daily?'Görevi bitir':'Yeni bulmaca'}</button>`
    : `<p class="msg">Kalan hata hakkı: ${'●'.repeat(4-L.miss)}${'○'.repeat(L.miss)}</p><div class="row bottom"><button data-act="clearLink">Temizle</button><button class="primary" data-act="checkLink" ${L.sel.length===4?'':'disabled'}>Kontrol et</button></div>`}`;
};
screens.streak = () => {
  const p = save.daily?.marks ? save.daily : null;
  return `<div class="center"><div class="flame">🔥</div><h1>${streak()} günlük seri</h1>
  ${p?`<p>${p.marks.filter(Boolean).length} soru ve ${p.found.length} grup doğru. +${p.gain} puan</p><p class="marks">${squares(p)}</p>`:''}
  <p>En uzun serin: ${save.streak.best} gün</p><p class="msg" role="status">${st.note||''}</p></div>
  ${p?`<button class="primary bottom" data-act="share">Sonucu paylaş</button><button data-go="home">Atlasa dön</button>`:`<button class="primary bottom" data-go="home">Atlasa dön</button>`}`;
};
const squares = p => `Sorular ${p.marks.map(m=>m?'🟩':'🟥').join('')}<br>Bağlantı ${'🟩'.repeat(p.found.length)}${'⬜'.repeat(4-p.found.length)} (${p.miss} hata)`;
screens.rq = () => {
  const q = st.qs[st.i];
  if (!q) return `<div class="center"><h1>Tekrar bitti</h1><p>${st.qs.length} sorudan ${st.score} tanesini bu kez bildin.</p></div><button class="primary bottom" data-go="home">Atlasa dön</button>`;
  return `${back('home','Atlas')}<p>Tekrar · ${st.i+1} / ${st.qs.length} · ${q.country}</p><h1>${q.q}</h1>${options(q,'data-rq')}
  ${st.ans!=null?`<p role="status">${q.e}</p><button class="primary bottom" data-act="nextRq">${st.i<st.qs.length-1?'Devam':'Bitir'}</button>`:''}`;
};
const badges = () => {
  const stamps = Object.keys(save.stamps), best = save.streak?.best||0;
  const all = CONTENT.flatMap(c=>playable(c).map(t=>key(c,t)));
  return [
    ['İlk damga','Bir bölümü bitir', stamps.length>0],
    ['Üç yıldız','Bir bölümden 3 yıldız al', stamps.some(k=>starsOf(k)===3)],
    ['Hatasız Bağlantı','Hiç hata yapmadan 4 grubu bul', !!save.flawless],
    ['Alışkanlık','3 günlük seri yap', best>=3],
    ['Sadık gezgin','7 günlük seri yap', best>=7],
    ['Dünya turu','Her ülkeden bir damga al', CONTENT.every(c=>playable(c).some(t=>save.stamps[key(c,t)]))],
    ['Tam pasaport','Bütün damgaları topla', all.every(k=>save.stamps[k])]
  ];
};
Object.assign(acts, {
  startDaily(){
    const day=dayKey(), rnd=seeded(day), qs=mix(allQuestions(),rnd).slice(0,3), link={...makeLink(rnd), daily:true};
    // yarım kalan görev kaldığı yerden devam eder; verilen cevaplar ve yapılan hatalar geri alınamaz
    if (save.daily?.day!==day) save.daily = {day, answers:[], found:[], miss:0};
    const p=save.daily, i=p.answers.length;
    link.found=[...p.found]; link.miss=p.miss;
    go(i<3?'dq':'link', {qs, i, ans:null, score:p.answers.filter((a,j)=>a===qs[j].r).length, link});
  },
  nextDq(){ st.i<2 ? go('dq',{i:st.i+1,ans:null}) : go('link'); },
  freeLink(){ go('link',{link:makeLink(Math.random)}); },
  clearLink(){ st.link.sel=[]; st.link.msg=''; render(); },
  checkLink(){
    const L=st.link, picked=L.sel.map(i=>L.tiles[i].c);
    if (picked.length!==4) return;
    const most=Math.max(...picked.map(c=>picked.filter(x=>x===c).length));
    if (most===4){ L.found.push(picked[0]); L.sel=[]; L.msg='Doğru grup!'; L.found.length===4 ? (sfx.win(), confetti()) : sfx.good(); buzz(30); if (L.found.length===4 && !L.miss) { save.flawless=true; persist(); } }
    else { L.miss++; L.msg = most===3 ? 'Çok yakın: biri farklı.' : 'Bu dörtlü aynı gruptan değil.'; sfx.bad(); buzz(120); }
    if (L.daily){ save.daily.found=[...L.found]; save.daily.miss=L.miss; persist(); }
    render();
  },
  finishDaily(){
    if (!doneToday()){
      const n = save.streak?.last===yesterday() ? save.streak.n+1 : 1;
      const gain = st.score*100 + st.link.found.length*50;
      Object.assign(save.daily, {gain, marks:st.qs.map((q,i)=>save.daily.answers[i]===q.r), found:[...st.link.found], miss:st.link.miss});
      save.bonus = (save.bonus||0) + gain;
      save.streak = {last:dayKey(), n, best:Math.max(n, save.streak?.best||0)};
      persist(); sfx.win(); confetti(); go('streak',{note:''});
    } else go('home');
  },
  review(){
    const qs = allQuestions().filter(q=>save.wrong.includes(q.q));
    if (!qs.length) { save.wrong=[]; persist(); return render(); } // içerikten kalkmış sorular
    go('rq',{qs, i:0, ans:null, score:0});
  },
  nextRq(){ go('rq',{i:st.i+1, ans:null}); },
  async share(){
    const url = location.hostname.endsWith('github.io') ? '\n'+location.origin+location.pathname : '';
    const text = `Kültür Atlası · ${save.daily.day.split('-').reverse().join('.')}\n${squares(save.daily).replace('<br>','\n')}\n🔥 ${streak()} gün${url}`;
    // paylaşım penceresi yoksa ya da engelliyse panoya kopyalanır
    try { if (navigator.share) return await navigator.share({text}); }
    catch (e) { if (e.name==='AbortError') return; }
    try { await navigator.clipboard.writeText(text); st.note='Kopyalandı.'; }
    catch { st.note='Paylaşılamadı.'; }
    render();
  }
});
$.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.da && st.ans==null){ const q=st.qs[st.i]; st.ans=+d.da; save.daily.answers[st.i]=st.ans; remember(q, st.ans===q.r); if (st.ans===q.r){ st.score++; sfx.good(); } else { sfx.bad(); buzz(120); } return render(); }
  if (d.rq && st.ans==null){ const q=st.qs[st.i]; st.ans=+d.rq; remember(q, st.ans===q.r); if (st.ans===q.r){ st.score++; sfx.good(); } else { sfx.bad(); buzz(120); } return render(); }
  if (d.tile){
    const L=st.link, i=+d.tile;
    L.sel = L.sel.includes(i) ? L.sel.filter(x=>x!==i) : L.sel.length<4 ? [...L.sel,i] : L.sel;
    L.msg=''; sfx.tap(); render();
  }
});
// bilgisayarda klavyeyle yazma
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !['word','cross'].includes(st.screen)) return;
  const l = e.key.length===1 ? e.key.toLocaleUpperCase('tr') : '';
  if (st.screen==='word') {
    if (e.key==='Backspace') { e.preventDefault(); return acts.erase(); }
    if (l) pick(st.letters.findIndex((x,j)=>x===l && !st.picked.includes(j)));
  } else if (!st.x.words.every(solvedWord)) {
    if (e.key==='Backspace') { e.preventDefault(); return acts.del(); }
    if (/^[A-ZÇĞİÖŞÜ]$/.test(l)) type(l);
  }
});
window.claude?.hot?.snapshot(()=>st);
const start = old => { if (old && old.screen) st = old; render(); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
