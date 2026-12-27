// Draws each kind of exercise and collects the answer. Marking happens on the server.
import { h, $, $$, set, icon, speak, accents, localStorageGet, localStorageSet, plural } from './ui.js';
const flag = (c, a) => c ? a : null;

export function mountItem(el, item, value, change, { locked = false, sentences } = {}) {
  const d = item.data; let a = value ? structuredClone(value) : {}; const sents = d.sentences || sentences;
  const up = (redraw = true) => { change(structuredClone(a), ready()); if (redraw) draw(); };
  const ready = () => { switch (item.type) {
    case 'choice': return Number.isInteger(a.i); case 'gap': case 'transform': case 'dictation': case 'clue': case 'write': return !!a.text?.trim(); case 'build': return (a.used?.length || 0) === d.words.length;
    case 'match': return (a.right || []).filter(Boolean).length === d.left.length; case 'order': return (a.lines || []).length === d.lines.length; case 'errors': return Object.values(a.fixes || {}).some(v => v.trim()); case 'evidence': return Number.isInteger(a.s); case 'tf': return typeof a.truth === 'boolean' && Number.isInteger(a.s); case 'branch': return !!at().end; } return false; };
  const at = () => { let n = d.nodes.start; for (const i of a.path || []) n = d.nodes[n.choices[i].to]; return n; };
  const dis = locked ? h` disabled` : '';
  const passage = pick => sents && h`<div class="passage"><h3>${d.title || 'Text'}</h3><p>${sents.map((s, i) => pick ? h`<button type="button" class="pick" data-s="${i}" aria-pressed="${String(a.s === i)}"${dis}>${s}</button> ` : s + ' ')}</p></div>`;
  const listen = text => { const acc = accents(); return h`<div class="row"><button type="button" class="btn" data-say="1">${icon('play', 20)}Listen</button><button type="button" class="btn alt" data-say="0.7">Listen slowly</button>${acc.length > 1 && h`<label class="fine">Accent <select data-acc style="display:inline-block;width:auto;margin:0">${acc.map(l => h`<option value="${l}" ${l === (localStorageGet('accent') || 'en-GB') ? h`selected` : ''}>${{ 'en-GB': 'British', 'en-US': 'American', 'en-AU': 'Australian', 'en-IN': 'Indian', 'en-IE': 'Irish', 'en-ZA': 'South African' }[l]}</option>`)}</select></label>`}</div>`; };
  const input = (ph = 'Your answer') => h`<input data-t aria-label="${ph}" placeholder="${ph}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${a.text || ''}"${dis}>`;
  function body() { switch (item.type) {
    case 'choice': return h`${d.sentences && passage()}${d.say && listen()}${d.text && h`<p class="sent"><q>${d.text}</q></p>`}<div class="opts">${d.options.map((o, i) => h`<button type="button" class="opt" data-i="${i}" aria-pressed="${String(a.i === i)}"${dis}><b>${'ABCDEF'[i]}</b><span>${o}</span></button>`)}</div>`;
    case 'gap': { const [x, y] = d.text.split('___'); return h`${d.sentences && passage()}<p class="sent">${x}<input class="gap" data-t aria-label="Missing words" autocomplete="off" autocapitalize="off" spellcheck="false" value="${a.text || ''}"${dis}>${y}</p>`; }
    case 'transform': return h`<p class="sent panel">${d.text}</p><p class="soft">Begin with: <strong>${d.start}</strong></p><textarea data-t rows="2" style="min-height:76px" aria-label="Your sentence" autocapitalize="sentences" spellcheck="false"${dis}>${a.text ?? d.start + ' '}</textarea>`;
    case 'dictation': return h`${listen()}<textarea data-t rows="2" style="min-height:76px" aria-label="Write what you hear" placeholder="Write what you hear" autocomplete="off" spellcheck="false"${dis}>${a.text || ''}</textarea>`;
    case 'build': { const used = a.used || []; return h`<div class="slot" aria-label="Your sentence">${used.length ? used.map((w, k) => h`<button type="button" class="chip" data-un="${k}"${dis}>${d.words[w]}</button>`) : h`<span class="soft">Tap the words in the right order.</span>`}</div><div class="chips">${d.words.map((w, i) => h`<button type="button" class="chip" data-w="${i}"${used.includes(i) || locked ? h` disabled` : ''}>${w}</button>`)}</div>`; }
    case 'match': { const r = a.right || []; return h`<div class="pairs">${d.left.map((l, i) => h`<label><span>${l}</span><select data-m="${i}"${dis}><option value="">Choose</option>${d.right.map(x => h`<option ${r[i] === x ? h`selected` : ''}>${x}</option>`)}</select></label>`)}</div>`; }
    case 'order': { const o = a.lines || []; return h`<p class="soft">Tap the lines in the correct order. Tap a line again to remove it.</p><div class="opts">${d.lines.map((l, i) => h`<button type="button" class="opt" data-l="${i}" aria-pressed="${String(o.includes(l))}"${dis}><b>${o.includes(l) ? o.indexOf(l) + 1 : ''}</b><span>${l}</span></button>`)}</div>`; }
    case 'errors': { const f = a.fixes || {}; return h`<p class="soft">There ${d.count === 1 ? 'is 1 mistake' : `are ${d.count} mistakes`}.</p><p>${d.parts.map((p, i) => i in f ? h`<input class="gap" data-fix="${i}" value="${f[i]}" aria-label="Correct “${p}”"${dis}>` : h`<button type="button" class="part" data-p="${i}"${dis}>${p}</button> `)}</p>${Object.keys(f).length && !locked ? h`<button type="button" class="link" data-clear>Start again</button>` : ''}`; }
    case 'evidence': return passage(true);
    case 'tf': return h`<p class="sent panel sun">${d.statement}</p><div class="row"><button type="button" class="opt" style="flex:1" data-tf="1" aria-pressed="${String(a.truth === true)}"${dis}>True</button><button type="button" class="opt" style="flex:1" data-tf="0" aria-pressed="${String(a.truth === false)}"${dis}>False</button></div>${d.sentences ? passage(true) : h`<label class="f">Justify: which sentence proves it?<select data-ev${dis}><option value="">Choose a sentence from the text</option>${sents.map((s, i) => h`<option value="${i}" ${a.s === i ? h`selected` : ''}>${s}</option>`)}</select></label>`}`;
    case 'clue': { const n = a.used || 1; return h`<ol class="stack tight sent">${d.clues.slice(0, n).map(c => h`<li>${c}</li>`)}</ol>${n < d.clues.length && !locked ? h`<button type="button" class="btn alt" data-clue>Show another clue</button><p class="fine soft">Fewer clues give more points.</p>` : ''}${input('The word')}`; }
    case 'branch': { let n = d.nodes.start; const out = [h`<div class="bub">${n.who && h`<strong>${n.who}: </strong>`}${n.text}</div>`]; for (const i of a.path || []) { const c = n.choices[i]; out.push(h`<div class="bub me">${c.t}</div>`); n = d.nodes[c.to]; out.push(h`<div class="bub">${n.who && h`<strong>${n.who}: </strong>`}${n.text}</div>`); } return h`<div class="chat">${out}</div>${n.end ? h`<p class="panel sun"><strong>${n.end}</strong></p>` : h`<div class="opts">${n.choices.map((c, i) => h`<button type="button" class="opt" data-go="${i}"${dis}>${c.t}</button>`)}</div>`}`; }
    case 'write': { const w = (a.text || '').trim().split(/\s+/).filter(Boolean).length; return h`${d.text && h`<blockquote class="panel" style="margin:0">${d.text}</blockquote>`}${d.plan && h`<div><strong>Plan</strong><ul>${d.plan.map(p => h`<li>${p}</li>`)}</ul></div>`}<textarea data-t rows="10" style="min-height:240px" aria-label="Your text" spellcheck="false"${dis}>${a.text || ''}</textarea><p class="soft" data-count>${plural(w, 'word')}. Write between ${d.min} and ${d.max} words.</p>`; }
  } }
  function draw() {
    set(el, h`<div class="stack">${d.label && h`<p><span class="tag">${d.label}</span></p>`}<p class="q">${d.q}</p>${body()}</div>`); if (locked) return;
    const on = (s, ev, f) => $$(s, el).forEach(e => e.addEventListener(ev, () => f(e)));
    on('[data-i]', 'click', e => { a.i = +e.dataset.i; up(); $(`[data-i="${a.i}"]`, el).focus(); });
    on('[data-t]', 'input', e => { a.text = e.value; up(false); const c = $('[data-count]', el); if (c) { const w = e.value.trim().split(/\s+/).filter(Boolean).length; c.textContent = `${plural(w, 'word')}. Write between ${d.min} and ${d.max} words.`; } });
    on('[data-say]', 'click', e => speak(d.say, +e.dataset.say)); on('[data-acc]', 'change', e => localStorageSet('accent', e.value));
    const text = () => { a.text = a.used.map(i => d.words[i]).join(' '); };
    on('[data-w]', 'click', e => { a.used = [...a.used || [], +e.dataset.w]; text(); up(); }); on('[data-un]', 'click', e => { a.used.splice(+e.dataset.un, 1); text(); up(); });
    on('[data-m]', 'change', e => { a.right ||= d.left.map(() => ''); a.right[+e.dataset.m] = e.value; up(false); });
    on('[data-l]', 'click', e => { const l = d.lines[+e.dataset.l]; a.lines ||= []; a.lines.includes(l) ? a.lines = a.lines.filter(x => x !== l) : a.lines.push(l); up(); });
    on('[data-p]', 'click', e => { const i = +e.dataset.p; (a.fixes ||= {})[i] = d.parts[i]; up(); $(`[data-fix="${i}"]`, el).select(); }); on('[data-fix]', 'input', e => { a.fixes[+e.dataset.fix] = e.value; up(false); }); on('[data-clear]', 'click', () => { a.fixes = {}; up(); });
    on('[data-s]', 'click', e => { a.s = +e.dataset.s; up(); }); on('[data-tf]', 'click', e => { a.truth = e.dataset.tf === '1'; up(); }); on('[data-ev]', 'change', e => { a.s = e.value === '' ? undefined : +e.value; up(false); });
    on('[data-clue]', 'click', () => { a.used = (a.used || 1) + 1; up(); }); on('[data-go]', 'click', e => { a.path = [...a.path || [], +e.dataset.go]; up(); });
  }
  if (item.type === 'clue') a.used ||= 1;
  draw(); return { ready };
}
