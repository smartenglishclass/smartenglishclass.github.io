// The units of the booklet and their four phone games: Swipe, Word Rain, Phone Chat and Stairway Climb.
// A game never ends on a mistake without an explanation, stops when the student leaves the screen, and can be played with one thumb.
import { tabs } from './objectives-ar.js';
import { h, $, $$, set, get, post, icon, bar, toast, localStorageGet, localStorageSet } from './ui.js';
import { arabicOn } from './arabic.js';

export const GAME = { swipe: ['cards', 'Swipe', 'Left or right? Be quick.'], rain: ['rain', 'Word Rain', 'Catch only the right words.'], branch: ['chat', 'Phone Chat', 'Your words change the ending.'], climb: ['stairs', 'Stairway Climb', 'Three hearts. How high can you go?'] };
const ORDER = ['swipe', 'rain', 'branch', 'climb'];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, buzz = n => { try { navigator.vibrate?.(n); } catch { /* not on this phone */ } };
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const starsOf = s => s === null || s === undefined ? 0 : s >= .9 ? 3 : s >= .7 ? 2 : s >= .4 ? 1 : 0;
const climbStars = n => n >= 30 ? 3 : n >= 20 ? 2 : n >= 10 ? 1 : 0;
export const record = id => Number(localStorageGet('climb-' + id)) || 0;
const three = n => h`<span class="stars" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => h`<i class="${i <= n ? 'on' : ''}"></i>`)}</span>`;
const starOf = (g, id) => g.type === 'climb' ? climbStars(record(id)) : starsOf(g.best);
const why = t => h`<p>${t}</p>`;

export async function unitView(root, id) {
  const d = await get('unit', { id }), games = ORDER.map(t => t === 'climb' ? { type: t } : d.games.find(g => g.type === t)).filter(Boolean), got = games.reduce((n, g) => n + starOf(g, id), 0);
  const { lessonRow, canList, canText, wireCans, unitBar } = await import('./student.js'), book = d.lessons.filter(l => l.origin === 'official'), mine = d.lessons.filter(l => l.origin !== 'official');
  set(root, h`<div class="stack big"><header class="stack tight"><p><a class="btn alt small" href="#programme">Go back</a></p><h1>${d.unit.title}</h1></header><div class="panel">${unitBar(d.unit)}<p class="fine soft">${got} of ${games.length * 3} stars in the games</p></div>
  <section class="stack tight"><h2>What you will learn</h2>${tabs(mine.map(l => l.goal), h`<ul class="list">${mine.filter(l => l.origin !== 'exam').map(l => lessonRow({ ...l, inUnit: true }))}</ul>`)}</section>
  <section class="stack"><h2>Play</h2><div class="games">${games.map(g => h`<a class="game ${g.type}" href="#game-${id}_${g.type}">${icon(GAME[g.type][0], 34)}<h3>${GAME[g.type][1]}</h3><p class="fine">${g.type === 'climb' && record(id) ? `Your record: step ${record(id)}` : GAME[g.type][2]}</p>${three(starOf(g, id))}</a>`)}</div></section>
  ${d.goals.length ? h`<section class="stack tight"><h2>I can…</h2><p>Tick what you can do now. Only you see it. <strong data-cans>${canText(d.goals)}</strong></p>${canList(d.goals)}</section>` : ''}
  ${mine.filter(l => l.origin === 'exam').map(l => h`<section class="panel sun stack tight"><h2>Ready for the exam?</h2><p>Questions on this unit from real national exams. ${l.done ? `${l.done} of ${l.total} done.` : `${l.total} questions and a writing task.`}</p><p><a class="btn" href="#lesson-${l.id}">Review this unit</a></p></section>`)}
  ${book.length ? h`<section class="stack tight"><h2>Lessons from your booklet</h2><ul class="list">${book.map(l => lessonRow({ ...l, inUnit: true }))}</ul></section>` : ''}
  <p class="soft fine">The unit and its objectives come from ${d.unit.source_title}, ${d.unit.source_ref}. The texts, exercises and games were written for this app.</p></div>`);
  wireCans(root, d.goals);
}

export async function gameView(root, key) {
  const [id, type] = key.split('_'), whole = id === 'all', d = await get('unit', whole ? {} : { id }), item = d.games?.find(g => g.type === type), back = whole ? 'practise' : 'unit-' + id;
  if (type !== 'climb' && !item) return set(root, h`<div class="player stack"><h1>This game was not found.</h1><a class="btn" href="#programme">Go back</a></div>`);
  const i = ORDER.indexOf(type), next = whole ? null : i < ORDER.length - 1 ? [`game-${id}_${ORDER[i + 1]}`, 'Next game'] : d.next ? ['unit-' + d.next.id, 'Next unit'] : null;
  const c = { root, item, id, back, next, title: GAME[type][1], again: () => run() };
  const run = () => { scrollTo(0, 0); ({ swipe, rain, branch: phoneChat, climb: x => climb(x, d) })[type](c); };
  // The first time, one short screen says how to play.
  const how = { swipe: ['Read the card.', 'Swipe it left or right, or use the two buttons.', 'A card you miss comes back until you know it.'], rain: ['Words fall from the sky.', 'Tap a word if it fits the rule. Let the others fall.', 'You have three hearts.'], branch: ['Someone writes to you.', 'Choose your reply. Watch the mood at the top.', 'There are three different endings.'], climb: ['Each correct answer takes you one step up.', 'A mistake or an empty clock costs one heart.', 'Five correct answers in a row give you a heart back.'] }[type];
  set(root, h`<div class="player stack how ${type}"><span class="big-ico">${icon(GAME[type][0], 56)}</span><h1>${GAME[type][1]}</h1>${item ? h`<p class="q">${item.data.q}</p>` : ''}<ul>${how.map(x => h`<li>${x}</li>`)}</ul>${type === 'climb' && record(id) ? h`<p><strong>Your record: step ${record(id)}</strong></p>` : ''}<div class="row"><button class="btn sun" id="st">Start</button><a class="btn alt" href="#${back}">Go back</a></div></div>`);
  $('#st', root).onclick = run; $('#st', root).focus({ preventScroll: true });
}
const head = (c, right) => h`<div class="head"><a class="btn alt small" href="#${c.back}">Stop</a>${right}</div><h1 class="sr">${c.title}</h1>`;
const hearts = n => h`<span class="hearts" role="img" aria-label="${n} hearts left">${[1, 2, 3].map(i => h`<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}" aria-hidden="true"><path d="M12 21C5 15 2 11.5 2 7.8 2 5 4.2 3 6.7 3 8.9 3 10.9 4.2 12 6.2 13.1 4.2 15.1 3 17.3 3 19.8 3 22 5 22 7.8 22 11.5 19 15 12 21Z"/></svg>`)}</span>`;
async function send(item, answer) { try { const r = await post('answer', { item_id: item.id, answer, mode: 'game' }); if (r.gained) dispatchEvent(new CustomEvent('sec-xp', { detail: r.gained })); return r; } catch (e) { toast(e.message); return {}; } }
function ending(c, { stars, title, big, text, body }) {
  set(c.root, h`<div class="player stack end"><div class="burst">${three(stars)}</div><h1>${title}</h1><p class="score">${big}</p>${text ? h`<p>${text}</p>` : ''}${body || ''}<div class="stack tight"><button class="btn sun wide" id="again">Play again</button>${c.next ? h`<a class="btn wide" href="#${c.next[0]}">${c.next[1]}</a>` : ''}<a class="btn alt wide" href="#${c.back}">Finish</a></div></div>`);
  $('#again', c.root).onclick = c.again; const t = $('h1', c.root); t.tabIndex = -1; t.focus({ preventScroll: true }); scrollTo(0, 0);
}
const praise = s => ['Keep trying', 'Good start', 'Well done', 'Excellent'][s];

// ---------- 1. Swipe: two sides, one card at a time ----------
function swipe(c) {
  const d = c.item.data, pile = mix(d.cards.map((x, i) => ({ t: x[0], side: x[1], i }))), total = pile.length, first = [], t0 = Date.now(); let combo = 0, top = 0, busy = false;
  set(c.root, h`<div class="player game-on"><div>${head(c, h`${bar(0, true)}<span class="combo" aria-live="polite"></span>`)}</div><p class="q">${d.q}</p><div class="deck"></div><p class="verdict" aria-live="polite"></p><div class="sides"><button class="side l" data-side="0">${icon('left', 26)}<span>${d.left}</span></button><button class="side r" data-side="1"><span>${d.right}</span>${icon('right', 26)}</button></div></div>`);
  const deck = $('.deck', c.root), v = $('.verdict', c.root);
  const show = () => {
    if (!pile.length) return done();
    set(deck, h`${pile[1] ? h`<div class="card under"></div>` : ''}<div class="card" data-noar><span>${pile[0].t}</span></div>`); const card = deck.lastElementChild; let x0 = null, dx = 0;
    card.onpointerdown = e => { if (busy) return; x0 = e.clientX; card.setPointerCapture(e.pointerId); card.classList.add('held'); };
    card.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; card.dataset.to = Math.abs(dx) < 30 ? '' : dx < 0 ? '0' : '1'; };
    card.onpointerup = card.onpointercancel = e => { if (x0 === null) return; x0 = null; card.classList.remove('held'); if (e.type === 'pointerup' && Math.abs(dx) > 70) return choose(dx < 0 ? 0 : 1); card.style.transform = ''; card.dataset.to = ''; dx = 0; };
  };
  const choose = side => {
    if (busy || !pile.length) return; busy = true; const k = pile.shift(), ok = side === k.side, card = deck.lastElementChild;
    if (first[k.i] === undefined) first[k.i] = side; combo = ok ? combo + 1 : 0; top = Math.max(top, combo); if (!ok) { pile.splice(Math.min(3, pile.length), 0, k); buzz(120); }
    card.style.transform = `translateX(${side ? 130 : -130}%) rotate(${side ? 18 : -18}deg)`; card.classList.add(ok ? 'yes' : 'no');
    v.className = 'verdict ' + (ok ? 'yes' : 'no'); v.textContent = ok ? 'Yes!' : `“${k.t}” goes to: ${k.side ? d.right : d.left}`; $('.combo', c.root).textContent = combo > 2 ? `${combo} in a row` : '';
    $('.bar i', c.root).style.width = `${(total - pile.length) / total * 100}%`; setTimeout(() => { busy = false; if (deck.isConnected) show(); }, ok ? 260 : 1500);
  };
  $$('[data-side]', c.root).forEach(b => { b.onclick = () => choose(+b.dataset.side); });
  c.root.onkeydown = e => { if (deck.isConnected && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); choose(e.key === 'ArrowLeft' ? 0 : 1); } };
  async function done() {
    const r = await send(c.item, { sides: first }), ok = d.cards.filter((x, i) => first[i] === x[1]).length, s = starsOf(ok / total), missed = d.cards.filter((x, i) => first[i] !== x[1]);
    ending(c, { stars: s, title: praise(s), big: `${ok} / ${total}`, text: `${Math.round((Date.now() - t0) / 1000)} seconds. Best series: ${top} in a row.${r.gained ? ` You earned ${r.gained} XP.` : ''}`, body: h`<div class="panel stack tight" data-gloss>${missed.length ? h`<h3>Look at these again</h3><ul>${missed.map(x => h`<li><strong>${x[0]}</strong> ${x[1] ? d.right : d.left}</li>`)}</ul>` : ''}${why(d.why)}</div>` });
  }
  show();
}

// ---------- 2. Word Rain: tap only the words that fit the rule ----------
function rain(c) {
  const d = c.item.data, words = mix([...d.good.map(t => ({ t, ok: true })), ...d.bad.map(t => ({ t, ok: false }))]), caught = [], lost = []; let life = 3, i = 0, live = [], last = 0, wait = 0, over = false, lane = 0;
  set(c.root, h`<div class="player game-on"><div>${head(c, h`<span class="grow"></span><strong class="count">0 / ${d.good.length}</strong><span class="hp">${hearts(3)}</span>`)}</div><p class="q">${d.q}</p><div class="sky" data-noar></div></div>`);
  const sky = $('.sky', c.root), still = calm();
  const heart = () => { life--; set($('.hp', c.root), hearts(life)); buzz(120); sky.classList.remove('hit'); void sky.offsetWidth; sky.classList.add('hit'); if (life <= 0) done(); };
  const drop = () => { const w = words[i++], b = document.createElement('button'); b.className = 'word'; b.textContent = w.t; sky.append(b); lane = (lane + 1 + Math.floor(Math.random() * 2)) % 3; const o = { ...w, b, y: 0, age: 0, h: b.offsetHeight }; b.style.left = `${Math.max(0, Math.min(sky.clientWidth - b.offsetWidth, sky.clientWidth * (lane + .5) / 3 - b.offsetWidth / 2))}px`; if (still) b.style.top = `${lane * 30 + 8}%`; else b.style.transform = `translateY(${-o.h}px)`;
    b.onpointerdown = b.onclick = e => { e.preventDefault(); if (o.gone || over) return; o.gone = true; caught.push(o.t); b.disabled = true; b.classList.add(o.ok ? 'yes' : 'no'); if (o.ok) $('.count', c.root).textContent = `${caught.filter(t => d.good.includes(t)).length} / ${d.good.length}`; else heart(); setTimeout(() => b.remove(), 420); }; live.push(o); };
  const frame = t => {
    if (over || !sky.isConnected) return; const dt = Math.min(60, last ? t - last : 16); last = t; const H = sky.clientHeight, p = i / words.length, fall = 5200 - 1900 * p; // the rain gets faster, never impossible
    wait -= dt; if (wait <= 0 && i < words.length) { drop(); wait = 1450 - 450 * p; }
    for (const o of live) { if (o.gone) continue; o.age += dt; if (still) { if (o.age > 5000) o.out = true; } else { o.y = o.age / fall * (H + o.h) - o.h; o.b.style.transform = `translateY(${o.y}px)`; if (o.y > H) o.out = true; } if (o.out) { o.gone = true; o.b.remove(); if (o.ok) lost.push(o.t); } }
    live = live.filter(o => !o.gone); if (i >= words.length && !live.length) return void setTimeout(done, 350); requestAnimationFrame(frame);
  };
  async function done() {
    if (over || !sky.isConnected) return; over = true; const right = caught.filter(t => d.good.includes(t)), wrong = caught.filter(t => d.bad.includes(t)), left = d.good.filter(t => !right.includes(t)), r = await send(c.item, { caught }), s = starsOf(Math.max(0, right.length - wrong.length) / d.good.length);
    ending(c, { stars: s, title: praise(s), big: `${right.length} / ${d.good.length}`, text: r.gained ? `You earned ${r.gained} XP.` : '', body: h`<div class="panel stack tight" data-gloss>${wrong.length ? h`<h3>These did not fit the rule</h3><p><strong>${wrong.join(', ')}</strong></p>` : ''}${left.length ? h`<h3>You could also catch</h3><p><strong>${left.join(', ')}</strong></p>` : ''}${why(d.why)}</div>` });
  }
  requestAnimationFrame(frame);
}

// ---------- 3. Phone Chat: a conversation with a mood and three endings ----------
const FACE = m => h`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#f5b21a"/><circle cx="14" cy="16" r="2.4" fill="#14204a"/><circle cx="26" cy="16" r="2.4" fill="#14204a"/><path d="${m > .6 ? 'M11 23q9 10 18 0' : m > .35 ? 'M12 26h16' : 'M12 29q8-8 16 0'}" fill="none" stroke="#14204a" stroke-width="2.6" stroke-linecap="round"/></svg>`;
function phoneChat(c) {
  const d = c.item.data, path = []; let n = d.nodes.start, mood = .5;
  set(c.root, h`<div class="player game-on phone"><div>${head(c, h`<span class="who"><span class="face">${FACE(mood)}</span><span class="grow"><strong>${n.who}</strong>${bar(mood, true)}</span></span>`)}</div><div class="chat" aria-live="polite" data-gloss></div><div class="replies"></div></div>`);
  const box = $('.chat', c.root), rep = $('.replies', c.root), pause = t => new Promise(r => setTimeout(r, calm() ? 0 : t));
  const add = (t, me) => { const e = document.createElement('div'); e.className = 'bub' + (me ? ' me' : ''); e.textContent = t; box.append(e); e.scrollIntoView({ block: 'end', behavior: calm() ? 'auto' : 'smooth' }); return e; };
  const says = async t => { const e = add('', false); e.classList.add('typing'); set(e, h`<i></i><i></i><i></i>`); await pause(500 + Math.min(900, t.length * 14)); if (!box.isConnected) return; e.remove(); add(t, false); };
  const replies = () => { set(rep, h`<p class="soft fine">Choose your reply:</p><div class="opts">${n.choices.map((x, i) => h`<button class="opt" data-go="${i}"><span>${x.t}</span></button>`)}</div>`); $$('[data-go]', rep).forEach(b => { b.onclick = () => pick(+b.dataset.go); }); rep.scrollIntoView({ block: 'end', behavior: calm() ? 'auto' : 'smooth' }); };
  async function pick(i) {
    const x = n.choices[i]; path.push(i); set(rep, ''); add(x.t, true); n = d.nodes[x.to]; await pause(300); await says(n.text); if (!box.isConnected) return;
    mood = Math.max(.08, Math.min(1, mood + (n.mood - .5) * .4)); set($('.face', c.root), FACE(mood)); $('.who .bar i', c.root).style.width = `${mood * 100}%`; if (!n.mood) buzz(120);
    if (n.next) { await pause(350); await says(n.next); if (box.isConnected) replies(); } else { await pause(900); if (box.isConnected) done(); }
  }
  async function done() {
    const r = await send(c.item, { path }), s = starsOf(r.score);
    ending(c, { stars: s, title: ['Try another way', 'Not a bad start', 'Good conversation', 'Perfect conversation'][s], big: `${Math.round((r.score || 0) * 100)}%`, text: h`<strong>${n.end}</strong>`, body: h`<div class="panel stack tight" data-gloss><h3>What you said</h3><ul class="said">${(r.detail || []).map(x => h`<li class="${x.ok ? 'yes' : 'no'}"><strong>${x.said}</strong><br>${x.note}</li>`)}</ul></div>${s < 3 ? h`<p>There are other endings. Play again with different replies.</p>` : ''}` });
  }
  says(n.text).then(() => box.isConnected && replies());
}

// ---------- 4. Stairway Climb: endless questions against the clock ----------
function climb(c, data) {
  const quick = data.climb.map(i => ({ item: i, q: i.data.q, text: i.data.text, options: i.data.options })), cards = (data.games || []).flatMap(g => g.type === 'swipe' ? g.data.cards.map(x => ({ q: g.data.q, text: x[0], options: [g.data.left, g.data.right], answer: x[1], why: g.data.why })) : g.type === 'rain' ? [...g.data.good.map(t => [t, 0]), ...g.data.bad.map(t => [t, 1])].map(([t, a]) => ({ q: 'Does this word fit the rule?', rule: g.data.q, text: t, options: ['Yes', 'No'], answer: a, why: g.data.why })) : []);
  // Two questions with sentences, then one quick card, so that the rhythm changes. When everything has been used, it starts again in another order.
  let a = [], b = [], k = 0; const deal = () => { if (!a.length) a = mix(quick); if (!b.length) b = mix(cards); return k++ % 3 === 2 && b.length ? b.pop() : a.pop() || b.pop(); };
  const old = record(c.id), missed = []; let step = 0, life = 3, combo = 0, xp = 0, timer;
  set(c.root, h`<div class="player game-on climb"><div>${head(c, h`<strong class="count">Step 0</strong><span class="grow"></span><span class="hp">${hearts(3)}</span>`)}</div><div class="stairs" aria-hidden="true"></div><div class="clock"><i></i></div><div class="ask" aria-live="polite"></div></div>`);
  const stairs = $('.stairs', c.root), ask = $('.ask', c.root), clock = $('.clock i', c.root);
  const scene = () => { const from = Math.max(0, step - 2), N = 7; set(stairs, h`<svg viewBox="0 0 350 118" preserveAspectRatio="xMidYMax slice">${Array.from({ length: N }, (_, i) => { const n = from + i, x = i * 50, y = 104 - i * 13; return h`<rect x="${x}" y="${y}" width="51" height="130" fill="${n % 10 === 0 && n ? '#f5b21a' : n <= step ? 'var(--main)' : '#a9b4d4'}"/><text x="${x + 25}" y="${y + 12}" text-anchor="middle" font-size="10" font-weight="600" fill="${n % 10 === 0 && n ? '#14204a' : n <= step ? '#fff' : '#14204a'}">${n || ''}</text>${n === old && n ? h`<path d="M${x + 40} ${y}v-26l-14 6 14 6" fill="#b3261e" stroke="#b3261e" stroke-width="2"/>` : ''}`; })}<g class="kid" transform="translate(${(step - from) * 50 + 20} ${104 - (step - from) * 13})"><g><circle cx="0" cy="-30" r="8" fill="#14204a"/><path d="M-8-21h16l2 13h-20z" fill="#f5b21a"/><path d="M-4-8v8M5-8v8" stroke="#14204a" stroke-width="4" stroke-linecap="round"/><path d="M-14-20h6v11h-6z" fill="#b3261e"/></g></g></svg>`); };
  const next = () => {
    if (life <= 0 || !ask.isConnected) return done(); const x = deal(), card = x.answer !== undefined, limit = (card ? 9 : 22) * Math.max(.5, 1 - step / 80) * 1000; let left = limit, last = 0, open = true;
    set(ask, h`${x.rule ? h`<p class="soft">${x.rule}</p>` : ''}<p class="q">${x.q}</p>${x.text ? h`<p class="sent ${card ? 'word1' : ''}">${x.text}</p>` : ''}<div class="opts ${card ? 'pair' : ''}">${x.options.map((o, i) => h`<button class="opt" data-i="${i}"><span>${o}</span></button>`)}</div><div class="after"></div>`);
    const tick = t => { if (!open || !ask.isConnected) return; if (last) left -= Math.min(100, t - last); last = t; clock.style.transform = `scaleX(${Math.max(0, left / limit)})`; clock.classList.toggle('end', left < limit * .3); if (left <= 0) return reply(-1); timer = requestAnimationFrame(tick); }; timer = requestAnimationFrame(tick);
    async function reply(i) {
      if (!open) return; open = false; cancelAnimationFrame(timer); $$('.opt', ask).forEach(o => { o.disabled = true; });
      let ok, sol, exp; if (card) { ok = i === x.answer; sol = x.options[x.answer]; exp = x.why; } else { const r = await send(x.item, { i }); ok = r.score === 1; sol = r.solution; exp = r.why; xp += r.gained || 0; }
      if (!ask.isConnected) return; $$('.opt', ask).forEach((o, j) => { if (x.options[j] === sol) o.classList.add('yes'); else if (j === i) o.classList.add('no'); });
      if (ok) { step++; combo++; if (combo % 5 === 0 && life < 3) { life++; toast('Five in a row. You get a heart back.'); set($('.hp', c.root), hearts(life)); } if (step === old + 1 && old) toast('New record. Keep climbing.'); $('.count', c.root).textContent = `Step ${step}`; if (step > record(c.id)) localStorageSet('climb-' + c.id, String(step)); scene(); return void setTimeout(next, 520); }
      combo = 0; life--; buzz(120); set($('.hp', c.root), hearts(life)); missed.push([x.rule ? `${x.rule} “${x.text}”` : x.text || x.q, sol]);
      set($('.after', ask), h`<div class="fb ${i < 0 ? 'mid' : 'no'} stack tight"><h3>${i < 0 ? 'Time is up' : 'Not correct'}</h3><p>Correct answer: <strong>${sol}</strong></p><p>${exp}</p></div><button class="btn wide" id="on" style="margin-top:14px">${life > 0 ? 'Keep climbing' : 'See my result'}</button>`); $('#on', ask).onclick = next; $('#on', ask).focus({ preventScroll: true }); $('.after', ask).scrollIntoView({ block: 'end', behavior: calm() ? 'auto' : 'smooth' });
    }
    $$('[data-i]', ask).forEach(o => { o.onclick = () => reply(+o.dataset.i); }); if (scrollY > 40) scrollTo({ top: 0 });
  };
  function done() { if (!ask.isConnected) return; const s = climbStars(step); ending(c, { stars: s, title: step > old ? 'New record' : praise(s), big: `Step ${step}`, text: `${step > old ? (old ? `Your old record was step ${old}.` : 'This is your first record.') : `Your record is step ${old}.`} ${xp ? `You earned ${xp} XP. ` : ''}${s < 3 ? `Climb to step ${[10, 20, 30][s]} for ${['your first star', 'two stars', 'three stars'][s]}.` : ''}`, body: missed.length ? h`<div class="panel stack tight"><h3>Look at these again</h3><ul>${missed.map(([t, a2]) => h`<li>${t}<br><strong>${a2}</strong></li>`)}</ul></div>` : '' }); }
  if (!quick.length && !cards.length) return set(c.root, h`<div class="player stack"><h1>${c.title}</h1><p>There are no questions here yet.</p><a class="btn" href="#${c.back}">Go back</a></div>`);
  scene(); next();
}
