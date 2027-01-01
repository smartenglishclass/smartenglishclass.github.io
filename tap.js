// Reading texts are in English only. A tap on any word shows its Arabic in a small card; where a tap chooses a sentence, holding the finger on the word does it.
import { S, h, set, $, icon, speak, post, toast, localStorageGet } from './ui.js';
import { WORDS } from './arabic-words.js';
import { PHRASES, WORD, clean, wordOf } from './dico.js';
const on = () => localStorageGet('arabic') !== 'off' && (!S.user || S.user.role === 'student');
const HELP = new Map([...WORDS.trim().split('\n'), ...PHRASES.trim().split('\n')].map(l => l.split(' | ')).map(([e, a]) => [clean(e), a]));
const LONG = [...HELP.keys()].filter(k => /\s/.test(k)).sort((a, b) => b.length - a.length);
const EXPR = new RegExp(`(?<![\\w’'-])(?:${LONG.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "[’']")).join('|')})(?![\\w’'-])`, 'gi');
let card, mark, held = 0;
export const hint = pick => on() ? h`<div class="taphint" data-noar>${pick ? 'Hold your finger on a word to see it in Arabic.' : 'Tap any word to see it in Arabic.'}<span class="ar2" lang="ar" dir="rtl">${pick ? 'اضغط مطولاً على كلمة لترى معناها بالعربية' : 'اضغط على أي كلمة لترى معناها بالعربية'}</span></div>` : '';

// What was touched: an expression (“break down”) if the word belongs to one, otherwise the word.
export function meaningAt(text, at) {
  for (const m of text.matchAll(EXPR)) if (at >= m.index && at < m.index + m[0].length) return { from: m.index, to: m.index + m[0].length, word: clean(m[0]), ar: HELP.get(clean(m[0])) };
  for (const m of text.matchAll(WORD)) if (at >= m.index && at < m.index + m[0].length) { const d = wordOf(m[0]), k = clean(m[0]), ar = d?.ar || HELP.get(k); return ar ? { from: m.index, to: m.index + m[0].length, word: d?.name || /^[A-Z]/.test(m[0]) && d && k !== d.base ? m[0] : d?.base || k, ar, name: d?.name } : null; }
  return null;
}
function touched(area, x, y) {
  const w = document.createTreeWalker(area, NodeFilter.SHOW_TEXT), r = document.createRange();
  while (w.nextNode()) { const n = w.currentNode; if (!n.data.trim() || n.parentElement.closest('.ar2,.taphint,.btn,.link')) continue; r.selectNodeContents(n); if (![...r.getClientRects()].some(b => y >= b.top - 6 && y <= b.bottom + 6 && x >= b.left - 4 && x <= b.right + 4)) continue;
    for (const m of n.data.matchAll(WORD)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if ([...r.getClientRects()].some(b => y >= b.top - 6 && y <= b.bottom + 6 && x >= b.left - 3 && x <= b.right + 3)) return { n, at: m.index, tapped: m[0] }; } }
  return null;
}
export function closeCard() { card?.remove(); mark?.remove(); card = mark = null; }
function open(area, x, y) {
  closeCard(); const t = touched(area, x, y); if (!t) return false; const m = meaningAt(t.n.data, t.at); if (!m) return false;
  const r = document.createRange(); r.setStart(t.n, m.from); r.setEnd(t.n, m.to); const rects = [...r.getClientRects()], X = scrollX, Y = scrollY, box = r.getBoundingClientRect(), shown = t.n.data.slice(m.from, m.to);
  mark = document.createElement('div'); mark.className = 'wordmark'; mark.setAttribute('aria-hidden', 'true'); for (const b of rects) { const i = document.createElement('i'); i.style.cssText = `left:${b.left + X - 2}px;top:${b.top + Y}px;width:${b.width + 4}px;height:${b.height}px`; mark.append(i); }
  card = document.createElement('div'); card.className = 'wordcard'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', shown);
  set(card, h`<div class="wordtop"><div class="grow"><strong lang="en">${shown}</strong>${clean(shown) !== clean(m.word) ? h` <span class="soft fine">(${m.word})</span>` : ''}<div class="wordar" lang="ar" dir="rtl">${m.ar}</div></div><button type="button" class="wordx" aria-label="Close">×</button></div><div class="row"><button type="button" class="btn alt small" data-hear>${icon('play', 18)}Listen</button>${m.name ? '' : h`<button type="button" class="btn alt small" data-keep>Save word</button>`}</div>`);
  document.body.append(mark, card); const w = card.offsetWidth, hgt = card.offsetHeight, wide = document.documentElement.clientWidth, top = document.querySelector('.top')?.offsetHeight || 0, nav = innerWidth < 900 ? document.querySelector('.nav')?.offsetHeight || 0 : 0;
  const below = box.bottom + 8 + hgt <= innerHeight - nav, y0 = below || box.top - hgt - 8 < top ? box.bottom + 8 : box.top - hgt - 8;
  card.style.left = Math.max(12, Math.min(wide - w - 12, rects[0].left + rects[0].width / 2 - w / 2)) + X + 'px'; card.style.top = y0 + Y + 'px'; if (!below && y0 > box.top) card.scrollIntoView({ block: 'nearest' });
  $('.wordx', card).onclick = closeCard; $('[data-hear]', card).onclick = () => speak(shown);
  const keep = $('[data-keep]', card), line = (t.n.data.match(/[^.!?]+[.!?]*/g) || []).find(s => s.includes(shown)) || t.n.data;
  if (keep) keep.onclick = async () => { keep.disabled = true; try { await post('words', { word: m.word, meaning: m.ar, example: line.trim() }); toast('The word is in your dictionary.'); closeCard(); } catch (e) { toast(e.message); keep.disabled = false; } };
  return true;
}
export function startTap() {
  const area = e => on() && e.target.closest?.('[data-read]:not(.exam *)'); let timer, px, py;
  const stop = () => clearTimeout(timer);
  document.addEventListener('pointerdown', e => { stop(); held = 0; const a = area(e); if (!a || !e.isPrimary || !e.target.closest('.pick')) return; px = e.clientX; py = e.clientY; timer = setTimeout(() => { if (open(a, px, py)) { held = Date.now(); navigator.vibrate?.(15); } }, 420); });
  document.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - px, e.clientY - py) > 10) stop(); });
  for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, stop);
  addEventListener('scroll', stop, { passive: true, capture: true });
  document.addEventListener('contextmenu', e => { if (e.target.closest?.('[data-read] .pick')) e.preventDefault(); });
  // After a long press the finger comes up: that must not choose the sentence.
  document.addEventListener('click', e => {
    if (held && Date.now() - held < 5000 && e.target.closest?.('.pick')) { held = 0; e.preventDefault(); e.stopPropagation(); return; } held = 0;
    if (card?.contains(e.target)) return; const a = area(e);
    if (a && !e.target.closest('button,a,input,select,summary') && !String(getSelection()).trim()) open(a, e.clientX, e.clientY); else closeCard();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCard(); }); addEventListener('hashchange', closeCard); addEventListener('resize', closeCard);
}
