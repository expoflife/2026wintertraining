/* ============================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   en = English, es = Español, zh = 简体中文
   ============================================================ */

/* ---------- ZOOM ---------- */
const ZOOM = {
  link: "https://zoom.us/j/86301399827",
  id: "863 0139 9827",
  password: "church"
};

/* ---------- SCHEDULE (all times are Pacific Time) ----------
   One line per meeting. While the list is empty the site says
   "The schedule will be posted here soon."

   date   "YYYY-MM-DD"
   start  24-hour time, e.g. "19:30" for 7:30 PM
   end    optional
   place  "zoom" or "hall"
   msg    optional message number, 1-12 (links to its questions)
   title  optional, for anything that isn't just a message
   langs  optional: only show this meeting to these languages.
          Leave it out and everyone sees it.

   Examples (remove the // to use one):
   // { date: "2026-12-28", start: "19:30", end: "21:30", msg: 1 },
   // { date: "2026-12-28", start: "18:30", end: "19:15", msg: 1, langs: ["es"],
   //   title: { en: "Study session", es: "Sesión de estudio", zh: "研读聚会" } },
*/
const PRAYER = { en: "Prayer meeting", es: "Reunión de oración", zh: "祷告聚会" };
const OPEN = { en: "Open meeting", es: "Reunión abierta", zh: "开放聚会" };
const FEAST = { en: "Love feast and open meeting", es: "Fiesta de amor y reunión abierta", zh: "爱筵与开放聚会" };

const SCHEDULE = [
  { date: "2026-12-22", start: "19:00", end: "19:30", place: "zoom", title: PRAYER },
  { date: "2026-12-22", start: "19:30", end: "21:30", place: "zoom", msg: 1 },

  { date: "2026-12-25", start: "10:00", end: "12:00", place: "hall", msg: 2 },
  { date: "2026-12-25", start: "13:00", end: "15:00", place: "hall", msg: 3 },

  { date: "2026-12-26", start: "10:00", end: "12:00", place: "hall", msg: 4 },
  { date: "2026-12-26", start: "13:00", end: "15:00", place: "hall", msg: 5 },

  { date: "2026-12-27", start: "10:00", end: "12:00", place: "hall", msg: 6, title: OPEN },
  { date: "2026-12-27", start: "13:00", end: "15:00", place: "hall", msg: 7 },

  { date: "2026-12-29", start: "19:00", end: "19:30", place: "zoom", title: PRAYER },
  { date: "2026-12-29", start: "19:30", end: "21:30", place: "zoom", msg: 8 },

  { date: "2027-01-01", start: "10:00", end: "12:00", place: "hall", msg: 9 },
  { date: "2027-01-01", start: "19:00", end: "21:00", place: "hall", msg: 10, title: FEAST },

  { date: "2027-01-02", start: "10:00", end: "12:00", place: "hall", msg: 11 },
  { date: "2027-01-02", start: "13:00", end: "15:00", place: "hall", msg: 12 },
];

/* ---------- STUDY QUESTIONS (PDFs) ----------
   1. Upload the PDF to the "pdfs" folder, named like this:
        m3-en.pdf   m3-es.pdf   m3-zh.pdf
   2. List its languages below, for example:
        3: ["en", "es", "zh"],
   A language you leave out shows "not posted yet".           */
const QUESTIONS = {
  1: ["en", "es", "zh"],
  2: ["en", "zh"],
  3: ["en", "es", "zh"],
  5: ["es", "zh"],
  6: ["en", "es", "zh"],
  7: ["en", "es", "zh"],
  8: ["en", "es", "zh"],
  9: ["en", "es", "zh"],
  10: ["en", "es", "zh"],
};
