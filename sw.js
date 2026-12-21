// Service Worker: legt eine Kopie der App am Gerät ab, damit sie ohne Internet startet.
// Trainingsdaten sind hier nicht betroffen, die liegen im localStorage der App.
const CACHE = 'trainingstracker-app';
const PAGE = new URL('./', self.location).href;
const asPage = html => new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });

// Neueste Version laden und ablegen. Fehlerseiten werden nie gespeichert.
async function refresh(){
  const r = await fetch(PAGE + '?sw=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const html = await r.text();
  if (!html.includes("const APP_VERSION = '")) throw new Error('Unerwarteter Inhalt');
  await (await caches.open(CACHE)).put(PAGE, asPage(html));
  return html;
}
const stored = async () => (await caches.open(CACHE)).match(PAGE);

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(refresh()); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  // Nur das Öffnen der App selbst; Update-Prüfung und alles andere gehen normal ins Netz
  if (e.request.mode !== 'navigate') return;
  const url = new URL(e.request.url);
  if (url.origin + url.pathname !== PAGE && url.origin + url.pathname !== PAGE + 'index.html') return;
  if (url.searchParams.has('v')){
    // „Jetzt aktualisieren“: zuerst das Netz, sonst die gespeicherte Kopie
    e.respondWith(refresh().then(asPage).catch(async () => (await stored()) || Response.error()));
    return;
  }
  // Normaler Start: sofort die gespeicherte Kopie, im Hintergrund für das nächste Mal auffrischen
  const fresh = refresh();
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(stored().then(c => c || fresh.then(asPage)).catch(() => Response.error()));
});
