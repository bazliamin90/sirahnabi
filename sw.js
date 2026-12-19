/* sw.js: service worker untuk kegunaan tanpa talian.
   Senarai fail yang dicache dibina SECARA AUTOMATIK daripada data/index.js (semua unit yang ada "fail" dan "huraian"),
   jadi tidak perlu disunting apabila kelompok baharu ditambah.
   Yang perlu dilakukan setiap kali menambah kelompok: tukar VERSI di bawah (contoh 'K7') supaya peranti memuat turun bahan baharu. */
const VERSI = 'K7-1';
const CACHE = 'sirah-rahiq-' + VERSI;

/* Fail teras (relatif kepada lokasi sw.js, jadi berfungsi dalam subfolder GitHub Pages) */
const TERAS = [
  './', 'index.html', 'manifest.webmanifest',
  'css/style.css',
  'js/core.js', 'js/tanda.js', 'js/art.js', 'js/diagrams.js', 'js/maps.js', 'js/views.js', 'js/app.js', 'js/pwa.js',
  'js/vendor/leaflet/leaflet.js', 'js/vendor/leaflet/leaflet.css',
  'js/vendor/leaflet/images/layers.png', 'js/vendor/leaflet/images/layers-2x.png',
  'js/vendor/leaflet/images/marker-icon.png', 'js/vendor/leaflet/images/marker-icon-2x.png', 'js/vendor/leaflet/images/marker-shadow.png',
  'img/ikon.svg', 'img/corak.svg', 'img/ikon-192.png', 'img/ikon-512.png', 'img/ikon-maskable-512.png', 'img/apple-touch-icon.png',
  'data/index.js'
];

async function senaraiData() {
  /* Baca data/index.js (teks) dan ambil semua nama fail unit dan huraian */
  try {
    const res = await fetch('data/index.js', { cache: 'no-cache' });
    const teks = await res.text();
    const fail = [...teks.matchAll(/fail:\s*'([^']+)'/g)].map(m => 'data/' + m[1]);
    const hur = [...teks.matchAll(/huraian:\s*'([^']+)'/g)].map(m => 'data/huraian/' + m[1]);
    return fail.concat(hur);
  } catch (e) { return []; }
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const semua = TERAS.concat(await senaraiData());
    /* Satu fail gagal tidak menggagalkan pemasangan */
    await Promise.all(semua.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const kunci = await caches.keys();
    await Promise.all(kunci.filter(k => k.startsWith('sirah-rahiq-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* fon dan peta dalam talian dibiarkan kepada pelayar */
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const ada = await cache.match(req, { ignoreSearch: true });
    /* Segar semula di latar belakang (stale-while-revalidate) */
    const rangkaian = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (ada) { e.waitUntil(rangkaian); return ada; }
    const res = await rangkaian;
    if (res) return res;
    if (req.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
    return Response.error();
  })());
});
