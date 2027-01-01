// Downloads the whole app once, then always opens it from the phone. A new version is used the next time the app opens.
const CACHE = 'sec-student-53260d8f9ff5', FILES = ["./","arabic-words.js","arabic.js","check.js","core/app.js","core/bac.js","core/booklet.js","core/content.js","core/generate.js","core/grade.js","core/mock.js","core/plan.js","core/play.js","core/play1.js","core/play2.js","core/read.js","core/schema.js","core/streams.js","core/units.js","daily.js","dico.js","exam-advice.js","exercises.js","fonts/readex-pro-arabic-wght-normal.woff2","fonts/readex-pro-latin-wght-normal.woff2","games.js","host.js","icon-192.png","icon-512.png","icon.svg","licenses.txt","main.js","manifest.webmanifest","objectives-ar.js","player.js","sql-wasm.js","sql-wasm.wasm","student.js","styles.css","sync.js","tap.js","teacher.js","ui.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('message', e => { if (e.data === 'use') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sec-student-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.apk') || u.href.startsWith(new URL('teacher/', self.registration.scope).href)) return; // the teacher's gate always comes from the internet
  e.respondWith(caches.open(CACHE).then(async c => await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? await c.match('./') : null) || fetch(e.request)));
});
