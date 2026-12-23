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

/* ---------- STUDY QUESTIONS ----------
   To add a message, copy a block, change the number, paste the
   questions. Each question goes in "quotes" with a comma after.
   A language you leave out shows "not posted yet".            */
const QUESTIONS = {
  1: {
    en: [
      "Explain how God’s history is the believers’ history based on the content of God’s eternal economy as a romance, wherein the single “bachelor” God becomes the incorporated “married” God.",
      "Explain how the believers are destined to be blessed through God’s foreknowing, choosing, and predestinating them in Christ in eternity past according to His good pleasure unto the divine sonship and glory.",
      "Explain how a believer’s responsibility is to finish the course God predetermined for him as a marked-out one, by carrying out the divine history in the human history according to the measure of God’s rule."
    ],
    es: [
      "Explique cómo la historia de Dios es la historia de los creyentes basándose en el contenido de la economía eterna de Dios, que es un romance en que el Dios singular y “soltero” llega a ser el Dios incorporado y “casado”.",
      "Explique cómo los creyentes están destinados a ser bendecidos mediante el hecho de que Dios los conoció de antemano, los escogió y los predestinó en Cristo en la eternidad pasada conforme a Su beneplácito para la filiación y gloria divinas.",
      "Explique cómo la responsabilidad de un creyente consiste en acabar la carrera que Dios predeterminó para él, por ser alguien quien fue marcado, al llevar a cabo la historia divina en la historia humana conforme a la medida de la regla de Dios."
    ],
    zh: [
      "请基于神永远经纶的内容作为一部罗曼史—在其中单个的“单身的”神成为合并之“已婚的”神—说明神的历史如何就是信徒的历史。",
      "请说明神如何借着在已过的永远里，照着祂的喜悦，在基督里预知、拣选、并预定了信徒，命定他们要得祝福，为使他们得着神圣的儿子名分和荣耀。",
      "请说明信徒的责任是要如何照着神尺度的度量，在属人的历史里执行神圣的历史，而完成神为他这标出之人所预定的路程。"
    ]
  },
  2: {
    en: [
      "What is the basic thought of the book of Romans?",
      "How is God progressively revealed throughout the book of Romans, and how is this related to the basic thought of the book of Romans?",
      "Explain the significance of God being revealed in Romans as the God in sanctification and how this relates to both the matter of our organic salvation and the basic thought of the book of Romans.",
      "Share something regarding the significance of Romans revealing God in the Body life and God in the church life.",
      "Give a brief testimony of your appreciation of being a vessel of mercy."
    ],
    zh: [
      "罗马书的基本思想是什么？",
      "在整卷罗马书中，神如何以进展的方式启示出来？这进展的启示如何与罗马书的基本思想有关？",
      "罗马书启示神是在圣别里的神，请说明其意义，并说明这如何与我们生机的救恩以及罗马书的基本思想相关？",
      "罗马书启示在身体生活里的神和在召会生活里的神，请就着其意义有一些分享。",
      "请简短见证你对自己是蒙怜悯的器皿的珍赏。"
    ]
  }
};
