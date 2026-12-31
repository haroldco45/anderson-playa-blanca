const C = 'anderson-v5', A = ['./', 'index.html', 'estilo.css', 'datos.js', 'app.js', 'lib/shrikhand.woff2', 'lib/figtree.woff2', 'icon-192.png', 'lib/caribe.mp3', ...['mar', 'lancha', 'playa', 'peces', 'familia', 'mapaches', 'baru'].map(f => `fotos/${f}.jpg`)];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('anderson-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
