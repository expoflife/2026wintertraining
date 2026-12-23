const TOTAL = 12;
const NAMES = { en: "English", es: "Español", zh: "简体中文" };
const HTML_LANG = { en: "en", es: "es", zh: "zh-Hans" };
const LOCALE = { en: "en-US", es: "es-US", zh: "zh-CN" };
const HAN = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

const T = {
  en: { training: "2026 Winter Training", subject: "The Believers (2)", schedule: "Schedule", questions: "Study questions",
    join: "Join on Zoom", zoomId: "Meeting ID", password: "Password", copy: "Copy", copied: "Copied",
    pick: "Choose a message.", soon: "soon", today: "Today", zone: "All times are Pacific Time.",
    zoom: "On Zoom", hall: "Meeting hall",
    noSchedule: "The schedule will be posted here soon.", change: "Change language",
    missing: "The questions for this message are not posted in English yet. Read them in:",
    message: n => `Message ${n}`, copyright: "Study questions © 2026 Living Stream Ministry" },
  es: { training: "Entrenamiento de invierno 2026", subject: "Los creyentes (2)", schedule: "Horario", questions: "Preguntas de estudio",
    join: "Entrar a Zoom", zoomId: "ID de reunión", password: "Contraseña", copy: "Copiar", copied: "Copiado",
    pick: "Elija un mensaje.", soon: "pronto", today: "Hoy", zone: "Todas las horas son del Pacífico.",
    zoom: "Por Zoom", hall: "Local de reunión",
    noSchedule: "El horario se publicará aquí pronto.", change: "Cambiar idioma",
    missing: "Las preguntas de este mensaje aún no están en español. Puede leerlas en:",
    message: n => `Mensaje ${n}`, copyright: "Preguntas de estudio © 2026 Living Stream Ministry" },
  zh: { training: "2026冬季训练", subject: "信徒（二）", schedule: "时间表", questions: "研读问题",
    join: "进入 Zoom", zoomId: "会议号", password: "密码", copy: "复制", copied: "已复制",
    pick: "请选择信息。", soon: "即将提供", today: "今天", zone: "所有时间均为太平洋时间。",
    zoom: "Zoom 线上", hall: "会所",
    noSchedule: "时间表即将在此公布。", change: "更改语言",
    missing: "本篇的中文研读问题尚未提供，可先阅读：",
    message: n => `第${HAN[n]}篇信息`, copyright: "研读问题 © 2026 Living Stream Ministry" }
};

const $ = s => document.querySelector(s);
const store = {
  get() { try { return localStorage.getItem("wt26-lang"); } catch { return null; } },
  set(v) { try { localStorage.setItem("wt26-lang", v); } catch {} }
};
function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}

let lang = null;
let current = null;
const has = (n, l) => Boolean(QUESTIONS[n] && QUESTIONS[n][l] && QUESTIONS[n][l].length);
const posted = n => Object.keys(NAMES).some(l => has(n, l));

/* ---- schedule ---- */
const pacificNow = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
};
const asDate = (d, t = "12:00") => new Date(`${d}T${t}:00Z`);
const clock = (d, t) => new Intl.DateTimeFormat(LOCALE[lang], { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "UTC" }).format(asDate(d, t));

function drawSchedule() {
  const t = T[lang], box = $("#days");
  const list = SCHEDULE.filter(s => !s.langs || s.langs.includes(lang))
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  if (!list.length) { box.replaceChildren(el("p", { className: "empty", textContent: t.noSchedule })); return; }
  const now = pacificNow();
  const out = [el("p", { className: "zone", textContent: t.zone })];
  for (const date of [...new Set(list.map(s => s.date))]) {
    const isToday = date === now.date;
    let name = new Intl.DateTimeFormat(LOCALE[lang], { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" }).format(asDate(date));
    name = name[0].toUpperCase() + name.slice(1);
    const h = el("h3", {}, name);
    if (isToday) h.append(el("span", { textContent: t.today }));
    const places = [...new Set(list.filter(x => x.date === date && x.place).map(x => x.place))];
    const where = el("p", { className: "where" });
    places.forEach((p, i) => {
      if (i) where.append(" · ");
      where.append(p === "zoom"
        ? el("a", { href: ZOOM.link, target: "_blank", rel: "noopener noreferrer", textContent: t.zoom })
        : t[p]);
    });
    const ul = el("ul");
    for (const s of list.filter(x => x.date === date)) {
      const past = date < now.date || (isToday && (s.end || s.start) < now.time);
      const what = el("div");
      if (s.title) what.append(el("strong", { textContent: s.title[lang] || s.title.en }));
      if (s.msg) what.append(posted(s.msg)
        ? el("a", { href: `#m${s.msg}`, textContent: t.message(s.msg) })
        : el("span", { textContent: t.message(s.msg) }));
      ul.append(el("li", { className: past ? "past" : "" },
        el("time", { textContent: clock(date, s.start) + (s.end ? ` – ${clock(date, s.end)}` : "") }), what));
    }
    out.push(el("div", { className: "day" + (isToday ? " today" : "") }, h, where, ul));
  }
  box.replaceChildren(...out);
}

/* ---- questions ---- */
function drawGrid() {
  const t = T[lang];
  $("#grid").replaceChildren(...Array.from({ length: TOTAL }, (_, i) => {
    const n = i + 1, b = el("button", { type: "button" }, String(n));
    b.setAttribute("aria-label", t.message(n) + (posted(n) ? "" : `, ${t.soon}`));
    if (posted(n)) {
      b.setAttribute("aria-pressed", String(n === current));
      b.onclick = () => { history.replaceState(null, "", `#m${n}`); openMessage(n, true); };
    } else {
      b.disabled = true;
      b.append(el("small", { textContent: t.soon }));
    }
    return b;
  }));
}
function drawMessage(readIn = lang) {
  const t = T[lang], box = $("#msg");
  if (!current) { box.replaceChildren(); return; }
  const kids = [el("h3", { textContent: t.message(current) })];
  if (!has(current, lang)) {
    const row = el("div", { className: "others" });
    for (const l of Object.keys(NAMES)) if (has(current, l))
      row.append(el("button", { type: "button", textContent: NAMES[l], lang: HTML_LANG[l], onclick: () => drawMessage(l) }));
    kids.push(el("p", { textContent: t.missing }), row);
  }
  if (has(current, readIn)) {
    const ol = el("ol", { lang: HTML_LANG[readIn] });
    QUESTIONS[current][readIn].forEach((q, i) =>
      ol.append(el("li", {}, el("b", { textContent: readIn === "zh" ? HAN[i + 1] : i + 1 }), el("span", { textContent: q }))));
    kids.push(ol);
  }
  box.replaceChildren(...kids);
}
function openMessage(n, scroll) {
  current = n;
  drawGrid();
  drawMessage();
  if (scroll) { $("#msg").focus({ preventScroll: true }); $("#msg").scrollIntoView(); }
}
function fromHash() {
  const m = location.hash.match(/^#m(\d+)$/);
  return m && posted(+m[1]) ? +m[1] : null;
}

/* ---- language ---- */
function setLang(l) {
  lang = l;
  store.set(l);
  const t = T[l];
  document.documentElement.lang = HTML_LANG[l];
  document.title = `${t.training}: ${t.subject}`;
  document.querySelectorAll("[data-t]").forEach(n => { n.textContent = t[n.dataset.t]; });
  document.querySelectorAll(".copy").forEach(b => {
    b.textContent = t.copy;
    b.setAttribute("aria-label", `${t.copy}: ${b.dataset.copy === "id" ? t.zoomId : t.password}`);
  });
  $("#change").textContent = NAMES[l];
  $("#change").setAttribute("aria-label", `${NAMES[l]}. ${t.change}`);
  $("#gate").hidden = true;
  $("#site").hidden = false;
  drawSchedule();
  openMessage(fromHash() || current, Boolean(fromHash()));
}
function showGate() {
  $("#site").hidden = true;
  $("#gate").hidden = false;
  scrollTo(0, 0);
}

document.querySelectorAll("#gate [data-lang]").forEach(b => { b.onclick = () => { setLang(b.dataset.lang); if (!fromHash()) scrollTo(0, 0); }; });
$("#change").onclick = showGate;
$("#join").href = ZOOM.link;
$("#zid").textContent = ZOOM.id;
$("#zpw").textContent = ZOOM.password;
document.querySelectorAll(".copy").forEach(b => {
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy === "id" ? ZOOM.id.replace(/\s/g, "") : ZOOM.password);
      b.textContent = T[lang].copied;
      setTimeout(() => { b.textContent = T[lang].copy; }, 1800);
    } catch {}
  };
});
addEventListener("hashchange", () => { const n = fromHash(); if (n && lang) openMessage(n, true); });

/* a link ending in ?lang=es opens straight in that language */
const asked = new URLSearchParams(location.search).get("lang");
const start = NAMES[asked] ? asked : store.get();
if (NAMES[start]) setLang(start); else showGate();
