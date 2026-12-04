/* shared helpers for the kitchen tablet and the admin page */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num = (n) => (Math.round(n * 100) % 100 ? Number(n).toFixed(2) : String(Math.round(n)));
async function api(url, opt) {
  const r = await fetch(url, {cache: "no-store", ...opt, headers: {"Content-Type": "application/json", ...(opt && opt.headers)}});
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { const e = new Error("auth"); e.auth = true; throw e; }
  if (!r.ok) { const e = new Error(j.error || "error"); e.detail = j.detail; throw e; }
  return j;
}
function loginView(onOk, err) {
  return `<form class="login" id="lf"><h2>Girafi's</h2>
  <input id="pw" type="password" autocomplete="current-password" placeholder="סיסמה" aria-label="סיסמה" autofocus>
  ${err ? `<div style="color:var(--warn)">${esc(err)}</div>` : ""}
  <button class="b pri" type="submit">כניסה</button></form>`;
}
function bindLogin(root, onOk) {
  const f = root.querySelector("#lf");
  if (!f) return;
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    try { await api("/api/login", {method: "POST", body: JSON.stringify({password: $("pw").value})}); onOk(); }
    catch (x) { root.innerHTML = loginView(onOk, "סיסמה שגויה"); bindLogin(root, onOk); }
  });
}
