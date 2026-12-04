import { NextResponse } from "next/server";
import { getJSON, setJSON, smembers, mgetJSON } from "../../../../lib/store.js";
import { isStaff } from "../../../../lib/auth.js";

export const dynamic = "force-dynamic";
const day = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Lisbon" });

export async function GET(req) {
  if (!(await isStaff())) return NextResponse.json({ error: "auth" }, { status: 401 });
  const d = new URL(req.url).searchParams.get("day") || day();
  const ids = await smembers("day:" + d);
  const orders = (await mgetJSON(ids.map((i) => "order:" + i))).filter(Boolean).sort((a, b) => a.num - b.num);
  return NextResponse.json({ day: d, orders }, { headers: { "Cache-Control": "no-store" } });
}

// Staff: update status (new|ready|done|cancelled) and/or payment (unpaid|requested|paid)
export async function PATCH(req) {
  if (!(await isStaff())) return NextResponse.json({ error: "auth" }, { status: 401 });
  const { id, status, payState, payMethod } = (await req.json().catch(() => ({}))) || {};
  const o = typeof id === "string" ? await getJSON("order:" + id) : null;
  if (!o) return NextResponse.json({ error: "notfound" }, { status: 404 });
  if (status) {
    if (!["new", "ready", "done", "cancelled"].includes(status)) return NextResponse.json({ error: "invalid" }, { status: 400 });
    o.status = status;
  }
  if (payState) {
    if (!["unpaid", "requested", "paid"].includes(payState)) return NextResponse.json({ error: "invalid" }, { status: 400 });
    o.pay = { ...o.pay, state: payState, method: payMethod || o.pay.method, at: Date.now() };
  }
  await setJSON("order:" + o.id, o, 3 * 24 * 3600);
  return NextResponse.json({ order: o });
}
