const root = $("app");
const K = {tab: "active", orders: [], menu: null, seen: null, fresh: new Set(), sound: false, err: ""};
let audio = null, wake = null, timer = null;

function beep() {
  if (!audio) return;
  try {
    [0, 0.25, 0.5].forEach((d) => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.25, audio.currentTime + d); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + d + 0.2);
      o.start(audio.currentTime + d); o.stop(audio.currentTime + d + 0.22);
    });
  } catch (e) {}
}
async function keepAwake() { try { if (navigator.wakeLock) wake = await navigator.wakeLock.request("screen"); } catch (e) {} }
document.addEventListener("visibilitychange", () => { if (!document.hidden && K.sound) keepAwake(); });

function toast(t) { const m = $("msg"); m.textContent = t; m.hidden = false; setTimeout(() => (m.hidden = true), 3500); }

function isActive(o) { return o.status !== "cancelled" && (o.status !== "done" || o.pay.state !== "paid"); }
const methodName = (m) => ({counter: "בדלפק", mbway: "MB WAY", paypal: "PayPal", revolut: "Revolut", other: "אחר"}[m] || m || "");

function orderCard(o) {
  const t = new Date(o.createdAt).toLocaleTimeString("he-IL", {hour: "2-digit", minute: "2-digit"});
  const pay = o.pay.state === "paid" ? `<span class="badge paid">שולם · ${esc(methodName(o.pay.method))}</span>`
    : o.pay.state === "requested" ? `<span class="badge req">מבקש לשלם · ${esc(methodName(o.pay.method))}</span>` : `<span class="badge">לא שולם</span>`;
  const lines = o.lines.map((l) => {
    const x = l.text.he;
    return `<div class="ln"><b>${l.qty}× ${esc(x.title)}</b>${l.print ? '<span class="pr">🖨</span>' : ""}${x.details ? `<span class="d">${esc(x.details)}</span>` : ""}</div>`;
  }).join("");
  return `<div class="ord ${o.status}${K.fresh.has(o.id) ? " fresh" : ""}">
    <div class="oh"><b>#${o.num}</b><span class="meta">${esc(o.name)}${o.table ? " · שולחן " + esc(o.table) : ""} · ${t}</span></div>
    <div>${pay} <span class="badge">€${num(o.total)}</span></div>
    ${lines}
    ${o.note ? `<div class="nt">${esc(o.note)}</div>` : ""}
    <div class="row">
      ${o.status === "new" ? `<button class="b ok" data-a="st" data-id="${o.id}" data-v="ready">מוכן</button>` : ""}
      ${o.status === "ready" ? `<button class="b pri" data-a="st" data-id="${o.id}" data-v="done">הוגש</button>` : ""}
      ${o.pay.state !== "paid" ? `<button class="b ${o.pay.state === "requested" ? "ok" : ""}" data-a="pay" data-id="${o.id}">שולם ✓</button>` : ""}
      ${o.status !== "cancelled" && o.status !== "done" ? `<button class="b warn" data-a="st" data-id="${o.id}" data-v="cancelled">ביטול</button>` : ""}
      ${o.status === "cancelled" || o.status === "done" ? `<button class="b" data-a="st" data-id="${o.id}" data-v="new">החזרה</button>` : ""}
    </div></div>`;
}

function stockView() {
  if (!K.menu) return "";
  return K.menu.sections.map((s) => `<h3 class="sec">${esc(s.title.he)}</h3><div class="stock">${s.items.map((it) => `
    <div class="sk"><span class="n">${esc(it.name.he)}</span><button class="sw" data-a="so" data-i="${esc(it.id)}" aria-pressed="${!!it.soldOut}">${it.soldOut ? "אזל ✕" : "במלאי"}</button></div>
    ${it.groups.flatMap((g) => g.options.map((o) => `
    <div class="sk sub"><span class="n">${esc(it.name.he)} · ${esc(o.name.he)}</span><button class="sw" data-a="so" data-i="${esc(it.id)}" data-g="${esc(g.id)}" data-o="${esc(o.id)}" aria-pressed="${!!o.soldOut}">${o.soldOut ? "אזל ✕" : "במלאי"}</button></div>`)).join("")}`).join("")}</div>`).join("");
}

function view() {
  const act = K.orders.filter(isActive), done = K.orders.filter((o) => !isActive(o));
  const list = K.tab === "active" ? act : done;
  const n = K.orders.filter((o) => o.status === "new").length;
  const req = K.orders.filter((o) => o.pay.state === "requested" && o.status !== "cancelled").length;
  return `<div class="top"><h1>Girafi's · מטבח</h1>
    <div class="tabs">
      <button class="tab" data-a="tab" data-v="active" aria-pressed="${K.tab === "active"}">פעילות (${act.length})${n ? " · חדשות " + n : ""}${req ? " · תשלום " + req : ""}</button>
      <button class="tab" data-a="tab" data-v="done" aria-pressed="${K.tab === "done"}">הסתיימו (${done.length})</button>
      <button class="tab" data-a="tab" data-v="stock" aria-pressed="${K.tab === "stock"}">מלאי / אזל</button>
    </div>
    <button class="b ${K.sound ? "ok" : "pri"}" data-a="sound">${K.sound ? "🔔 צליל פעיל" : "הפעלת צליל"}</button>
    <a class="b" style="display:grid;place-items:center;text-decoration:none" href="/admin">עריכת תפריט</a>
  </div>
  <main>${K.tab === "stock" ? stockView() : list.length ? `<div class="grid">${list.map(orderCard).join("")}</div>` : `<div class="empty">אין הזמנות כרגע</div>`}</main>`;
}

function render() { root.innerHTML = view(); }

async function poll() {
  try {
    const j = await api("/api/staff/orders");
    const ids = new Set(j.orders.map((o) => o.id));
    if (K.seen) {
      const added = j.orders.filter((o) => !K.seen.has(o.id));
      if (added.length) { added.forEach((o) => K.fresh.add(o.id)); if (K.sound) beep(); setTimeout(() => { added.forEach((o) => K.fresh.delete(o.id)); }, 8000); }
    }
    K.seen = ids; K.orders = j.orders;
    if (!document.querySelector("[data-noredraw]")) render();
  } catch (e) {
    if (e.auth) return showLogin();
    toast("אין חיבור לשרת");
  }
}
async function loadMenu() { try { K.menu = await api("/api/menu"); } catch (e) {} }

function showLogin() {
  clearInterval(timer);
  root.innerHTML = loginView();
  bindLogin(root, start);
}
async function start() {
  await loadMenu();
  await poll();
  clearInterval(timer);
  timer = setInterval(poll, 5000);
}

root.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-a]"); if (!el) return;
  const a = el.dataset.a;
  try {
    if (a === "tab") { K.tab = el.dataset.v; if (K.tab === "stock") await loadMenu(); return render(); }
    if (a === "sound") {
      K.sound = !K.sound;
      if (K.sound) { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); beep(); keepAwake(); }
      return render();
    }
    if (a === "st") { await api("/api/staff/orders", {method: "PATCH", body: JSON.stringify({id: el.dataset.id, status: el.dataset.v})}); return poll(); }
    if (a === "pay") { const o = K.orders.find((x) => x.id === el.dataset.id); await api("/api/staff/orders", {method: "PATCH", body: JSON.stringify({id: o.id, payState: "paid", payMethod: o.pay.method || "counter"})}); return poll(); }
    if (a === "so") {
      await loadMenu(); // always change the freshest copy
      const it = K.menu.sections.flatMap((s) => s.items).find((x) => x.id === el.dataset.i);
      const tgt = el.dataset.g ? it.groups.find((g) => g.id === el.dataset.g).options.find((o) => o.id === el.dataset.o) : it;
      tgt.soldOut = !tgt.soldOut;
      await api("/api/menu", {method: "PUT", body: JSON.stringify(K.menu)});
      return render();
    }
  } catch (x) { if (x.auth) showLogin(); else toast("הפעולה נכשלה, נסו שוב"); }
});

api("/api/login").then((j) => (j.staff ? start() : showLogin())).catch(showLogin);
