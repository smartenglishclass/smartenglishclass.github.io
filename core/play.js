// Builds the practice lessons and phone games of every booklet unit from the short tables in play1.js (1st Bac) and play2.js (2nd Bac).
// Each unit has three lessons (words, functions, grammar) and three game items: swipe, rain and a phone chat. The fourth game, the climb, uses the questions of the unit.
//   q: [question or sentence with ___, correct option, wrong option, wrong option, explanation]     say: [spoken text, question, correct, wrong, wrong, explanation]
//   chat r: one list per message, each with three replies: [text, points 0 / .5 / 1, note, answer of the other person]
import { shuffle } from './grade.js';
import { PLAY1 } from './play1.js';
import { PLAY2 } from './play2.js';
import { readLesson } from './read.js';
import { bacLesson } from './bac.js';

const BOOK = { 1: { id: 'stairway-1b', title: 'Stairway to English, 1st Bac' }, 2: { id: 'stairway-2b', title: 'Stairway to English, 2nd Bac' } };
export const PLAY_SOURCES = [1, 2].map(l => ({ ...BOOK[l], kind: 'booklet', level: l }));
const SKILL = { words: 'vocabulary', fn: 'functions', gr: 'grammar' }, KEY = { words: 'w', fn: 'f', gr: 'g' };
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function choice(row, stage, difficulty, say) {
  const [text, right, ...rest] = row, why = rest.pop(), at = hash(text + right) % (rest.length + 1), options = [...rest]; options.splice(at, 0, right);
  const gap = text.includes('___') || /^[AB]: /.test(text);
  return { type: 'choice', stage, difficulty, data: { q: gap ? 'Choose the best answer.' : text, ...(gap && { text }), ...(say && { say }), options, answer: at, why } };
}
// The other person answers each reply and then sends the next message. The ending depends on the points collected so far.
function chat(c) {
  const nodes = {}, mix = (l, k) => shuffle(l, c.who + k).map(i => l[i]);
  const step = (k, sum) => mix(c.r[k], k).map(([t, pts, note, back]) => {
    const total = sum + pts, id = `${k}${c.r[k].findIndex(x => x[0] === t)}-${total}`, last = k === c.r.length - 1;
    if (!nodes[id]) { nodes[id] = { who: c.who, text: back, mood: pts, ...(last ? { end: total >= 2.5 ? c.good : total >= 1.5 ? c.mid : c.bad } : { next: c.m[k + 1] }) }; if (!last) nodes[id].choices = step(k + 1, total); }
    return { t, to: id, pts, note };
  });
  nodes.start = { who: c.who, text: c.m[0] }; nodes.start.choices = step(0, 0);
  return { type: 'branch', stage: 'game', difficulty: 2, data: { label: 'Phone Chat', q: c.q, nodes, why: 'The best replies are polite, clear and give a reason.' } };
}
function lessons(u, level) {
  return Object.keys(SKILL).map(k => {
    const s = u[k], n = s.q.length, checks = k === 'gr' ? 3 : 2, ex = s.ex.map(x => x.split(' | '));
    const items = s.q.map((r, i) => choice(r, i < n - checks ? 'practice' : 'check', i < 2 ? 1 : 2));
    if (s.say) { const [say, ...r] = s.say; items.push(choice(r, 'practice', 2, say)); }
    if (s.clue) items.push({ type: 'clue', stage: 'practice', difficulty: 2, data: { q: 'Guess the word.', clues: s.clue[1], accept: [s.clue[0]], why: s.clue[2] } });
    if (s.build) items.push({ type: 'build', stage: 'practice', difficulty: 2, data: { q: 'Put the words in the right order.', accept: [s.build[0]], why: s.build[1] } });
    if (u.swipe.at === k) items.push({ type: 'swipe', stage: 'game', difficulty: 2, data: { q: u.swipe.q, left: u.swipe.l, right: u.swipe.r, cards: u.swipe.cards, why: u.swipe.why } });
    if (u.rain.at === k) items.push({ type: 'rain', stage: 'game', difficulty: 2, data: { q: u.rain.q, good: u.rain.good, bad: u.rain.bad, why: u.rain.why } });
    if (k === 'fn') items.push(chat(u.chat));
    return { id: `${u.id}-${k}`, level, origin: 'reinforcement', unit: u.id, title: s.t, objective: s.key || `${u.id}.${KEY[k]}`, skill: SKILL[k],
      note: `Written for this app to practise the objectives of ${u.title.split(':')[0]} in ${BOOK[level].title}, ${/\D/.test(s.p) ? 'pages' : 'page'} ${s.p}. The questions are not from the booklet.`,
      body: { intro: s.intro, objectives: [s.o], explain: [{ h: s.h, t: s.x, ex: ex.map(x => x[0]), ar: ex.map(x => x[1] || '') }], again: s.again, ar: s.ar }, items };
  });
}
const all = [...PLAY1.map(u => [u, 1]), ...PLAY2.map(u => [u, 2])];
export const PLAY_UNITS = all.map(([u, level]) => ({ id: u.id, title: u.title, level, source: BOOK[level].id, ref: `pages ${u.from} to ${u.to}`, position: Number(u.id.slice(1)) }));
// After the three lessons of a unit: a reading text, then (2nd Bac) questions from real national exams.
export const PLAY_LESSONS = all.flatMap(([u, level]) => { const ls = lessons(u, level), bac = bacLesson(u, ls[2].objective); return [...ls, readLesson(u, level, BOOK[level].title), ...(bac ? [bac] : [])]; });
export const PLAY_OBJECTIVES = all.flatMap(([u]) => Object.keys(SKILL).filter(k => !u[k].key).map(k => [`${u.id}.${KEY[k]}`, u[k].o, SKILL[k]]));
