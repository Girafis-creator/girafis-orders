/** One shared staff password (STAFF_PASSWORD) protects the kitchen screen and the menu editor. */
import crypto from "node:crypto";
import { cookies } from "next/headers";

const secret = () => process.env.SESSION_SECRET || staffPassword() || "dev-secret";
function staffPassword() {
  return process.env.STAFF_PASSWORD || (process.env.VERCEL ? "" : "dev");
}
const sign = (body) => crypto.createHmac("sha256", secret()).update(body).digest("hex");

function safeEqual(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

export function checkPassword(p) {
  const real = staffPassword();
  return Boolean(real) && safeEqual(p ?? "", real);
}

export function makeToken() {
  const body = String(Date.now() + 30 * 24 * 3600 * 1000);
  return body + "." + sign(body);
}

function verifyToken(t) {
  if (!t || typeof t !== "string") return false;
  const [body, sig] = t.split(".");
  if (!body || !sig || !safeEqual(sig, sign(body))) return false;
  return Number(body) > Date.now();
}

export async function isStaff() {
  const c = (await cookies()).get("staff");
  return Boolean(c && verifyToken(c.value));
}

export async function setStaffCookie() {
  (await cookies()).set("staff", makeToken(), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 30 * 24 * 3600, path: "/"
  });
}

export async function clearStaffCookie() {
  (await cookies()).delete("staff");
}
