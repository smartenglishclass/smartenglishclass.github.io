import { h, $, $$, set, get, post, go, toast, dialog, values, quiet, share, S, icon, logo, star, mosaic, fields, linkLevel, streamOptions } from './ui.js';
import { views } from './student.js';
import { teacherViews } from './teacher.js';
import { startTap } from './tap.js';
import { startArabic, arabicOn, setArabic } from './arabic.js';
startArabic(); startTap();
const app = document.getElementById('app'); let joinCode = null, installEvent = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; });

const STUDENT = [['home', 'home', 'Home', 1], ['programme', 'map', 'Programme', 1], ['learn', 'book', 'Learn'], ['practise', 'pen', 'Practise', 1], ['exam', 'cap', 'Exam', 1], ['improve', 'globe', 'Improve Your English'], ['progress', 'chart', 'My progress'], ['profile', 'user', 'Profile'], ['more', 'more', 'More', 2]];
const STAFF = [['home', 'users', 'Classes', 1], ['reviews', 'pen', 'To mark', 1], ['content', 'book', 'Lessons', 1], ['admin', 'gear', 'Admin', 1], ['profile', 'user', 'Profile', 1]];
const parent = { lesson: 'learn', play: 'practise', skill: 'practise', type: 'practise', objective: 'practise', repair: 'practise', run: 'exam', paper: 'exam', class: 'home', student: 'home', edit: 'content', source: 'content', words: 'practise', texts: 'practise', partner: 'practise', tutor: 'learn', diagnostic: 'home', unit: 'programme', game: 'programme', weak: 'practise', mock: 'exam' };

function shell() {
  const st = S.user.role === 'student', items = st ? STUDENT.filter(n => n[0] !== 'exam' || S.user.level === 2).map(n => n[0] === 'improve' && S.user.level === 1 ? [n[0], n[1], 'Improve', 1] : n) : STAFF.filter(n => n[0] !== 'admin' || S.user.role === 'admin');
  document.documentElement.dataset.level = st ? S.user.level : '';
  set(app, h`<div class="shell"><header class="top"><a class="brand" href="#home">${logo}<span>Smart English Class</span></a>${st ? h`<div class="xp"><span title="Days in a row">${icon('flame', 20)}<b id="stk">0</b></span><span title="Experience points"><b id="xp">0</b> XP</span></div>` : ''}</header><nav class="nav" aria-label="Main">${items.map(([k, i, t, p]) => h`<a href="#${k}" data-n="${k}" class="${p === 1 ? '' : p === 2 ? 'phoneonly' : 'wideonly'}">${icon(i)}<span>${t}</span></a>`)}</nav><main id="main" tabindex="-1"></main></div>`); stats();
}
const stats = () => { if (S.stats && $('#xp')) { $('#xp').textContent = S.stats.xp; $('#stk').textContent = S.stats.streak; } };
addEventListener('sec-stats', stats); addEventListener('sec-xp', e => { if (S.stats) { S.stats.xp += e.detail; S.stats.streak ||= 1; stats(); } }); addEventListener('sec-user', () => { shell(); render(); }); addEventListener('sec-signout', () => gate());

const clearHash = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch { location.hash = ''; } };
let turn = 0;
async function render() {
  const [name, ...rest] = location.hash.slice(1).split('-'), id = rest.join('-');
  if (name === 'join' && id) { joinCode = id; clearHash(); if (!S.user) return gate('register'); if (S.boot.local) { await render(); return classJoin(id); } if (S.user.role === 'student') { await joinClass(id); return render(); } }
  if (!S.user) return gate(); if (!$('#main')) shell();
  const set_ = S.user.role === 'student' ? views : teacherViews, key = set_[name] ? name : 'home', my = ++turn; quiet();
  $$('.nav a').forEach(a => a.dataset.n === key || (a.dataset.n === parent[key] && !$(`.nav a[data-n="${key}"]`)) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const root = document.createElement('div'); try { await set_[key](root, id); if (my !== turn) return; }
  catch (e) { if (my !== turn || !S.user) return; console.error(e); set(root, h`<div class="stack"><h1>${e.offline ? 'You are offline' : 'This page did not open'}</h1><p>${e.message}</p><button class="btn" id="re">Try again</button></div>`); $('#re', root).onclick = render; }
  const m = $('#main'); if (!m) return; m.replaceChildren(root); scrollTo(0, 0); m.focus({ preventScroll: true });
}
addEventListener('hashchange', render);

// Joining from the app that works without internet: the student sees what the teacher will see, then decides.
async function classJoin(code) {
  const c = window.SEC_HOST.cloud; joinCode = null; if (!c) return toast('This version of the app cannot join a class. Install it with the QR code.');
  if (c.state) return dialog('My class', h`<p>You are already in <strong>${c.state.name}</strong>. To change class, leave it first in Profile.</p>`, { ok: null });
  let info = null; if (code) try { info = await c.look(code); } catch (e) { toast(e.message); }
  if (!info) { const r = await dialog('Join my class', h`<label class="f">Class code from your teacher<input name="code" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${code || ''}"></label><p class="fine soft">You need internet for this step.</p>`, { ok: 'Continue', submit: async f => { if (!f.code.trim()) throw new Error('Write the class code.'); return { code: f.code, info: await c.look(f.code) }; } }); if (!r) return; ({ code, info } = r); }
  const name = await dialog(`Join ${info.name}`, h`<label class="f">First name only<input name="name" value="${S.user.name.split(' ')[0]}" maxlength="40"></label><label class="f">Your number in the class list <small>Leave it empty if you don’t know it.</small><input name="number" inputmode="numeric" maxlength="2"></label><div class="panel stack tight"><h3>Your teacher will see</h3><ul><li>your first name, number, level and stream</li><li>your results, and the days you practise</li><li>the questions you find difficult</li></ul><p class="fine">Your texts and your dictionary stay on this phone. You can leave the class at any time, and your results are deleted from it.</p></div>`, { ok: 'Join class', submit: f => { if (!f.name.trim()) throw new Error('Write your first name.'); if (f.number && !/^[1-9]\d?$/.test(f.number.trim())) throw new Error('Write your number in the class list, from 1 to 99.'); return c.join({ code, name: f.name.trim(), number: f.number.trim() }); } });
  if (name) { toast(`You joined ${name}.`); render(); }
}
addEventListener('sec-removed', e => { toast(`You are no longer in ${e.detail}. Your progress is still on this phone.`); if (location.hash === '#profile' && $('#main')) render(); });

async function joinClass(code) { try { const r = await post('join', { code }); toast(`You joined ${r.name}.`); joinCode = null; return r; } catch (e) { toast(e.message); } }
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const act = { objective: () => S.user && go((b.dataset.unit ? 'unit-' : 'objective-') + b.dataset.id), join: async () => { if (S.boot.local) return classJoin(); const r = await dialog('Join a class', h`<label class="f">Class code from your teacher<input name="code" autocapitalize="characters" autocomplete="off"></label>`, { ok: 'Join class', submit: f => post('join', f) }); if (r) { toast(`You joined ${r.name}.`); render(); } },
    logout: async () => { await post('logout').catch(() => {}); S.user = S.stats = null; clearHash(); gate(); },
    password: async () => { if (await dialog('Change password', h`<label class="f">Current password<input type="password" name="old" autocomplete="current-password"></label><label class="f">New password <small>At least 8 characters.</small><input type="password" name="password" autocomplete="new-password"></label>`, { submit: f => post('password', f) })) toast('Password changed.'); },
    backup: async () => { try { await window.SEC_HOST.backup(); } catch (x) { toast(x.message); } },
    restore: async () => { if (await dialog('Bring back a saved copy', h`<p>${S.user ? 'This replaces the progress that is on this phone now.' : 'Choose the file you saved from this app.'}</p><label class="f">Saved copy<input type="file" accept=".json,application/json"></label>`, { ok: 'Bring it back', bad: !!S.user, submit: async (f, x) => { const file = $('[type=file]', x).files[0]; if (!file) throw new Error('Choose the file first.'); await window.SEC_HOST.restore(await file.text()); } })) { clearHash(); await start(); toast('Your progress is back.'); } },
    erase: async () => { if (await dialog('Delete everything?', h`<p>This deletes your name, answers, words and texts from this phone.${window.SEC_HOST.cloud?.state ? ' If you have internet, it also deletes your results from your class.' : ''} You cannot undo it. Save a copy first if you want to keep them.</p><label class="f">Write DELETE to confirm<input name="w" autocomplete="off"></label>`, { ok: 'Delete', bad: true, submit: async f => { if (f.w.trim() !== 'DELETE') throw new Error('Write DELETE in capital letters.'); await window.SEC_HOST.erase(); } })) { S.user = S.stats = null; clearHash(); await start(); } },
    send: async () => { b.disabled = true; try { await window.SEC_HOST.cloud.send(); toast('Your results are sent.'); render(); } catch (x) { toast(x.message); } b.disabled = false; },
    leave: async () => { const c = window.SEC_HOST.cloud; if (await dialog(`Leave ${c.state.name}?`, h`<p>Your results are deleted from the class. Your progress stays on this phone.</p>`, { ok: 'Leave class', bad: true, submit: () => c.leave().then(() => true) })) { toast('You left the class.'); render(); } },
    arabic: () => { setArabic(!arabicOn()); dispatchEvent(new Event('sec-user')); },
    share: () => share(b.dataset.text),
    install: async () => { if (matchMedia('(display-mode: standalone)').matches) return toast('The app is already installed.'); if (installEvent) { installEvent.prompt(); installEvent = null; } else dialog('Install on your phone', h`<ol><li>Open this app in Chrome.</li><li>Tap the menu with three dots.</li><li>Tap “Install app” or “Add to Home screen”.</li></ol>`, { ok: null }); } }[b.dataset.a]; act?.();
});

// First screen of the app that works without internet: a name and a level, no account.
function localGate() {
  document.documentElement.dataset.level = '';
  set(app, h`<div class="gate"><div class="art"><div class="row">${logo}<strong>Smart English Class</strong></div><h1>English practice for 1st and 2nd Bac</h1><div aria-hidden="true" class="mosaic">${[.9, .6, null, .3, .9, .3, .9, .9, null, .6].map(star)}</div></div><div class="card"><div class="stack"><h1>Start learning</h1><p>${window.SEC_HOST.cloud ? 'No account and no password. Your progress stays on this phone. A teacher sees it only if you join a class.' : 'Everything stays on this phone. No account and no password.'}</p>${joinCode ? h`<p class="panel mint">First tell us your name and level. Then you can join your class.</p>` : ''}<form class="stack" id="g" novalidate><label class="f">Your first name<input name="name" autocomplete="given-name"></label>${fields.level()}${fields.stream()}<p class="err" role="alert"></p><button class="btn wide">Start</button></form>${window.SEC_HOST.web && !matchMedia('(display-mode: standalone)').matches ? h`<div class="panel stack tight"><h2>Keep the app on your phone</h2><p id="offline-state">${window.SEC_HOST.ready ? 'Downloaded. It now works without internet.' : 'Downloading for use without internet…'}</p><div class="row"><button class="btn alt" data-a="install">Install on this phone</button>${window.SEC_HOST.apk ? h`<a class="btn alt" href="${window.SEC_HOST.apk}" download>Get the Android file</a>` : ''}</div></div>` : ''}<button class="link" data-a="restore">I have a saved copy of my progress</button></div></div></div>`);
  linkLevel(app);
  $('#g').onsubmit = async e => { e.preventDefault(); const b = $('.btn.wide'), er = $('#g .err'); b.disabled = true; er.textContent = ''; try { S.user = (await post('local/start', values(e.target))).user; S.boot.setup = false; shell(); go('diagnostic'); if (joinCode) classJoin(joinCode); } catch (x) { er.textContent = x.message; b.disabled = false; } };
}
addEventListener('sec-offline-ready', () => { const e = $('#offline-state'); if (e) e.textContent = 'Downloaded. It now works without internet.'; });

const pass = (n, t, s) => h`<label class="f">${t}${s && h` <small>${s}</small>`}<input type="password" name="${n}" autocomplete="${n === 'password' && t !== 'Password' ? 'new-password' : 'current-password'}"></label>`;
async function gate(mode) {
  if (S.boot.local) return localGate();
  document.documentElement.dataset.level = ''; if (S.boot.setup) mode = 'setup'; mode ||= joinCode ? 'register' : 'login'; let inv = null; if (joinCode && mode === 'register') try { inv = await get('invite', { code: joinCode }); } catch (e) { toast(e.message); joinCode = null; }
  const T = { login: 'Sign in', register: inv ? `Join ${inv.name}` : 'Create your account', teacher: 'Create a teacher account', recover: 'Choose a new password', setup: 'Set up your school' }[mode];
  const user = h`<label class="f">Username <small>${mode === 'login' || mode === 'recover' ? '' : 'Small letters and numbers. Do not use your full name.'}</small><input name="username" autocomplete="username" autocapitalize="off" spellcheck="false"></label>`, name = h`<label class="f">Name <small>${mode === 'register' ? 'Your teacher sees this name.' : ''}</small><input name="name" autocomplete="name"></label>`;
  set(app, h`<div class="gate"><div class="art"><div class="row">${logo}<strong>Smart English Class</strong></div><h1>English practice for 1st and 2nd Bac</h1><div aria-hidden="true" class="mosaic">${[.9, .6, null, .3, .9, .3, .9, .9, null, .6].map(star)}</div></div><div class="card"><div class="stack"><h1>${T}</h1>${mode === 'setup' ? h`<p>This first account is the administrator. It can also teach classes.</p>` : ''}<form class="stack" id="g" novalidate>
    ${mode === 'login' ? h`${user}${pass('password', 'Password')}` : mode === 'recover' ? h`<p>Use the recovery code you saved, or ask your teacher for a new code.</p>${user}<label class="f">Code<input name="code" autocapitalize="characters" autocomplete="off"></label>${pass('password', 'New password', 'At least 8 characters.')}` : h`${name}${mode === 'register' ? h`${fields.level(inv?.level)}${fields.stream(inv?.level, inv?.stream)}` : ''}${user}${pass('password', 'Choose a password', 'At least 8 characters.')}${mode === 'teacher' ? h`<label class="f">Teacher code<input name="teacher_code" autocomplete="off"></label>` : ''}${mode === 'setup' && S.boot.setup_code ? h`<label class="f">Setup code <small>It is written in the server window or settings.</small><input name="code" autocomplete="off"></label>` : ''}${mode === 'register' && !inv ? h`<label class="f">Class code <small>Leave it empty if you don’t have one.</small><input name="class_code" autocapitalize="characters" autocomplete="off"></label>` : ''}`}
    <p class="err" role="alert"></p><button class="btn wide">${mode === 'login' ? 'Sign in' : mode === 'recover' ? 'Save new password' : 'Create account'}</button></form>${mode === 'setup' ? '' : h`<div class="row">${mode !== 'register' ? h`<button class="link" data-g="register">Create a student account</button>` : ''}${mode !== 'login' ? h`<button class="link" data-g="login">I already have an account</button>` : h`<button class="link" data-g="recover">I forgot my password</button>`}${mode !== 'teacher' ? h`<button class="link" data-g="teacher">I am a teacher</button>` : ''}</div>`}</div></div></div>`);
  linkLevel(app); $$('[data-g]', app).forEach(b => b.onclick = () => gate(b.dataset.g));
  $('#g').onsubmit = async e => { e.preventDefault(); const f = values(e.target), b = $('.btn.wide'), er = $('#g .err'); b.disabled = true; er.textContent = '';
    try { const r = await post(mode === 'teacher' ? 'register' : mode, { ...f, role: mode === 'teacher' ? 'teacher' : 'student', class_code: f.class_code || (inv ? joinCode : undefined) }); S.user = r.user; S.boot.setup = false; if (mode === 'login' && joinCode && S.user.role === 'student') await joinClass(joinCode); joinCode = null;
      if (r.recovery) await dialog('Save your recovery code', h`<p>If you forget your password, this code lets you choose a new one. Take a screenshot or write it down. It is shown only once.</p><p class="code">${r.recovery}</p>`, { ok: 'I saved it', cancel: 'Close' });
      shell(); if (S.user.role === 'student' && !S.user.diagnosed && mode === 'register') go('diagnostic'); else if (location.hash.length > 1 && !location.hash.startsWith('#join')) render(); else go('home');
    } catch (x) { er.textContent = x.message; b.disabled = false; } };
}
export async function start() {
  try { S.boot = await get('boot'); } catch (e) { set(app, h`<main class="stack"><h1>You are offline</h1><p>${e.message}</p><button class="btn">Try again</button></main>`); $('.btn', app).onclick = () => location.reload(); return; }
  S.user = S.boot.user; S.stats = S.boot.stats; if (S.user) shell(); render();
}
if (window.SEC_HOST) window.SEC_HOST.open(start); else { start(); navigator.serviceWorker?.register('/sw.js').catch(() => {}); }
