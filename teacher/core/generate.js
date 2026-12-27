// Question generators. Each one builds a new question from checked word tables, so the answer
// is known to be correct without AI. An id such as "gen~passive~4711" always rebuilds the same question.
const rng = seed => { let h = seed >>> 0 || 1; return n => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return Math.floor(h / 4294967296 * n); }; };
const cap = s => s[0].toUpperCase() + s.slice(1);

const ACTIVE = [ // subject, base, past, participle, object, plural object?
  ['Volunteers', 'clean', 'cleaned', 'cleaned', 'the beach', 0], ['The students', 'organise', 'organised', 'organised', 'the debates', 1],
  ['The school', 'publish', 'published', 'published', 'the magazine', 0], ['Farmers', 'pick', 'picked', 'picked', 'the olives', 1],
  ['The council', 'repair', 'repaired', 'repaired', 'the roads', 1], ['Engineers', 'test', 'tested', 'tested', 'the machines', 1],
  ['The librarian', 'choose', 'chose', 'chosen', 'the books', 1], ['Local artists', 'make', 'made', 'made', 'the carpets', 1],
  ['The company', 'sell', 'sold', 'sold', 'the solar panels', 1], ['Doctors', 'write', 'wrote', 'written', 'the report', 0],
];
const SAID = [ // speaker, direct words, pronoun, reported clause
  ['Salma', 'I am tired', 'she', 'was tired'], ['Youssef', 'I live in Agadir', 'he', 'lived in Agadir'], ['Nadia', 'I have finished my project', 'she', 'had finished her project'],
  ['Omar', 'I will call you', 'he', 'would call me'], ['Imane', 'I can speak three languages', 'she', 'could speak three languages'], ['Karim', 'I am looking for a job', 'he', 'was looking for a job'],
  ['Hind', 'I want to study abroad', 'she', 'wanted to study abroad'], ['Reda', 'I do not like coffee', 'he', 'did not like coffee'], ['Sara', 'I have lost my keys', 'she', 'had lost her keys'], ['Anas', 'I will join the club', 'he', 'would join the club'],
];
const IFS = [ // I/subject, past of if-verb, base, result base, participle if, participle result
  ['I', 'have', 'had', 'had', 'more time', 'join', 'joined', 'the theatre club'], ['She', 'know', 'knew', 'known', 'his address', 'send', 'sent', 'him a letter'],
  ['We', 'live', 'lived', 'lived', 'near the sea', 'swim', 'swum', 'every day'], ['He', 'study', 'studied', 'studied', 'harder', 'pass', 'passed', 'the test'],
  ['They', 'save', 'saved', 'saved', 'some money', 'buy', 'bought', 'a computer'], ['You', 'ask', 'asked', 'asked', 'your teacher', 'understand', 'understood', 'the lesson'],
];
const VERBS = [ // verb, pattern, base, gerund, rest
  ['enjoys', 'g', 'read', 'reading', 'short stories'], ['decided', 't', 'join', 'joining', 'the club'], ['avoids', 'g', 'eat', 'eating', 'fast food'], ['hopes', 't', 'become', 'becoming', 'an engineer'],
  ['suggested', 'g', 'visit', 'visiting', 'the museum'], ['refused', 't', 'answer', 'answering', 'the question'], ['finished', 'g', 'write', 'writing', 'the report'], ['managed', 't', 'solve', 'solving', 'the problem'],
  ['is interested in', 'g', 'learn', 'learning', 'Spanish'], ['promised', 't', 'help', 'helping', 'a friend'], ['keeps', 'g', 'make', 'making', 'the same mistake'], ['agreed', 't', 'work', 'working', 'on Saturday'],
];
export const GENERATORS = {
  passive: { objective: 'g.passive', make(r) {
    const [s, , past, pp, obj, pl] = ACTIVE[r(ACTIVE.length)], k = r(3);
    const base = ACTIVE.find(x => x[4] === obj)[1], third = /^The (school|council|librarian|company)$/.test(s);
    const verb = third ? (/(sh|ch)$/.test(base) ? base + 'es' : base + 's') : base;
    const by = `by ${s === 'Volunteers' || s === 'Farmers' || s === 'Engineers' || s === 'Doctors' || s.startsWith('Local') || s.startsWith('The') ? s[0].toLowerCase() + s.slice(1) : s}`;
    const act = [`${s} ${verb} ${obj} every week.`, `${s} ${past} ${obj} last week.`, `${s} will ${base} ${obj} next week.`][k];
    const aux = [pl ? 'are' : 'is', pl ? 'were' : 'was', 'will be'][k], time = ['every week', 'last week', 'next week'][k], O = cap(obj);
    return { type: 'transform', difficulty: 2, data: { q: 'Rewrite the sentence in the passive.', text: act, start: O, accept: [`${O} ${aux} ${pp} ${by} ${time}.`, `${O} ${aux} ${pp} ${time} ${by}.`, `${O} ${aux} ${pp} ${time}.`],
      why: `The object “${obj}” becomes the subject. Use ${aux} + the past participle “${pp}”. The tense of “be” is the tense of the active verb.` } };
  } },
  reported: { objective: 'g.reported', make(r) {
    const [who, said, pro, rep] = SAID[r(SAID.length)];
    const tail = `${pro} ${rep}`;
    return { type: 'transform', difficulty: 2, data: { q: 'Report what was said.', text: `“${said},” ${who} told me.`, start: `${who} told me`, accept: [`${who} told me that ${tail}.`, `${who} told me ${tail}.`],
      why: `After a past reporting verb, the verb moves one step back in time: “${said}” becomes “${tail}”. The pronoun changes from I to ${pro}.` } };
  } },
  conditionals: { objective: 'g.conditionals', make(r) {
    const [s, b, past, pp, x, res, rpp, y] = IFS[r(IFS.length)], third = r(2), p = s === 'I' ? 'I' : s.toLowerCase();
    if (third) return { type: 'gap', difficulty: 3, data: { q: `Put the verb in the correct form: (${res}). The situation is in the past.`, text: `If ${p} had ${pp} ${x}, ${p} ___ ${y}.`, accept: [`would have ${rpp}`, `'d have ${rpp}`, `could have ${rpp}`, `might have ${rpp}`],
      why: `This is an imaginary past (type 3): if + had + participle, then would have + participle: “would have ${rpp}”.` } };
    return { type: 'gap', difficulty: 2, data: { q: `Put the verb in the correct form: (${b}). The situation is imaginary now.`, text: `If ${p} ___ ${x}, ${p} would ${res} ${y}.`, accept: [past],
      why: `This is an imaginary present (type 2): if + past simple, then would + base verb. So “${b}” becomes “${past}”.` } };
  } },
  gerund: { objective: 'g.gerund', make(r) {
    const [v, k, base, ger, rest] = VERBS[r(VERBS.length)], who = ['Leila', 'Mehdi', 'Ghita', 'Hamza'][r(4)], ok = k === 'g' ? ger : 'to ' + base, bad = k === 'g' ? 'to ' + base : ger;
    const flip = r(2);
    return { type: 'choice', difficulty: 1, data: { q: `${who} ${v} ___ ${rest}.`, options: flip ? [ok, bad, base] : [bad, ok, base], answer: flip ? 0 : 1,
      why: k === 'g' ? `“${v}” is followed by the -ing form: ${ger}.` : `“${v}” is followed by to + verb: to ${base}.` } };
  } },
};
export function generated(id) {
  const [, name, seed] = String(id).split('~'), g = GENERATORS[name];
  if (!g || !/^\d{1,9}$/.test(seed || '')) return null;
  const made = g.make(rng(Number(seed) * 7919 + 13));
  return { id, lesson_id: null, objective: g.objective, skill: 'grammar', stage: 'practice', status: 'published', generated: true, ...made };
}
export const generatorFor = objective => Object.keys(GENERATORS).find(k => GENERATORS[k].objective === objective);
