/* Girafi's customer screen. Stage 1: send order to the kitchen. Stage 2 (later): come back and pay. */
const T = {
  he:{dir:"rtl", sub:"תפריט שבת", pick:"מה מזמינים?", add:"הוסיפו להזמנה", needPick:"בחרו כדי להמשיך",
      required:"חובה", optional:"אפשר לבחור כמה", viewOrder:"לצפייה בהזמנה", summary:"סיכום ההזמנה", back:"חזרה", backMenu:"חזרה לתפריט",
      remove:"הסרה", name:"איך קוראים לך?", namePh:"שם", needName:"כתבו שם כדי לשלוח",
      table:"מספר שולחן", opt:"לא חובה", note:"הערות להזמנה", notePh:"למשל: בלי חריף בכלל", total:"סה״כ",
      send:"שליחת ההזמנה למטבח", sending:"שולחים...", sendNote:"ההזמנה נשלחת ישירות אלינו. את התשלום עושים בסוף, אחרי שאוכלים.",
      myTitle:"ההזמנה שלכם", orderLbl:"הזמנה",
      comeBack:"סגרתם את האפליקציה? חזרו לאותו קישור או QR, מאותו טלפון, וההזמנה תחכה כאן.",
      goPay:"לתשלום", more:"הזמנה נוספת", haveOrder:"יש לכם הזמנה פעילה", haveOrderCta:"לצפייה ולתשלום",
      payTitle:"תשלום", howPay:"איך משלמים?", payCounter:"בדלפק", payCounterN:"באים לדלפק ומשלמים. לחצו למטה כדי לעדכן אותנו שאתם בדרך.",
      payCounterBtn:"אני מגיע/ה לשלם בדלפק", payOnlineBtn:"שילמתי, עדכון",
      sendTo:"העבירו", toNum:"למספר", ppTo:"ב-PayPal לכתובת", rvTo:"ב-Revolut למספר", refTxt:"בהערה כתבו", ordersLbl:"הזמנות",
      payAfter:"אחרי התשלום לחצו על הכפתור למטה כדי לעדכן אותנו.", payLink:"לתשלום ב-",
      tableShort:"שולחן", close:"סגירה", tagline:"תרגישו בבית", dec:"פחות", inc:"עוד",
      soldOut:"אזל", s_new:"התקבלה, בהכנה", s_ready:"מוכנה!", s_done:"הוגשה", s_cancelled:"בוטלה",
      p_unpaid:"לא שולם", p_requested:"ממתין לאישור תשלום", p_paid:"שולם ✓",
      allPaid:"הכל שולם. תודה ותבואו שוב!", payReq:"קיבלנו את העדכון ({m}). נאשר מול הדלפק/החשבון.",
      e_soldout:"מצטערים, אזל: {i}. הסירו אותו מההזמנה.", e_generic:"משהו השתבש, נסו שוב.", e_net:"אין חיבור, נסו שוב.",
      loading:"טוען תפריט...", dup:"ההזמנה כבר נשלחה"},
  en:{dir:"ltr", sub:"Saturday menu", pick:"What would you like?", add:"Add to order", needPick:"Choose to continue",
      required:"Required", optional:"Pick any", viewOrder:"View order", summary:"Order summary", back:"Back", backMenu:"Back to menu",
      remove:"Remove", name:"What's your name?", namePh:"Name", needName:"Add your name to send",
      table:"Table number", opt:"optional", note:"Notes for the order", notePh:"For example: no hot sauce at all", total:"Total",
      send:"Send order to the kitchen", sending:"Sending...", sendNote:"Your order goes straight to us. You pay at the end, after you eat.",
      myTitle:"Your order", orderLbl:"Order",
      comeBack:"Closed the app? Come back to the same link or QR code on the same phone and your order will be waiting.",
      goPay:"Pay now", more:"Order more", haveOrder:"You have an active order", haveOrderCta:"View and pay",
      payTitle:"Payment", howPay:"How would you like to pay?", payCounter:"At the counter", payCounterN:"Come to the counter and pay. Tap below to tell us you're on your way.",
      payCounterBtn:"I'm coming to pay at the counter", payOnlineBtn:"I paid, let you know",
      sendTo:"Send", toNum:"to", ppTo:"on PayPal to", rvTo:"on Revolut to", refTxt:"In the note write", ordersLbl:"Orders",
      payAfter:"After paying, tap the button below to let us know.", payLink:"Pay with ",
      tableShort:"Table", close:"Close", tagline:"Make Yourself At Home", dec:"Less", inc:"More",
      soldOut:"Sold out", s_new:"Received, preparing", s_ready:"Ready!", s_done:"Served", s_cancelled:"Cancelled",
      p_unpaid:"Unpaid", p_requested:"Awaiting payment confirmation", p_paid:"Paid ✓",
      allPaid:"All paid. Thank you, see you again!", payReq:"Got your update ({m}). We'll confirm it.",
      e_soldout:"Sorry, sold out: {i}. Please remove it from your order.", e_generic:"Something went wrong, please try again.", e_net:"No connection, please try again.",
      loading:"Loading menu...", dup:"Order already sent"},
  pt:{dir:"ltr", sub:"Menu de sábado", pick:"O que vai ser?", add:"Adicionar ao pedido", needPick:"Escolha para continuar",
      required:"Obrigatório", optional:"Escolha à vontade", viewOrder:"Ver pedido", summary:"Resumo do pedido", back:"Voltar", backMenu:"Voltar ao menu",
      remove:"Remover", name:"Como se chama?", namePh:"Nome", needName:"Escreva o nome para enviar",
      table:"Número da mesa", opt:"opcional", note:"Notas ao pedido", notePh:"Por exemplo: sem picante", total:"Total",
      send:"Enviar pedido para a cozinha", sending:"A enviar...", sendNote:"O pedido vai direto para nós. Paga no fim, depois de comer.",
      myTitle:"O seu pedido", orderLbl:"Pedido",
      comeBack:"Fechou a aplicação? Volte ao mesmo link ou QR no mesmo telemóvel e o pedido estará aqui.",
      goPay:"Pagar", more:"Pedir mais", haveOrder:"Tem um pedido ativo", haveOrderCta:"Ver e pagar",
      payTitle:"Pagamento", howPay:"Como quer pagar?", payCounter:"Ao balcão", payCounterN:"Venha ao balcão e pague. Carregue abaixo para avisar que vem a caminho.",
      payCounterBtn:"Vou pagar ao balcão", payOnlineBtn:"Já paguei, avisar",
      sendTo:"Envie", toNum:"para", ppTo:"por PayPal para", rvTo:"por Revolut para", refTxt:"Na nota escreva", ordersLbl:"Pedidos",
      payAfter:"Depois de pagar, carregue no botão abaixo para nos avisar.", payLink:"Pagar com ",
      tableShort:"Mesa", close:"Fechar", tagline:"Make Yourself At Home", dec:"Menos", inc:"Mais",
      soldOut:"Esgotado", s_new:"Recebido, a preparar", s_ready:"Pronto!", s_done:"Servido", s_cancelled:"Cancelado",
      p_unpaid:"Por pagar", p_requested:"A aguardar confirmação", p_paid:"Pago ✓",
      allPaid:"Tudo pago. Obrigado, volte sempre!", payReq:"Recebemos o aviso ({m}). Vamos confirmar.",
      e_soldout:"Desculpe, esgotado: {i}. Remova do pedido.", e_generic:"Algo correu mal, tente outra vez.", e_net:"Sem ligação, tente outra vez.",
      loading:"A carregar menu...", dup:"Pedido já enviado"}
};

let lang = "he";
try { const s = localStorage.getItem("girafis-lang"); if (s && T[s]) lang = s; } catch (e) {}
const STORE = "girafis-cart-v3";
const S = {view:"menu", sheet:null, cart:[], name:"", table:"", note:"", pay:"counter", menu:null, orders:[], err:"", busy:false, group:""};
let uid = 1;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tr = (o, lg) => (o && (o[lg || lang] || o.he)) || "";
const sections = () => (S.menu ? S.menu.sections : []);
const allItems = () => sections().flatMap((s) => s.items);
const item = (id) => allItems().find((m) => m.id === id);
const num = (n) => (Math.round(n * 100) % 100 ? n.toFixed(2) : String(Math.round(n)));
const eur = (n) => "€" + num(n);
const P = (n) => `<span class="price">${eur(n)}</span>`;
const PAY = () => (S.menu && S.menu.settings && S.menu.settings.pay) || {};

function newToken(){
  const a = new Uint8Array(16); crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
}
function initGroup(){
  const q = new URLSearchParams(location.search).get("g");
  let g = "";
  try { g = localStorage.getItem("girafis-group") || ""; } catch (e) {}
  if (q && /^[A-Za-z0-9_-]{12,64}$/.test(q)) g = q;
  if (!g) g = newToken();
  try { localStorage.setItem("girafis-group", g); } catch (e) {}
  S.group = g;
  // keep the link shareable/returnable
  try { history.replaceState(null, "", "?g=" + g); } catch (e) {}
}

function defaultSel(it){
  const sel = {};
  it.groups.forEach((g) => { sel[g.id] = g.options.filter((o) => o.on && !o.soldOut).map((o) => o.id); });
  return sel;
}
function valid(it, sel){ return it.groups.every((g) => !g.required || (sel[g.id] || []).length > 0); }
function unit(itemId, sel){
  const it = item(itemId); if (!it) return 0;
  let p = it.price || 0;
  it.groups.forEach((g) => (sel[g.id] || []).forEach((oid) => { const o = g.options.find((x) => x.id === oid); if (o && o.price) p += o.price; }));
  return p;
}
function priceLabel(it){
  if (it.price != null) return eur(it.price);
  const base = it.groups.find((g) => g.base);
  const ps = base ? base.options.map((o) => o.price).filter(Boolean) : [];
  return ps.length ? eur(Math.min(...ps)) + " – " + eur(Math.max(...ps)) : "";
}
const lineTotal = (l) => unit(l.itemId, l.sel) * l.qty;
const cartTotal = () => S.cart.reduce((n, l) => n + lineTotal(l), 0);
const cartCount = () => S.cart.reduce((n, l) => n + l.qty, 0);
const live = () => S.orders.filter((o) => o.status !== "cancelled");
const unpaid = () => live().filter((o) => o.pay.state !== "paid");
const unpaidTotal = () => unpaid().reduce((n, o) => n + o.total, 0);
const refStr = () => unpaid().map((o) => "#" + o.num).join(", ");

function lineParts(line, lg){
  const it = item(line.itemId);
  let title = tr(it.name, lg);
  const details = [];
  it.groups.forEach((g) => {
    const chosen = (line.sel[g.id] || []).map((oid) => { const o = g.options.find((x) => x.id === oid); return o ? tr(o.name, lg) : ""; }).filter(Boolean);
    if (g.id === it.titleGroup) { if (chosen.length) title += " " + chosen[0]; }
    else if (chosen.length) details.push(chosen.join(", "));
    else if (g.emptyText && tr(g.emptyText, lg)) details.push(tr(g.emptyText, lg));
  });
  return {title, details: details.join(" · ")};
}
function addLine(itemId, sel, qty){
  const key = JSON.stringify(sel);
  const ex = S.cart.find((l) => l.itemId === itemId && JSON.stringify(l.sel) === key);
  if (ex) ex.qty += qty; else S.cart.push({uid: uid++, itemId, sel, qty});
}
function payName(k, lg){ return k === "counter" ? T[lg].payCounter : k === "mbway" ? "MB WAY" : k === "paypal" ? "PayPal" : "Revolut"; }
function payKeys(){ const p = PAY(); return ["counter"].concat(["mbway","paypal","revolut"].filter((k) => k === "paypal" ? p.paypalEmail : p[k])); }

/* ============ save and restore (cart and form only; orders live on the server) ============ */
function save(){
  try { localStorage.setItem(STORE, JSON.stringify({t: Date.now(), name: S.name, table: S.table, note: S.note, cart: S.cart, pay: S.pay})); } catch (e) {}
}
function restore(){
  try {
    const d = JSON.parse(localStorage.getItem(STORE) || "null");
    if (!d || Date.now() - d.t > 12 * 3600 * 1000) return;
    S.name = String(d.name || ""); S.table = String(d.table || ""); S.note = String(d.note || "");
    S.cart = Array.isArray(d.cart) ? d.cart : [];
    S.pay = d.pay || "counter";
    S.cart.forEach((l) => { if (l.uid >= uid) uid = l.uid + 1; });
  } catch (e) {}
}
function cleanCart(){
  // drop cart lines that no longer exist in the menu or are sold out
  S.cart = S.cart.filter((l) => {
    const it = item(l.itemId);
    if (!it || it.soldOut) return false;
    return Object.keys(l.sel).every((gid) => {
      const g = it.groups.find((x) => x.id === gid);
      return g && l.sel[gid].every((oid) => { const o = g.options.find((x) => x.id === oid); return o && !o.soldOut; });
    });
  });
}

/* ============ network ============ */
async function loadMenu(){
  try {
    const r = await fetch("/api/menu", {cache: "no-store"});
    if (!r.ok) throw 0;
    S.menu = await r.json();
    cleanCart();
  } catch (e) { /* keep old menu */ }
}
async function loadOrders(){
  try {
    const r = await fetch("/api/orders?g=" + encodeURIComponent(S.group), {cache: "no-store"});
    if (!r.ok) return;
    S.orders = (await r.json()).orders || [];
  } catch (e) {}
}
async function refresh(){
  await Promise.all([loadMenu(), loadOrders()]);
  if (S.sheet && (!item(S.sheet.itemId) || item(S.sheet.itemId).soldOut)) S.sheet = null;
  if (!S.sheet && !document.activeElement?.matches?.("input,textarea")) render();
}

async function sendOrder(){
  const t = T[lang];
  if (S.busy || !S.name.trim() || !S.cart.length) return;
  S.busy = true; S.err = ""; render();
  try {
    const r = await fetch("/api/orders", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({
      group: S.group, name: S.name.trim(), table: S.table.trim(), note: S.note.trim(), lang,
      lines: S.cart.map((l) => ({itemId: l.itemId, qty: l.qty, sel: l.sel}))
    })});
    const j = await r.json().catch(() => ({}));
    if (r.ok) {
      S.cart = []; S.note = ""; S.busy = false;
      await loadOrders();
      return go("mine");
    }
    if (j.error === "soldout") { S.err = t.e_soldout.replace("{i}", j.item || ""); await loadMenu(); cleanCart(); }
    else S.err = t.e_generic;
  } catch (e) { S.err = t.e_net; }
  S.busy = false; render();
}
async function sendPay(){
  const t = T[lang];
  if (S.busy) return;
  S.busy = true; S.err = ""; render();
  try {
    const r = await fetch("/api/pay", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({group: S.group, method: S.pay})});
    if (!r.ok) throw 0;
    await loadOrders(); S.busy = false; return go("mine");
  } catch (e) { S.err = t.e_net; }
  S.busy = false; render();
}

/* ============ views ============ */
const corners = `
<svg class="corner a" viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true">
  <path d="M3 43V16Q3 3 16 3H43"/><path d="M11 30V22Q11 11 22 11H30"/><circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none"/>
</svg>
<svg class="corner b" viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true">
  <path d="M3 43V16Q3 3 16 3H43"/><path d="M11 30V22Q11 11 22 11H30"/><circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none"/>
</svg>`;

function header(){
  const t = T[lang];
  return `${corners}
  <header>
    <div class="mark">Girafi's</div>
    <p class="sub">${esc(t.sub)}</p>
    <div class="langs" role="group" aria-label="Language">
      ${[["he","עברית"],["en","EN"],["pt","PT"]].map(([k, l]) => `<button type="button" data-a="lang" data-v="${k}" aria-pressed="${k === lang}">${l}</button>`).join("")}
    </div>
  </header>`;
}

function lineRows(lines){
  return lines.map((l) => {
    const p = l.text[lang] || l.text.he;
    return `<div class="sl"><b>${l.qty}× ${esc(p.title)}${p.details ? `<span class="sd">${esc(p.details)}</span>` : ""}</b><span class="sp">${P(l.total)}</span></div>`;
  }).join("");
}

function menuView(){
  const t = T[lang];
  if (!S.menu) return `${header()}<div class="rule"></div><p class="empty">${esc(t.loading)}</p>`;
  const secs = sections().filter((s) => s.items.length).map((s) => `
    <h2 class="sec">${esc(tr(s.title))}</h2>
    <div class="cards">${s.items.map((it) => it.soldOut ? `
      <div class="card out" aria-disabled="true">
        <span class="txt"><span class="t">${esc(tr(it.name))}</span><span class="sold">${esc(t.soldOut)}</span></span>
        <span class="x-mark" aria-hidden="true">✕</span>
      </div>` : `
      <button type="button" class="card" data-a="${it.groups.length ? "open" : "quick"}" data-v="${esc(it.id)}">
        <span class="txt">
          <span class="t">${esc(tr(it.name))}</span>
          ${tr(it.desc) ? `<div class="d">${esc(tr(it.desc))}</div>` : ""}
        </span>
        <span class="p price">${esc(priceLabel(it))}</span>
        <span class="plus" aria-hidden="true">+</span>
      </button>`).join("")}</div>`).join("");
  const n = cartCount();
  const banner = S.orders.length ? `
    <button type="button" class="card special banner" data-a="mine">
      <span class="txt"><span class="tag">${esc(S.orders.map((o) => "#" + o.num).join(", "))}</span><br><span class="t">${esc(t.haveOrder)}</span><div class="d">${esc(t.haveOrderCta)}</div></span>
      <span class="p">${P(live().reduce((a, o) => a + o.total, 0))}</span>
    </button>` : "";
  return `${header()}
  <div class="rule"></div>
  ${banner}
  <h2>${esc(t.pick)}</h2>
  ${secs}
  <div class="foot">${esc(t.tagline)}</div>
  ${n ? `<div class="bar"><div class="inner"><button type="button" class="btn" data-a="review"><span>${esc(t.viewOrder)}</span><span class="rt">${P(cartTotal())}<span class="count">${n}</span></span></button></div></div>` : ""}
  ${S.sheet ? sheetView() : ""}`;
}

function sheetView(){
  const t = T[lang];
  const sh = S.sheet, it = item(sh.itemId);
  const groups = it.groups.map((g) => `
    <div class="grp">
      <div class="gl"><b>${esc(tr(g.label))}</b><span>${esc(g.hint && tr(g.hint) ? tr(g.hint) : g.required ? t.required : g.type === "multi" ? t.optional : "")}</span></div>
      <div class="chips" role="${g.type === "single" ? "radiogroup" : "group"}" aria-label="${esc(tr(g.label))}">
        ${g.options.map((o) => o.soldOut
          ? `<span class="chip out" aria-disabled="true">✕ ${esc(tr(o.name))}</span>`
          : `<button type="button" class="chip" data-a="pick" data-g="${esc(g.id)}" data-o="${esc(o.id)}"
          aria-pressed="${(sh.sel[g.id] || []).includes(o.id)}">${esc(tr(o.name))}${o.price ? " · " + esc((g.type === "multi" || !g.base ? "+" : "") + eur(o.price)) : ""}</button>`).join("")}
      </div>
    </div>`).join("");
  const ok = valid(it, sh.sel);
  return `<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(tr(it.name))}">
    <button type="button" class="x" data-a="close" aria-label="${esc(t.close)}">×</button>
    <h3>${esc(tr(it.name))}</h3>
    ${tr(it.desc) ? `<p class="d">${esc(tr(it.desc))}</p>` : ""}
    ${groups}
    <div class="sheetbar">
      <div class="step">
        <button type="button" data-a="sq" data-d="-1" aria-label="${esc(t.dec)}" ${sh.qty <= 1 ? "disabled" : ""}>−</button>
        <output>${sh.qty}</output>
        <button type="button" data-a="sq" data-d="1" aria-label="${esc(t.inc)}">+</button>
      </div>
      <button type="button" class="btn" data-a="add" ${ok ? "" : "disabled"}>${ok ? `<span>${esc(t.add)}</span>${P(unit(it.id, sh.sel) * sh.qty)}` : esc(t.needPick)}</button>
    </div>
  </div></div>`;
}

function sendBar(){
  const t = T[lang];
  if (!S.name.trim()) return `<button type="button" class="btn center" disabled>${esc(t.needName)}</button>`;
  return `<button type="button" class="btn" data-a="send" ${S.busy ? "disabled" : ""}><span>${esc(S.busy ? t.sending : t.send)}</span>${P(cartTotal())}</button>`;
}

function reviewView(){
  const t = T[lang];
  const lines = S.cart.map((l) => {
    const p = lineParts(l, lang);
    return `<div class="line">
      <div class="lh"><span class="lt">${esc(p.title)}</span><span class="lp">${P(lineTotal(l))}</span></div>
      ${p.details ? `<div class="ld">${esc(p.details)}</div>` : ""}
      <div class="lr">
        <div class="step">
          <button type="button" data-a="lq" data-u="${l.uid}" data-d="-1" aria-label="${esc(t.dec)}" ${l.qty <= 1 ? "disabled" : ""}>−</button>
          <output>${l.qty}</output>
          <button type="button" data-a="lq" data-u="${l.uid}" data-d="1" aria-label="${esc(t.inc)}">+</button>
        </div>
        <button type="button" class="link" data-a="rm" data-u="${l.uid}">${esc(t.remove)}</button>
      </div>
    </div>`;
  }).join("");
  return `${header()}
  <div class="rule"></div>
  <button type="button" class="back" data-a="menu">${lang === "he" ? "→" : "←"} ${esc(t.backMenu)}</button>
  <h2>${esc(t.summary)}</h2>
  ${lines}
  <div class="sub-row"><span>${esc(t.total)}</span>${P(cartTotal())}</div>
  <div class="field">
    <label for="f-name">${esc(t.name)}</label>
    <input id="f-name" type="text" autocomplete="given-name" maxlength="40" placeholder="${esc(t.namePh)}" value="${esc(S.name)}">
  </div>
  <div class="field">
    <label for="f-table">${esc(t.table)} <small>(${esc(t.opt)})</small></label>
    <input id="f-table" type="text" inputmode="numeric" maxlength="6" value="${esc(S.table)}">
  </div>
  <div class="field">
    <label for="f-note">${esc(t.note)} <small>(${esc(t.opt)})</small></label>
    <textarea id="f-note" maxlength="200" placeholder="${esc(t.notePh)}">${esc(S.note)}</textarea>
  </div>
  ${S.err ? `<div class="err" role="alert">${esc(S.err)}</div>` : ""}
  <p class="small">${esc(t.sendNote)}</p>
  <div class="bar"><div class="inner" id="sendbar">${sendBar()}</div></div>`;
}

function mineView(){
  const t = T[lang];
  const boxes = S.orders.map((o) => `
    <div class="sum" style="margin-bottom:12px${o.status === "cancelled" ? ";opacity:.55" : ""}">
      <div class="oh"><b>${esc(t.orderLbl)} #${esc(o.num)}</b><span>${new Date(o.createdAt).toLocaleTimeString("en-GB", {hour: "2-digit", minute: "2-digit"})}</span></div>
      <div style="padding-top:6px"><span class="badge${o.status === "ready" ? " ok" : ""}">${esc(t["s_" + o.status])}</span><span class="badge${o.pay.state === "paid" ? " ok" : ""}">${esc(t["p_" + o.pay.state])}</span></div>
      ${lineRows(o.lines)}
      ${o.note ? `<div class="ons">${esc(o.note)}</div>` : ""}
    </div>`).join("");
  const due = unpaid();
  const requested = due.length && due.every((o) => o.pay.state === "requested");
  const status = !live().length ? "" : !due.length ? t.allPaid : requested ? t.payReq.replace("{m}", payName(due[0].pay.method, lang)) : "";
  const who = S.orders[0] ? S.orders[0].name : S.name;
  const tbl = S.orders[0] ? S.orders[0].table : S.table;
  return `${header()}
  <div class="rule"></div>
  <h2>${esc(t.myTitle)}</h2>
  <div class="who"><b>${esc(who || "")}</b>${tbl ? " · " + esc(t.tableShort) + " " + esc(tbl) : ""}</div>
  ${boxes}
  ${due.length ? `<div class="tot"><span>${esc(t.total)}</span>${P(unpaidTotal())}</div>` : ""}
  ${status ? `<div class="status">${esc(status)}</div>` : ""}
  <div class="stack">
    ${due.length ? `<button type="button" class="btn center" data-a="gopay">${esc(t.goPay)} · ${esc(eur(unpaidTotal()))}</button>` : ""}
    <button type="button" class="btn center ghost" data-a="menu">${esc(t.more)}</button>
  </div>
  <p class="small">${esc(t.comeBack)}</p>
  <div class="foot">${esc(t.tagline)}</div>`;
}

function payDetail(){
  const t = T[lang], p = PAY(), amt = P(unpaidTotal()), ref = `${esc(t.refTxt)}: ${esc(refStr())}`;
  if (S.pay === "counter") return `<p class="small">${esc(t.payCounterN)}</p>`;
  if (S.pay === "mbway") return `<div class="paybox">${esc(t.sendTo)} ${amt} ${esc(t.toNum)}<span class="num">${esc(p.mbway || "")}</span>${ref}<div class="small">${esc(t.payAfter)}</div></div>`;
  if (S.pay === "paypal") return `<div class="paybox">${esc(t.sendTo)} ${amt} ${esc(t.ppTo)}<span class="num">${esc(p.paypalEmail || "")}</span>${ref}${p.paypalMe ? `<a class="btn center" style="margin-top:10px" href="https://www.paypal.me/${encodeURIComponent(p.paypalMe)}/${unpaidTotal().toFixed(2)}EUR" target="_blank" rel="noopener">${esc(t.payLink)}PayPal · ${amt}</a>` : ""}<div class="small">${esc(t.payAfter)}</div></div>`;
  return `<div class="paybox">${esc(t.sendTo)} ${amt} ${esc(t.rvTo)}<span class="num">${esc(p.revolut || "")}</span>${ref}<div class="small">${esc(t.payAfter)}</div></div>`;
}

function payView(){
  const t = T[lang];
  const keys = payKeys();
  if (!keys.includes(S.pay)) S.pay = "counter";
  return `${header()}
  <div class="rule"></div>
  <button type="button" class="back" data-a="mine">${lang === "he" ? "→" : "←"} ${esc(t.back)}</button>
  <h2>${esc(t.payTitle)}</h2>
  <div class="sum"><div class="oh"><b>${esc(t.ordersLbl)} ${esc(refStr())}</b></div>
    <div class="tot"><span>${esc(t.total)}</span>${P(unpaidTotal())}</div></div>
  <h2 class="sec">${esc(t.howPay)}</h2>
  <div class="opts" role="radiogroup" aria-label="${esc(t.howPay)}">
    ${keys.map((k) => `<button type="button" class="opt" role="radio" aria-checked="${S.pay === k}" data-a="pay" data-v="${k}">${esc(payName(k, lang))}</button>`).join("")}
  </div>
  ${payDetail()}
  ${S.err ? `<div class="err" role="alert">${esc(S.err)}</div>` : ""}
  <div class="bar"><div class="inner"><button type="button" class="btn center" data-a="paysent" ${S.busy ? "disabled" : ""}>${esc(S.pay === "counter" ? t.payCounterBtn : t.payOnlineBtn)}</button></div></div>`;
}

function render(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.documentElement.style.overflow = S.sheet ? "hidden" : "";
  if (S.view === "review" && !S.cart.length) S.view = "menu";
  if (S.view === "pay" && !unpaid().length) S.view = "mine";
  $("app").innerHTML = ({menu: menuView, review: reviewView, mine: mineView, pay: payView})[S.view]();
  save();
}
function keepSheetScroll(){
  const el = document.querySelector(".sheet"), top = el ? el.scrollTop : 0;
  render();
  const n = document.querySelector(".sheet"); if (n) n.scrollTop = top;
}
function go(view){ S.view = view; S.err = ""; window.scrollTo(0, 0); render(); }

/* ============ events ============ */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (!el) return;
  const a = el.dataset.a;
  if (a === "scrim") { if (e.target !== el) return; S.sheet = null; return render(); }
  if (a === "lang") { lang = el.dataset.v; try { localStorage.setItem("girafis-lang", lang); } catch (x) {} return render(); }
  if (a === "open") { const it = item(el.dataset.v); if (!it || it.soldOut) return; S.sheet = {itemId: it.id, sel: defaultSel(it), qty: 1}; return render(); }
  if (a === "quick") { const it = item(el.dataset.v); if (!it || it.soldOut) return; addLine(it.id, {}, 1); return render(); }
  if (a === "close") { S.sheet = null; return render(); }
  if (a === "pick") {
    const g = item(S.sheet.itemId).groups.find((x) => x.id === el.dataset.g), o = el.dataset.o;
    const cur = S.sheet.sel[g.id] || [];
    S.sheet.sel[g.id] = g.type === "single" ? (cur.includes(o) && !g.required ? [] : [o]) : (cur.includes(o) ? cur.filter((x) => x !== o) : cur.concat(o));
    return keepSheetScroll();
  }
  if (a === "sq") { S.sheet.qty = Math.max(1, S.sheet.qty + Number(el.dataset.d)); return keepSheetScroll(); }
  if (a === "add") {
    const it = item(S.sheet.itemId);
    if (!valid(it, S.sheet.sel)) return;
    addLine(it.id, S.sheet.sel, S.sheet.qty);
    S.sheet = null; return render();
  }
  if (a === "review") return go("review");
  if (a === "menu") return go("menu");
  if (a === "mine") return go("mine");
  if (a === "gopay") return go("pay");
  if (a === "pay") { S.pay = el.dataset.v; return render(); }
  if (a === "lq") { const l = S.cart.find((x) => x.uid === Number(el.dataset.u)); l.qty = Math.max(1, l.qty + Number(el.dataset.d)); return render(); }
  if (a === "rm") { S.cart = S.cart.filter((x) => x.uid !== Number(el.dataset.u)); return render(); }
  if (a === "send") return sendOrder();
  if (a === "paysent") return sendPay();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "f-name") S.name = e.target.value;
  else if (e.target.id === "f-table") S.table = e.target.value;
  else if (e.target.id === "f-note") S.note = e.target.value;
  else return;
  const sb = $("sendbar"); if (sb) sb.innerHTML = sendBar();
  save();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && S.sheet) { S.sheet = null; render(); } });
document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });

(async function start(){
  initGroup();
  restore();
  render();
  await Promise.all([loadMenu(), loadOrders()]);
  if (S.orders.length && !S.cart.length) S.view = "mine";
  render();
  setInterval(() => { if (!document.hidden) refresh(); }, 12000);
})();
