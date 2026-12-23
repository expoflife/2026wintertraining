const TOTAL = 12;
const NAMES = { en: "English", es: "Español", zh: "简体中文" };
const HTML_LANG = { en: "en", es: "es", zh: "zh-Hans" };
const LOCALE = { en: "en-US", es: "es-US", zh: "zh-CN" };
const HAN = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

const T = {
  en: { training: "2026 Winter Training", subject: "The Believers (2)", schedule: "Schedule", questions: "All study questions",
    join: "Join on Zoom", zoomId: "Meeting ID", password: "Password", copy: "Copy", copied: "Copied",
    openPdf: "Open PDF", loading: "Loading…", failed: "The PDF could not be shown here. Use the button above.",
    pick: "Choose a message.", soon: "soon", today: "Today", zone: "All times are Pacific Time.",
    fullSchedule: "Full Schedule", home: "Home", navQuestions: "Study Questions", todays: "Today’s schedule", nextDay: "Next training day", finished: "The training has finished.",
    zoom: "On Zoom", hall: "Meeting Hall (In-Person)", hallNote: "Location is at the Meeting Hall (In-Person)",
    noSchedule: "The schedule will be posted here soon.", change: "Change language",
    missing: "The questions for this message are not posted in English yet. Read them in:",
    message: n => `Message ${n}`, copyright: "Study questions © 2026 Living Stream Ministry" },
  es: { training: "Entrenamiento de invierno 2026", subject: "Los creyentes (2)", schedule: "Horario", questions: "Todas las preguntas de estudio",
    join: "Entrar a Zoom", zoomId: "ID de reunión", password: "Contraseña", copy: "Copiar", copied: "Copiado",
    openPdf: "Abrir PDF", loading: "Cargando…", failed: "No se pudo mostrar el PDF aquí. Use el botón de arriba.",
    pick: "Elija un mensaje.", soon: "pronto", today: "Hoy", zone: "Todas las horas son del Pacífico.",
    fullSchedule: "Horario completo", home: "Inicio", navQuestions: "Preguntas de estudio", todays: "Horario de hoy", nextDay: "Próximo día de entrenamiento", finished: "El entrenamiento ha terminado.",
    zoom: "Por Zoom", hall: "Local de reunión (en persona)", hallNote: "La reunión es en el local de reunión (en persona)",
    noSchedule: "El horario se publicará aquí pronto.", change: "Cambiar idioma",
    missing: "Las preguntas de este mensaje aún no están en español. Puede leerlas en:",
    message: n => `Mensaje ${n}`, copyright: "Preguntas de estudio © 2026 Living Stream Ministry" },
  zh: { training: "2026冬季训练", subject: "信徒（二）", schedule: "时间表", questions: "全部研读问题",
    join: "进入 Zoom", zoomId: "会议号", password: "密码", copy: "复制", copied: "已复制",
    openPdf: "打开 PDF", loading: "加载中…", failed: "无法在此显示 PDF，请使用上方按钮。",
    pick: "请选择信息。", soon: "即将提供", today: "今天", zone: "所有时间均为太平洋时间。",
    fullSchedule: "完整时间表", home: "首页", navQuestions: "研读问题", todays: "今日时间表", nextDay: "下一个训练日", finished: "本次训练已结束。",
    zoom: "Zoom 线上", hall: "会所（现场聚会）", hallNote: "聚会地点：会所（现场聚会）",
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
const has = (n, l) => Boolean(QUESTIONS[n] && QUESTIONS[n].includes(l));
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

const meetings = () => SCHEDULE.filter(s => !s.langs || s.langs.includes(lang))
  .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));

function dayName(date) {
  let name = new Intl.DateTimeFormat(LOCALE[lang], { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" }).format(asDate(date));
  name = name.replace(/^Sunday/, "Lord’s Day").replace(/^domingo/i, "Día del Señor").replace("星期日", "主日");
  name = name[0].toUpperCase() + name.slice(1);
  return name;
}

/* One day's card. Message names link to their study questions. */
function dayCard(date, list, now, onHome) {
  const t = T[lang], isToday = date === now.date;
  const h = el("h3", {}, dayName(date));
  if (isToday && !onHome) h.append(el("span", { textContent: t.today }));
  const sessions = list.filter(x => x.date === date);
  const where = el("p", { className: "where" });
  [...new Set(sessions.filter(x => x.place).map(x => x.place))].forEach((p, i) => {
    if (i) where.append(" · ");
    where.append(p === "zoom"
      ? el("a", { href: ZOOM.link, target: "_blank", rel: "noopener noreferrer", textContent: t.zoom })
      : t[p]);
  });
  const ul = el("ul");
  for (const s of sessions) {
    const past = (date < now.date || (isToday && (s.end || s.start) < now.time));
    const what = el("div");
    if (s.title) what.append(el("strong", { textContent: s.title[lang] || s.title.en }));
    if (s.msg && posted(s.msg)) {
      const link = el("a", { href: onHome ? `#m${s.msg}` : `./?lang=${lang}#m${s.msg}`, textContent: t.message(s.msg) });
      if (onHome) link.onclick = e => { e.preventDefault(); history.replaceState(null, "", `#m${s.msg}`); openMessage(s.msg, true); };
      what.append(link);
    } else if (s.msg) what.append(el("span", { textContent: t.message(s.msg) }));
    const li = el("li", { className: past ? "past" : "" },
      el("time", { textContent: clock(date, s.start) + (s.end ? ` – ${clock(date, s.end)}` : "") }), what);
    ul.append(li);
  }
  return el("div", { className: "day" + (isToday ? " today" : "") }, h, where, ul);
}

/* schedule.html: every day */
function drawSchedule() {
  const box = $("#days");
  if (!box) return;
  const t = T[lang], list = meetings(), now = pacificNow();
  if (!list.length) { box.replaceChildren(el("p", { className: "empty", textContent: t.noSchedule })); return; }
  box.replaceChildren(el("p", { className: "zone", textContent: t.zone }),
    ...[...new Set(list.map(s => s.date))].map(d => dayCard(d, list, now, false)));
}

/* The message to open under "All study questions": the one on now or coming
   up next that day, or the day's last one once they are all over. */
function featured() {
  const now = pacificNow(), list = meetings(), next = list.find(s => s.date >= now.date);
  if (!next) return null;
  const day = list.filter(s => s.date === next.date && s.msg && posted(s.msg));
  const pick = day.find(s => s.date > now.date || (s.end || s.start) > now.time) || day[day.length - 1];
  return pick ? pick.msg : null;
}

/* home page: today, or the next training day if there is no meeting today */
let shownDate = null;
function drawToday() {
  const box = $("#today-box");
  if (!box) return;
  const t = T[lang], list = meetings(), now = pacificNow();
  shownDate = now.date;
  const next = list.find(s => s.date >= now.date);
  $("#today-title").textContent = !next || next.date === now.date ? t.todays : t.nextDay;
  /* Zoom details only when that day meets on Zoom; otherwise say it's in person */
  const places = next ? list.filter(s => s.date === next.date).map(s => s.place) : [];
  $("#zoom").hidden = !places.includes("zoom");
  $("#hall").hidden = !places.includes("hall");
  $("#hall-day").textContent = next ? dayName(next.date) : "";
  box.replaceChildren(next ? dayCard(next.date, list, now, true)
    : el("p", { className: "empty", textContent: list.length ? t.finished : t.noSchedule }));
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && lang && shownDate && shownDate !== pacificNow().date) { drawToday(); openMessage(featured() || current, false); }
});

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
/* Draws the PDF on the page itself, since many phones can't embed one.
   Empty margins are trimmed so the words come out as large as possible. */
let pdfjs = null;
async function showPdf(url, pages, label) {
  try {
    pdfjs = pdfjs || await import("./pdfjs/pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = "pdfjs/pdf.worker.min.mjs";
    const pdf = await pdfjs.getDocument({ url, cMapUrl: "pdfjs/cmaps/", cMapPacked: true, standardFontDataUrl: "pdfjs/standard_fonts/", isEvalSupported: false, disableFontFace: true }).promise;
    const out = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const small = page.getViewport({ scale: 1 });
      const probe = el("canvas", { width: Math.ceil(small.width), height: Math.ceil(small.height) });
      const pctx = probe.getContext("2d", { willReadFrequently: true });
      await page.render({ canvasContext: pctx, viewport: small }).promise;
      const { data, width: w, height: h } = pctx.getImageData(0, 0, probe.width, probe.height);
      const inked = new Set();
      let x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const k = (y * w + x) * 4;
        if (data[k] + data[k + 1] + data[k + 2] < 690) {
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; inked.add(y);
        }
      }
      if (x1 < 0) continue;
      x0 = Math.max(0, x0 - 8); y0 = Math.max(0, y0 - 10); x1 = Math.min(w, x1 + 9); y1 = Math.min(h, y1 + 11);
      const scale = (pages.clientWidth - 2) * Math.max(2, Math.ceil(devicePixelRatio || 1)) / (x1 - x0);
      const full = el("canvas", { width: Math.round((x1 - x0) * scale), height: Math.round((y1 - y0) * scale) });
      await page.render({ canvasContext: full.getContext("2d"), viewport: page.getViewport({ scale, offsetX: -x0 * scale, offsetY: -y0 * scale }) }).promise;
      /* close up any large blank band, such as the one above the copyright line */
      const bands = [];
      let from = y0, last = y0;
      for (let y = y0; y <= y1; y++) if (inked.has(y)) {
        if (y - last > 60) { bands.push([from, last + 12]); from = y - 12; }
        last = y;
      }
      bands.push([from, y1]);
      const px = bands.map(([p, q]) => [Math.round((p - y0) * scale), Math.round((q - p) * scale)]);
      const canvas = el("canvas", { width: full.width, height: px.reduce((s, b) => s + b[1], 0) });
      const cctx = canvas.getContext("2d");
      cctx.fillStyle = "#fff"; cctx.fillRect(0, 0, canvas.width, canvas.height);
      let top = 0;
      for (const [y, hh] of px) { cctx.drawImage(full, 0, y, full.width, hh, 0, top, full.width, hh); top += hh; }
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", label);
      out.push(el("a", { href: url, target: "_blank", rel: "noopener" }, canvas));
    }
    if (pages.isConnected) pages.replaceChildren(...out);
  } catch (e) {
    console.error(e);
    if (pages.isConnected) pages.replaceChildren(el("p", { className: "hint", textContent: T[lang].failed }));
  }
}
/* The PDF for one message, or a choice of other languages if this one isn't posted. */
function questionBox(n) {
  const box = el("div", { className: "wide" });
  const draw = readIn => {
    const t = T[lang], kids = [];
    if (!has(n, lang)) {
      const row = el("div", { className: "others" });
      for (const l of Object.keys(NAMES)) if (has(n, l))
        row.append(el("button", { type: "button", textContent: NAMES[l], lang: HTML_LANG[l], onclick: () => draw(l) }));
      kids.push(el("p", { textContent: t.missing }), row);
    }
    let start = () => {};
    if (has(n, readIn)) {
      const url = `pdfs/m${n}-${readIn}.pdf`;
      const pages = el("div", { className: "pages" }, el("p", { className: "hint", textContent: t.loading }));
      kids.push(el("a", { className: "open", href: url, target: "_blank", rel: "noopener", textContent: t.openPdf }), pages);
      start = () => showPdf(url, pages, `${t.message(n)}, PDF`);
    }
    box.replaceChildren(...kids);
    requestAnimationFrame(start);
  };
  draw(lang);
  return box;
}
function drawMessage() {
  $("#msg").replaceChildren(...(current ? [el("h3", { textContent: T[lang].message(current) }), questionBox(current)] : []));
}
function openMessage(n, scroll) {
  if (!$("#msg")) return;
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
  document.querySelectorAll("[data-page]").forEach(n => { n.href = `${n.dataset.page}?lang=${l}${n.dataset.hash || ""}`; });
  /* drop ?lang= from the address so a later language change sticks */
  if (location.search) history.replaceState(null, "", location.pathname + location.hash);
  drawSchedule();
  drawToday();
  openMessage(fromHash() || current || featured(), Boolean(fromHash()));
  if (location.hash === "#questions" && $("#questions")) $("#questions").scrollIntoView();
}
function showGate() {
  $("#site").hidden = true;
  $("#gate").hidden = false;
  scrollTo(0, 0);
}

document.querySelectorAll("#gate [data-lang]").forEach(b => { b.onclick = () => { setLang(b.dataset.lang); if (!location.hash) scrollTo(0, 0); }; });
$("#change").onclick = showGate;
if ($("#join")) {
  $("#join").href = ZOOM.link;
  $("#zid").textContent = ZOOM.id;
  $("#zpw").textContent = ZOOM.password;
}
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
