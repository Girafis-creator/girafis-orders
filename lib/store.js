/**
 * Tiny key-value store.
 * On Vercel it talks to Upstash Redis over REST (connect it from Vercel -> Storage / Marketplace).
 * On a laptop, with no Redis variables, it falls back to a JSON file in .data/ so you can test locally.
 */
import fs from "node:fs";
import path from "node:path";

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const remote = Boolean(REDIS_URL && REDIS_TOKEN);

async function cmd(args) {
  const r = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store"
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error || "Redis request failed");
  return j.result;
}

const FILE = path.join(process.cwd(), ".data", "store.json");
function readDb() {
  try { return JSON.parse(fs.readFileSync(FILE, "utf8")); } catch { return { kv: {}, sets: {}, counters: {} }; }
}
function writeDb(d) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(d));
}
function guard() {
  if (!remote && process.env.VERCEL) throw new Error("Redis is not connected. Follow the README, step 'Connect storage'.");
}

export async function getJSON(key) {
  guard();
  if (remote) { const v = await cmd(["GET", key]); return v == null ? null : JSON.parse(v); }
  const d = readDb(); return d.kv[key] ?? null;
}

export async function setJSON(key, value, ttlSec) {
  guard();
  if (remote) { await cmd(ttlSec ? ["SET", key, JSON.stringify(value), "EX", ttlSec] : ["SET", key, JSON.stringify(value)]); return; }
  const d = readDb(); d.kv[key] = value; writeDb(d);
}

export async function mgetJSON(keys) {
  guard();
  if (!keys.length) return [];
  if (remote) { const v = await cmd(["MGET", ...keys]); return v.map((x) => (x == null ? null : JSON.parse(x))); }
  const d = readDb(); return keys.map((k) => d.kv[k] ?? null);
}

export async function incr(key) {
  guard();
  if (remote) return Number(await cmd(["INCR", key]));
  const d = readDb(); d.counters[key] = (d.counters[key] || 0) + 1; writeDb(d); return d.counters[key];
}

export async function sadd(key, member, ttlSec) {
  guard();
  if (remote) { await cmd(["SADD", key, member]); if (ttlSec) await cmd(["EXPIRE", key, ttlSec]); return; }
  const d = readDb(); const s = new Set(d.sets[key] || []); s.add(member); d.sets[key] = [...s]; writeDb(d);
}

export async function smembers(key) {
  guard();
  if (remote) return (await cmd(["SMEMBERS", key])) || [];
  const d = readDb(); return d.sets[key] || [];
}
