import { NextResponse } from "next/server";
import { loadMenu, validateMenu } from "../../../lib/menu.js";
import { setJSON } from "../../../lib/store.js";
import { isStaff } from "../../../lib/auth.js";

export const dynamic = "force-dynamic";

export async function GET() {
  const menu = await loadMenu();
  return NextResponse.json(menu, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req) {
  if (!(await isStaff())) return NextResponse.json({ error: "auth" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const err = validateMenu(body);
  if (err) return NextResponse.json({ error: "invalid", detail: err }, { status: 400 });
  body.updatedAt = Date.now();
  await setJSON("menu", body);
  return NextResponse.json({ ok: true, updatedAt: body.updatedAt });
}
