// Ana ekran (yolculuk haritası), rehber kırlangıç, Hafıza, Hız turu, ayarlar ve ilk açılış.
// app.js'ten sonra yüklenir; oyunu da bu dosyanın sonu başlatır.

// --- rehber: Pırpır ---
const bird = (mood='') => `<svg class="bird ${mood}" viewBox="0 0 80 72" aria-hidden="true">
  <path d="M14 44 2 66l20-10 6 14 8-20Z" fill="#1E3A8A"/><ellipse cx="42" cy="38" rx="28" ry="26" fill="#1E3A8A"/>
  <ellipse cx="46" cy="46" rx="18" ry="15" fill="#F6F1E7"/><path class="wing" d="M28 36c-18-2-24 8-26 18 16 2 28-4 32-12Z" fill="#14858A"/>
  <circle cx="44" cy="26" r="5" fill="#fff"/><circle cx="58" cy="26" r="5" fill="#fff"/>
  ${mood==='sad' ? '<path d="M40 27h9M54 27h9" stroke="#1C1A17" stroke-width="3"/>' : '<circle cx="45" cy="27" r="2.5" fill="#1C1A17"/><circle cx="59" cy="27" r="2.5" fill="#1C1A17"/>'}
  <path d="M50 33l20 4-18 7Z" fill="#E5A43A"/><path d="M38 34q4 6 10 4" stroke="#C8432B" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
const say = (text, mood) => `<div class="guide">${bird(mood)}<p role="status">${text}</p></div>`;

function greeting(){
  const n = streak();
  if (!stampCount()) return 'Merhaba, ben Pırpır! İlk durağımız Türkiye.';
  if (!doneToday()) return n ? `${n} günlük serin sürüyor. Bugünün görevini kaçırma!` : 'Günün görevi hazır. Bir bakalım mı?';
  if (save.wrong?.length) return `Tekrar listende ${save.wrong.length} soru var. Hadi temizleyelim.`;
  const left = CONTENT.flatMap(c=>playable(c).filter(t=>!save.stamps[key(c,t)])).length;
  return left ? `Pasaportta ${left} boş sayfa kaldı. Sıradaki durak neresi?` : 'Bütün damgalar senin! Yıldızları üçe tamamlayalım.';
}
const level = () => { const p=total(), n=Math.floor(Math.sqrt(p/250))+1, lo=250*(n-1)**2, hi=250*n**2; return {n, pct:Math.round((p-lo)/(hi-lo)*100), left:hi-p}; };

// --- ülke maskotları (görseli ve replikleri olan ülkede görünür) ---
const MASCOTS = {
  tr: { name:'Demli', image:'gorseller/demli.jpg',
        hello:'Merhaba! Türkiye’ye hoş geldiniz! Bir çay alır mıydınız?',
        right:'Helal olsun! Sana bir çay daha.', wrong:'Olsun canım, çay iç, açılırsın.' }
};
const face = m => `<img src="${m.image}" alt="${m.name}" width="84" height="84">`;
const mascot = c => { const m = MASCOTS[c]; return m ? `<button class="mascot" data-speak="hello" data-c="${c}">${face(m)}<span><b>${m.name}</b>${m.hello}<small>🔊 Dinlemek için dokun</small></span></button>` : ''; };
const react = (c, info, right) => {
  const m = MASCOTS[c];
  if (!m) return say(info, right?'':'sad');
  return `<div class="guide">${face(m)}<p role="status"><b>${right?m.right:m.wrong}</b><br>${info}</p></div>`;
};
// telefonun kendi Türkçe sesiyle konuşur; ses kapalıysa susar
function speak(text){
  if (save.mute || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'tr-TR'; u.pitch = 1.35; u.rate = 1.02;
  const voice = speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith('tr'));
  if (voice) u.voice = voice;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

// --- ana ekran ---
screens.home = () => {
  if (!save.seen) return screens.intro();
  const lv = level();
  return `<header class="top">
    <div class="lv" title="Seviye"><b>${lv.n}</b></div>
    <div class="xp"><p>${rank()} · ${total()} puan</p><span><i style="width:${lv.pct}%"></i></span></div>
    <span class="chip" aria-label="Seri ${streak()} gün">🔥 ${streak()}</span>
    <button class="icon" data-act="settings" aria-label="Ayarlar">⚙️</button></header>
  ${say(greeting())}
  ${dailyCard()}
  ${save.wrong?.length?`<button class="passport review" data-act="review"><b>Yanlışlarını tekrar et</b><em>${save.wrong.length} soru →</em></button>`:''}
  <h2>Yolculuk</h2>
  <div class="map">${CONTENT.map((c,i)=>{
    const open=unlocked(i), list=playable(c), done=list.filter(t=>save.stamps[key(c,t)]).length, pct=done/list.length*100;
    const inner = `<span class="ring" style="--p:${pct}"><span>${open?art(c.art,c.image):'🔒'}</span></span>
      <span class="label"><b>${c.name}</b><small>${open?`${done}/${list.length} damga`:`${CONTENT[i-1].name}’${CONTENT[i-1].id==='tr'?'den':'dan'} bir damga al`}</small></span>`;
    return open ? `<button class="stop" data-country="${c.id}">${inner}</button>` : `<div class="stop locked">${inner}</div>`;
  }).join('')}</div>
  <h2>Mini oyunlar</h2>
  <div class="modes">
    <button data-act="freeLink"><s>🧩</s><b>Bağlantı</b><small>4’lü gruplar</small></button>
    <button data-act="memory"><s>🃏</s><b>Hafıza</b><small>${save.mem?`En iyi: ${save.mem} hamle`:'Eşini bul'}</small></button>
    <button data-act="blitz"><s>⏱️</s><b>Hız turu</b><small>${save.blitz?`Rekor: ${save.blitz}`:'60 saniye'}</small></button>
  </div>
  <button class="passport" data-go="passport"><b>Kültür pasaportun</b><em>${stampCount()} damga →</em></button>`;
};

// --- ilk açılış ---
const INTRO = [
  ['cini','Kültür Atlası’na hoş geldin','Dört ülkeyi kartlarla gez, bulmacalarla aklında tut.'],
  ['kelebek','Damga topla','Her bölümü bitirince pasaportuna damga basılır. İpucu kullanmazsan 3 yıldız alabilirsin.'],
  ['hanami','Her gün uğra','Günlük görevi yap, serini büyüt, rozetleri topla.']
];
screens.intro = () => {
  const i = st.step||0, [a,title,text] = INTRO[i];
  return `<div class="pic big">${art(a)}</div>${say(`<b>${title}</b><br>${text}`)}
  <div class="bar">${INTRO.map((_,j)=>`<span class="${j<=i?'on':''}"></span>`).join('')}</div>
  <button class="primary bottom" data-act="introNext">${i<INTRO.length-1?'Devam':'Yolculuğa başla'}</button>`;
};

// --- Hafıza: resmi adıyla eşleştir ---
const allCards = () => CONTENT.flatMap(c=>playable(c).flatMap(t=>t.cards.filter(k=>!k.surprise).map(k=>({art:k.art, title:k.title}))));
screens.memory = () => {
  const m = st.m, won = m.found.length===m.tiles.length/2;
  return `${back('home','Atlas')}<div class="row between"><h1>Hafıza</h1><b>${m.moves} hamle</b></div>
  <div class="memory">${m.tiles.map((t,i)=>{
    const up = m.open.includes(i) || m.found.includes(t.id);
    return `<button data-mem="${i}" class="${up?'up':''} ${m.found.includes(t.id)?'got':''}" aria-label="${up?t.title:'Kapalı kart'}">${up?(t.pic?art(t.art):`<b>${t.title}</b>`):'<em>?</em>'}</button>`;
  }).join('')}</div>
  ${won?say(`Hepsini ${m.moves} hamlede buldun!`)+'<button class="primary bottom" data-act="memory">Yeni oyun</button>':'<p class="msg">Her resmi adıyla eşleştir.</p>'}`;
};
function flip(i){
  const m = st.m, t = m.tiles[i];
  if (m.open.length===2) m.open = []; // açık kalan yanlış çift kapanır
  if (m.found.includes(t.id) || m.open.includes(i)) return;
  m.open.push(i);
  if (m.open.length===2){
    m.moves++;
    const [a,b] = m.open.map(j=>m.tiles[j]);
    if (a.id===b.id){
      m.found.push(a.id); m.open=[]; sfx.good(); buzz(30);
      if (m.found.length===m.tiles.length/2){ save.mem = Math.min(save.mem||99, m.moves); persist(); sfx.win(); confetti(); }
    } else sfx.tap();
  } else sfx.tap();
  render();
}

// --- Hız turu ---
let clock;
const stopClock = () => { clearInterval(clock); clock = null; };
function nextBlitz(){
  const b = st.b;
  if (!b.pool.length) b.pool = shuffle(allQuestions());
  b.q = b.pool.pop(); b.pick = null;
}
screens.blitz = () => {
  const b = st.b;
  if (b.left<=0) return `<div class="center">${bird(b.score?'':'sad')}<h1>${b.score} doğru</h1><p>${b.record?'Yeni rekor! 🎉':`Rekorun: ${save.blitz||0}`}</p></div>
    <button class="primary bottom" data-act="blitz">Tekrar dene</button><button data-go="home">Atlasa dön</button>`;
  return `${back('home','Atlas')}<div class="row between"><b class="time">⏱️ <span id="left">${b.left}</span> sn</b><b>${b.score} doğru</b></div>
  <div class="timer"><i id="timer" style="width:${b.left/60*100}%"></i></div>
  <p>${b.q.country}</p><h1>${b.q.q}</h1>
  ${mix(b.q.o.map((_,i)=>i), seeded(b.q.q)).map(i=>`<button class="option ${b.pick!=null&&i===b.q.r?'ok':i===b.pick?'bad':''}" data-blitz="${i}">${b.q.o[i]}</button>`).join('')}`;
};
function tick(){
  if (st.screen!=='blitz') return stopClock();
  const b = st.b; b.left = Math.max(0, Math.ceil((b.end-Date.now())/1000));
  if (b.left<=0){
    stopClock(); b.record = b.score>(save.blitz||0); if (b.record){ save.blitz=b.score; persist(); confetti(); sfx.win(); }
    return render();
  }
  // yalnız sayacı güncelle; ekranı yeniden çizmek dokunuşları yutardı
  const n=document.getElementById('left'), bar=document.getElementById('timer');
  if (n) n.textContent=b.left; if (bar) bar.style.width=b.left/60*100+'%';
}
function answerBlitz(i){
  const b = st.b; if (b.pick!=null || b.left<=0) return;
  b.pick = i; const right = i===b.q.r;
  remember(b.q, right);
  if (right){ b.score++; sfx.good(); } else { b.end -= 3000; sfx.bad(); buzz(120); }
  render(); if (!right) tick();
  setTimeout(()=>{ if (st.b===b && st.screen==='blitz' && b.left>0){ nextBlitz(); render(); } }, right?350:1100);
}

// --- ayarlar ---
const applyTheme = () => {
  if (save.theme) document.documentElement.dataset.mode = save.theme;
  else delete document.documentElement.dataset.mode;
  // telefonun üst çubuğu da temaya uysun
  const dark = save.theme==='dark' || (!save.theme && matchMedia('(prefers-color-scheme:dark)').matches);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark?'#17161C':'#F6F1E7');
};
screens.settings = () => {
  const row = (act, label, value) => `<button class="setting" data-act="${act}"><b>${label}</b><em>${value}</em></button>`;
  return `${back('home','Atlas')}<h1>Ayarlar</h1>
  ${row('mute','Ses',save.mute?'Kapalı':'Açık')}
  ${row('quiet','Titreşim',save.quiet?'Kapalı':'Açık')}
  ${row('theme','Görünüm',{light:'Açık',dark:'Koyu'}[save.theme]||'Cihaza göre')}
  <label class="trial"><input type="checkbox" data-open ${save.open?'checked':''}> Deneme modu: tüm ülkeleri aç</label>
  <button class="setting danger bottom" data-act="reset"><b>${st.sure?'Emin misin? Tekrar dokun, hepsi silinsin':'İlerlemeyi sıfırla'}</b></button>`;
};

Object.assign(acts, {
  introNext(){ const i=st.step||0; if (i<INTRO.length-1) return go('intro',{step:i+1}); save.seen=true; persist(); go('home'); },
  memory(){
    const picks = shuffle([...new Map(allCards().map(c=>[c.art,c])).values()]).slice(0,6);
    const tiles = shuffle(picks.flatMap(c=>[{...c,id:c.art,pic:true},{...c,id:c.art,pic:false}]));
    go('memory',{m:{tiles, open:[], found:[], moves:0}});
  },
  blitz(){ stopClock(); st.b = {score:0, left:60, pool:[], end:Date.now()+60000}; nextBlitz(); go('blitz'); clock=setInterval(tick,250); },
  settings(){ go('settings',{sure:false}); },
  quiet(){ save.quiet=!save.quiet; persist(); buzz(60); render(); },
  theme(){ save.theme = {undefined:'light', light:'dark'}[save.theme]; persist(); applyTheme(); render(); },
  reset(){
    if (!st.sure){ st.sure=true; return render(); }
    save = {stamps:{}, best:{}, seen:true}; persist(); applyTheme(); go('home');
  }
});

$.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.speak) return speak(MASCOTS[d.c][d.speak]);
  // ülkeye girerken maskot karşılar (tarayıcılar sesi yalnız dokunuşla başlatır)
  if (d.country && MASCOTS[d.country]) return speak(MASCOTS[d.country].hello);
  if (d.answer && st.screen==='quiz' && MASCOTS[st.c]) return speak(MASCOTS[st.c][st.ans===topic().quiz[st.i].r?'right':'wrong']);
  if (d.mem) return flip(+d.mem);
  if (d.blitz) return answerBlitz(+d.blitz);
});

// kartlar arasında parmakla geçiş
let touchX = null, touchY = 0;
$.addEventListener('touchstart', e => { touchX = st.screen==='cards' ? e.touches[0].clientX : null; touchY = e.touches[0].clientY; }, {passive:true});
$.addEventListener('touchend', e => {
  if (touchX==null || st.screen!=='cards') return;
  const dx = e.changedTouches[0].clientX-touchX, dy = e.changedTouches[0].clientY-touchY;
  if (Math.abs(dx)<60 || Math.abs(dx)<Math.abs(dy)*1.5) return;
  if (dx<0 && st.i<topic().cards.length-1) go('cards',{i:st.i+1});
  if (dx>0 && st.i>0) go('cards',{i:st.i-1});
}, {passive:true});

applyTheme();
// kayıtlı ilerlemesi olan oyuncu tanıtımı görmez
if (!save.seen && (stampCount() || save.streak || save.run)) save.seen = true;
const start = old => {
  if (old && old.screen) st = old;
  render();
  if (st.screen==='blitz' && st.b.left>0 && !clock) clock=setInterval(tick,250);
};
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
