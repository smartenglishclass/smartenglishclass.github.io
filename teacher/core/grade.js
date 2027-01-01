// Marking. Pure functions: the same answer always gets the same mark.
// Answer keys stay on the server; `strip` removes them before an exercise is sent to a student.
const CONTRACTIONS = { "won't": 'will not', "can't": 'can not', cannot: 'can not', "shan't": 'shall not', "let's": 'let us', "i'm": 'i am' };
export function norm(s) {
  let t = String(s ?? '').normalize('NFKC').toLowerCase().replace(/[\u2018\u2019\u00b4`]/g, "'").replace(/\s+/g, ' ').trim();
  t = t.replace(/[a-z']+/g, w => CONTRACTIONS[w] || w);
  t = t.replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will');
  return t.replace(/[.,!?;:"()\u201c\u201d]/g, ' ').replace(/\s+/g, ' ').trim();
}
const hit = (a, list) => norm(a) !== '' && list.some(x => norm(x) === norm(a));

// Deterministic shuffle so the order is stable for one exercise but never equals the answer order.
export function shuffle(arr, seed) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const rnd = () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
  const idx = arr.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (idx.length > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift());
  return idx;
}

export const TYPES = ['choice', 'gap', 'build', 'transform', 'match', 'order', 'errors', 'evidence', 'tf', 'clue', 'dictation', 'branch', 'swipe', 'rain', 'write'];
export const GAMES = ['branch', 'swipe', 'rain']; // played on their own screen, never mixed into a list of questions

export function validate(type, d) {
  const e = [];
  const str = v => typeof v === 'string' && v.trim().length > 0;
  const strs = (v, n) => Array.isArray(v) && v.length >= n && v.every(str);
  if (!TYPES.includes(type)) return ['Unknown exercise type.'];
  if (!d || typeof d !== 'object') return ['The exercise has no content.'];
  if (!str(d.q)) e.push('Write an instruction or question.');
  if (type === 'choice') {
    if (!strs(d.options, 2)) e.push('Give at least two options.');
    else if (new Set(d.options.map(norm)).size !== d.options.length && new Set(d.options).size !== d.options.length) e.push('Two options are the same.');
    if (!Number.isInteger(d.answer) || d.answer < 0 || d.answer >= (d.options?.length || 0)) e.push('Mark the correct option.');
  }
  if (type === 'gap') { if (!strs(d.accept, 1)) e.push('Give at least one accepted answer.'); if (!String(d.text || '').includes('___')) e.push('The sentence needs a gap written as ___.'); }
  if (type === 'build' || type === 'transform' || type === 'dictation' || type === 'clue') if (!strs(d.accept, 1)) e.push('Give at least one accepted answer.');
  if (type === 'match' && !(Array.isArray(d.pairs) && d.pairs.length >= 2 && d.pairs.every(p => strs(p, 2)))) e.push('Give at least two complete pairs.');
  if (type === 'order' && !strs(d.lines, 3)) e.push('Give at least three lines in the correct order.');
  if (type === 'errors' && !(Array.isArray(d.parts) && d.parts.some(p => p.fix))) e.push('Mark at least one mistake.');
  if ((type === 'evidence' || type === 'tf') && (!strs(d.sentences, 2) || !Number.isInteger(d.evidence) || !d.sentences[d.evidence])) e.push('Choose the sentence that gives the evidence.');
  if (type === 'tf' && typeof d.truth !== 'boolean') e.push('Say if the statement is true or false.');
  if (type === 'clue' && !strs(d.clues, 2)) e.push('Give at least two clues.');
  if (type === 'swipe' && !(str(d.left) && str(d.right) && Array.isArray(d.cards) && d.cards.length >= 4 && d.cards.every(c => str(c[0]) && (c[1] === 0 || c[1] === 1)))) e.push('Give two sides and at least four cards.');
  if (type === 'rain' && !(strs(d.good, 3) && strs(d.bad, 3) && !d.good.some(w => d.bad.includes(w)))) e.push('Give at least three words to catch and three to leave.');
  if (type === 'write' && !(d.min > 0 && d.max >= d.min)) e.push('Give a target length.');
  if (type === 'branch' && !(d.nodes?.start && Object.values(d.nodes).every(n => str(n.text) && (n.choices || []).every(c => d.nodes[c.to])))) e.push('Every choice must lead to a part of the story.');
  if (type !== 'write' && !str(d.why)) e.push('Write an explanation of the answer.');
  return e;
}

export function strip(item) {
  const d = item.data, base = { id: item.id, type: item.type, objective: item.objective, skill: item.skill, difficulty: item.difficulty, stage: item.stage, lesson_id: item.lesson_id };
  const o = { q: d.q, label: d.label, text: d.text, passage: d.passage, title: d.title, src: d.src, say: undefined };
  if (d.sentences) o.sentences = d.sentences;
  switch (item.type) {
    case 'choice': o.options = d.options; if (d.say) o.say = d.say; break;
    case 'build': o.words = d.words || shuffle(d.accept[0].replace(/[.?!]$/, '').split(' '), item.id).map(i => d.accept[0].replace(/[.?!]$/, '').split(' ')[i]); break;
    case 'transform': o.start = d.start; break;
    case 'match': { o.left = d.pairs.map(p => p[0]); const r = [...new Set([...d.pairs.map(p => p[1]), ...(d.extra || [])])]; o.right = shuffle(r, item.id).map(i => r[i]); break; }
    case 'order': o.lines = shuffle(d.lines, item.id).map(i => d.lines[i]); break;
    case 'errors': o.parts = d.parts.map(p => p.t); o.count = d.parts.filter(p => p.fix).length; break;
    case 'tf': o.statement = d.statement; o.sentences = d.sentences; break;
    case 'evidence': o.sentences = d.sentences; break;
    case 'clue': o.clues = d.clues; break;
    case 'dictation': o.say = d.accept[0]; break; // spoken by the phone; the app never prints it before the answer
    case 'branch': o.nodes = Object.fromEntries(Object.entries(d.nodes).map(([k, n]) => [k, { who: n.who, text: n.text, next: n.next, mood: n.mood, end: n.end, choices: (n.choices || []).map(c => ({ t: c.t, to: c.to })) }])); break;
    // In these two games every tap is answered at once, so the phone needs the key. They are practice, never a test.
    case 'swipe': o.left = d.left; o.right = d.right; o.cards = d.cards; o.why = d.why; break;
    case 'rain': o.good = d.good; o.bad = d.bad; o.why = d.why; break;
    case 'write': o.min = d.min; o.max = d.max; o.plan = d.plan; o.minutes = d.minutes; break;
  }
  return { ...base, data: JSON.parse(JSON.stringify(o)) };
}

// Returns { score 0..1, solution (text), detail, disputable }
export function grade(item, answer) {
  const d = item.data, a = answer ?? {};
  switch (item.type) {
    case 'choice': return { score: a.i === d.answer ? 1 : 0, solution: d.options[d.answer], note: d.notes?.[a.i] };
    case 'gap': case 'transform': case 'build': case 'dictation': {
      const ok = hit(a.text, d.accept);
      return { score: ok ? 1 : 0, solution: d.accept[0], disputable: !ok && item.type !== 'dictation' && norm(a.text) !== '' };
    }
    case 'match': {
      const got = Array.isArray(a.right) ? a.right : [];
      const detail = d.pairs.map((p, i) => got[i] === p[1]);
      return { score: detail.filter(Boolean).length / d.pairs.length, solution: d.pairs.map(p => `${p[0]} = ${p[1]}`).join('\n'), detail };
    }
    case 'order': {
      const got = Array.isArray(a.lines) ? a.lines : [];
      const ok = d.lines.every((l, i) => got[i] === l);
      return { score: ok ? 1 : 0, solution: d.lines.map((l, i) => `${i + 1}. ${l}`).join('\n') };
    }
    case 'errors': {
      const fixes = a.fixes && typeof a.fixes === 'object' ? a.fixes : {};
      let right = 0, false_ = 0; const all = d.parts.filter(p => p.fix).length;
      const detail = d.parts.map((p, i) => {
        const g = fixes[i];
        if (p.fix) { const ok = g !== undefined && hit(g, p.fix); if (ok) right++; return { i, ok, was: p.t, fix: p.fix[0], why: p.why }; }
        if (g !== undefined && norm(g) !== norm(p.t)) { false_++; return { i, ok: false, was: p.t, fix: p.t, why: 'This part was already correct.' }; }
        return null;
      }).filter(Boolean);
      return { score: Math.max(0, right - false_ * 0.5) / all, solution: d.parts.map(p => p.fix ? p.fix[0] : p.t).join(' ').replace(/ ([.,!?])/g, '$1'), detail };
    }
    case 'evidence': return { score: a.s === d.evidence ? 1 : 0, solution: d.sentences[d.evidence] };
    case 'tf': {
      const t = a.truth === d.truth, s = a.s === d.evidence;
      return { score: t && s ? 1 : t ? 0.5 : 0, solution: `${d.truth ? 'True' : 'False'}. Evidence: “${d.sentences[d.evidence]}”` };
    }
    case 'clue': {
      const ok = hit(a.text, d.accept), used = Math.min(Math.max(1, a.used | 0), d.clues.length);
      return { score: ok ? 1 - (used - 1) * 0.2 : 0, solution: d.accept[0] };
    }
    case 'branch': {
      let n = d.nodes.start, pts = 0, max = 0; const path = Array.isArray(a.path) ? a.path : []; const detail = [];
      for (const i of path) { const c = n?.choices?.[i]; if (!c) break; pts += c.pts ?? 1; max += 1; detail.push({ said: c.t, note: c.note, ok: (c.pts ?? 1) >= 1 }); n = d.nodes[c.to]; }
      return { score: n?.choices?.length || !max ? 0 : pts / max, solution: d.why, detail };
    }
    case 'swipe': { // a.sides: the side chosen the first time each card was shown, in the order of the cards
      const got = Array.isArray(a.sides) ? a.sides : [];
      return { score: d.cards.filter((c, i) => got[i] === c[1]).length / d.cards.length, solution: [0, 1].map(s => `${s ? d.right : d.left}: ${d.cards.filter(c => c[1] === s).map(c => c[0]).join(' / ')}`).join('\n') };
    }
    case 'rain': {
      const got = new Set(Array.isArray(a.caught) ? a.caught : []), right = d.good.filter(w => got.has(w)).length, wrong = d.bad.filter(w => got.has(w)).length;
      return { score: Math.max(0, right - wrong) / d.good.length, solution: d.good.join(', ') };
    }
    default: return { score: 0, solution: '', manual: true };
  }
}
