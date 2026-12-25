// Ek özellikler: sesli okuma, ilerleme yedeği. app.js'ten sonra, modlar.js'ten önce yüklenir.

// --- yedek: ilerleme metin olarak kopyalanır, başka cihazda yapıştırılır ---
// yarım kalan bölümler ve bugünün görev ayrıntısı taşınmaz
const exportSave = () => { const {run, daily, ...rest} = save; return JSON.stringify(rest); };
// yapıştırılan metne güvenilmez: yalnız beklenen alanlar, beklenen türde alınır
function cleanSave(text){
  let d; try { d = JSON.parse(text); } catch { return null; }
  if (!d || typeof d.stamps!=='object' || !d.stamps) return null;
  const num = v => Number.isFinite(+v) ? Math.max(0, +v) : 0;
  const nums = o => Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k, v===true?1:num(v)]));
  const day = v => /^\d{4}-\d\d-\d\d$/.test(v) ? v : '';
  const out = {stamps:nums(d.stamps), best:nums(d.best), seen:true};
  for (const k of ['where','bonus','mem','mem9','blitz','zoom','riddle']) if (num(d[k])) out[k] = num(d[k]);
  for (const k of ['mute','quiet','open','flawless','big','nine']) if (d[k]===true) out[k] = true;
  if (d.theme==='light' || d.theme==='dark') out.theme = d.theme;
  if (d.streak) out.streak = {last:day(d.streak.last), n:num(d.streak.n), best:num(d.streak.best)};
  if (Array.isArray(d.wrong)) out.wrong = d.wrong.filter(x=>typeof x==='string');
  out.plan = Object.fromEntries(Object.entries(d.plan||{}).map(([k,v])=>[k,{box:num(v?.box), due:day(v?.due)}]));
  const list = v => Array.isArray(v) ? v.filter(x=>typeof x==='string' && /^[\w-]+$/.test(x)) : [];
  out.viewed = list(d.viewed);
  out.dates = Object.fromEntries(Object.entries(d.dates||{}).map(([k,v])=>[k,day(v)]));
  out.stat = Object.fromEntries(Object.entries(d.stat||{}).filter(([k])=>CONTENT.some(c=>c.name===k)).map(([k,v])=>[k,[num(v?.[0]), num(v?.[1])]]));
  return out;
}
screens.backup = () => `${back('settings','Ayarlar')}<h1>Yedek</h1>
  <p>Bu metni kopyalayıp not defterine sakla ya da yeni telefonuna gönder.</p>
  <textarea class="code" id="out" readonly aria-label="Yedek metni">${esc(exportSave())}</textarea>
  <button class="primary" data-act="copySave">Kopyala</button>
  <h2>Geri yükle</h2><p>Sakladığın metni buraya yapıştır. Şimdiki ilerlemenin yerine geçer.</p>
  <textarea class="code" id="in" aria-label="Geri yüklenecek metin"></textarea>
  <button data-act="loadSave">Geri yükle</button><p class="msg" role="status">${st.note||''}</p>`;

Object.assign(acts, {
  readCard(){ const c = topic().cards[st.i]; speak(`${c.title}. ${c.sub}. ${c.text}`, 1); },
  backup(){ go('backup',{note:''}); },
  big(){ save.big=!save.big; persist(); applyTheme(); render(); },
  async copySave(){
    const box = document.getElementById('out');
    try { await navigator.clipboard.writeText(box.value); st.note='Kopyalandı.'; render(); }
    catch { box.select(); }
  },
  loadSave(){
    const next = cleanSave(document.getElementById('in').value.trim());
    if (!next) { document.querySelector('.msg').textContent='Bu metin bir Kültür Atlası yedeği değil.'; return; }
    save = next; persist(); applyTheme(); go('home');
  }
});

// --- pasaport damgaları ve istatistik ---
const SEALS = {tr:'🌷', jp:'🌸', it:'🏛️', mx:'🌵', gr:'🏺', eg:'🐫', es:'💃', fr:'🥐', cn:'🏮'};
const statBox = () => {
  const rows = Object.entries(save.stat||{}).filter(([,v])=>v[1]);
  if (!rows.length) return '';
  const sum = rows.reduce((a,[,v])=>[a[0]+v[0], a[1]+v[1]], [0,0]);
  const best = rows.filter(([,v])=>v[1]>=3).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1])[0];
  return `<p class="stat">${sum[1]} soru cevapladın, %${Math.round(sum[0]/sum[1]*100)} doğru.${best?` En güçlü ülken: <b>${best[0]}</b>.`:''}</p>`;
};

// --- günlük görevden sonra her gün başka bir bonus tur ---
const bonusRound = () => {
  const [act,name] = [['timeline','Zaman Şeridi'],['riddle','Duyu Bilmecesi'],['zoom','Yakın Plan']][Math.floor(Date.parse(dayKey())/864e5)%3];
  return `<button data-act="${act}" class="listen">Bugünün bonus turu: ${name}</button>`;
};

// --- kart albümü ve günün kartı ---
const cardList = () => CONTENT.flatMap(c=>playable(c).map(t=>({c,t}))).flatMap(({c,t})=>t.cards.map(card=>({card, c, done:!!save.stamps[key(c,t)]})));
const seenCard = x => x.done || (save.viewed||[]).includes(x.card.art);
const dayCard = () => { const list = cardList().filter(x=>!x.card.surprise); return list[Math.floor(seeded('kart'+dayKey())()*list.length)]; };
const todayCard = () => { const {card,c} = dayCard(); return `<button class="today" data-card="${card.art}"><s>${art(card.art,card.image)}</s><span><small>Günün kartı · ${c.name}</small><b>${card.title}</b></span></button>`; };
screens.album = () => `${back('home','Atlas')}<h1>Kart albümü</h1>
  <p>Gördüğün kartlara dokunup yeniden okuyabilirsin.</p>` + CONTENT.map(c=>{
    const list = cardList().filter(x=>x.c===c), n = list.filter(seenCard).length;
    return `<h2>${c.name} <small>${n}/${list.length}</small></h2>${n?`<div class="album">${list.filter(seenCard).map(({card})=>`<button data-card="${card.art}" aria-label="${card.title}">${art(card.art,card.image)}</button>`).join('')}</div>`:''}`;
  }).join('');
screens.card = () => {
  const c = cardList().find(x=>x.card.art===st.a).card;
  return `${st.from==='album'?back('album','Albüm'):back('home','Atlas')}
    <article>${art(c.art,c.image)}<div><h1>${c.title}</h1><strong>${c.sub}</strong><p>${c.text}</p>${save.mute?'':'<button class="listen" data-act="readOne">🔊 Sesli oku</button>'}</div></article>`;
};
acts.readOne = () => { const c = cardList().find(x=>x.card.art===st.a).card; speak(`${c.title}. ${c.sub}. ${c.text}`, 1); };
acts.memSize = () => { save.nine=!save.nine; persist(); acts.memory(); };
$.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.card) return go('card', {a:b.dataset.card, from:st.screen});
  if (b.dataset.say) { const [id,i] = b.dataset.say.split(':'); const p = PHRASES[id]; speak(p.list[i][1], 1, p.lang); }
});

// --- mevsim selamları (ay-gün) ---
const FEASTS = {
  '12-31':'Yarın yeni yıl! Japonlar bu gece uzun erişte yer.', '01-01':'Mutlu yıllar, gezgin!',
  '03-21':'Nevruz kutlu olsun! Bahar geldi.', '04-23':'23 Nisan kutlu olsun!',
  '11-02':'Meksika’da bugün Ölüler Günü: anılar renklerle kutlanır.', '07-14':'Bonne fête! Bugün Fransa’nın ulusal bayramı.'
};

// --- selamlaşma sözlüğü: [Türkçe anlam, yerel yazım, okunuş] ---
const PH = (lang, a, b, c) => ({lang, list:[['Merhaba',...a],['Teşekkürler',...b],['Hoşça kal',...c]]});
const PHRASES = {
  tr: PH('tr-TR',['Merhaba','Merhaba'],['Teşekkürler','Teşekkürler'],['Hoşça kal','Hoşça kal']),
  jp: PH('ja-JP',['こんにちは','Konniçiva'],['ありがとう','Arigato'],['さようなら','Sayonara']),
  it: PH('it-IT',['Ciao','Çao'],['Grazie','Gratsie'],['Arrivederci','Arrivederçi']),
  mx: PH('es-MX',['Hola','Ola'],['Gracias','Grasyas'],['Adiós','Adyos']),
  gr: PH('el-GR',['Γεια σου','Ya su'],['Ευχαριστώ','Efharisto'],['Αντίο','Adio']),
  eg: PH('ar-EG',['أهلاً','Ahlen'],['شكراً','Şukran'],['مع السلامة','Maa selama']),
  es: PH('es-ES',['Hola','Ola'],['Gracias','Grasyas'],['Hasta luego','Asta luego']),
  fr: PH('fr-FR',['Bonjour','Bonjur'],['Merci','Mersi'],['Au revoir','O rövuar']),
  cn: PH('zh-CN',['你好','Ni hao'],['谢谢','Şie şie'],['再见','Dzay cien'])
};
const phraseBox = id => id!=='tr' && PHRASES[id] ? `<div class="phrases">${PHRASES[id].list.map(([tr,,read],i)=>`<button data-say="${id}:${i}"><b>${read}</b><small>${tr}</small></button>`).join('')}</div>` : '';

// --- ülke bitirme belgesi ---
const finished = c => playable(c).every(t=>save.stamps[key(c,t)]);
const certButton = c => finished(c) ? '<button class="primary listen" data-act="cert">🏆 Bitirme belgeni al</button>' : '';
function drawCert(c){
  const W=1080, H=1350, cv=document.createElement('canvas'); cv.width=W; cv.height=H;
  const x=cv.getContext('2d'), stars=playable(c).reduce((a,t)=>a+starsOf(key(c,t)),0), max=playable(c).length*3;
  x.fillStyle='#F6F1E7'; x.fillRect(0,0,W,H);
  x.strokeStyle='#1E3A8A'; x.lineWidth=16; x.strokeRect(40,40,W-80,H-80);
  x.strokeStyle='#E5A43A'; x.lineWidth=4; x.strokeRect(68,68,W-136,H-136);
  x.textAlign='center';
  const line = (text,y,size,color='#1C1A17',font="Fraunces, Georgia, serif") => { x.fillStyle=color; x.font=`700 ${size}px ${font}`; x.fillText(text,W/2,y); };
  line('Kültür Atlası',220,60,'#1E3A8A'); line('BİTİRME BELGESİ',300,34,'#55504A');
  line(SEALS[c.id]||'✦',620,220); line(c.name,800,110,'#A8321C');
  line('yolculuğu tamamlandı',880,44);
  line('★'.repeat(stars)+'☆'.repeat(max-stars),1000,60,'#D98E0B');
  line(`${rank()} · ${total()} puan`,1110,40,'#55504A');
  line(dayKey().split('-').reverse().join('.'),1200,36,'#55504A');
  return cv;
}
screens.cert = () => {
  const c = country();
  return `${back('topics','Bölümler')}<h1>Belgen hazır</h1><img class="cert" src="${drawCert(c).toDataURL('image/png')}" alt="${c.name} bitirme belgesi">
  <button class="primary bottom" data-act="shareCert">Paylaş ya da indir</button><p class="msg" role="status">${st.note||'Resme basılı tutarak da kaydedebilirsin.'}</p>`;
};
acts.cert = () => go('cert',{note:''});
acts.shareCert = async () => {
  const cv = drawCert(country()), blob = await new Promise(r=>cv.toBlob(r,'image/png'));
  const file = new File([blob], `kultur-atlasi-${st.c}.png`, {type:'image/png'});
  try { if (navigator.canShare?.({files:[file]})) return await navigator.share({files:[file]}); }
  catch (e) { if (e.name==='AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
};

// --- oyun sonucu paylaşma ---
const shareBtn = () => `<button data-act="shareGame">${st.note||'Sonucu paylaş'}</button>`;
acts.shareGame = async () => {
  const [name,score] = {zoom:['Yakın Plan',`${st.z?.score}/20`], riddle:['Duyu Bilmecesi',`${st.r?.score}/15`], where:['Hangi ülke?',`${st.w?.score}/10`]}[st.screen];
  const url = location.hostname.endsWith('github.io') ? '\n'+location.origin+location.pathname : '';
  const text = `Kültür Atlası · ${name}: ${score}${url}`;
  try { if (navigator.share) return await navigator.share({text}); }
  catch (e) { if (e.name==='AbortError') return; }
  try { await navigator.clipboard.writeText(text); st.note='Kopyalandı.'; } catch { st.note='Paylaşılamadı.'; }
  render();
};

// --- Hangi ülke?: on resim, her biri için dört ülkeden biri ---
function whereRound(w){
  const card = shuffle(cardList().filter(x=>!x.card.surprise && (window.GORSELLER||[]).includes(`gorseller/${x.card.art}.webp`) && !w.seen.includes(x.card.art)))[0];
  w.seen.push(card.card.art);
  w.q = {art:card.card.art, title:card.card.title, right:card.c.id, pick:null,
         opts: shuffle([card.c, ...shuffle(CONTENT.filter(c=>c.id!==card.c.id)).slice(0,3)]).map(c=>c.id)};
}
screens.where = () => {
  const w = st.w, q = w.q;
  if (w.over) return `<div class="center">${bird(w.score>=7?'':'sad')}<h1>${w.score} / 10</h1><p>${w.record?'Yeni rekor! 🎉':`Rekorun: ${save.where||0}`}</p></div>
    <button class="primary bottom" data-act="where">Tekrar oyna</button>${shareBtn()}<button data-go="home">Atlasa dön</button>`;
  return `${back('home','Atlas')}<div class="row between"><b>Resim ${w.seen.length} / 10</b><b>${w.score} doğru</b></div>
  <div class="pic">${art(q.art)}</div><p class="msg" role="status">${q.pick?`${q.pick===q.right?'Doğru!':'Olmadı.'} ${q.title}: ${countryName(q.right)}`:'Bu hangi ülkeden?'}</p>
  ${q.opts.map(id=>`<button class="option ${q.pick&&id===q.right?'ok':id===q.pick?'bad':''}" data-where="${id}">${countryName(id)}</button>`).join('')}
  ${q.pick?`<button class="primary bottom" data-act="whereNext">${w.seen.length<10?'Sıradaki resim':'Sonucu gör'}</button>`:''}`;
};
acts.where = () => { const w={seen:[], score:0, over:false}; whereRound(w); go('where',{w, note:''}); };
acts.whereNext = () => {
  const w = st.w;
  if (w.seen.length<10) { whereRound(w); render(); return window.scrollTo(0,0); }
  w.over = true; w.record = w.score>(save.where||0);
  if (w.record) { save.where=w.score; persist(); confetti(); sfx.win(); }
  render();
};
$.addEventListener('click', e => {
  const b = e.target.closest('button[data-where]'); if (!b || st.w.q.pick) return;
  st.w.q.pick = b.dataset.where;
  if (st.w.q.pick===st.w.q.right) { st.w.score++; sfx.good(); buzz(30); } else { sfx.bad(); buzz(120); }
  render();
});

// --- İki kişilik: aynı telefonda sırayla. Bilemezsen soru rakibe geçer ---
// Misafirin cevapları telefon sahibinin tekrar listesine ve istatistiğine yazılmaz.
const PLAYERS = ['1. oyuncu','2. oyuncu'];
screens.duel = () => {
  const d = st.d;
  const board = `<div class="score">${PLAYERS.map((n,i)=>`<div class="p${i} ${!d.over&&d.turn===i?'on':''}"><small>${n}</small><b>${d.pts[i]}</b></div>`).join('')}</div>`;
  if (d.over) {
    const [a,b] = d.pts;
    return `<div class="center">${bird()}<h1>${a===b?'Berabere!':`${PLAYERS[a>b?0:1]} kazandı! 🎉`}</h1>${board}</div>
    <button class="primary bottom" data-act="duel">Rövanş</button><button data-go="home">Atlasa dön</button>`;
  }
  const q = d.qs[d.i];
  return `${back('home','Atlas')}${board}<p>Soru ${d.i+1} / ${d.qs.length} · ${q.country}</p><h1>${q.q}</h1>
  <p class="msg" role="status">${d.done ? (d.won==null?'Bu soru boşa gitti.':`${PLAYERS[d.won]} +${d.got}`) : d.out.length ? `Olmadı! ${PLAYERS[d.turn]}, kapma sırası sende.` : `Sıra ${PLAYERS[d.turn]}da.`}</p>
  ${mix(q.o.map((_,i)=>i), seeded(q.q)).map(i=>`<button class="option ${d.done&&i===q.r?'ok':d.out.includes(i)?'bad':''}" data-duel="${i}" ${d.done||d.out.includes(i)?'disabled':''}>${q.o[i]}</button>`).join('')}
  ${d.done?`<p>${q.e}</p><button class="primary bottom" data-act="duelNext">${d.i<d.qs.length-1?'Sıradaki soru':'Sonucu gör'}</button>`:''}`;
};
acts.duel = () => go('duel',{d:{qs:shuffle(allQuestions()).slice(0,10), i:0, turn:0, pts:[0,0], out:[], done:false, wait:0}});
acts.duelNext = () => {
  const d = st.d;
  if (d.i < d.qs.length-1) { d.i++; d.turn = d.i%2; d.out = []; d.done = false; render(); return window.scrollTo(0,0); }
  d.over = true; sfx.win(); confetti(); render();
};
$.addEventListener('click', e => {
  const b = e.target.closest('button[data-duel]'); if (!b) return;
  const d = st.d, i = +b.dataset.duel;
  // yanlıştan hemen sonraki ikinci dokunuş rakibin hakkını harcamasın
  if (d.done || d.out.includes(i) || Date.now()<d.wait) return;
  if (i===d.qs[d.i].r) { d.done = true; d.won = d.turn; d.got = d.out.length?1:2; d.pts[d.turn] += d.got; sfx.good(); buzz(30); }
  else {
    d.out.push(i); sfx.bad(); buzz(120);
    if (d.out.length>1) { d.done = true; d.won = null; } else { d.turn = 1-d.turn; d.wait = Date.now()+700; }
  }
  render();
});

// --- Tarif kartları: her ülkeden evde yapılabilecek basit bir tarif ---
const R = (name, img, time, taste, items, steps) => ({name, img, time, taste, items, steps});
const RECIPES = {
  tr: R('Cacık','cacik','10 dakika · 4 kişilik','Buz gibi, ferah, sarımsak kokulu. Kaşıkta salatalık çıtırdar.',
    ['2 su bardağı yoğurt','1 su bardağı soğuk su','2 salatalık','1 diş sarımsak','Yarım çay kaşığı tuz','Kuru nane ve zeytinyağı'],
    ['Salatalıkları küçük küçük doğra ya da rendele.','Sarımsağı tuzla ez.','Yoğurdu soğuk suyla pürüzsüz olana kadar çırp.','Hepsini karıştır. Üstüne nane serpip zeytinyağı gezdir.']),
  jp: R('Onigiri','maskot-jp','35 dakika · 6 adet','Ilık pirinç, çıtır yosun, tam ortada tuzlu bir sürpriz.',
    ['1 su bardağı kısa taneli pirinç (suşi ya da baldo)','1¼ su bardağı su','Tuz','Ton balığı ya da peynir (iç için)','Kuru yosun yaprağı (nori), istersen'],
    ['Pirinci suyu berraklaşana kadar yıka.','Kısık ateşte kapağı kapalı 15 dakika pişir, 10 dakika dinlendir.','Ellerini ıslatıp tuzla. Ilık pirinçten bir avuç al, ortasına iç koy.','Bastırarak üçgen yap ve altını yosunla sar.']),
  it: R('Bruschetta','zeytin','15 dakika · 4 dilim','Kıtır ekmek, sulu domates, ezilmiş fesleğenin yeşil kokusu.',
    ['4 dilim köy ekmeği','3 olgun domates','1 diş sarımsak','6 yaprak fesleğen','2 yemek kaşığı zeytinyağı','Tuz'],
    ['Domatesleri küp doğra; fesleğen, tuz ve yağla karıştır.','Ekmekleri kızarana kadar ısıt.','Sıcak ekmeğe sarımsağı sürt.','Domatesli karışımı üstüne koy ve bekletmeden ye.']),
  mx: R('Guacamole','avokado','10 dakika · 4 kişilik','Kremsi avokado, ekşi misket limonu, dilde hafif bir acılık.',
    ['2 olgun avokado','1 misket limonu (ya da yarım limon)','Yarım küçük soğan','1 domates','Biraz kişniş ya da maydanoz','Tuz, istersen acı biber'],
    ['Avokadoları ikiye kes, çekirdeğini çıkar, içini kaşıkla al.','Çatalla ez; biraz pütürlü kalsın.','Limonu hemen sık, böylece kararmaz.','İnce doğranmış soğan, domates, yeşillik ve tuzu ekle.']),
  gr: R('Yunan salatası','feta','15 dakika · 4 kişilik','Güneşte olmuş domates, tuzlu beyaz peynir, kekik kokusu.',
    ['3 domates','1 salatalık','1 küçük kırmızı soğan','Yeşil biber','Bir avuç zeytin','1 kalın dilim feta ya da beyaz peynir','Zeytinyağı ve kekik'],
    ['Sebzeleri iri iri doğra.','Geniş bir kâseye al, zeytinleri ekle.','Peyniri ufalamadan, tek parça üstüne koy.','Kekik serp, zeytinyağını gezdir. Marul konmaz.']),
  eg: R('Karkade','karkade','20 dakika + soğuma · 4 bardak','Yakut kırmızısı, mayhoş ve buz gibi.',
    ['Yarım su bardağı kuru hibiskus','4 su bardağı su','2–3 yemek kaşığı şeker','Buz ve nane'],
    ['Hibiskusu süzgeçte kısaca yıka.','Kaynayan suya at, ocağı kapat, 15 dakika demle.','Süz, ılıkken şekeri karıştır.','Buzdolabında soğutup buz ve naneyle sun.']),
  es: R('Pan con tomate','tapas','10 dakika · 4 dilim','Çıtır ekmeğin gözeneklerine dolan domates ve zeytinyağı.',
    ['4 dilim ekmek','2 çok olgun domates','1 diş sarımsak','Zeytinyağı','Tuz'],
    ['Ekmekleri kızart.','Sarımsağı ikiye kesip ekmeğe hafifçe sürt.','Domatesi ikiye kes, kabuğu elinde kalana kadar ekmeğe sürt.','Zeytinyağı gezdir, bir tutam tuz at.']),
  fr: R('Krep','krep','30 dakika · 8 adet','Tereyağı cızırtısı, ince dantel kenarlar, sıcacık vanilya kokusu.',
    ['1 su bardağı un','2 yumurta','1¼ su bardağı süt','1 yemek kaşığı erimiş tereyağı','Bir tutam tuz','Bal, reçel ya da meyve'],
    ['Un ve tuza yumurtaları kır, sütü azar azar ekleyip çırp.','Tereyağını kat, hamuru 15 dakika dinlendir.','Yağlanmış sıcak tavaya bir kepçe dök, tavayı çevirerek yay.','Kenarı altın rengi olunca çevir. İçine sevdiğini koy.']),
  cn: R('Domatesli yumurta','maskot-cn','15 dakika · 2 kişilik','Yumuşacık yumurta, tatlı-ekşi domates suyu, yanında buğulu pilav.',
    ['3 yumurta','2 domates','1 sap yeşil soğan','1 çay kaşığı şeker','Tuz ve sıvı yağ'],
    ['Yumurtaları bir tutam tuzla çırp.','Kızgın yağda yumuşak kalacak kadar pişirip tabağa al.','Domatesleri aynı tavada şekerle suyunu salana kadar pişir.','Yumurtayı geri ekle, bir kez çevir, yeşil soğan serp.'])
};
const recipeButton = c => RECIPES[c.id] ? `<button class="today" data-go="recipe"><s>${art(RECIPES[c.id].img)}</s><span><small>Tarif kartı</small><b>${RECIPES[c.id].name} yap</b></span></button>` : '';
screens.recipe = () => {
  const r = RECIPES[st.c];
  return `${back('topics','Bölümler')}
    <article>${art(r.img)}<div><h1>${r.name}</h1><strong>${r.time}</strong><p>${r.taste}</p>
    <h2>Malzemeler</h2><ul>${r.items.map(x=>`<li>${x}</li>`).join('')}</ul>
    <h2>Yapılışı</h2><ol>${r.steps.map(x=>`<li>${x}</li>`).join('')}</ol>
    <p><small>Ocak ve bıçak işlerinde küçük aşçılar bir büyükten yardım alsın.</small></p>
    ${save.mute?'':'<button class="listen" data-act="readRecipe">🔊 Sesli oku</button>'}</div></article>`;
};
acts.readRecipe = () => { const r = RECIPES[st.c]; speak(`${r.name}. Malzemeler: ${r.items.join(', ')}. Yapılışı: ${r.steps.join(' ')}`, 1); };
