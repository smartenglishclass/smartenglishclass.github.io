// The app without a server: the same core runs on the phone and keeps its database in the phone's storage.
import { createApp } from './core/app.js';
import { createSync } from './sync.js';
const native = window.SECNative || null, root = document.getElementById('app');
const cloud = native ? null : document.querySelector('meta[name="sec-cloud"]')?.content.split('|'); // the Android file has no internet permission
let SQL, raw, app, sync = null, dirty = false;

const store = fn => new Promise((ok, no) => {
  const o = indexedDB.open('smart-english-class', 1); o.onupgradeneeded = () => o.result.createObjectStore('files'); o.onerror = () => no(o.error);
  o.onsuccess = () => { const t = o.result.transaction('files', 'readwrite'), r = fn(t.objectStore('files')); t.oncomplete = () => { o.result.close(); ok(r.result); }; t.onerror = t.onabort = () => { o.result.close(); no(t.error); }; };
});
const message = (title, text) => { root.innerHTML = '<main class="stack"><h1></h1><p></p><button class="btn">Try again</button></main>'; root.querySelector('h1').textContent = title; root.querySelector('p').textContent = text; root.querySelector('button').onclick = () => location.reload(); };

const query = database => async (sql, args = []) => {
    if (!/^\s*(SELECT|PRAGMA)/i.test(sql)) dirty = true;
    const s = database.prepare(sql); try { s.bind(args.map(v => v === undefined ? null : v)); const out = []; while (s.step()) out.push(s.getAsObject()); return out; } finally { s.free(); }
  };
function connect(database) {
  const q = query(database);
  const batch = async list => { database.exec('BEGIN'); try { for (const [s, a] of list) await q(s, a); database.exec('COMMIT'); } catch (e) { database.exec('ROLLBACK'); throw e; } };
  return createApp({ db: { q, batch }, iterations: 1000, local: true });
}
// Every answer is written to the phone before the screen moves on, so closing the app loses nothing.
async function keep() { if (!dirty) return; dirty = false; try { await store(s => s.put(raw.export(), 'db')); } catch (e) { dirty = true; throw e; } }
let line = Promise.resolve();
const inTurn = fn => { const p = line.then(fn); line = p.catch(() => {}); return p; };

// A new version downloaded earlier starts now, before the student does anything.
async function useNewVersion() {
  const reg = await navigator.serviceWorker?.getRegistration().catch(() => null), next = reg?.waiting; if (!next || !navigator.serviceWorker.controller) return false;
  const changed = await new Promise(ok => { navigator.serviceWorker.addEventListener('controllerchange', () => ok(true), { once: true }); setTimeout(() => ok(false), 3000); next.postMessage('use'); });
  if (changed) location.reload(); return changed;
}

const toB64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); return btoa(s); };
const fromB64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));

const host = window.SEC_HOST = {
  web: !native, cloud: null, ready: false, apk: document.querySelector('meta[name="sec-apk"]')?.content || null,
  call: (method, path, data = {}) => inTurn(async () => {
    const plain = JSON.parse(JSON.stringify(data));
    const r = await app.handle({ method, path, ...(method === 'GET' ? { query: Object.fromEntries(Object.entries(plain).map(([k, v]) => [k, String(v)])) } : { body: plain }) });
    try { await keep(); } catch (e) { console.error(e); return { status: 507, body: { error: 'Your phone could not save this. Free some space, then try again.' } }; }
    if (method === 'POST' && r.status === 200) sync?.soon();
    return JSON.parse(JSON.stringify(r));
  }),
  async save(filename, text) {
    if (native) return native.save(filename, text);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  backup: () => inTurn(() => host.save(`my-english-progress-${new Date().toLocaleDateString('en-CA')}.json`, JSON.stringify({ app: 'smart-english-class-student', version: 1, at: Date.now(), db: toB64(raw.export()) }))),
  restore: text => inTurn(async () => {
    const wrong = new Error('This file is not a saved copy from this app.'); let next;
    try { const x = JSON.parse(text); if (x.app !== 'smart-english-class-student') throw wrong; next = new SQL.Database(fromB64(x.db)); if (next.exec("SELECT 1 FROM users WHERE role='student'")[0]?.values.length !== 1) throw wrong;
      // Lessons always come from the app itself, never from the file.
      for (const t of ['lessons', 'items', 'exams', 'units', 'sources']) next.run(`DELETE FROM ${t}`); next.run("UPDATE settings SET value='\"copy\"' WHERE key='seeded'");
    } catch { next?.close(); throw wrong; }
    const nextApp = connect(next); try { await nextApp.init(); } catch { next.close(); throw wrong; }
    raw.close(); raw = next; app = nextApp; dirty = true; await keep(); await sync?.open();
  }),
  erase: async () => { await sync?.leave().catch(() => {}); return inTurn(async () => { raw.close(); raw = new SQL.Database(); app = connect(raw); await app.init(); dirty = true; await keep(); try { Object.keys(localStorage).filter(k => k.startsWith('sec-')).forEach(k => localStorage.removeItem(k)); } catch { /* storage is closed */ } await sync?.open(); }); },
  async open(start) {
    try {
      if (!native && navigator.locks) { // two open tabs would write over each other
        const mine = await new Promise(ok => { navigator.locks.request('smart-english-class', { ifAvailable: true }, l => { ok(!!l); return l ? new Promise(() => {}) : undefined; }); });
        if (!mine) return message('The app is already open', 'Close the other window of Smart English Class, then try again.');
      }
      if (!native && await useNewVersion()) return;
      SQL = await window.initSqlJs({ wasmBinary: await (await fetch('sql-wasm.wasm')).arrayBuffer() });
      const saved = await store(s => s.get('db')); raw = new SQL.Database(saved); app = connect(raw); await app.init(); await keep();
      navigator.storage?.persist?.().catch(() => {});
      if (cloud?.[0]) { sync = host.cloud = createSync({ url: cloud[0], key: cloud[1], ask: inTurn, handle: x => app.handle(x), q: (s, a) => query(raw)(s, a), keep }); await sync.open(); addEventListener('online', () => sync.soon(1000)); document.addEventListener('visibilitychange', () => { if (document.hidden) sync.soon(0); }); }
      await start();
    } catch (e) { console.error(e); message('The app did not open', 'Your progress was not changed. Close the app, open it again, and check that your phone has free space.'); }
  },
};
if (native) Object.assign(host, { speak: (text, rate, lang) => native.speak(text, rate, lang), quiet: () => native.quiet(), share: text => native.share(text) });
else if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { host.ready = true; dispatchEvent(new Event('sec-offline-ready')); }).catch(e => console.error(e));
