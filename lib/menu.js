/**
 * The menu document: default content, validation, and server-side pricing.
 * Prices are always recomputed on the server, so a customer's phone can never change what an order costs.
 */
import { getJSON } from "./store.js";

const L = (he, en, pt) => ({ he, en: en ?? he, pt: pt ?? en ?? he });
const none = L("", "", "");

const BABKA_FLAVORS = () => [
  { id: "choc", name: L("שוקולד", "Chocolate", "Chocolate") },
  { id: "cin", name: L("קינמון", "Cinnamon", "Canela") },
  { id: "blue", name: L("גבינה ואוכמניות", "Blueberry cheese", "Queijo e mirtilo") }
];
const MILK = () => ({
  id: "milk", type: "single", required: true, label: L("סוג חלב", "Milk", "Leite"),
  options: [
    { id: "reg", on: true, name: L("חלב רגיל", "Regular milk", "Leite normal") },
    { id: "oat", name: L("חלב שיבולת שועל", "Oat milk", "Leite de aveia") },
    { id: "almond", name: L("חלב שקדים", "Almond milk", "Leite de amêndoa") },
    { id: "soy", name: L("חלב סויה", "Soy milk", "Leite de soja") }
  ]
});
const simple = (id, price, name, desc = none, extra = {}) => ({ id, price, name, desc, print: false, soldOut: false, titleGroup: "", groups: [], ...extra });

export const defaultMenu = {
  updatedAt: 0,
  settings: {
    pay: { mbway: "+351 916 293 642", revolut: "+351 916 293 642", paypalEmail: "oz.girafi@gmail.com", paypalMe: "" }
  },
  sections: [
    {
      id: "food", title: L("מנות", "Food", "Comida"), items: [
        {
          id: "hummus", price: null, print: true, soldOut: false, titleGroup: "size",
          name: L("חומוס", "Hummus", "Húmus"),
          desc: L("מוגש עם פיתה וחמוצים", "Served with pita & pickles", "Servido com pita e pickles"),
          groups: [
            {
              id: "size", base: true, type: "single", required: true, label: L("גודל", "Size", "Tamanho"), options: [
                { id: "large", price: 10, name: L("גדול", "Large", "Grande") },
                { id: "small", price: 7.5, name: L("קטן", "Small", "Pequeno") }
              ]
            },
            {
              id: "top", type: "multi", required: false, label: L("תוספות בחומוס", "Toppings", "Acompanhamentos"),
              emptyText: L("בלי תוספות", "Plain", "Simples"), options: [
                { id: "chickpeas", name: L("גרגירים", "Whole chickpeas", "Grão-de-bico") },
                { id: "wtahini", name: L("טחינה לבנה", "White tahini", "Tahini branco") },
                { id: "gtahini", name: L("טחינה ירוקה", "Green tahini", "Tahini verde") },
                { id: "garlemon", name: L("רוטב שום לימון", "Garlic-lemon sauce", "Molho de alho e limão") },
                { id: "mushroom", price: 1, name: L("פטריות ובצל", "Mushrooms & onion", "Cogumelos e cebola") },
                { id: "egg", price: 1, name: L("ביצה קשה", "Hard-boiled egg", "Ovo cozido") },
                { id: "parsley", name: L("פטרוזיליה", "Parsley", "Salsa") },
                { id: "confit", name: L("שום קונפי", "Garlic confit", "Alho confitado") },
                { id: "oil", name: L("שמן זית", "Olive oil", "Azeite") },
                { id: "zhug", name: L("סחוג ג'יראפיז", "Girafi's zhug", "Zhug do Girafi's") }
              ]
            }
          ]
        },
        {
          id: "borekas", price: 10, print: true, soldOut: false, titleGroup: "kind",
          name: L("בורקס", "Borekas", "Borekas"),
          desc: L("מוגש עם ביצה קשה, עגבנייה מגוררת, טחינה ירוקה וחמוצים", "Served with hard boiled egg, grated tomato, green tahini & pickles", "Servido com ovo cozido, tomate ralado, tahini verde e pickles"),
          groups: [
            {
              id: "kind", type: "single", required: true, label: L("איזה בורקס", "Which borekas", "Qual borekas"), options: [
                { id: "cheese", name: L("גבינה", "Cheese", "Queijo") },
                { id: "spinach", name: L("תרד", "Spinach", "Espinafres") },
                { id: "potato", name: L("תפוחי אדמה", "Potato", "Batata") }
              ]
            },
            {
              id: "with", type: "multi", required: false, label: L("מוגש עם", "Served with", "Servido com"),
              hint: L("הורידו מה שלא רוצים", "Untick what you don't want", "Desmarque o que não quer"),
              emptyText: L("בלי תוספות", "No sides", "Sem acompanhamentos"), options: [
                { id: "egg", on: true, name: L("ביצה קשה", "Hard boiled egg", "Ovo cozido") },
                { id: "tomato", on: true, name: L("עגבנייה מגוררת", "Grated tomato", "Tomate ralado") },
                { id: "gtahini", on: true, name: L("טחינה ירוקה", "Green tahini", "Tahini verde") },
                { id: "pickles", on: true, name: L("חמוצים", "Pickles", "Pickles") }
              ]
            }
          ]
        },
        simple("salad", 5, L("סלט קצוץ", "Chopped salad", "Salada picada"), none, { print: true })
      ]
    },
    {
      id: "dessert", title: L("קינוחים", "Desserts", "Sobremesas"), items: [
        simple("malabi", 3, L("מלבי", "Malabi", "Malabi")),
        simple("babkamini", 2, L("בבקה אישית", "Individual babka cake", "Babka individual"), none, {
          groups: [{ id: "flavor", type: "single", required: false, label: L("טעם", "Flavor", "Sabor"), options: BABKA_FLAVORS() }]
        }),
        simple("babka", 18, L("עוגת בבקה", "Babka cake", "Bolo babka"), L("עוגה שלמה", "Whole cake", "Bolo inteiro"), {
          titleGroup: "flavor",
          groups: [{ id: "flavor", type: "single", required: true, label: L("טעם", "Flavor", "Sabor"), options: BABKA_FLAVORS() }]
        })
      ]
    },
    {
      id: "hot", title: L("שתייה חמה", "Hot drinks", "Bebidas quentes"), items: [
        simple("espresso", 1, L("אספרסו", "Single espresso", "Café")),
        simple("double", 1.5, L("אספרסו כפול", "Double espresso", "Café duplo")),
        simple("latte", 2.5, L("קפה לאטה", "Caffe latte", "Caffe latte"), none, { groups: [MILK()] }),
        simple("icedlatte", 2.5, L("לאטה קר", "Iced latte", "Iced latte"), none, { groups: [MILK()] })
      ]
    },
    {
      id: "cold", title: L("שתייה קרה", "Cold drinks", "Bebidas frias"), items: [
        simple("water", 1, L("מים", "Water", "Água")),
        simple("pedras", 1.5, L("Pedras", "Pedras", "Pedras")),
        simple("superbock", 1.5, L("Super Bock", "Super Bock beer", "Super Bock"), L("בירה", "", "Cerveja")),
        simple("somersby", 2, L("Somersby", "Somersby apple cider", "Somersby"), L("סיידר תפוחים", "", "Sidra de maçã")),
        simple("compal", 2, L("Compal", "Compal", "Compal"), L("מיץ", "Juice", "Sumo")),
        simple("lemonade", 1, L("לימונדה טרייה", "Fresh lemonade", "Limonada fresca"))
      ]
    }
  ]
};

export async function loadMenu() {
  return (await getJSON("menu")) || defaultMenu;
}

const isStr = (x) => typeof x === "string";
const okPrice = (p) => p == null || (typeof p === "number" && Number.isFinite(p) && p >= 0 && p < 1000);

export function validateMenu(m) {
  if (!m || !Array.isArray(m.sections)) return "sections";
  if (JSON.stringify(m).length > 300000) return "too large";
  const ids = new Set();
  for (const s of m.sections) {
    if (!s || !isStr(s.id) || !s.title || !isStr(s.title.he) || !Array.isArray(s.items)) return "section";
    for (const it of s.items) {
      if (!it || !isStr(it.id) || !it.id || ids.has(it.id)) return "item id";
      ids.add(it.id);
      if (!it.name || !isStr(it.name.he) || !it.name.he.trim()) return "item name";
      if (!okPrice(it.price)) return "item price";
      if (!Array.isArray(it.groups)) return "groups";
      const gids = new Set();
      for (const g of it.groups) {
        if (!g || !isStr(g.id) || !g.id || gids.has(g.id) || !Array.isArray(g.options) || !g.label || !isStr(g.label.he)) return "group";
        gids.add(g.id);
        if (g.type !== "single" && g.type !== "multi") return "group type";
        const oids = new Set();
        for (const o of g.options) {
          if (!o || !isStr(o.id) || !o.id || oids.has(o.id) || !o.name || !isStr(o.name.he) || !okPrice(o.price)) return "option";
          oids.add(o.id);
        }
      }
    }
  }
  const pay = m.settings && m.settings.pay;
  if (pay && typeof pay !== "object") return "settings";
  return null;
}

export class OrderError extends Error {
  constructor(code, name) { super(code); this.code = code; this.itemName = name || ""; }
}

const pick = (o, lg) => (o && (o[lg] || o.he)) || "";

export function lineText(it, sel, lg) {
  let title = pick(it.name, lg);
  const details = [];
  for (const g of it.groups) {
    const chosen = (sel[g.id] || []).map((id) => pick(g.options.find((o) => o.id === id).name, lg));
    if (g.id === it.titleGroup) { if (chosen.length) title += " " + chosen[0]; }
    else if (chosen.length) details.push(chosen.join(", "));
    else if (g.emptyText && pick(g.emptyText, lg)) details.push(pick(g.emptyText, lg));
  }
  return { title, details: details.join(" · ") };
}

const round2 = (n) => Math.round(n * 100) / 100;

/** Checks one cart line against the live menu and returns the priced snapshot that gets stored. */
export function buildLine(menu, raw) {
  let it = null;
  for (const s of menu.sections) { const f = s.items.find((x) => x.id === raw?.itemId); if (f) it = f; }
  if (!it) throw new OrderError("unknown");
  if (it.soldOut) throw new OrderError("soldout", pick(it.name, "he"));
  const qty = Math.round(Number(raw.qty));
  if (!(qty >= 1 && qty <= 20)) throw new OrderError("invalid");
  const given = raw.sel && typeof raw.sel === "object" ? raw.sel : {};
  const sel = {};
  for (const gid of Object.keys(given)) if (!it.groups.some((g) => g.id === gid)) throw new OrderError("unknown");
  let unit = it.price || 0;
  for (const g of it.groups) {
    const chosen = Array.isArray(given[g.id]) ? given[g.id] : [];
    if (g.type === "single" && chosen.length > 1) throw new OrderError("invalid");
    for (const oid of chosen) {
      const o = g.options.find((x) => x.id === oid);
      if (!o) throw new OrderError("unknown");
      if (o.soldOut) throw new OrderError("soldout", pick(o.name, "he"));
      unit += o.price || 0;
    }
    if (g.required && !chosen.length) throw new OrderError("invalid");
    sel[g.id] = chosen;
  }
  unit = round2(unit);
  return {
    itemId: it.id, qty, sel, unit, total: round2(unit * qty), print: !!it.print,
    text: { he: lineText(it, sel, "he"), en: lineText(it, sel, "en"), pt: lineText(it, sel, "pt") }
  };
}
