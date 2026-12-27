// Sends results to the teacher's class when there is internet. Without a class nothing ever leaves the phone.
// ask(fn) runs fn with exclusive use of the database; handle and q work on the phone's own data.
export function createSync({ url, key, ask, handle, q, keep }) {
  const rpc = async (name, args) => {
    let r; try { r = await fetch(`${url}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify(args), signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined }); } catch { throw Object.assign(new Error('There is no connection. Check your internet, then try again.'), { offline: true }); }
    const b = await r.json().catch(() => null); if (!r.ok) throw Object.assign(new Error(b?.code === 'P0001' || b?.code === 'P0002' ? b.message : 'This did not work. Try again in a moment.'), { code: b?.code }); return b;
  };
  const read = async () => { const r = (await q("SELECT value FROM settings WHERE key='class'"))[0]; return r ? JSON.parse(r.value) : null; };
  const write = async v => { if (v) await q("INSERT INTO settings(key,value) VALUES('class',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", [JSON.stringify(v)]); else await q("DELETE FROM settings WHERE key='class'"); await keep(); };
  const tell = () => dispatchEvent(new Event('sec-class'));
  let state = null, running = null, timer = 0;

  async function once() {
    for (let more = true; more;) {
      const part = await ask(async () => { const c = await read(); if (!c) return null; const p = (await handle({ method: 'GET', path: 'progress' })).body, u = (await handle({ method: 'GET', path: 'boot' })).body.user;
        return { c, u, p, rows: await q('SELECT rowid r,id,item_id,objective,skill,score,mode,created_at FROM attempts WHERE rowid>? ORDER BY rowid LIMIT 400', [c.sent]) }; });
      if (!part) return; const { c, u, p, rows } = part; let done;
      try { done = await rpc('s_sync', { p_student: c.id, p_key: c.key, p_data: { level: u.level, stream: u.stream, attempts: rows.map(a => ({ id: a.id, item: a.item_id, objective: a.objective, skill: a.skill, score: a.score, mode: a.mode, at: a.created_at })),
        mastery: p.mastery.map(m => ({ objective: m.objective, level: m.level, recent: m.recent, seen: m.seen, weak: m.weak })), exams: p.exams.map(e => ({ id: e.id, title: e.title, got: e.got, total: e.total, waiting: e.waiting, at: e.at })) } }); }
      catch (e) { if (e.code !== 'P0002') throw e; await ask(async () => { if ((await read())?.id === c.id) { await write(null); state = null; } }); tell(); dispatchEvent(new CustomEvent('sec-removed', { detail: c.name })); return; }
      await ask(async () => { const now = await read(); if (now?.id !== c.id) return; state = { ...now, name: done.class, at: Date.now(), sent: rows.length ? rows[rows.length - 1].r : now.sent }; await write(state); }); more = rows.length === 400;
    }
    tell();
  }
  const send = () => running ||= once().finally(() => { running = null; });
  return {
    get state() { return state && { name: state.name, at: state.at, first: state.first, number: state.number }; },
    async open() { state = await read(); this.soon(1500); },
    look: code => rpc('s_class', { p_code: code }),
    async join({ code, name, number }) {
      if (state) throw new Error(`You are already in ${state.name}. Leave it first.`); const u = (await ask(() => handle({ method: 'GET', path: 'boot' }))).body.user;
      const r = await rpc('s_join', { p_code: code, p_name: name, p_number: number ? Number(number) : null, p_level: u.level, p_stream: u.stream });
      await ask(async () => { state = { id: r.id, key: r.key, name: r.class, first: name, number, sent: 0, at: null }; await write(state); }); tell(); this.soon(300); return r.class;
    },
    // Leaving also deletes what the teacher's class holds about this student.
    async leave() { const c = await ask(read); if (!c) return; await running?.catch(() => {}); try { await rpc('s_leave', { p_student: c.id, p_key: c.key }); } catch (e) { if (e.code !== 'P0002') throw e; } await ask(async () => { await write(null); state = null; }); tell(); },
    send, soon(ms = 15000) { if (!state) return; clearTimeout(timer); timer = setTimeout(() => { if (navigator.onLine) send().catch(() => {}); }, ms); },
  };
}
