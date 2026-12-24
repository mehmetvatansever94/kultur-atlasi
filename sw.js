// Her yayında SURUM'u artır; eski önbellek silinir.
const SURUM = 'atlas-v11';
const DOSYALAR = ['./','index.html','style.css','art.js','content.js','crossword.js','app.js','modlar.js','gorseller/demli.jpg','gorseller/cay.jpg','gorseller/baklava.jpg','gorseller/kahve.jpg','gorseller/cini.jpg','gorseller/ebru.jpg','gorseller/hali.jpg','kurulum.js',
  'manifest.webmanifest','ikon/apple-180.png','ikon/icon-192.png','ikon/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(SURUM).then(c => c.addAll(DOSYALAR.map(u => new Request(u, {cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('atlas-') && x !== SURUM).map(x => caches.delete(x))))
    .then(() => self.clients.claim())));
// Önce önbellek; yoksa ağdan al ve sakla (yazı tipleri ve sonradan eklenen görseller dahil).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok || res.type === 'opaque') { const kopya = res.clone(); e.waitUntil(caches.open(SURUM).then(c => c.put(e.request, kopya))); }
    return res;
  })));
});
