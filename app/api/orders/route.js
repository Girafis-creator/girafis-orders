import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { loadMenu, buildLine, OrderError } from "../../../lib/menu.js";
import { getJSON, setJSON, mgetJSON, incr, sadd, smembers } from "../../../lib/store.js";

export const dynamic = "force-dynamic";
const TTL = 3 * 24 * 3600;
const day = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Lisbon" });
const validG = (g) => typeof g === "string" && /^[A-Za-z0-9_-]{12,64}$/.test(g);

// Customer: list all orders of my table/group (so I can come back and pay)
export async function GET(req) {
  const g = new URL(req.url).searchParams.get("g");
  if (!validG(g)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const ids = await smembers("group:" + g);
  const orders = (await mgetJSON(ids.map((i) => "order:" + i))).filter(Boolean)
    .map(({ group, ...o }) => o).sort((a, b) => a.createdAt - b.createdAt);
  return NextResponse.json({ orders }, { headers: { "Cache-Control": "no-store" } });
}

// Customer: place an order (stage 1 - no payment yet)
export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!body || !validG(body.group) || !Array.isArray(body.lines) || !body.lines.length || body.lines.length > 40)
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  const menu = await loadMenu();
  let lines;
  try {
    lines = body.lines.map((l) => buildLine(menu, l));
  } catch (e) {
    if (e instanceof OrderError) return NextResponse.json({ error: e.code, item: e.itemName }, { status: 409 });
    throw e;
  }
  const total = Math.round(lines.reduce((s, l) => s + l.total, 0) * 100) / 100;
  const num = await incr("counter:" + day());
  const id = crypto.randomBytes(8).toString("hex");
  const order = {
    id, num, group: body.group, lines, total,
    name: String(body.name || "").slice(0, 40),
    table: String(body.table || "").slice(0, 8),
    note: String(body.note || "").slice(0, 200),
    lang: ["he", "en", "pt"].includes(body.lang) ? body.lang : "he",
    status: "new", pay: { state: "unpaid", method: "" },
    createdAt: Date.now()
  };
  await setJSON("order:" + id, order, TTL);
  await sadd("group:" + body.group, id, TTL);
  await sadd("day:" + day(), id, TTL);
  const { group, ...pub } = order;
  return NextResponse.json({ order: pub });
}
