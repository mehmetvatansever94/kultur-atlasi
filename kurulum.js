// Çevrimdışı destek. https veya localhost dışında sessizce atlanır.
if ('serviceWorker' in navigator) {
  try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {}
}
