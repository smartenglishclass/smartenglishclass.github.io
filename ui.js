// Small helpers shared by every screen. `h` escapes every value, so text written by students is never read as code.
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const put = v => v === null || v === undefined || v === false || v === true ? '' : v instanceof Raw ? v.s : Array.isArray(v) ? v.map(put).join('') : esc(v);
export const h = (s, ...v) => new Raw(s.reduce((a, x, i) => a + x + (i < v.length ? put(v[i]) : ''), ''));
export const raw = s => new Raw(s);
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const set = (el, x) => { el.innerHTML = put(x); return el; };
export const S = { user: null, boot: null, stats: null };

export async function api(method, path, data = {}) {
  let r;
  if (window.SEC_HOST) r = await window.SEC_HOST.call(method, path, data);
  else {
    let res; try { res = method === 'GET' ? await fetch(`/api/${path}?${new URLSearchParams(Object.entries(data).filter(([, v]) => v !== undefined))}`) : await fetch(`/api/${path}`, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); }
    catch { throw Object.assign(new Error('There is no connection. Check your internet, then try again.'), { offline: true }); }
    r = { status: res.status, body: await res.json().catch(() => ({ error: 'The server did not answer. Try again.' })) };
  }
  if (r.status === 401 && S.user && !S.boot.local) { S.user = null; location.hash = ''; dispatchEvent(new Event('sec-signout')); }
  if (r.status !== 200) throw Object.assign(new Error(r.body.error || 'Something went wrong. Try again.'), { status: r.status });
  return r.body;
}
export const refreshStats = async () => { try { S.stats = (await get('boot')).stats; dispatchEvent(new Event('sec-stats')); } catch { /* the header updates on the next page */ } };
export const get = (p, d) => api('GET', p, d), post = (p, d) => api('POST', p, d);
export const go = hash => { if (location.hash === '#' + hash) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = hash; };
export function toast(t) { $('.toast')?.remove(); const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 4200); }

// In-page dialog. `form` handler may throw to show an error and keep the dialog open.
export function dialog(title, body, { ok = 'Save', cancel = 'Cancel', bad = false, submit, ready } = {}) {
  return new Promise(done => {
    const d = document.createElement('dialog'); let result = null;
    set(d, h`<form class="stack" novalidate><h2>${title}</h2><div class="stack">${body}</div><p class="err" role="alert"></p><div class="row">${ok && h`<button class="btn ${bad ? 'bad' : ''}" type="submit">${ok}</button>`}<button class="btn alt" type="button" data-x>${ok ? cancel : 'Close'}</button></div></form>`);
    document.body.append(d); d.addEventListener('close', () => { d.remove(); done(result); }); $('[data-x]', d).onclick = () => d.close();
    $('form', d).onsubmit = async e => { e.preventDefault(); const b = $('[type=submit]', d); if (!b) return; b.disabled = true; try { const f = values(e.target); result = submit ? (await submit(f, d)) ?? true : f; d.close(); } catch (x) { $('.err', d).textContent = x.message; } b.disabled = false; };
    d.showModal(); ready?.(d);
  });
}
export const confirmBox = (title, text, ok, bad) => dialog(title, h`<p>${text}</p>`, { ok, bad });
export const values = f => { const o = {}; for (const e of f.elements) if (e.name) { if (e.type === 'checkbox') o[e.name] = e.checked; else if (e.type === 'radio') { if (e.checked) o[e.name] = e.value; } else if (e.type !== 'file') o[e.name] = e.value; } return o; };

export async function save(filename, text, type) {
  if (window.SEC_HOST) return window.SEC_HOST.save(filename, text);
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
// Lets the student send a text to their teacher with the apps already on the phone.
export async function share(text) {
  if (window.SEC_HOST?.share) return window.SEC_HOST.share(text);
  if (navigator.share) try { return await navigator.share({ text }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); toast('Copied. Paste it in a message to your teacher.'); } catch { dialog('Copy your text', h`<textarea readonly rows="10">${text}</textarea>`, { ok: null }); }
}
export const pct = v => v === null || v === undefined ? 'not started' : `${Math.round(v * 100)}%`;
export const bar = (v, plain) => h`<div class="bar ${plain ? '' : v < .45 ? 'low' : v >= .8 ? 'high' : ''}"><i style="width:${Math.round((v || 0) * 100)}%"></i></div>`;
export const when = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const plural = (n, w, ws = w + 's') => `${n} ${n === 1 ? w : ws}`;
export const ORIGIN = { official: 'From your programme', reinforcement: 'Extra practice', optional: 'General English', exam: 'National exam questions' };
export const streamName = id => S.boot.streams.find(s => s.id === id)?.name || '';
export const fields = { level: v => h`<label class="f">Level<select name="level" id="level"><option value="">Choose</option><option value="1" ${v == 1 ? raw('selected') : ''}>1st Bac</option><option value="2" ${v == 2 ? raw('selected') : ''}>2nd Bac</option></select></label>`, stream: (level, v) => h`<label class="f">Stream<select name="stream" id="stream">${streamOptions(level, v)}</select></label>` };
export const streamOptions = (level, v) => h`<option value="">Choose</option>${S.boot.streams.filter(s => !level || s.levels.includes(Number(level))).map(s => h`<option value="${s.id}" ${s.id === v ? raw('selected') : ''}>${s.name}</option>`)}`;
export const linkLevel = root => { const l = $('#level', root), s = $('#stream', root); if (l && s) l.onchange = () => set(s, streamOptions(l.value, s.value)); };

// The progress mosaic: one eight-point star for each learning objective. It fills with colour as mastery grows.
const STAR = 'M50 4 63.8 32.5 82.5 17.5 77.5 41 96 50 77.5 59 82.5 82.5 59 77.5 50 96 41 77.5 17.5 82.5 22.5 59 4 50 22.5 41 17.5 17.5 41 22.5Z';
const SQ = 'M50 6 63 19H81V37L94 50 81 63V81H63L50 94 37 81H19V63L6 50 19 37V19H37Z';
export const star = level => { const f = level === null || level === undefined ? 0 : level < .45 ? 1 : level < .8 ? 2 : 3, out = ['none', '#fff', '#fff', '#f5b21a'][f], mid = ['none', 'none', '#f5b21a', '#14204a'][f], core = ['none', 'none', '#fff', '#fff'][f];
  return h`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SQ}" fill="${out}" fill-opacity="${f === 1 ? .35 : 1}" stroke="#fff" stroke-width="3"/><path d="M50 25 57.3 32.4H67.6V42.7L75 50 67.6 57.3V67.6H57.3L50 75 42.7 67.6H32.4V57.3L25 50 32.4 42.7V32.4H42.7Z" fill="${mid}" stroke="#fff" stroke-width="2.5" ${f === 0 ? raw('stroke-dasharray="4 4"') : ''}/><circle cx="50" cy="50" r="6" fill="${core}"/></svg>`; };
export const mosaic = list => h`<div class="mosaic">${list.map(o => h`<button data-a="objective" data-id="${o.objective}"${o.unit ? raw(' data-unit="1"') : ''} title="${o.label}" aria-label="${o.label}: ${pct(o.level)}">${star(o.level)}</button>`)}</div>`;

const I = { stairs: 'M3 21h18V3h-5v5h-5v5H6v5H3z', rain: 'M7 14a4 4 0 0 1 0-8 5 5 0 0 1 9.5-1A4.5 4.5 0 0 1 17 14M8 18v3M12 16v3M16 18v3', left: 'M19 12H5M11 6l-6 6 6 6', right: 'M5 12h14M13 6l6 6-6 6', home: 'M3 11 12 3l9 8v10h-6v-6H9v6H3z', book: 'M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z', map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14', pen: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6', chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 4-7 8-7s7 2 8 7', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', more: 'M5 12h.01M12 12h.01M19 12h.01', key: 'M14 10a4 4 0 1 0-4 4l1-1h2v-2h2zM13 13l7 7M17 17l2-2', search: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15 15l6 6', blocks: 'M3 13h8v8H3zM13 13h8v8h-8zM8 3h8v8H8z', wrong: 'M12 3 2 20h20zM12 10v4M12 17h.01', ear: 'M7 9a5 5 0 1 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5 2M10 9a2 2 0 1 1 4 0', chat: 'M4 4h16v12H9l-5 4z', cards: 'M7 3h12v14H7zM4 7v14h12', star: 'M12 3l2.7 5.8 6.3.7-4.700 4.300 1.300 6.200L12 17l-5.600 3 1.300-6.200L3 9.500l6.300-.7z', flame: 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 1-5 1-8z', play: 'M7 4l13 8-13 8z', check: 'M4 12l6 6L20 6', users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 20c0-4 3-6 7-6s7 2 7 6M16 3.500a4 4 0 0 1 0 7M18 14c2.500.800 4 2.800 4 6', file: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2' };
export const icon = (n, s = 24) => raw(`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n === 'more' ? 3.5 : 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`);
export const logo = raw(`<svg width="30" height="30" viewBox="0 0 100 100" aria-hidden="true"><path d="${SQ}" fill="#f5b21a"/><path d="M36 30h30v10H47v6h16v9H47v6h19v10H36z" fill="#122a80"/></svg>`);

// Speech: the phone reads the text aloud, so no recordings are needed.
let voices = []; const sy = window.speechSynthesis; if (sy) { const load = () => { voices = sy.getVoices().filter(v => /^en/i.test(v.lang)); }; load(); sy.addEventListener?.('voiceschanged', load); }
export const quiet = () => window.SEC_HOST?.speak ? window.SEC_HOST.quiet() : sy?.cancel(); export const accents = () => window.SEC_HOST?.speak ? ['en-GB', 'en-US'] : [...new Set(voices.map(v => v.lang.replace('_', '-')))].filter(l => /^en-(GB|US|AU|IN|IE|ZA)$/.test(l));
export function speak(text, rate = 1, lang) { if (window.SEC_HOST?.speak) return window.SEC_HOST.speak(text, rate, lang || localStorageGet('accent') || 'en-GB'); if (!sy) return toast('This phone cannot read text aloud.'); sy.cancel(); const u = new SpeechSynthesisUtterance(text); lang ||= localStorageGet('accent') || 'en-GB'; u.lang = lang; const v = voices.find(v => v.lang.replace('_', '-') === lang); if (v) u.voice = v; u.rate = rate; u.onerror = e => { if (!/cancel|interrupt/.test(e.error)) toast('The sound did not play. Check that an English voice is installed on your phone.'); }; sy.speak(u); }
export const localStorageGet = k => { try { return localStorage.getItem('sec-' + k); } catch { return null; } };
export const localStorageSet = (k, v) => { try { v === null ? localStorage.removeItem('sec-' + k) : localStorage.setItem('sec-' + k, v); } catch { /* private window */ } };
