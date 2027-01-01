// Database tables. Every statement is safe to run again on an existing database.
export const SCHEMA = `
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, role TEXT NOT NULL, name TEXT NOT NULL, username TEXT NOT NULL UNIQUE,
 pass_hash TEXT NOT NULL, salt TEXT NOT NULL, recovery_hash TEXT, level INTEGER, stream TEXT, diagnosed INTEGER NOT NULL DEFAULT 0,
 weekly_goal INTEGER NOT NULL DEFAULT 40, active INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS resets(user_id TEXT PRIMARY KEY, code_hash TEXT NOT NULL, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS classes(id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL, name TEXT NOT NULL, level INTEGER NOT NULL, stream TEXT NOT NULL,
 code TEXT NOT NULL UNIQUE, joinable INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS members(class_id TEXT NOT NULL, user_id TEXT NOT NULL, joined_at INTEGER NOT NULL, PRIMARY KEY(class_id,user_id));
CREATE TABLE IF NOT EXISTS sources(id TEXT PRIMARY KEY, title TEXT NOT NULL, kind TEXT NOT NULL, level INTEGER, filename TEXT, content TEXT NOT NULL,
 pages INTEGER, uploaded_by TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS units(id TEXT PRIMARY KEY, level INTEGER NOT NULL, streams TEXT NOT NULL, title TEXT NOT NULL, position INTEGER NOT NULL,
 source_id TEXT NOT NULL, source_ref TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS objectives(key TEXT PRIMARY KEY, label TEXT NOT NULL, skill TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS lessons(id TEXT PRIMARY KEY, unit_id TEXT, level INTEGER, streams TEXT NOT NULL, title TEXT NOT NULL, skill TEXT NOT NULL,
 objective TEXT NOT NULL, origin TEXT NOT NULL, source_note TEXT NOT NULL, status TEXT NOT NULL, position INTEGER NOT NULL, body TEXT NOT NULL,
 created_by TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS items(id TEXT PRIMARY KEY, lesson_id TEXT NOT NULL, objective TEXT NOT NULL, skill TEXT NOT NULL, type TEXT NOT NULL,
 stage TEXT NOT NULL, difficulty INTEGER NOT NULL, status TEXT NOT NULL, ai INTEGER NOT NULL DEFAULT 0, position INTEGER NOT NULL, data TEXT NOT NULL,
 created_by TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS attempts(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, item_id TEXT NOT NULL, lesson_id TEXT, objective TEXT NOT NULL,
 skill TEXT NOT NULL, score REAL NOT NULL, answer TEXT NOT NULL, mode TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS attempts_user ON attempts(user_id, created_at);
CREATE TABLE IF NOT EXISTS mastery(user_id TEXT NOT NULL, objective TEXT NOT NULL, skill TEXT NOT NULL, level REAL NOT NULL, streak INTEGER NOT NULL,
 seen INTEGER NOT NULL, interval INTEGER NOT NULL, due_at INTEGER NOT NULL, PRIMARY KEY(user_id,objective));
CREATE TABLE IF NOT EXISTS xp(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, points INTEGER NOT NULL, reason TEXT NOT NULL, created_at INTEGER NOT NULL,
 UNIQUE(user_id, reason));
CREATE TABLE IF NOT EXISTS words(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, word TEXT NOT NULL, meaning TEXT NOT NULL, example TEXT NOT NULL,
 box INTEGER NOT NULL, due_at INTEGER NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS assignments(id TEXT PRIMARY KEY, class_id TEXT NOT NULL, kind TEXT NOT NULL, ref_id TEXT NOT NULL, title TEXT NOT NULL,
 due_at INTEGER, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS submissions(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, kind TEXT NOT NULL, item_id TEXT NOT NULL, prompt TEXT NOT NULL,
 content TEXT NOT NULL, max REAL NOT NULL, ai TEXT, teacher TEXT, score REAL, status TEXT NOT NULL, exam_run TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS exams(id TEXT PRIMARY KEY, title TEXT NOT NULL, groups_ TEXT NOT NULL, status TEXT NOT NULL, data TEXT NOT NULL,
 created_by TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS exam_runs(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, exam_id TEXT NOT NULL, started_at INTEGER NOT NULL, ends_at INTEGER NOT NULL,
 submitted_at INTEGER, answers TEXT NOT NULL, result TEXT);
CREATE TABLE IF NOT EXISTS tutor(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, role TEXT NOT NULL, content TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS ticks(user_id TEXT NOT NULL, lesson_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(user_id,lesson_id));
CREATE TABLE IF NOT EXISTS plans(user_id TEXT PRIMARY KEY, data TEXT NOT NULL);
`;
export const TABLES = ['settings','users','classes','members','sources','units','objectives','lessons','items','attempts','mastery','xp','words','assignments','submissions','exams','exam_runs','tutor','ticks','plans'];
