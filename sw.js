// Lern-App Service Worker v2
// - Speichert nur echte App-Dateien (keine Fehler- oder Sperrseiten des Hosters).
// - Seitenaufrufe: erst Netz, aber nur wenn wirklich die App zurückkommt; sonst gespeicherte App.
const C = 'lernapp-v5';
const F = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const MARKER = 'lernapp.v1'; // steht nur in der echten index.html

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
  );
});

async function cachedApp() {
  return (await caches.match('index.html')) || (await caches.match('./')) ||
    new Response('Offline – die App ist noch nicht gespeichert.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
}

async function seite(req) {
  try {
    const r = await fetch(req);
    if (r.ok) {
      const text = await r.clone().text();
      if (text.includes(MARKER)) {
        const c = await caches.open(C);
        await c.put('index.html', r.clone());
        return r;
      }
    }
  } catch (e) { /* offline */ }
  return cachedApp();
}

async function datei(req) {
  try {
    const r = await fetch(req);
    if (r.ok && r.type === 'basic') {
      const c = await caches.open(C);
      c.put(req, r.clone());
      return r;
    }
    const alt = await caches.match(req, {ignoreSearch: true});
    return alt || r;
  } catch (e) {
    return (await caches.match(req, {ignoreSearch: true})) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(req.mode === 'navigate' ? seite(req) : datei(req));
});

// Tipp auf die Timer-Benachrichtigung öffnet die App.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
