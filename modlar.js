// Ana ekran (yolculuk haritası), rehber kırlangıç, mini oyunlar, ayarlar ve ilk açılış.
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
  const feast = FEASTS[dayKey().slice(5)];
  if (feast && stampCount()) return feast;
  if (!stampCount()) return 'Merhaba, ben Pırpır! İlk durağımız Türkiye.';
  if (!doneToday()) return n ? `${n} günlük serin sürüyor. Bugünün görevini kaçırma!` : 'Günün görevi hazır. Bir bakalım mı?';
  if (dueList().length) return `Bugün tekrar edilecek ${dueList().length} soru var. Hadi bakalım.`;
  const left = CONTENT.flatMap(c=>playable(c).filter(t=>!save.stamps[key(c,t)])).length;
  return left ? `Pasaportta ${left} boş sayfa kaldı. Sıradaki durak neresi?` : 'Bütün damgalar senin! Yıldızları üçe tamamlayalım.';
}
const level = () => { const p=total(), n=Math.floor(Math.sqrt(p/250))+1, lo=250*(n-1)**2, hi=250*n**2; return {n, pct:Math.round((p-lo)/(hi-lo)*100), left:hi-p}; };

// --- ülke maskotları (görseli ve replikleri olan ülkede görünür) ---
const M = (name, id, hello, right, wrong) => ({name, image:`gorseller/maskot-${id}.webp`, hello, right, wrong});
const MASCOTS = {
  tr: { name:'Demli', image:'gorseller/demli.webp',
        hello:'Merhaba! Türkiye’ye hoş geldiniz! Bir çay alır mıydınız?',
        right:'Helal olsun! Sana bir çay daha.', wrong:'Olsun canım, çay iç, açılırsın.' },
  jp: M('Oni','jp','Konniçiva! Japonya’ya hoş geldin! Ben Oni, pirinç topuyum.','Sugoi! Harikasın!','Gambatte! Bir dahakine olacak.'),
  it: M('Moka','it','Ciao! İtalya’ya hoş geldin! Bir espresso yudumlayalım mı?','Bravissimo!','Mamma mia! Neyse, bir yudum daha.'),
  mx: M('Lolo','mx','Hola! Ben aksolotl Lolo. Meksika’yı birlikte gezelim!','Muy bien! Süpersin!','Ay ay ay! Yine de gülümse.'),
  gr: M('Sofi','gr','Yassu! Ben baykuş Sofi. Yunanistan’a hoş geldin.','Bravo! Bilgeliğine şapka çıkardım.','Filozoflar da yanılır.'),
  eg: M('Miu','eg','Miyav! Ben Miu. Mısır’ın kumlarına hoş geldin.','Mırrr, firavun gibi bildin!','Miyav, olsun. Bastet seni korusun.'),
  es: M('Ole','es','¡Hola! Ben Ole. İspanya’da dans zamanı!','¡Olé! Muhteşem!','Olsun, ritmi birazdan yakalarsın.'),
  fr: M('Bigo','fr','Bonjour! Ben Bigo, taze bir bagetim. Fransa’ya hoş geldin.','Magnifique!','Oh là là! Bir daha deneyelim.'),
  cn: M('Bao','cn','Ni hao! Ben Bao. Çin’e hoş geldin!','Hen hao! Çok iyi!','Acele yok, ağır ağır öğrenilir.')
};
// sevinçli ya da üzgün poz henüz üretilmediyse normal resim kullanılır
const pose = (c, right) => { const p = `gorseller/maskot-${c}-${right?'mutlu':'uzgun'}.webp`; return (window.GORSELLER||[]).includes(p) ? p : MASCOTS[c].image; };
const face = (m, src=m.image) => `<img src="${src}" alt="${m.name}" width="84" height="84">`;
// görseli henüz üretilmemiş maskot görünmez
const who = c => { const m = MASCOTS[c]; return m && (c==='tr' || (window.GORSELLER||[]).includes(m.image)) ? m : null; };
const mascot = c => { const m = who(c); return m ? `<button class="mascot" data-speak="hello" data-c="${c}">${face(m)}<span><b>${m.name}</b>${m.hello}<small>🔊 Dinlemek için dokun</small></span></button>` : ''; };
const react = (c, info, right) => {
  const m = who(c);
  if (!m) return say(info, right?'':'sad');
  return `<div class="guide react">${face(m, pose(c,right))}<p role="status"><b>${right?m.right:m.wrong}</b><br>${info}</p></div>`;
};
// telefonun kendi Türkçe sesiyle konuşur; ses kapalıysa susar
function speak(text, pitch=1.35, lang='tr-TR'){
  if (save.mute || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.pitch = pitch; u.rate = 1.02;
  const voice = speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith(lang.slice(0,2)));
  if (voice) u.voice = voice;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

// --- ana ekran ---
// her ülkenin kendi rengi: harita halkaları, etiketler ve ülke sayfası bunu kullanır
const TINT = {tr:'#C0392B',jp:'#8E44AD',it:'#2E7D32',mx:'#0E8A8F',gr:'#2465C4',eg:'#B7760B',es:'#D35400',fr:'#4A55B5',cn:'#B0203A'};
const tint = id => `--tint:${TINT[id]||'#1E3A8A'}`;
const GAMES = [
  ['freeLink','mozaik','Bağlantı',()=>'4’lü gruplar','#2465C4'],
  ['memory','maske','Hafıza',()=>(save.nine?save.mem9:save.mem)?`En iyi: ${save.nine?save.mem9:save.mem} hamle`:'Eşini bul','#8E44AD'],
  ['blitz','tren','Hız turu',()=>save.blitz?`Rekor: ${save.blitz}`:'60 saniye','#C0392B'],
  ['zoom','hiyeroglif','Yakın Plan',()=>save.zoom?`Rekor: ${save.zoom}`:'Resmi tanı','#B7760B'],
  ['timeline','antikythera','Zaman Şeridi',()=>'Eskiden yeniye','#0E8A8F'],
  ['riddle','safran','Duyu Bilmecesi',()=>save.riddle?`Rekor: ${save.riddle}`:'Tat, koku, ses','#D35400'],
  ['duel','gures','İki kişilik',()=>'Sırayla yarış','#2E7D32'],
  ['where','venedik','Hangi ülke?',()=>save.where?`Rekor: ${save.where}`:'Resimden bul','#4A55B5']
];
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
  ${dueList().length?`<button class="passport review" data-act="review"><b>Yanlışlarını tekrar et</b><em>${dueList().length} soru →</em></button>`:''}
  ${todayCard()}
  <h2>Yolculuk</h2>
  <div class="map">${CONTENT.map((c,i)=>{
    const open=unlocked(i), list=playable(c), done=list.filter(t=>save.stamps[key(c,t)]).length, pct=done/list.length*100;
    const here = c === CONTENT.find((x,j)=>unlocked(j) && playable(x).some(t=>!save.stamps[key(x,t)]));
    const inner = `${here?`<span class="here" aria-label="Buradasın">${bird()}</span>`:''}<span class="ring" style="--p:${pct}"><span>${art(c.art,c.image)}</span>${open?'':'<em class="lock" aria-hidden="true">🔒</em>'}</span>
      <span class="label"><b>${c.name}</b><small>${open?`${done}/${list.length} damga`:`${CONTENT[i-1].name}’${CONTENT[i-1].id==='tr'?'den':'dan'} bir damga al`}</small></span>`;
    return open ? `<button class="stop" data-country="${c.id}" style="${tint(c.id)}">${inner}</button>` : `<div class="stop locked" style="${tint(c.id)}">${inner}</div>`;
  }).join('')}</div>
  <h2>Mini oyunlar</h2>
  <div class="modes">${GAMES.map(([act,pic,name,sub,color])=>`<button data-act="${act}" style="--tint:${color}">${art(pic)}<b>${name}</b><small>${sub()}</small></button>`).join('')}</div>
  <button class="passport review" data-go="album"><b>Kart albümün</b><em>${(save.viewed||[]).length} kart →</em></button>
  <button class="passport" data-go="passport"><b>Kültür pasaportun</b><em>${stampCount()} damga →</em></button>`;
};

// --- ilk açılış ---
const INTRO = [
  ['cini','Kültür Atlası’na hoş geldin','Dokuz ülkeyi kartlarla gez, bulmacalarla aklında tut.'],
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
  <div class="row"><button class="size" data-act="memSize">${m.tiles.length/2} çift · ${m.tiles.length===18?'kolay oyuna geç':'zor oyuna geç'}</button></div>
  <div class="memory ${m.tiles.length===18?'nine':''}">${m.tiles.map((t,i)=>{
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
      if (m.found.length===m.tiles.length/2){ const rec = m.tiles.length===18?'mem9':'mem'; save[rec] = Math.min(save[rec]||99, m.moves); persist(); sfx.win(); confetti(); }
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
  return `${back('home','Atlas')}<div class="row between"><b class="time">⏱️ <span id="left">${b.left}</span> sn</b><b>${b.combo>1?`🔥${b.combo} · `:''}${b.score} doğru</b></div>
  <div class="timer"><i id="timer" style="width:${Math.min(100,b.left/60*100)}%"></i></div>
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
  b.combo = right ? (b.combo||0)+1 : 0;
  if (right){ b.score++; sfx.good(); if (b.combo%5===0) { b.end += 3000; addScore('+3 sn'); } } else { b.end -= 3000; sfx.bad(); buzz(120); }
  render(); if (!right) tick();
  setTimeout(()=>{ if (st.b===b && st.screen==='blitz' && b.left>0){ nextBlitz(); render(); } }, right?350:1100);
}

// --- Yakın Plan: çok yakından başlayan resmi tanı; erken bilen çok puan alır ---
const ZOOM = [1, 2, 3, 4.5]; // kalan puana göre büyütme
const photoCards = () => [...new Map(allCards().filter(c=>(window.GORSELLER||[]).includes(`gorseller/${c.art}.webp`)).map(c=>[c.art,c])).values()];
function zoomRound(z){
  const cards = shuffle(photoCards());
  const card = cards.find(c=>!z.seen.includes(c.art));
  z.seen.push(card.art);
  z.q = {card, opts: shuffle([card, ...cards.filter(c=>c.art!==card.art).slice(0,3)]), pts:4, out:[], done:false,
         x: 30+Math.floor(Math.random()*41), y: 30+Math.floor(Math.random()*41)};
}
screens.zoom = () => {
  const z = st.z, q = z.q;
  if (z.over) return `<div class="center">${bird(z.score>=10?'':'sad')}<h1>${z.score} / 20 puan</h1><p>${z.record?'Yeni rekor! 🎉':`Rekorun: ${save.zoom||0}`}</p></div>
    <button class="primary bottom" data-act="zoom">Tekrar oyna</button>${shareBtn()}<button data-go="home">Atlasa dön</button>`;
  return `${back('home','Atlas')}<div class="row between"><b>Resim ${z.seen.length} / 5</b><b>${z.score} puan</b></div>
  <div class="closeup" style="--z:${q.done?1:ZOOM[q.pts-1]};--x:${q.x}%;--y:${q.y}%">${art(q.card.art)}</div>
  <p class="msg" role="status">${q.done?`Doğru! +${q.pts} puan`:`Bu ne? Şimdi bilirsen ${q.pts} puan.`}</p>
  ${q.opts.map((o,i)=>`<button class="option ${q.done&&o.art===q.card.art?'ok':q.out.includes(i)?'bad':''}" data-zo="${i}" ${q.done||q.out.includes(i)?'disabled':''}>${o.title}</button>`).join('')}
  ${q.done?`<button class="primary bottom" data-act="zoomNext">${z.seen.length<5?'Sıradaki resim':'Sonucu gör'}</button>`
    : q.pts>1?'<button class="bottom" data-act="zoomOut">Biraz uzaklaştır (−1 puan)</button>':''}`;
};
function guessZoom(i){
  const z = st.z, q = z.q; if (q.done || q.out.includes(i)) return;
  if (q.opts[i].art===q.card.art){ q.done = true; z.score += q.pts; sfx.good(); buzz(30); }
  else { q.out.push(i); q.pts = Math.max(1, q.pts-1); sfx.bad(); buzz(120); }
  render();
}

// --- Zaman Şeridi: dört olayı eskiden yeniye diz (tarihler KAYNAKLAR.md'de) ---
const EVENTS = [
  [-9000,'gobekli','Göbeklitepe’nin T biçimli taşları dikildi'],
  [-2560,'piramit','Gize’nin büyük piramidi yapıldı'],
  [-776,'olimpiya','Kayıtlardaki ilk olimpiyat oyunları'],
  [-650,'sikke','Lidyalılar ilk sikkeleri bastı'],
  [-447,'parthenon','Parthenon’un yapımı başladı'],
  [80,'kolezyum','Roma’da Kolezyum açıldı'],
  [537,'ayasofya','Ayasofya tamamlandı'],
  [752,'buda','Japonya’da Büyük Buda’nın göz açma töreni'],
  [1088,'kitap','Bologna Üniversitesi kuruldu (geleneksel tarih)'],
  [1173,'pisa','Pisa Kulesi’nin yapımı başladı'],
  [1325,'gol','Aztek başkenti Tenochtitlan kuruldu'],
  [1501,'davut','Michelangelo Davut’u yontmaya başladı'],
  [1822,'hiyeroglif','Champollion hiyeroglifleri çözdü'],
  [1901,'antikythera','Antikythera düzeneği bir batıktan çıktı'],
  [1922,'firavun','Tutankhamun’un mezarı bulundu'],
  [1964,'tren','İlk Shinkansen yola çıktı'],
  [105,'kagit','Cai Lun kâğıt yapımını geliştirdi'],
  [1406,'yasaksehir','Pekin’de Yasak Şehir’in yapımı başladı'],
  [1656,'meninas','Velázquez Las Meninas’ı yaptı'],
  [1882,'sagrada','Sagrada Família’nın temeli atıldı'],
  [1886,'ozgurluk','Özgürlük Heykeli New York’ta açıldı'],
  [1889,'eyfel','Eyfel Kulesi tamamlandı'],
  [1903,'tur','İlk Fransa Bisiklet Turu yapıldı']
].map(([y,a,t])=>({y,a,t}));
const yearText = y => y<0 ? `MÖ ${y===-9000?'yaklaşık 9000':y===-2560?'yaklaşık 2560':y===-650?'7. yüzyıl':-y}` : y<100 ? `MS ${y}` : `${y}`;
screens.line = () => {
  const l = st.l, won = l.done.length===l.items.length;
  const row = (e,extra) => `<span class="ev">${art(e.a)}</span><span><b>${e.t}</b>${extra}</span>`;
  return `${back('home','Atlas')}<div class="row between"><h1>Zaman Şeridi</h1><b>${l.miss} hata</b></div>
  <div class="timeline">${l.done.map(i=>`<div class="event set">${row(l.items[i],`<small>${yearText(l.items[i].y)}</small>`)}</div>`).join('')}</div>
  <p class="msg" role="status">${won?(l.miss?`Şerit tamam, ${l.miss} hatayla.`:'Hatasız şerit! 🎉'):l.msg}</p>
  <div class="timeline">${l.items.map((e,i)=>l.done.includes(i)?'':`<button class="event" data-ev="${i}">${row(e,'')}</button>`).join('')}</div>
  ${won?'<button class="primary bottom" data-act="timeline">Yeni şerit</button>':''}`;
};
function placeEvent(i){
  const l = st.l; if (l.done.includes(i)) return;
  const oldest = Math.min(...l.items.filter((e,j)=>!l.done.includes(j)).map(e=>e.y));
  if (l.items[i].y===oldest){
    l.done.push(i); l.msg = 'Doğru! Sıradaki en eski hangisi?'; sfx.good(); buzz(30);
    if (l.done.length===l.items.length){ sfx.win(); if (!l.miss) confetti(); }
  } else { l.miss++; l.msg = 'Ondan daha eskisi var.'; sfx.bad(); buzz(120); }
  render();
}

// --- Duyu Bilmecesi: kartın anlatımı cümle cümle açılır, adı gizlenir ---
const riddleCards = () => CONTENT.flatMap(c=>playable(c).flatMap(t=>t.cards.filter(k=>!k.surprise).map(k=>({...k, topic:t.id, country:c.name}))));
// addaki sözcükleri (ekleriyle birlikte) metinden gizler
const maskName = (text, title) => title.split(/\s+/).map(w=>w.replace(/[’'].*/,'')).filter(w=>w.length>=3 && w!=='Bir')
  .reduce((out,w)=>out.replace(new RegExp(`(?<!\\p{L})(${w}|${w.toLocaleLowerCase('tr')})[\\p{L}’']*`,'gu'),'•••'), text);
const sentences = text => text.match(/[^.!?…]+[.!?…]+[”"]?\s*/g) || [text];
function riddleRound(r){
  const all = riddleCards(), card = shuffle(all.filter(c=>!r.seen.includes(c.title)))[0];
  r.seen.push(card.title);
  const parts = sentences(card.text);
  const others = shuffle(all.filter(c=>c.topic===card.topic && c.title!==card.title)).slice(0,3);
  r.q = {card, parts, shown:1, out:[], done:false, opts:shuffle([card, ...others])};
}
const riddlePts = q => Math.max(1, 3-(q.shown-1)-q.out.length);
screens.riddle = () => {
  const r = st.r, q = r.q;
  if (r.over) return `<div class="center">${bird(r.score>=8?'':'sad')}<h1>${r.score} / 15 puan</h1><p>${r.record?'Yeni rekor! 🎉':`Rekorun: ${save.riddle||0}`}</p></div>
    <button class="primary bottom" data-act="riddle">Tekrar oyna</button>${shareBtn()}<button data-go="home">Atlasa dön</button>`;
  const text = q.done ? q.card.text : maskName(q.parts.slice(0,q.shown).join(''), q.card.title);
  return `${back('home','Atlas')}<div class="row between"><b>Bilmece ${r.seen.length} / 5</b><b>${r.score} puan</b></div>
  ${q.done?`<div class="pic">${art(q.card.art,q.card.image)}</div>`:''}
  <p class="riddle">${text}</p>
  <div class="row"><button data-act="riddleRead">🔊 Oku</button>${!q.done&&q.shown<q.parts.length?'<button data-act="riddleMore">Bir ipucu daha</button>':''}</div>
  <p class="msg" role="status">${q.done?`${q.card.country}: ${q.card.title}. +${q.got} puan`:`Bu ne? Şimdi bilirsen ${riddlePts(q)} puan.`}</p>
  ${q.opts.map((o,i)=>`<button class="option ${q.done&&o.title===q.card.title?'ok':q.out.includes(i)?'bad':''}" data-rd="${i}" ${q.done||q.out.includes(i)?'disabled':''}>${o.title}</button>`).join('')}
  ${q.done?`<button class="primary bottom" data-act="riddleNext">${r.seen.length<5?'Sıradaki bilmece':'Sonucu gör'}</button>`:''}`;
};
function guessRiddle(i){
  const r = st.r, q = r.q; if (q.done || q.out.includes(i)) return;
  if (q.opts[i].title===q.card.title){ q.got = riddlePts(q); q.done = true; r.score += q.got; sfx.good(); buzz(30); }
  else { q.out.push(i); sfx.bad(); buzz(120); }
  render();
}

// --- ayarlar ---
const applyTheme = () => {
  document.documentElement.toggleAttribute('data-big', !!save.big);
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
  ${row('big','Yazı boyutu',save.big?'Büyük':'Normal')}
  ${row('backup','İlerlemeyi yedekle','Aktar →')}
  <label class="trial"><input type="checkbox" data-open ${save.open?'checked':''}> Deneme modu: tüm ülkeleri aç</label>
  <button class="setting danger bottom" data-act="reset"><b>${st.sure?'Emin misin? Tekrar dokun, hepsi silinsin':'İlerlemeyi sıfırla'}</b></button>`;
};

Object.assign(acts, {
  introNext(){ const i=st.step||0; if (i<INTRO.length-1) return go('intro',{step:i+1}); save.seen=true; persist(); go('home'); },
  memory(){
    const picks = shuffle([...new Map(allCards().filter(c=>ART[c.art]||(window.GORSELLER||[]).includes(`gorseller/${c.art}.webp`)).map(c=>[c.art,c])).values()]).slice(0, save.nine?9:6);
    const tiles = shuffle(picks.flatMap(c=>[{...c,id:c.art,pic:true},{...c,id:c.art,pic:false}]));
    go('memory',{m:{tiles, open:[], found:[], moves:0}});
  },
  zoom(){ const z={seen:[], score:0, over:false}; zoomRound(z); go('zoom',{z, note:''}); },
  zoomOut(){ if (st.z.q.pts>1) st.z.q.pts--; render(); },
  zoomNext(){
    const z = st.z;
    if (z.seen.length<5){ zoomRound(z); render(); return window.scrollTo(0,0); }
    z.over = true; z.record = z.score>(save.zoom||0);
    if (z.record){ save.zoom=z.score; persist(); confetti(); sfx.win(); }
    render();
  },
  riddle(){ const r={seen:[], score:0, over:false}; riddleRound(r); go('riddle',{r, note:''}); },
  riddleMore(){ if (st.r.q.shown<st.r.q.parts.length) st.r.q.shown++; render(); },
  riddleRead(){ const q=st.r.q; speak(q.done ? q.card.text : maskName(q.parts.slice(0,q.shown).join(''), q.card.title).replaceAll('•••','şey')); },
  riddleNext(){
    const r = st.r;
    if (r.seen.length<5){ riddleRound(r); render(); return window.scrollTo(0,0); }
    r.over = true; r.record = r.score>(save.riddle||0);
    if (r.record){ save.riddle=r.score; persist(); confetti(); sfx.win(); }
    render();
  },
  timeline(){ go('line',{l:{items:shuffle([...EVENTS]).slice(0,4), done:[], miss:0, msg:'En eskisinden başla.'}}); },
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
  if (d.country && who(d.country)) return speak(who(d.country).hello);
  if (d.answer && st.screen==='quiz' && who(st.c)) return speak(who(st.c)[st.ans===topic().quiz[st.i].r?'right':'wrong']);
  if (d.mem) return flip(+d.mem);
  if (d.blitz) return answerBlitz(+d.blitz);
  if (d.zo) return guessZoom(+d.zo);
  if (d.rd) return guessRiddle(+d.rd);
  if (d.ev) return placeEvent(+d.ev);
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
