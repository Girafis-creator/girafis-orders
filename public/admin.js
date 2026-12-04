const root = $("app");
let M = null, dirty = false;
const uidgen = () => "x" + Math.random().toString(36).slice(2, 8);
const L = () => ({he: "", en: "", pt: ""});
function toast(t) { const m = $("msg"); m.textContent = t; m.hidden = false; setTimeout(() => (m.hidden = true), 3500); }

/* path helpers: "sections.0.items.1.name.he" */
function get(p) { return p.split(".").reduce((o, k) => (o == null ? o : o[k]), M); }
function set(p, v) { const ks = p.split("."), last = ks.pop(); ks.reduce((o, k) => o[k], M)[last] = v; }

const tf = (p, label, extra = "") => `<label>${label}<input data-p="${p}" value="${esc(get(p) ?? "")}" ${extra}></label>`;
const nf = (p, label) => `<label>${label}<input data-p="${p}" data-num="1" inputmode="decimal" value="${get(p) == null ? "" : get(p)}" placeholder="—"></label>`;
const cf = (p, label) => `<label class="chk"><input type="checkbox" data-p="${p}" ${get(p) ? "checked" : ""}>${label}</label>`;
const names = (p, label) => tf(p + ".he", label + " עברית") + tf(p + ".en", label + " English") + tf(p + ".pt", label + " Português");

function optionEd(ip, gp, oi) {
  const p = `${gp}.options.${oi}`;
  return `<div class="opt"><div class="f">${names(p + ".name", "שם")}${nf(p + ".price", "תוספת מחיר €")}
    ${cf(p + ".on", "מסומן כברירת מחדל")}${cf(p + ".soldOut", "אזל")}
    <span class="row"><button class="b" data-a="mv" data-p="${gp}.options" data-i="${oi}" data-d="-1">▲</button><button class="b" data-a="mv" data-p="${gp}.options" data-i="${oi}" data-d="1">▼</button><button class="b warn" data-a="rm" data-p="${gp}.options" data-i="${oi}">מחיקה</button></span></div></div>`;
}
function groupEd(ip, gi) {
  const gp = `${ip}.groups.${gi}`, g = get(gp);
  return `<div class="sub2"><div class="f">${names(gp + ".label", "כותרת הקבוצה")}
    <label>סוג<select data-p="${gp}.type"><option value="single" ${g.type === "single" ? "selected" : ""}>בחירה אחת</option><option value="multi" ${g.type === "multi" ? "selected" : ""}>בחירה מרובה</option></select></label>
    ${cf(gp + ".required", "חובה לבחור")}${cf(gp + ".base", "קובע את מחיר הבסיס (למשל גודל)")}
    ${names(gp + ".emptyText", "טקסט כשלא נבחר כלום")}
    <span class="row"><button class="b" data-a="mv" data-p="${ip}.groups" data-i="${gi}" data-d="-1">▲</button><button class="b" data-a="mv" data-p="${ip}.groups" data-i="${gi}" data-d="1">▼</button><button class="b warn" data-a="rm" data-p="${ip}.groups" data-i="${gi}">מחיקת קבוצה</button></span></div>
    ${g.options.map((_, oi) => optionEd(ip, gp, oi)).join("")}
    <button class="b" data-a="addopt" data-p="${gp}">+ אפשרות</button></div>`;
}
function itemEd(si, ii) {
  const ip = `sections.${si}.items.${ii}`, it = get(ip);
  const titleOpts = it.groups.map((g) => `<option value="${esc(g.id)}" ${it.titleGroup === g.id ? "selected" : ""}>${esc(g.label.he || g.id)}</option>`).join("");
  return `<div class="ed"><div class="f">${names(ip + ".name", "שם המנה")}${names(ip + ".desc", "תיאור")}
    ${nf(ip + ".price", "מחיר €")}${cf(ip + ".print", "להדפיס במדפסת 🖨")}${cf(ip + ".soldOut", "אזל (נשאר בתפריט עם ✕)")}
    <label>להוסיף לשם המנה את הבחירה מ…<select data-p="${ip}.titleGroup"><option value="">— לא —</option>${titleOpts}</select></label>
    <span class="row"><button class="b" data-a="mv" data-p="sections.${si}.items" data-i="${ii}" data-d="-1">▲</button><button class="b" data-a="mv" data-p="sections.${si}.items" data-i="${ii}" data-d="1">▼</button><button class="b warn" data-a="rm" data-p="sections.${si}.items" data-i="${ii}">מחיקת מנה</button></span></div>
    ${it.groups.map((_, gi) => groupEd(ip, gi)).join("")}
    <button class="b" data-a="addgrp" data-p="${ip}" style="margin-top:8px">+ קבוצת בחירה (גודל / תוספות / טעם…)</button></div>`;
}
function view() {
  const p = (M.settings && M.settings.pay) || {};
  M.settings = M.settings || {}; M.settings.pay = p;
  return `<div class="top"><h1>עריכת תפריט</h1><a class="b" style="display:grid;place-items:center;text-decoration:none" href="/kitchen">למסך המטבח</a></div>
  <main>
    <div class="ed"><h3>פרטי תשלום (מוצגים ללקוח)</h3><div class="f">
      ${tf("settings.pay.mbway", "מספר MB WAY")}${tf("settings.pay.revolut", "מספר Revolut")}${tf("settings.pay.paypalEmail", "מייל PayPal")}${tf("settings.pay.paypalMe", "שם משתמש PayPal.me (לא חובה)")}
    </div><p class="tiny">שדה ריק = אפשרות התשלום הזו לא תופיע ללקוחות. לא מומלץ לשים כאן IBAN, הדף ציבורי.</p></div>
    ${M.sections.map((s, si) => `<h2 class="sec">קטגוריה ${si + 1}</h2>
      <div class="ed"><div class="f">${names(`sections.${si}.title`, "שם הקטגוריה")}
      <span class="row"><button class="b" data-a="mv" data-p="sections" data-i="${si}" data-d="-1">▲</button><button class="b" data-a="mv" data-p="sections" data-i="${si}" data-d="1">▼</button><button class="b warn" data-a="rm" data-p="sections" data-i="${si}">מחיקת קטגוריה</button></span></div></div>
      ${s.items.map((_, ii) => itemEd(si, ii)).join("")}
      <button class="b pri" data-a="additem" data-p="sections.${si}">+ מנה חדשה ב${esc(s.title.he)}</button>`).join("")}
    <div style="margin-top:24px"><button class="b" data-a="addsec">+ קטגוריה חדשה</button></div>
    <div style="height:80px"></div>
  </main>
  <div class="bar2"><span class="tiny">${dirty ? "יש שינויים שלא נשמרו" : "הכל שמור"}</span><button class="b pri" data-a="save" ${dirty ? "" : "disabled"}>שמירה ופרסום</button></div>`;
}
function render() {
  const y = window.scrollY;
  root.innerHTML = view();
  window.scrollTo(0, y);
}
function markDirty() { dirty = true; const b = document.querySelector(".bar2"); if (b) { b.querySelector("span").textContent = "יש שינויים שלא נשמרו"; b.querySelector("button").disabled = false; } }

root.addEventListener("input", (e) => {
  const el = e.target; const p = el.dataset.p; if (!p) return;
  if (el.type === "checkbox") set(p, el.checked);
  else if (el.dataset.num) { const v = el.value.replace(",", ".").trim(); set(p, v === "" ? null : Number(v)); if (v !== "" && !Number.isFinite(Number(v))) set(p, null); }
  else set(p, el.value);
  markDirty();
});
root.addEventListener("change", (e) => { const el = e.target; if (el.tagName === "SELECT" && el.dataset.p) { set(el.dataset.p, el.value); markDirty(); render(); } });

root.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-a]"); if (!el) return;
  const a = el.dataset.a, p = el.dataset.p, i = Number(el.dataset.i);
  if (a === "mv") { const arr = get(p), j = i + Number(el.dataset.d); if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; markDirty(); return render(); }
  if (a === "rm") { if (el.dataset.sure !== "1") { el.dataset.sure = "1"; el.textContent = "בטוח? לחצו שוב"; return; } get(p).splice(i, 1); markDirty(); return render(); }
  if (a === "additem") { get(p).items.push({id: uidgen(), price: 0, print: false, soldOut: false, titleGroup: "", name: L(), desc: L(), groups: []}); markDirty(); return render(); }
  if (a === "addgrp") { get(p).groups.push({id: uidgen(), type: "single", required: false, label: L(), options: []}); markDirty(); return render(); }
  if (a === "addopt") { get(p).options.push({id: uidgen(), name: L()}); markDirty(); return render(); }
  if (a === "addsec") { M.sections.push({id: uidgen(), title: L(), items: []}); markDirty(); return render(); }
  if (a === "save") {
    const bad = [];
    M.sections.forEach((s) => { if (!s.title.he.trim()) bad.push("קטגוריה בלי שם"); s.items.forEach((it) => {
      if (!it.name.he.trim()) bad.push("מנה בלי שם בעברית");
      it.groups.forEach((g) => { if (!g.label.he.trim()) bad.push(`קבוצה בלי כותרת ב"${it.name.he}"`); g.options.forEach((o) => { if (!o.name.he.trim()) bad.push(`אפשרות בלי שם ב"${it.name.he}"`); }); }); }); });
    if (bad.length) return toast(bad[0]);
    // English/Portuguese fall back to Hebrew when left empty (done on the client by tr()), nothing to fill here
    try { await api("/api/menu", {method: "PUT", body: JSON.stringify(M)}); dirty = false; toast("נשמר ופורסם ✓"); render(); }
    catch (x) { if (x.auth) showLogin(); else toast("השמירה נכשלה" + (x.detail ? ": " + x.detail : "")); }
  }
});
window.addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });

function showLogin() { root.innerHTML = loginView(); bindLogin(root, start); }
async function start() { M = await api("/api/menu"); dirty = false; render(); }
api("/api/login").then((j) => (j.staff ? start() : showLogin())).catch(showLogin);
