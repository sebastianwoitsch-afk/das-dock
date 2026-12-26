/* Macht "Das Dock" ohne Internet spielbar.
   Mit Internet kommt immer die neueste Version vom Server. Ohne Internet, oder wenn das Netz länger als 4 Sekunden braucht, kommt die gemerkte Version. */
const SPEICHER = 'das-dock-1';
const DATEIEN = ['./', 'manifest.webmanifest', 'bilder/icon-192.png', 'bilder/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SPEICHER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Nur eigene alte Speicher löschen, andere Projekte auf derselben Adresse bleiben unberührt
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('das-dock-') && n !== SPEICHER).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

const holen = async (anfrage, schluessel) => {
  const antwort = await fetch(anfrage);
  if (antwort.ok) await (await caches.open(SPEICHER)).put(schluessel, antwort.clone());
  return antwort;
};

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), basis = new URL('./', self.registration.scope);
  if (e.request.method !== 'GET' || url.origin !== basis.origin || !url.pathname.startsWith(basis.pathname)) return;
  const seite = url.pathname === basis.pathname || url.pathname === basis.pathname + 'index.html';
  if (seite && e.request.mode === 'navigate') {
    const netz = holen(new Request(basis.href, { cache: 'no-cache' }), './');
    e.waitUntil(netz.catch(() => {}));
    e.respondWith((async () => {
      const gemerkt = await caches.match('./', { cacheName: SPEICHER });
      if (!gemerkt) return netz;
      return Promise.race([netz.then(a => a.ok ? a : gemerkt).catch(() => gemerkt), new Promise(f => setTimeout(f, 4000, gemerkt))]);
    })());
  } else if (seite) {
    // Der Knopf "Neueste Version laden" fragt nach: nur eine echte Antwort vom Server zählt
    e.respondWith(holen(e.request, './'));
  } else {
    e.respondWith(caches.match(e.request, { cacheName: SPEICHER }).then(a => a || fetch(e.request)));
  }
});
