// The countdown and the small plan of the week.
// The date comes from the ministry's calendar for 2026-2027 (decree 047.26 of 3 July 2026), read on e-tice.com, tasribat.ma and tawjih.pro: national exam from 1 to 3 June 2027. Each student can change it.
export const NATIONAL_EXAM = '2027-06-01';
const DAY = 86400000, num = k => Date.parse(k + 'T00:00:00Z');
export const isDay = k => /^\d{4}-\d\d-\d\d$/.test(k) && !Number.isNaN(num(k)) && new Date(num(k)).toISOString().slice(0, 10) === k;
export const daysBetween = (a, b) => Math.round((num(b) - num(a)) / DAY);
export const mondayOf = k => new Date(num(k) - (new Date(num(k)).getUTCDay() + 6) % 7 * DAY).toISOString().slice(0, 10);
// units: [{ id, title, done, total }] in the order of the programme, now: the unit to work on, weak: the weakest objective or undefined, left: days to the exam or null.
export function weekTasks({ units, now, weak, left, level, today, keep = [] }) {
  const rest = 7 - daysBetween(mondayOf(today), today), share = rest / 7, tasks = [];
  const open = units.filter(x => x.total > x.done), at = open.findIndex(x => x.id === now), order = at > 0 ? [open[at], ...open.filter((_, i) => i !== at)] : open;
  const weeks = left === null ? null : Math.ceil((left + 1) / 7), all = open.reduce((n, x) => n + x.total - x.done, 0);
  // The last two weeks before an exam are for revision, so the exercises are shared between the weeks before them.
  let n = Math.max(5, Math.round(Math.min(40, Math.max(12, weeks === null ? 20 : Math.ceil(all / Math.max(1, weeks - 2)))) * share));
  for (const x of order.slice(0, 2)) { if (n < 5) break; const goal = Math.min(n, x.total - x.done); tasks.push({ kind: 'unit', id: x.id, title: x.title, base: keep.find(k => k.kind === 'unit' && k.id === x.id)?.base ?? x.done, goal }); n -= goal; }
  for (const k of tasks) { const old = keep.find(o => o.kind === 'unit' && o.id === k.id); if (old) k.goal = Math.max(k.goal, 1) + (units.find(x => x.id === k.id).done - old.base); }
  if (weak) tasks.push({ kind: 'weak', objective: weak.objective, title: weak.label, goal: 5 });
  tasks.push({ kind: 'daily', goal: Math.min(3, rest) });
  tasks.push(level === 2 && weeks !== null && (weeks <= 4 || weeks % 3 === 0) ? { kind: 'exam', goal: 1 } : { kind: 'write', goal: 1 });
  return tasks;
}
