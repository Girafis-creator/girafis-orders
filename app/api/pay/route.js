import { NextResponse } from "next/server";
import { getJSON, setJSON, smembers, mgetJSON } from "../../../lib/store.js";

export const dynamic = "force-dynamic";
const METHODS = ["counter", "mbway", "revolut", "paypal", "other"];

// Customer: stage 2 - "I'm paying" for all unpaid orders of my group using a chosen method.
// The money itself is confirmed by staff (marks paid) - this only notifies the counter.
export async function POST(req) {
  const { group, method } = (await req.json().catch(() => ({}))) || {};
  if (typeof group !== "string" || !/^[A-Za-z0-9_-]{12,64}$/.test(group) || !METHODS.includes(method))
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  const ids = await smembers("group:" + group);
  const orders = (await mgetJSON(ids.map((i) => "order:" + i))).filter(Boolean);
  let n = 0;
  for (const o of orders) {
    if (o.pay.state === "paid") continue;
    o.pay = { state: "requested", method, at: Date.now() };
    await setJSON("order:" + o.id, o, 3 * 24 * 3600);
    n++;
  }
  return NextResponse.json({ ok: true, updated: n });
}
