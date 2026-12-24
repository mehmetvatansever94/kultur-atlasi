// Çevrimdışı destek. https veya localhost dışında sessizce atlanır.
if ('serviceWorker' in navigator) {
  try {
    // yeni sürüm devreye girince bir kez yenile (ilk kurulumda değil, oyun ortasında da değil)
    let had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (had && st.screen === 'home') location.reload();
      had = true;
    });
    navigator.serviceWorker.register('sw.js').catch(() => {});
  } catch {}
}
