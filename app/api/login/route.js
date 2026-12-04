import { NextResponse } from "next/server";
import { checkPassword, setStaffCookie, clearStaffCookie, isStaff } from "../../../lib/auth.js";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ staff: await isStaff() });
}

export async function POST(req) {
  const { password } = (await req.json().catch(() => ({}))) || {};
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 700));
    return NextResponse.json({ error: "bad" }, { status: 401 });
  }
  await setStaffCookie();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearStaffCookie();
  return NextResponse.json({ ok: true });
}
