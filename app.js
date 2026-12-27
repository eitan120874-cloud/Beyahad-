"use strict";
/* ============================================================
   ביחד — אפליקציית זוגות לשני טלפונים
   אתר סטטי (GitHub Pages) + Supabase כמסד נתונים משותף.
   ============================================================ */

/* ---------- מאגר שאלות יומיות (מקורי) ---------- */
const DAILY_QUESTIONS = [
  "מה הרגע הקטן מהיום שהיית רוצה לשמור לנצח?",
  "איזה דבר קטן אני עושה שגורם לך להרגיש הכי אהוב/ה?",
  "אם היינו יכולים לטוס מחר לכל מקום בעולם, לאן היית בוחר/ת?",
  "מה החלום הכי גדול שלך לשנה הקרובה?",
  "איזה זיכרון שלנו גורם לך לחייך כל פעם מחדש?",
  "מה הדבר שהכי מרגיע אותך אחרי יום קשה?",
  "אם היינו פותחים עסק ביחד, מה הוא היה?",
  "איזו תכונה שלי היית רוצה לאמץ לעצמך?",
  "מה השיר שמזכיר לך אותנו?",
  "איך נראה בעיניך ערב מושלם ביחד?",
  "מה הדבר הכי מצחיק שקרה לנו?",
  "איזה מקום בארץ עוד לא היינו בו ובא לך שניסע אליו?",
  "מה אתה/את הכי מעריך/ה בזוגיות שלנו?",
  "אם היית יכול/ה לחזור ליום אחד בעבר שלנו, לאיזה יום?",
  "מה המאכל שהיית רוצה שנלמד להכין ביחד?",
  "איזה פחד קטן היית רוצה שנתגבר עליו ביחד?",
  "מה הדבר הראשון ששמת לב אליו בי?",
  "איך אתה/את מדמיין/ת אותנו בעוד עשר שנים?",
  "מה המחמאה שהכי היית רוצה לשמוע ממני?",
  "איזו מסורת קטנה היית רוצה שנתחיל לעשות ביחד?",
  "מה הדבר שהכי קשה לך להגיד בקול?",
  "אם היינו דמויות בסרט, איזה סוג סרט זה היה?",
  "מה הרגע שבו הרגשת הכי קרוב/ה אליי?",
  "איזו מתנה קטנה ומפתיעה הייתה משמחת אותך עכשיו?",
  "מה אתה/את לומד/ת על עצמך דרך הזוגיות שלנו?",
  "איזה הרגל שלי הכי חמוד בעיניך?",
  "מה היית רוצה שנעשה יותר ביחד?",
  "אם היה לנו יום חופש פתאומי מחר, מה היינו עושים?",
  "מה הדבר הכי טוב שקרה לך השבוע?",
  "איזו שאלה תמיד רצית לשאול אותי ולא העזת?",
  "מה הבית האידיאלי בעיניך?",
  "איזה רגע מהילדות שלך היית רוצה שאחווה איתך?",
  "מה הדבר שגורם לך להרגיש הכי בטוח/ה?",
  "אם היינו זוכים בסכום גדול, מה הדבר הראשון שהיינו עושים?",
  "איזו תכונה בעצמך אתה/את הכי גאה בה?",
  "מה הצחוק הכי גדול שצחקת בגללי?",
  "איזה ספר, סרט או סדרה היית רוצה שנחווה ביחד?",
  "מה הדבר הקטן שיכול להפוך לך יום רע ליום טוב?",
  "איך אתה/את אוהב/ת שמנחמים אותך?",
  "מה ההישג המשותף שלנו שאתה/את הכי גאה בו?",
  "אם היינו יכולים לגור שנה במדינה אחרת, איזו?",
  "מה הדבר שהכי מפתיע אותך בי עד היום?",
  "איזו מילה מתארת הכי טוב את הזוגיות שלנו?",
  "מה היית רוצה שאדע עליך ולא סיפרת לי עדיין?",
  "איזה בוקר מושלם בעיניך?",
  "מה הדבר הכי רומנטי שמישהו עשה בשבילך?",
  "אם היית יכול/ה לשנות דבר אחד בעולם, מה זה היה?",
  "איזו חוויה היית רוצה שנעבור ביחד השנה?",
  "מה הדבר שמחבר בינינו הכי חזק?",
  "איך אתה/את רואה את עצמך כהורה בעתיד, אם בכלל?",
  "מה הזיכרון הכי מוקדם שלך ממני?",
  "איזה מקום מרגיש לך הכי 'בית'?",
  "מה הדבר שהיית רוצה שנפסיק לדחות ופשוט נעשה?",
  "איזו עצה היית נותן/ת לנו של תחילת הקשר?",
  "מה גורם לך להרגיש הכי מובן/ת על ידי?",
  "אם היינו יכולים לעצור את הזמן לשעה, מה היינו עושים בה?",
  "מה החלום הכי מוזר שחלמת לאחרונה?",
  "איזה דבר קטן בי אתה/את מקווה שלעולם לא ישתנה?",
  "מה היית רוצה שנחגוג ביחד בקרוב?",
  "איך נראה בעיניך 'אנחנו' במיטבנו?"
];

/* ---------- מאגרי משחקים (מקורי) ---------- */
const THIS_OR_THAT = [
  ["ים", "הרים"], ["קפה", "תה"], ["סרט בבית", "קולנוע"],
  ["בוקר מוקדם", "לילה מאוחר"], ["פיצה", "המבורגר"],
  ["טיול בטבע", "יום בעיר"], ["מתוק", "מלוח"],
  ["קיץ", "חורף"], ["ספר", "סדרה"], ["כלב", "חתול"],
  ["חופשה בחו\"ל", "חופשה בארץ"], ["לרקוד", "לשיר"],
  ["שוקולד", "וניל"], ["אופניים", "הליכה ברגל"],
  ["מסיבה גדולה", "ערב אינטימי"], ["זריחה", "שקיעה"],
  ["בישול בבית", "מסעדה"], ["ים תיכון", "כנרת"],
  ["צילום תמונות", "לחיות את הרגע"], ["הפתעה", "לתכנן מראש"]
];

const KNOW_ME = [
  "מה המאכל האהוב עליי?",
  "מה הדבר הראשון שאני עושה בבוקר?",
  "איזה סרט אני יכול/ה לראות שוב ושוב?",
  "מה הפחד הכי גדול שלי?",
  "איך אני אוהב/ת את הקפה שלי?",
  "מה החופשה החלומית שלי?",
  "איזה שיר תמיד מרים לי את מצב הרוח?",
  "מה הדבר שהכי מעצבן אותי?",
  "איזו עונה אני הכי אוהב/ת?",
  "מה המתנה המושלמת בשבילי?",
  "איזה מקום בארץ הכי אהוב עליי?",
  "מה ההרגל הכי מוזר שלי?",
  "איזו חיה הייתי רוצה לגדל?",
  "מה הדבר הראשון שהייתי קונה אם הייתי זוכה בלוטו?",
  "איך נראה היום המושלם שלי?"
];

const NEVER_HAVE_I = [
  "אף פעם לא נרדמתי באמצע סרט",
  "אף פעם לא שרתי במקלחת בקול רם",
  "אף פעם לא אכלתי פיצה לארוחת בוקר",
  "אף פעם לא שכחתי יום הולדת של מישהו קרוב",
  "אף פעם לא רקדתי לבד מול המראה",
  "אף פעם לא ביקשתי סליחה מהחפץ שנתקלתי בו",
  "אף פעם לא צפיתי בסדרה שלמה ביום אחד",
  "אף פעם לא שלחתי הודעה לאדם הלא נכון",
  "אף פעם לא ניסיתי לבשל משהו והרסתי אותו לגמרי",
  "אף פעם לא בכיתי מסרט",
  "אף פעם לא דיברתי עם חיית מחמד כאילו היא מבינה הכול",
  "אף פעם לא איחרתי לדייט",
  "אף פעם לא אכלתי חטיף שהתכוונתי לחלוק, לבד",
  "אף פעם לא עשיתי כאילו אני בטלפון כדי להימנע ממישהו",
  "אף פעם לא נשארתי ער/ה כל הלילה"
];

const TRUTH_OR_DARE = [
  { truth: "מה הדבר הכי מביך שקרה לך בדייט?", dare: "תעשה/י חיקוי של בן/בת הזוג למשך דקה" },
  { truth: "מה המחשבה הראשונה שעברה לך בראש כשראית אותי?", dare: "תשיר/י את הפזמון של השיר האהוב עליך" },
  { truth: "איזה סוד קטן עוד לא סיפרת לי?", dare: "תעשה/י עיסוי כתפיים של שתי דקות" },
  { truth: "מה ההרגל שלי שהכי מצחיק אותך?", dare: "תרקוד/י בלי מוזיקה במשך דקה" },
  { truth: "מתי הרגשת הכי גאה בי?", dare: "תכין/י לבן/בת הזוג משקה בדיוק כמו שהוא/היא אוהב/ת" },
  { truth: "מה החלום הכי מוזר שחלמת עליי?", dare: "תדבר/י במבטא מצחיק עד סוף המשחק" },
  { truth: "איזה רגע שלנו היית רוצה לחוות שוב?", dare: "תצייר/י דיוקן של בן/בת הזוג בעיניים עצומות" },
  { truth: "מה הדבר שהכי היית רוצה שנעשה ביחד ולא עשינו?", dare: "תגיד/י שלוש מחמאות ברצף בלי לצחוק" },
  { truth: "איזו תכונה שלי הכי מושכת בעיניך?", dare: "תעשה/י עשר שכיבות סמיכה עכשיו" },
  { truth: "מה הפנטזיה הכי תמימה שלך לחופשה שלנו?", dare: "תחליף/י את תמונת הפרופיל שלך לסלפי מצחיק עד מחר" }
];

const MOODS = ["😊 שמח/ה", "🥰 מאוהב/ת", "😌 רגוע/ה", "😴 עייף/ה", "🤔 חושב/ת", "😢 עצוב/ה", "🔥 אנרגטי/ת", "🤗 צריך/ה חיבוק"];
const DRAW_COLORS = ["#c9184a", "#e75480", "#ff8fab", "#4ecdc4", "#4361ee", "#ffb26b", "#2d6a4f", "#222222"];

/* ---------- מצב וכלים ---------- */
const $ = (id) => document.getElementById(id);
const cfg = window.BEYAHAD_CONFIG || {};
const configReady = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("YOUR-PROJECT")
  && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("YOUR-ANON");
const sb = configReady ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

let me = null;        // { memberId, coupleId, code, name, token }
let data = null;      // כל נתוני הזוג מהשרת
let currentGame = null;
let lastHeartCount = null;

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.add("hidden"), 3200);
}

/* תאריך היום בישראל (YYYY-MM-DD) */
function israelToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(new Date());
}
function dayNumber(dateStr) {
  return Math.floor(Date.parse(dateStr + "T12:00:00Z") / 86400000);
}
function dailyIndex(dateStr) {
  return ((dayNumber(dateStr) % DAILY_QUESTIONS.length) + DAILY_QUESTIONS.length) % DAILY_QUESTIONS.length;
}
function fmtDate(dateStr) {
  const [y, m, d] = dateStr.split("-");
  return `${d}.${m}.${y}`;
}
function fmtTime(iso) {
  return new Intl.DateTimeFormat("he-IL", {
    timeZone: "Asia/Jerusalem", day: "2-digit", month: "2-digit",
    hour: "2-digit", minute: "2-digit"
  }).format(new Date(iso));
}
function randomCode() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
function randomToken() {
  return Array.from(crypto.getRandomValues(new Uint8Array(24)))
    .map((b) => b.toString(16).padStart(2, "0")).join("");
}

function saveIdentity() {
  localStorage.setItem("beyahad-identity", JSON.stringify(me));
}
function loadIdentity() {
  try { return JSON.parse(localStorage.getItem("beyahad-identity")); }
  catch { return null; }
}

function partner() {
  if (!data) return null;
  return data.members.find((m) => m.id !== me.memberId) || null;
}
function myMember() {
  if (!data) return null;
  return data.members.find((m) => m.id === me.memberId) || null;
}

/* ---------- כניסה: יצירת זוג / הצטרפות ---------- */
function authError(msg) {
  const el = $("auth-error");
  el.textContent = msg;
  el.classList.remove("hidden");
}

async function createCouple() {
  const name = $("auth-name").value.trim();
  if (!name) return authError("קודם כתבו את השם שלכם למעלה.");
  $("btn-create").disabled = true;
  try {
    let couple = null;
    for (let attempt = 0; attempt < 5 && !couple; attempt++) {
      const code = randomCode();
      const { data: rows, error } = await sb.from("couples")
        .insert({ code }).select().single();
      if (!error) couple = rows;
      else if (error.code !== "23505") throw error; // 23505 = קוד תפוס, מנסים שוב
    }
    if (!couple) throw new Error("לא הצלחנו ליצור קוד, נסו שוב.");
    const token = randomToken();
    const { data: member, error } = await sb.from("members")
      .insert({ couple_id: couple.id, name, token }).select().single();
    if (error) throw error;
    me = { memberId: member.id, coupleId: couple.id, code: couple.code, name, token };
    saveIdentity();
    await enterApp();
    toast("הזוג נוצר! שלחו את קוד הצימוד לבן/בת הזוג 💌");
  } catch (e) {
    authError("משהו השתבש: " + (e.message || e));
  } finally {
    $("btn-create").disabled = false;
  }
}

async function joinCouple() {
  const name = $("auth-name").value.trim();
  const code = $("auth-code").value.trim().toUpperCase();
  if (!name) return authError("קודם כתבו את השם שלכם למעלה.");
  if (!code) return authError("הזינו את קוד הצימוד שקיבלתם.");
  $("btn-join").disabled = true;
  try {
    const { data: couple, error } = await sb.from("couples")
      .select().eq("code", code).maybeSingle();
    if (error) throw error;
    if (!couple) return authError("לא נמצא זוג עם הקוד הזה. בדקו את הקוד ונסו שוב.");
    const { data: members, error: mErr } = await sb.from("members")
      .select().eq("couple_id", couple.id);
    if (mErr) throw mErr;
    if (members.length >= 2) return authError("הזוג הזה כבר מלא (שני בני זוג מחוברים).");
    const token = randomToken();
    const { data: member, error: iErr } = await sb.from("members")
      .insert({ couple_id: couple.id, name, token }).select().single();
    if (iErr) throw iErr;
    me = { memberId: member.id, coupleId: couple.id, code: couple.code, name, token };
    saveIdentity();
    await enterApp();
    toast("הצטרפתם! עכשיו אתם מחוברים ❤️");
  } catch (e) {
    authError("משהו השתבש: " + (e.message || e));
  } finally {
    $("btn-join").disabled = false;
  }
}

/* ---------- טעינת נתונים וסנכרון ---------- */
async function fetchData() {
  const cid = me.coupleId;
  const [couple, members, answers, hearts, notes, diary, picks] = await Promise.all([
    sb.from("couples").select().eq("id", cid).single(),
    sb.from("members").select().eq("couple_id", cid).order("created_at"),
    sb.from("daily_answers").select().eq("couple_id", cid).order("day", { ascending: false }).limit(120),
    sb.from("hearts").select().eq("couple_id", cid).order("created_at", { ascending: false }).limit(200),
    sb.from("notes").select().eq("couple_id", cid).order("created_at", { ascending: false }).limit(100),
    sb.from("diary_entries").select().eq("couple_id", cid).order("entry_date", { ascending: false }).order("created_at", { ascending: false }),
    sb.from("game_picks").select().eq("couple_id", cid)
  ]);
  for (const r of [couple, members, answers, hearts, notes, diary, picks]) {
    if (r.error) throw r.error;
  }
  data = {
    couple: couple.data,
    members: members.data,
    answers: answers.data,
    hearts: hearts.data,
    notes: notes.data,
    diary: diary.data,
    picks: picks.data
  };
}

async function refresh() {
  try {
    await fetchData();
    renderAll();
  } catch (e) {
    console.warn("refresh failed", e);
  }
}

function renderAll() {
  renderHeader();
  renderHome();
  renderNotes();
  renderDiary();
  if (currentGame) renderGame();
  checkNewHearts();
}

function renderHeader() {
  const p = partner();
  $("topbar-names").textContent = p ? `${me.name} ❤️ ${p.name}` : me.name;
}

function checkNewHearts() {
  const incoming = data.hearts.filter((h) => h.from_member !== me.memberId).length;
  if (lastHeartCount !== null && incoming > lastHeartCount) {
    const p = partner();
    toast(`${p ? p.name : "בן/בת הזוג"} חשב/ה עליך ❤️`);
    rainHearts();
  }
  lastHeartCount = incoming;
}

function rainHearts() {
  const layer = $("hearts-layer");
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.className = "floating-heart";
    s.textContent = ["❤️", "💗", "💖", "💕"][i % 4];
    s.style.right = Math.random() * 95 + "vw";
    s.style.fontSize = 20 + Math.random() * 26 + "px";
    s.style.animationDelay = Math.random() * 0.9 + "s";
    layer.appendChild(s);
    setTimeout(() => s.remove(), 3800);
  }
}

/* ---------- מסך בית ---------- */
function renderHome() {
  const p = partner();
  $("waiting-card").classList.toggle("hidden", !!p);
  if (!p) $("pair-code").textContent = me.code;

  // מונה ימים
  const start = data.couple.start_date;
  if (start) {
    const days = dayNumber(israelToday()) - dayNumber(start) + 1;
    $("days-number").textContent = days > 0 ? days.toLocaleString("he-IL") : "—";
    if (document.activeElement !== $("start-date")) $("start-date").value = start;
  } else {
    $("days-number").textContent = "—";
  }

  renderDaily();
  renderMoods();
  renderHeartStatus();
}

function streakDays() {
  const byDay = {};
  for (const a of data.answers) {
    if ((a.kind || "daily") !== "daily") continue;
    byDay[a.day] = byDay[a.day] || new Set();
    byDay[a.day].add(a.member_id);
  }
  const both = (d) => byDay[d] && byDay[d].size >= 2;
  let cursor = dayNumber(israelToday());
  if (!both(israelToday())) cursor -= 1; // הרצף לא נשבר עד סוף היום
  let streak = 0;
  while (true) {
    const d = new Date(cursor * 86400000).toISOString().slice(0, 10);
    if (!both(d)) break;
    streak++;
    cursor--;
  }
  return streak;
}

function renderDaily() {
  const today = israelToday();
  const idx = dailyIndex(today);
  $("daily-question").textContent = DAILY_QUESTIONS[idx];

  const streak = streakDays();
  const streakEl = $("streak");
  streakEl.classList.toggle("hidden", streak === 0);
  streakEl.textContent = `🔥 רצף של ${streak} ימים`;

  const todays = data.answers.filter((a) => a.day === today && (a.kind || "daily") === "daily");
  const mine = todays.find((a) => a.member_id === me.memberId);
  const theirs = todays.find((a) => a.member_id !== me.memberId);
  const p = partner();

  $("daily-form").classList.toggle("hidden", !!mine);
  const status = $("daily-status");
  const reveal = $("daily-reveal");

  if (mine && theirs) {
    status.classList.add("hidden");
    reveal.classList.remove("hidden");
    reveal.innerHTML =
      `<div class="answer-box"><div class="who">${esc(me.name)} (אני)</div>${esc(mine.answer)}</div>` +
      `<div class="answer-box"><div class="who">${esc(p ? p.name : "בן/בת הזוג")}</div>${esc(theirs.answer)}</div>`;
  } else if (mine) {
    reveal.classList.add("hidden");
    status.classList.remove("hidden");
    status.innerHTML = `<p class="waiting-note">התשובה שלך נשמרה 🔒<br>` +
      (p ? `מחכים ש${esc(p.name)} יענה/תענה, ואז שתי התשובות ייחשפו.` : "כשבן/בת הזוג יצטרפו ויענו, התשובות ייחשפו.") + `</p>`;
  } else {
    status.classList.toggle("hidden", !theirs);
    reveal.classList.add("hidden");
    if (theirs && p) {
      status.innerHTML = `<p class="waiting-note">${esc(p.name)} כבר ענה/ענתה היום 👀 עכשיו תורך.</p>`;
    }
  }
}

async function sendDaily() {
  const answer = $("daily-answer").value.trim();
  if (!answer) return toast("כתבו תשובה קודם 🙂");
  $("btn-daily-send").disabled = true;
  try {
    const today = israelToday();
    const { error } = await sb.from("daily_answers").insert({
      couple_id: me.coupleId, member_id: me.memberId,
      day: today, question_idx: dailyIndex(today), answer
    });
    if (error) throw error;
    $("daily-answer").value = "";
    await refresh();
  } catch (e) {
    toast("לא הצלחנו לשמור: " + (e.message || e));
  } finally {
    $("btn-daily-send").disabled = false;
  }
}

function renderMoods() {
  const mine = myMember();
  const row = $("mood-row");
  row.innerHTML = "";
  for (const mood of MOODS) {
    const b = document.createElement("button");
    b.className = "mood-chip" + (mine && mine.mood === mood ? " selected" : "");
    b.textContent = mood;
    b.onclick = () => setMood(mood);
    row.appendChild(b);
  }
  const p = partner();
  const lines = [];
  if (mine && mine.mood) lines.push(`אני: <b>${esc(mine.mood)}</b>`);
  if (p) lines.push(p.mood ? `${esc(p.name)}: <b>${esc(p.mood)}</b>` : `${esc(p.name)} עוד לא בחר/ה מצב רוח היום`);
  $("mood-status").innerHTML = lines.join("<br>");
}

async function setMood(mood) {
  const { error } = await sb.from("members").update({ mood }).eq("id", me.memberId);
  if (error) return toast("לא הצלחנו לשמור: " + error.message);
  await refresh();
}

function renderHeartStatus() {
  const sent = data.hearts.filter((h) => h.from_member === me.memberId);
  const received = data.hearts.filter((h) => h.from_member !== me.memberId);
  const p = partner();
  let txt = `שלחת ${sent.length} לבבות`;
  if (p) txt += ` · קיבלת ${received.length} מ${p.name}`;
  if (received.length) txt += `<br>האחרון: ${fmtTime(received[0].created_at)}`;
  $("heart-status").innerHTML = txt;
}

async function sendHeart() {
  rainHearts();
  const { error } = await sb.from("hearts").insert({
    couple_id: me.coupleId, from_member: me.memberId
  });
  if (error) return toast("לא הצלחנו לשלוח: " + error.message);
  toast("הלב נשלח ❤️");
  await refresh();
}

async function setStartDate() {
  const value = $("start-date").value;
  if (!value) return;
  const { error } = await sb.from("couples")
    .update({ start_date: value }).eq("id", me.coupleId);
  if (error) return toast("לא הצלחנו לשמור: " + error.message);
  await refresh();
}

/* ---------- חבילת נועז 18+ (מקורי, ישיר וחם, לזוג בוגר בהסכמה) ---------- */
const SPICY_DAILY = [
  "מה הדבר הראשון שהיית עושה לי אם היינו עכשיו לבד בבית?",
  "איפה בגוף שלי הכי בא לך לגעת עכשיו?",
  "מה הכי מדליק אותך: נשיקות בצוואר, לחישות באוזן או ידיים נודדות?",
  "איזה בגד שלי הכי בא לך להוריד ממני לאט?",
  "מה הפנטזיה הכי חמה שלך עלינו שעוד לא ניסינו?",
  "מתי בפעם האחרונה חשקת בי באמצע היום?",
  "מה היית רוצה שאעשה לך הלילה, בלי להתבייש?",
  "איזה מגע שלי גורם לך לרצות עוד?",
  "מה המילה הכי מלוכלכת שהיית רוצה לשמוע ממני באוזן?",
  "איפה הכי בא לך שאנשק אותך, ולא בעדינות?",
  "מה הדבר הכי נועז שעשינו שהיית רוצה לחזור עליו הלילה?",
  "איך אתה/את הכי אוהב/ת שאני מתחיל/ה איתך?",
  "מה היית עושה אם הייתי נכנס/ת עכשיו לחדר בלי חולצה?",
  "איזה חלק בגוף שלי הכי קשה לך לא לגעת בו?",
  "מה הקצב שהכי מדליק אותך: מתגרה ואיטי או ישר לעניין?",
  "איזו הודעה חמה היית שולח/ת לי עכשיו אם לא היינו באותו חדר?",
  "מה היית רוצה לנסות איתי במקלחת?",
  "איזה רגע שלנו במיטה לא יוצא לך מהראש?",
  "מה הדבר שאני עושה עם הידיים שהכי עושה לך את זה?",
  "אם הלילה היה בלי גבולות, מה היינו עושים?"
];
const SPICY_THIS_OR_THAT = [
  ["נשיקות בצוואר", "ידיים מתחת לחולצה"], ["להתפשט לאט", "להתפשט מהר"],
  ["מקלחת ביחד", "אמבטיה ביחד"], ["ללחוש דברים מלוכלכים", "לנשוך בעדינות"],
  ["עיסוי בכל הגוף", "נשיקות בכל הגוף"], ["בוקר חם במיטה", "לילה שלא נגמר"],
  ["להוביל", "להתמסר"], ["אור נרות", "חושך מוחלט"],
  ["בגדים על הרצפה", "חצי לבושים"], ["מתגרה ואיטי", "סוער ומהיר"]
];
const SPICY_KNOW_ME = [
  "איפה הנקודה הכי רגישה שלי למגע?",
  "מה הדבר הראשון שאני רוצה שתעשה/י לי כשאנחנו לבד?",
  "איזה בגד שלך הכי מדליק אותי?",
  "מה הפנטזיה הכי חמה שלי עלינו?",
  "איך אני הכי אוהב/ת שמנשקים אותי?",
  "מה המילה הכי מלוכלכת שעושה לי את זה?",
  "מתי אני הכי חושק/ת בך במהלך היום?",
  "מה הדבר שאתה/את עושה שהכי קשה לי לעמוד בו?"
];
const SPICY_TRUTH_OR_DARE = [
  { truth: "מה הדבר הכי חם שחשבת עליי היום?", dare: "תנשק/י אותי בצוואר עד שאגיד לעצור" },
  { truth: "איפה הכי בא לך שאגע בך עכשיו?", dare: "תוריד/י ממני פריט לבוש אחד, לאט" },
  { truth: "מה הפנטזיה שלך עלינו שעוד לא העזת להגיד?", dare: "תלחש/י לי באוזן מה היית עושה לי הלילה" },
  { truth: "מה הלבוש שלי שהכי מדליק אותך?", dare: "תעביר/י יד לאט על הגב שלי מתחת לחולצה" },
  { truth: "מתי בפעם האחרונה חלמת עליי חלום חם?", dare: "נשיקה סוערת של חצי דקה, ידיים חופשיות" },
  { truth: "מה הדבר שהכי היית רוצה שאעשה לך?", dare: "תרקוד/י לי ריקוד מפתה ותתקרב/י עד הסוף" },
  { truth: "איזה רגע חם שלנו היית חוזר/ת עליו עכשיו?", dare: "תאכיל/י אותי משהו מתוק מהיד שלך, לאט" },
  { truth: "מה הגבול שהיית רוצה לבדוק איתי?", dare: "תגיד/י לי שלושה דברים מלוכלכים שאתה/את רוצה ממני" },
  { truth: "מה הכי מדליק אותך בגוף שלי?", dare: "תנשק/י אותי בשלושה מקומות שונים, בלי שפתיים" },
  { truth: "איך היית רוצה שאפתה אותך הערב?", dare: "עיסוי של שתי דקות, ואז נשיקה ארוכה" }
];


/* ---------- נועז מאוד 🔥🔥 (רמת חום שנייה, לזוג בוגר בהסכמה) ---------- */
const HOT_DAILY = [
  "מה הפנטזיה הכי מלוכלכת שלך עליי?",
  "מה היית עושה לי עכשיו אם לא היינו צריכים לעצור?",
  "איפה הכי בא לך שהידיים שלי יהיו הלילה?",
  "מה הדבר הכי נועז שהיית רוצה שננסה במיטה?",
  "איזה משחק תפקידים הכי מדליק אותך לחשוב עליו?",
  "מה היית רוצה שאלחש לך באמצע, בלי צנזורה?",
  "איזה מגע שלי גורם לך לאבד שליטה?",
  "מה הרגע הכי לוהט שלנו שהיית משחזר/ת הלילה?",
  "איך הכי בא לך שאפתה אותך עד שלא תוכל/י יותר?",
  "מה היית רוצה שאעשה לך עם קרח, שמן או כיסוי עיניים?",
  "איזה מקום בבית הכי בא לך שנכבוש הלילה?",
  "מה הדבר שאני עושה במיטה שהכי מטריף אותך?",
  "איזו נשיקה שלי עדיין בוערת לך בגוף?",
  "מה היית רוצה שיקרה בינינו הלילה, בפרטי פרטים?",
  "מי מוביל הלילה, ואיך זה נראה?",
  "מה המילה הכי חמה שהיית רוצה לצעוק או ללחוש?",
  "איזה חלק מהגוף שלי הכי בא לך לגלות לאט?",
  "מה היית עושה אם הייתי מחכה לך במיטה בלי כלום?",
  "איזה סוג התגרות הכי קשה לך לעמוד בו?",
  "מה החלום הכי לוהט שחלמת עליי?"
];
const HOT_THIS_OR_THAT = [
  ["כיסוי עיניים", "ידיים קשורות בעדינות"], ["קרח על העור", "שמן חם על הגוף"],
  ["להוביל עד הסוף", "להתמסר לגמרי"], ["מראה מול המיטה", "חושך מוחלט"],
  ["סטריפטיז איטי", "בגדים נקרעים מהר"], ["התגרות ארוכה", "ישר לעניין"],
  ["מקלחת לוהטת", "ג׳קוזי עם נרות"], ["משחק תפקידים", "ספונטני ופרוע"],
  ["נשיקות בכל הגוף", "מגע בכל הגוף"], ["לילה בלי שינה", "בוקר שלא יוצאים מהמיטה"]
];
const HOT_KNOW_ME = [
  "מה הנקודה בגוף שלי שהכי מטריפה אותי?",
  "איך אני הכי אוהב/ת שמפתים אותי עד הסוף?",
  "מה הפנטזיה הכי מלוכלכת שלי עלינו?",
  "איזה קצב הכי עושה לי את זה במיטה?",
  "מה הדבר שאתה/את עושה שגורם לי לאבד שליטה?",
  "איזה מקום הכי הייתי רוצה שננסה בו משהו פרוע?",
  "מה המילה הכי חמה בעיניי?",
  "איך אני הכי אוהב/ת שמתחילים איתי בלילה?"
];
const HOT_TRUTH_OR_DARE = [
  { truth: "מה הפנטזיה הכי מלוכלכת שלך עליי?", dare: "תוריד/י ממני שני פריטי לבוש, לאט ובמבט בעיניים" },
  { truth: "איפה הכי בא לך שאגע בך עכשיו, בדיוק?", dare: "תנשק/י אותי מהצוואר ומטה, לאט־לאט" },
  { truth: "מה הדבר הכי פרוע שהיית רוצה שננסה?", dare: "כיסוי עיניים עליי, ותפתיע/י אותי במגע" },
  { truth: "מתי בפעם האחרונה חשקת בי עד כאב?", dare: "תלחש/י לי באוזן בדיוק מה תעשה/י לי הלילה" },
  { truth: "מה הלבוש שלי שהכי מטריף אותך, ולמה?", dare: "סטריפטיז קצר של פריט אחד, רק בשבילי" },
  { truth: "איזה מגע שלי הכי עושה לך את זה?", dare: "עיסוי עם שמן על הגב והכתפיים, שלוש דקות" },
  { truth: "מה היית רוצה שאעשה לך יותר במיטה?", dare: "תקרב/י אותי לקיר ותנשק/י אותי בלי רחמים" },
  { truth: "איזה רגע לוהט שלנו היית חוזר/ת עליו עכשיו?", dare: "תגיד/י לי שלושה דברים חמים שאתה/את רוצה ממני, בלחישה" },
  { truth: "מה הכי מדליק אותך: להוביל או להתמסר?", dare: "תוביל/י אותי לחדר ותגיד/י לי מה לעשות" },
  { truth: "איזה סוד חם עליך עוד לא סיפרת לי?", dare: "קוביית קרח אחת, לאורך הגב שלי, לאט" }
];
const FREE_HOT_TRUTHS = [
  "מה הדבר הכי מלוכלך שעובר לך בראש כשאתה/את מסתכל/ת עליי?",
  "איזו פנטזיה עלינו היית מגשים/ה הלילה אם היית יכול/ה?",
  "איפה הכי בא לך לנשק אותי עכשיו, ומה אחר כך?",
  "מה המגע שלי שהכי מטריף אותך?",
  "איזה משחק פרוע היית רוצה שנשחק הערב?",
  "מה היית רוצה שאלחש לך באמצע, בלי בושה?",
  "איזה חלק בגוף שלי הכי קשה לך לא לגעת בו?",
  "מה הקצב שהכי עושה לך את זה איתי?",
  "איזה זיכרון לוהט שלנו חוזר לך הכי הרבה?",
  "מה היית רוצה שננסה בפעם הראשונה, בהסכמה מלאה?",
  "איך אתה/את הכי אוהב/ת שאני מפתה אותך?",
  "מה החלום הכי לוהט שחלמת עליי?",
  "כיסוי עיניים, קרח או שמן: מה הכי מדליק אותך?",
  "מה המילה הכי חמה שהיית רוצה לשמוע ממני?",
  "איזה מקום בבית הכי בא לך שנכבוש ביחד?",
  "מה היית רוצה שיקרה בינינו הלילה, בפרטי פרטים?"
];
const FREE_HOT_DARES = [
  "תנשק/י לי את הצוואר לאט עד שאבקש עוד",
  "תלחש/י לי באוזן את הפנטזיה הכי מלוכלכת שלך עלינו",
  "תוריד/י ממני פריט לבוש אחד, הכי לאט שאפשר",
  "כיסוי עיניים עליי, ותן/י לי לנחש איפה תיגע/י",
  "עיסוי גב וכתפיים עם שמן, שלוש דקות",
  "תקרב/י את הפנים, עצור/י סנטימטר לפני, ואז נשיקה סוערת",
  "תגיד/י לי שלושה דברים מלוכלכים שאתה/את רוצה ממני",
  "קוביית קרח לאורך הגב שלי, לאט",
  "תרקוד/י לי ריקוד מפתה ותתקרב/י עד שאין אוויר",
  "תנשק/י אותי בשלושה מקומות, בלי שפתיים",
  "תחבק/י אותי מאחור ותלחש/י מה תעשה/י לי הלילה",
  "תסתכל/י לי בעיניים דקה, ואז נשיקה בלי ידיים",
  "תעביר/י יד לאט על הגב שלי מתחת לחולצה",
  "תגיד/י לי בדיוק איך הלילה שלנו הולך להיראות",
  "תנשק/י לי את שורש כף היד ואז את הזרוע, לאט",
  "תקרב/י אותי לקיר ותנשק/י אותי כמו בסרט"
];

/* ---------- משחקים ---------- */
const GAMES = {
  thisorthat: { title: "זה או זה", deck: THIS_OR_THAT, type: "choice" },
  knowme: { title: "כמה אתה מכיר אותי", deck: KNOW_ME, type: "knowme" },
  never: { title: "אף פעם לא", deck: NEVER_HAVE_I, type: "never" },
  truthdare: { title: "אמת או חובה", deck: TRUTH_OR_DARE, type: "truthdare" },
  thisorthat_spicy: { title: "זה או זה 🔥", deck: SPICY_THIS_OR_THAT, type: "choice", spicy: true, level: 1 },
  knowme_spicy: { title: "מכיר אותי 🔥", deck: SPICY_KNOW_ME, type: "knowme", spicy: true, level: 1 },
  truthdare_spicy: { title: "אמת או חובה 🔥", deck: SPICY_TRUTH_OR_DARE, type: "truthdare", spicy: true, level: 1 },
  thisorthat_hot: { title: "זה או זה 🔥🔥", deck: HOT_THIS_OR_THAT, type: "choice", spicy: true, hot: true, level: 2 },
  knowme_hot: { title: "מכיר אותי 🔥🔥", deck: HOT_KNOW_ME, type: "knowme", spicy: true, hot: true, level: 2 },
  truthdare_hot: { title: "אמת או חובה 🔥🔥", deck: HOT_TRUTH_OR_DARE, type: "truthdare", spicy: true, hot: true, level: 2 }
};
let gameViewIdx = {};   // איזה קלף מוצג כרגע בכל משחק
let tdChoice = null;    // בחירת אמת/חובה זמנית לפני סימון ביצוע

/* ---------- מצב חופשי מטלפון אחד (בלי שרת, בלי הגבלת קלפים) ---------- */
let gameMode = {};      // לכל משחק: "pair" (שני טלפונים) או "free" (חופשי)
let freeState = {};     // מצב מקומי בלבד: קלף נוכחי, מונה ביצועים, היסטוריה למניעת חזרות

const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* מאגרים מורחבים לאמת/חובה חופשי */
const FREE_TRUTHS = [
  "מה הדבר הכי קטן שאני עושה וגורם לך לחייך?",
  "איזה רגע איתי היית שומר/ת בצנצנת לנצח?",
  "מה הפחד הכי מצחיק שלך?",
  "איזה שיר מזכיר לך אותי ולמה?",
  "מה הדבר שהכי היית רוצה ללמוד ביחד?",
  "מתי הרגשת הכי קרוב/ה אליי?",
  "מה המחמאה שהכי היית רוצה לשמוע ממני?",
  "איזו תכונה שלך היית רוצה שאני אעריך יותר?",
  "מה הזיכרון הכי מצחיק שלך מהילדות?",
  "אם היינו זוכים בחופשה חינם מחר, לאן היית לוקח/ת אותי?",
  "מה הדבר הכי ספונטני שעשית בחיים?",
  "איזה מאכל שלי הכי היית רוצה שאכין לך שוב?",
  "מה החלום הכי גדול שלך לעוד חמש שנים?",
  "איזה הרגל קטן שלי הכי חמוד בעיניך?",
  "מה הדבר הראשון ששמת לב אליו בי?",
  "מתי צחקת הכי חזק בגללי?",
  "איזו מתנה הכי היית רוצה לקבל ממני בלי סיבה?",
  "מה המקום שהכי היית רוצה שנחזור אליו?",
  "איזה סוד ילדות עוד לא סיפרת לי?",
  "מה הדבר שהכי מרגיע אותך כשאתה/את עצוב/ה?"
];
const FREE_DARES = [
  "תעשה/י פרצוף מצחיק ותישאר/י איתו עשר שניות",
  "תשיר/י שיר ילדים בקול של זמר/ת אופרה",
  "תרקוד/י ריקוד של 20 שניות בלי מוזיקה",
  "תגיד/י את האלף־בית מהסוף להתחלה",
  "תעשה/י חיקוי של חיה שבן/בת הזוג בוחר/ת",
  "תספר/י בדיחה, ואם לא צחקנו, עוד אחת",
  "תלך/י כמו דוגמן/ית על מסלול דמיוני",
  "תדבר/י בלחישה עד הקלף הבא",
  "תעשה/י עשר קפיצות במקום",
  "תצייר/י לב באוויר עם האף",
  "תגיד/י שלושה דברים שאתה/את אוהב/ת בי בלי לעצור",
  "תשחק/י פנטומימה של מקצוע ואני אנחש",
  "תחזיק/י כפית על האף עשר שניות",
  "תעשה/י קול של מגיש/ת חדשות ותדווח/י על היום שלנו",
  "תרקוד/י טנגו עם כיסא",
  "תגיד/י משפט שלם בלי האות מ׳",
  "תעשה/י פרצוף של האימוג׳י שבן/בת הזוג מראה לך",
  "תשיר/י את שמך כמו ג׳ינגל פרסומת",
  "תעמוד/י על רגל אחת ותספור/י עד עשרים",
  "תעשה/י חיקוי שלי כשאני עייף/ה"
];
const FREE_SPICY_TRUTHS = [
  "מה המבט שלי שהכי מדליק אותך?",
  "איזה מגע שלי הכי עושה לך את זה?",
  "מה הרגע הכי חם שלנו שחוזר לך לראש?",
  "איפה הכי היית רוצה לנשק אותי עכשיו?",
  "מה הדבר הכי נועז שהיית רוצה שננסה ביחד?",
  "איזה בגד שלי הכי בא לך להוריד ממני?",
  "מתי חשקת בי הכי חזק השבוע?",
  "מה המילה הכי מלוכלכת שמדליקה אותך?",
  "איזה לבוש שלי היית רוצה לראות יותר, או פחות?",
  "מה הפנטזיה הכי חמה שלך על ערב רק שלנו?",
  "איזה חלק בגוף שלי הכי מושך בעיניך?",
  "מה הנשיקה הכי סוערת שהייתה לנו?",
  "איך היית רוצה שנתחיל את הערב הבא שלנו?",
  "מה הדבר הכי נועז שעשיתי לך?",
  "מקלחת ביחד או אמבטיה ביחד?",
  "מה היית רוצה שאלחש לך באוזן יותר?"
];
const FREE_SPICY_DARES = [
  "תלחש/י לי באוזן את הדבר הכי מלוכלך שעובר לך בראש",
  "נשיקה סוערת של חצי דקה, ידיים חופשיות",
  "תנשק/י אותי בצוואר לאט, שלושים שניות",
  "תוריד/י ממני פריט לבוש אחד, לאט",
  "תחבק/י אותי צמוד ותלחש/י את שמי",
  "תצייר/י עם האצבע על הגב שלי מתחת לחולצה",
  "תגיד/י לי שלושה דברים שמדליקים אותך בי, בלחישה",
  "תאכיל/י אותי ביס מתוק מהיד שלך",
  "תרקוד/י איתי צמוד־צמוד לשיר אחד",
  "תנשק/י אותי בשלושה מקומות שונים",
  "תשחק/י עם השיער שלי ותנשק/י אותי במצח ובשפתיים",
  "תבחר/י מקום בגוף שלי ותן/י לו נשיקה קטנה",
  "תלחש/י מה היית עושה לי אם היינו לבד עכשיו",
  "עיסוי צוואר וכתפיים של דקה, לאט",
  "תקרב/י את הפנים ועצור/י סנטימטר לפני נשיקה",
  "תגיד/י לי מה היית רוצה שנעשה הערב, בפרטי פרטים"
];

/* מחולל שילובים: אלפי קלפים חדשים, בלי סוף מעשי */
const GEN = {
  moments: ["הרגע הכי מצחיק", "הרגע הכי מרגש", "הרגע הכי מפתיע", "הרגע הכי רומנטי", "הרגע הכי מביך", "הרגע הכי גאה", "הרגע הכי מטורף", "הרגע הכי מתוק"],
  places: ["בבית", "בחופשה", "בדייט הראשון שלנו", "בטיול", "במסעדה", "בים", "בבית של ההורים", "בדרך לאנשהו", "בסופר", "בקולנוע"],
  traits: ["החיוך שלי", "הצחוק שלי", "הקול שלי", "המבט שלי", "חוש ההומור שלי", "הסבלנות שלי", "האנרגיה שלי", "הרוגע שלי", "הבישול שלי", "הריקוד שלי"],
  wishes: ["טיול מסביב לעולם", "בית עם גינה", "ערב בלי טלפונים", "סוף שבוע בצימר", "ארוחת שף בבית", "יום שלם במיטה עם סרטים", "הרפתקה ספונטנית", "מסיבת הפתעה", "לילה מתחת לכוכבים", "בוקר איטי עם קפה"],
  foods: ["פיצה", "סושי", "המבורגר", "גלידה", "שוקולד", "פסטה", "חומוס", "פנקייקים", "אבטיח קר", "קפה טוב"],
  animals: ["חתול", "כלב", "פינגווין", "קוף", "אריה", "דוב", "תוכי", "צפרדע", "סוס", "פנדה"],
  styles: ["בקול של מגיש/ת חדשות", "במבטא צרפתי", "בלחישה דרמטית", "כמו ראפר/ית", "בקול של סבתא", "כמו שדר/ית ספורט", "בשירה", "בהילוך איטי"],
  songs: ["שיר ילדים", "השיר האהוב עליך", "שיר חתונה", "שיר מהרדיו", "שיר שאתה/את שונא/ת", "שיר באנגלית"],
  moves: ["ריקוד בטן", "ריקוד רובוט", "טוויסט", "ריקוד חתונה", "בלט", "היפ־הופ", "ריקוד של שנות השמונים"],
  seconds: ["10 שניות", "20 שניות", "30 שניות", "דקה שלמה"],
  spicyTouches: ["נשיקות בצוואר", "ידיים מתחת לחולצה", "עיסוי כתפיים", "נשיקה לאורך הזרוע", "חיבוק צמוד מאחור", "ליטוף איטי בגב", "נשיקה בשורש כף היד", "משחק בשיער עם נשיקה"],
  spicyWords: ["מה היית עושה לי הלילה", "הפנטזיה הכי חמה שלך עלינו", "איפה הכי בא לך שאגע בך", "מה הכי מדליק אותך בי", "איזה בגד שלי בא לך להוריד"],
  choiceItems: ["בוקר מוקדם", "לילה ארוך", "ים", "הרים", "עיר גדולה", "כפר שקט", "סרט בבית", "קולנוע", "בישול ביחד", "מסעדה", "טיול רגלי", "נסיעה ארוכה", "קפה", "תה", "מתוק", "מלוח", "קיץ", "חורף", "ריקודים", "שקט", "הרפתקה", "מנוחה", "צחוקים", "שיחה עמוקה", "זריחה", "שקיעה", "כלב", "חתול", "ספר טוב", "סדרה ממכרת"],
  spicyChoiceItems: ["נשיקות בצוואר", "ידיים נודדות", "מקלחת ביחד", "עיסוי בכל הגוף", "להתפשט לאט", "לחישות מלוכלכות", "בוקר חם במיטה", "לילה שלא נגמר", "אור נרות", "חושך מוחלט", "להוביל", "להתמסר", "מתגרה ואיטי", "סוער ומהיר", "אמבטיה ביחד", "בגדים על הרצפה"],
  neverActions: ["נרדמתי באמצע שיחה", "שרתי בקולי קולות במקלחת", "רקדתי לבד בבית", "אכלתי קינוח לפני הארוחה", "שלחתי הודעה לאדם הלא נכון", "בכיתי מסרט", "דיברתי עם חיית מחמד", "שכחתי יום הולדת חשוב", "ניסיתי מתכון והרסתי אותו", "צפיתי בסדרה שלמה ביום", "איחרתי לדייט", "עשיתי כאילו אני בטלפון", "אכלתי חטיף של מישהו אחר", "נשארתי ער/ה כל הלילה", "רקדתי מול המראה", "דיברתי לעצמי בקול רם"],
  knowTopics: ["המאכל האהוב", "השיר האהוב", "המקום האהוב", "הסרט האהוב", "החלום הכי גדול", "הפחד הכי מצחיק", "ההרגל הכי מוזר", "המתנה הכי טובה", "הזיכרון הכי מתוק", "הדבר שהכי מרגיע", "הצבע האהוב", "החיה האהובה", "העונה האהובה", "המשקה האהוב"],
  spicyKnowTopics: ["הנקודה הכי רגישה", "המגע הכי מדליק", "הפנטזיה הכי חמה", "הלבוש הכי מדליק", "המילה הכי מלוכלכת", "הקצב הכי נכון", "המקום הכי חם בבית", "הדרך הכי מדליקה לפתות אותו/ה"],
  spicyPlaces: ["במיטה, רק שנינו", "במקלחת", "בצימר", "מתחת לשמיכה", "באור נרות", "על הספה, בית ריק", "בחופשה"],
  knowContexts: ["", "בבוקר", "בערב", "בחופשה", "ביום גשום", "כשעייפים", "כשחוגגים", "בסוף שבוע", "בבית", "בחוץ", "עם חברים", "ביום חופש"],
  spicyKnowContexts: ["בלילה", "כשאנחנו לבד", "בבוקר במיטה", "בחופשה", "אחרי ערב רומנטי", "בצימר", "מתחת לשמיכה"],
  hotTouches: ["נשיקות מהצוואר ומטה", "עיסוי עם שמן חם", "קרח לאורך הגב", "ידיים נודדות מתחת לבגדים", "נשיקות בכל הגוף", "חיבוק צמוד לקיר", "לחישות מלוכלכות באוזן", "התגרות בלי לגעת"],
  hotWords: ["הפנטזיה הכי מלוכלכת שלך עלינו", "מה תעשה/י לי הלילה", "איפה הכי בא לך שאגע בך", "מה הכי מטריף אותך בי", "איזה משחק פרוע בא לך"],
  hotPlaces: ["במיטה, באור נרות", "במקלחת חמה", "בג׳קוזי", "על הספה, בית ריק", "מול המראה", "בחופשה, רק שנינו"],
  hotChoiceItems: ["כיסוי עיניים", "ידיים קשורות בעדינות", "קרח על העור", "שמן חם", "סטריפטיז איטי", "בגדים נקרעים", "התגרות ארוכה", "ישר לעניין", "משחק תפקידים", "ספונטני ופרוע", "מראה", "חושך מוחלט", "מקלחת לוהטת", "לילה בלי שינה", "להוביל", "להתמסר"],
  hotKnowTopics: ["הנקודה הכי מטריפה בגוף", "הפנטזיה הכי מלוכלכת", "הקצב הכי נכון במיטה", "המגע הכי מדליק", "המילה הכי חמה", "המקום הכי פרוע בבית", "הדרך הכי מדליקה לפתות אותו/ה", "הלבוש הכי מטריף"],
  hotKnowContexts: ["בלילה", "כשאנחנו לבד", "בחופשה", "אחרי ערב רומנטי", "בבוקר במיטה", "בג׳קוזי", "באור נרות"]
};

function generatedTruth(level) {
  if (level === 2) return pickOne([
    () => `אם היינו עכשיו ${pickOne(GEN.hotPlaces)}, מה הכי היית רוצה שיקרה בינינו?`,
    () => `מה הדבר הכי חם שהיית רוצה לנסות איתי ${pickOne(GEN.hotPlaces)}?`,
    () => `איזה ${pickOne(GEN.hotTouches)} ממני הכי היית רוצה עכשיו?`,
    () => `מה היית עושה לי עכשיו ${pickOne(GEN.hotPlaces)}?`,
    () => `איזו פנטזיה מלוכלכת עלינו חוזרת לך לראש הכי הרבה?`,
    () => `מה היית רוצה שאלחש לך על ${pickOne(GEN.hotWords)}?`,
    () => `איזה רגע לוהט שלנו ${pickOne(GEN.hotPlaces)} הכי חוזר לך לראש?`,
    () => `מה הכי בא לך שאעשה לך ${pickOne(GEN.hotPlaces)}?`,
    () => `אם היית יכול/ה לבקש ממני דבר אחד עכשיו, מה זה היה?`,
    () => `מה היית רוצה שנעשה ${pickOne(GEN.hotPlaces)} הלילה?`,
    () => `איזה ${pickOne(GEN.hotTouches)} הכי בא לך ממני ${pickOne(GEN.hotPlaces)}?`,
    () => `תספר/י לי על ${pickOne(GEN.hotWords)}`,
    () => `מה היית עושה אם הייתי מחכה לך ${pickOne(GEN.hotPlaces)}?`
  ])();
  if (level === 1) return pickOne([
    () => `מה היית עושה לי עכשיו אם היינו לבד?`,
    () => `איזה רגע חם שלנו הכי חוזר לך לראש?`,
    () => `אם היינו עכשיו ${pickOne(GEN.spicyPlaces)}, מה הכי היית רוצה שיקרה?`,
    () => `מה הדבר הכי נועז שהיית רוצה לנסות איתי ${pickOne(GEN.spicyPlaces)}?`,
    () => `איזה ${pickOne(GEN.spicyTouches)} ממני הכי היית רוצה עכשיו?`,
    () => `מתי חשקת בי הכי חזק השבוע?`,
    () => `מה היית רוצה שנעשה ${pickOne(GEN.spicyPlaces)} הערב?`,
    () => `איזה ${pickOne(GEN.spicyTouches)} הכי בא לך ממני ${pickOne(GEN.spicyPlaces)}?`,
    () => `תספר/י לי על ${pickOne(GEN.spicyWords)}`,
    () => `מה היית עושה אם הייתי מחכה לך ${pickOne(GEN.spicyPlaces)}?`
  ])();
  return pickOne([
    () => `מה ${pickOne(GEN.moments)} שהיה לך איתי ${pickOne(GEN.places)}?`,
    () => `איזה דבר ב${pickOne(GEN.traits)} הכי אהוב עליך?`,
    () => `אם היית יכול/ה לבחור ${pickOne(GEN.wishes)} אחד לשנינו, מה היית בוחר/ת ולמה?`,
    () => `מה הזיכרון הכי חזק שלך ממני ${pickOne(GEN.places)}?`,
    () => `איזה ${pickOne(GEN.foods)} הכי היית רוצה שנאכל ביחד ${pickOne(GEN.places)}?`,
    () => `מה הדבר הכי מצחיק שעשיתי ${pickOne(GEN.places)}?`,
    () => `אם הייתי ${pickOne(GEN.animals)} ליום אחד, מה היית עושה איתי?`,
    () => `מה ${pickOne(GEN.moments)} בחיים שלך, גם בלעדיי?`
  ])();
}
function generatedDare(level) {
  if (level === 2) return pickOne([
    () => `${pickOne(GEN.hotTouches)} של ${pickOne(GEN.seconds)}, לאט ובכוונה`,
    () => `תלחש/י לי באוזן על ${pickOne(GEN.hotWords)}`,
    () => `תסתכל/י לי בעיניים ${pickOne(GEN.seconds)}, ואז נשיקה ארוכה`,
    () => `תבחר/י: ${pickOne(GEN.hotTouches)} או נשיקה סוערת, ותבצע/י`,
    () => `חיבוק צמוד ${pickOne(GEN.seconds)} עם לחישה אחת חמה באוזן`,
    () => `תגיד/י לי בלחישה מה הכי מטריף אותך בי`,
    () => `תוריד/י ממני פריט לבוש אחד, לאט`,
    () => `${pickOne(GEN.hotTouches)}, ואז נשיקה סוערת`,
    () => `תלחש/י לי על ${pickOne(GEN.hotWords)}, הכי קרוב לאוזן`,
    () => `תבחר/י מקום ${pickOne(GEN.hotPlaces)} ותוביל/י אותי לשם`
  ])();
  if (level === 1) return pickOne([
    () => `${pickOne(GEN.spicyTouches)} של ${pickOne(GEN.seconds)}, לאט ובשקט`,
    () => `תלחש/י לי באוזן על ${pickOne(GEN.spicyWords)}`,
    () => `תסתכל/י לי בעיניים ${pickOne(GEN.seconds)} ואז נשיקה`,
    () => `תגיד/י לי בלחישה מה הכי מדליק אותך בי`,
    () => `חיבוק צמוד ${pickOne(GEN.seconds)} עם נשיקה בצוואר`,
    () => `תבחר/י: ${pickOne(GEN.spicyTouches)} או נשיקה סוערת, ותבצע/י`,
    () => `${pickOne(GEN.spicyTouches)}, ואז נשיקה ארוכה`,
    () => `תלחש/י לי על ${pickOne(GEN.spicyWords)}, הכי קרוב לאוזן`,
    () => `תבחר/י מקום ${pickOne(GEN.spicyPlaces)} ותוביל/י אותי לשם`
  ])();
  return pickOne([
    () => `תעשה/י חיקוי של ${pickOne(GEN.animals)} במשך ${pickOne(GEN.seconds)}`,
    () => `תשיר/י ${pickOne(GEN.songs)} ${pickOne(GEN.styles)}`,
    () => `תרקוד/י ${pickOne(GEN.moves)} במשך ${pickOne(GEN.seconds)}`,
    () => `תספר/י על היום שלך ${pickOne(GEN.styles)}`,
    () => `תגיד/י שלושה דברים טובים על ${pickOne(GEN.traits)} בלי לעצור`,
    () => `תשחק/י פנטומימה של ${pickOne(GEN.animals)} ואני אנחש`,
    () => `תדבר/י ${pickOne(GEN.styles)} עד הקלף הבא`,
    () => `תעשה/י פרצוף של ${pickOne(GEN.animals)} ותישאר/י איתו ${pickOne(GEN.seconds)}`
  ])();
}

function freeCardFor(gameKey, kind) {
  const game = GAMES[gameKey];
  const level = game.level || 0;
  if (game.type === "truthdare") {
    const base = game.deck.map((c) => c[kind]);
    const extra = level === 2
      ? (kind === "truth" ? FREE_HOT_TRUTHS : FREE_HOT_DARES)
      : level === 1
        ? (kind === "truth" ? FREE_SPICY_TRUTHS : FREE_SPICY_DARES)
        : (kind === "truth" ? FREE_TRUTHS : FREE_DARES);
    // חצי מהזמן קלף ממאגר, חצי מהזמן קלף חדש מהמחולל
    return Math.random() < 0.5
      ? pickOne(base.concat(extra))
      : (kind === "truth" ? generatedTruth(level) : generatedDare(level));
  }
  if (game.type === "choice") {
    if (Math.random() < 0.4) return pickOne(game.deck);
    const items = level === 2 ? GEN.hotChoiceItems : level === 1 ? GEN.spicyChoiceItems : GEN.choiceItems;
    let a = pickOne(items), b = pickOne(items);
    while (b === a) b = pickOne(items);
    return [a, b];
  }
  if (game.type === "never") {
    return Math.random() < 0.4
      ? pickOne(game.deck)
      : `אף פעם לא ${pickOne(GEN.neverActions)} ${pickOne(GEN.places)}`;
  }
  // knowme
  if (Math.random() < 0.3) return pickOne(game.deck);
  const topic = pickOne(level === 2 ? GEN.hotKnowTopics : level === 1 ? GEN.spicyKnowTopics : GEN.knowTopics);
  const ctx = pickOne(level === 2 ? GEN.hotKnowContexts : level === 1 ? GEN.spicyKnowContexts : GEN.knowContexts);
  return `מה ${topic} של בן/בת הזוג${ctx ? " " + ctx : ""}?`;
}

function drawFreeCard(gameKey, kind) {
  const st = freeState[gameKey];
  let card = freeCardFor(gameKey, kind);
  let text = Array.isArray(card) ? card.join("|") : card;
  let tries = 0;
  while (st.recent.includes(text) && tries < 60) {
    card = freeCardFor(gameKey, kind);
    text = Array.isArray(card) ? card.join("|") : card;
    tries++;
  }
  st.recent.push(text);
  if (st.recent.length > 40) st.recent.shift();
  st.card = card;
  st.kind = kind || st.kind;
}

function modeToggleHtml() {
  const mode = gameMode[currentGame] || "pair";
  return `<div class="mode-toggle">
    <button id="mode-pair" class="mode-btn ${mode === "pair" ? "active" : ""}">📱📱 שני טלפונים</button>
    <button id="mode-free" class="mode-btn ${mode === "free" ? "active" : ""}">🎲 חופשי מטלפון אחד</button>
  </div>`;
}
function bindModeToggle() {
  const pair = $("mode-pair"), free = $("mode-free");
  if (pair) pair.onclick = () => { gameMode[currentGame] = "pair"; tdChoice = null; renderGame(); };
  if (free) free.onclick = () => { gameMode[currentGame] = "free"; renderGame(); };
}

function renderFreeGame(area, game) {
  if (!freeState[currentGame]) {
    freeState[currentGame] = { kind: null, card: null, done: 0, recent: [] };
  }
  const st = freeState[currentGame];
  let body = "";

  if (game.type === "truthdare") {
    if (!st.kind) {
      body = `<p class="game-card-text">מה בוחרים?</p>
        <div class="choice-row">
          <button class="choice-btn" id="free-truth">🤫 אמת</button>
          <button class="choice-btn" id="free-dare">🔥 חובה</button>
        </div>`;
    } else {
      if (!st.card) drawFreeCard(currentGame, st.kind);
      const kindLabel = st.kind === "truth" ? "🤫 אמת" : "🔥 חובה";
      body = `<div class="free-kind">${kindLabel}</div>
        <p class="game-card-text">${esc(st.card)}</p>
        <button id="free-done" class="btn btn-primary">ביצעתי ✓</button>
        <button id="free-swap" class="btn btn-secondary" style="margin-top:10px">החלף קלף 🔀</button>
        <div class="choice-row" style="margin-top:10px">
          <button class="choice-btn free-switch ${st.kind === "truth" ? "picked" : ""}" id="free-to-truth">🤫 אמת</button>
          <button class="choice-btn free-switch ${st.kind === "dare" ? "picked" : ""}" id="free-to-dare">🔥 חובה</button>
        </div>`;
    }
  } else if (game.type === "choice") {
    if (!st.card) drawFreeCard(currentGame);
    body = `<p class="game-card-text">מה מעדיפים?</p>
      <div class="choice-row">
        <button class="choice-btn" data-free-choice="1">${esc(st.card[0])}</button>
        <button class="choice-btn" data-free-choice="1">${esc(st.card[1])}</button>
      </div>
      <button id="free-swap" class="btn btn-ghost" style="width:100%;margin-top:10px">החלף קלף 🔀</button>`;
  } else if (game.type === "never") {
    if (!st.card) drawFreeCard(currentGame);
    body = `<p class="game-card-text">${esc(st.card)}</p>
      <div class="choice-row">
        <button class="choice-btn" data-free-choice="1">🙋 עשיתי את זה</button>
        <button class="choice-btn" data-free-choice="1">😇 אף פעם לא</button>
      </div>
      <button id="free-swap" class="btn btn-ghost" style="width:100%;margin-top:10px">החלף קלף 🔀</button>`;
  } else { // knowme
    if (!st.card) drawFreeCard(currentGame);
    body = `<p class="game-card-text">${esc(st.card)}</p>
      <p class="waiting-note" style="text-align:center">כל אחד עונה בקול, ורואים מי צדק 😄</p>
      <button id="free-done" class="btn btn-primary" style="margin-top:12px">ענינו, הבא ✓</button>
      <button id="free-swap" class="btn btn-secondary" style="margin-top:10px">החלף קלף 🔀</button>`;
  }

  area.innerHTML = `<div class="card">
    ${modeToggleHtml()}
    <div class="game-progress">${esc(game.title)} · חופשי, בלי הגבלה · בוצעו ${st.done} קלפים</div>
    ${body}
  </div>`;
  bindModeToggle();

  const choose = (kind) => { drawFreeCard(currentGame, kind); renderGame(); };
  const ft = $("free-truth"), fd = $("free-dare");
  if (ft) ft.onclick = () => choose("truth");
  if (fd) fd.onclick = () => choose("dare");
  const toTruth = $("free-to-truth"), toDare = $("free-to-dare");
  if (toTruth) toTruth.onclick = () => { if (st.kind !== "truth") choose("truth"); };
  if (toDare) toDare.onclick = () => { if (st.kind !== "dare") choose("dare"); };
  const done = $("free-done");
  if (done) done.onclick = () => {
    st.done++;
    drawFreeCard(currentGame, st.kind);
    renderGame();
  };
  const swap = $("free-swap");
  if (swap) swap.onclick = () => { drawFreeCard(currentGame, st.kind); renderGame(); };
  area.querySelectorAll("[data-free-choice]").forEach((btn) => {
    btn.onclick = () => { st.done++; drawFreeCard(currentGame, st.kind); renderGame(); };
  });
}

function picksFor(game, idx) {
  const rows = data.picks.filter((p) => p.game === game && p.round_key === String(idx));
  return {
    mine: rows.find((p) => p.member_id === me.memberId) || null,
    theirs: rows.find((p) => p.member_id !== me.memberId) || null
  };
}
function currentRound(game) {
  const deck = GAMES[game].deck;
  for (let i = 0; i < deck.length; i++) {
    const { mine, theirs } = picksFor(game, i);
    if (!mine || !theirs) return i;
  }
  return deck.length; // סיימנו את החבילה
}

async function savePick(game, idx, pick) {
  const { error } = await sb.from("game_picks").upsert({
    couple_id: me.coupleId, member_id: me.memberId,
    game, round_key: String(idx), pick: JSON.stringify(pick)
  }, { onConflict: "couple_id,member_id,game,round_key" });
  if (error) return toast("לא הצלחנו לשמור: " + error.message);
  await refresh();
}

function spicyUnlocked() {
  const mine = myMember();
  return !!(data && data.couple.spicy_enabled && mine && mine.age_confirmed);
}
/* נועז מאוד 🔥🔥: רמת חום שנייה, מתג נפרד לכל מכשיר, כבוי כברירת מחדל */
function extraHotOn() {
  try { return localStorage.getItem("beyahad-extra-hot") === "1"; } catch { return false; }
}
function extraHotUnlocked() {
  return spicyUnlocked() && extraHotOn();
}

function renderGameMenu() {
  document.querySelectorAll(".game-tile").forEach((tile) => {
    const g = tile.dataset.game;
    tile.classList.toggle("selected", g === currentGame);
    if (GAMES[g] && GAMES[g].hot) {
      tile.classList.toggle("hidden", !extraHotUnlocked());
    } else if (GAMES[g] && GAMES[g].spicy) {
      tile.classList.toggle("hidden", !spicyUnlocked());
    }
  });
  $("spicy-games-locked").classList.toggle("hidden", spicyUnlocked());
  $("spicy-games-locked").textContent = spicyUnlocked() && !extraHotUnlocked()
    ? "🔒 משחקי נועז מאוד 🔥🔥 נפתחים מהמתג במסך הבית."
    : "🔒 משחקי הנועז 18+ נפתחים מהמתג במסך הבית, אחרי אישור גיל.";
}

function renderGame() {
  renderGameMenu();
  const area = $("game-area");
  if (!currentGame) { area.innerHTML = ""; return; }
  const game = GAMES[currentGame];
  if (game.hot && !extraHotUnlocked()) { currentGame = null; area.innerHTML = ""; return; }
  if (game.spicy && !spicyUnlocked()) { currentGame = null; area.innerHTML = ""; return; }
  if ((gameMode[currentGame] || "pair") === "free") { renderFreeGame(area, game); return; }

  const total = game.deck.length;
  let idx = gameViewIdx[currentGame];
  if (idx === undefined) idx = Math.min(currentRound(currentGame), total - 1);
  gameViewIdx[currentGame] = idx;

  const p = partner();
  const partnerName = p ? p.name : "בן/בת הזוג";
  const { mine, theirs } = picksFor(currentGame, idx);
  const both = mine && theirs;
  const card = game.deck[idx];

  let body = "";
  if (game.type === "choice") {
    const [a, b] = card;
    const myPick = mine ? JSON.parse(mine.pick).choice : null;
    const theirPick = theirs ? JSON.parse(theirs.pick).choice : null;
    body = `<div class="choice-row">
      <button class="choice-btn ${myPick === a ? "picked" : ""} ${both && theirPick === a ? "match" : ""}" data-choice="${esc(a)}" ${mine ? "disabled" : ""}>${esc(a)}</button>
      <button class="choice-btn ${myPick === b ? "picked" : ""} ${both && theirPick === b ? "match" : ""}" data-choice="${esc(b)}" ${mine ? "disabled" : ""}>${esc(b)}</button>
    </div>`;
    if (both) {
      body += `<div class="game-result">${myPick === theirPick
        ? `<span class="big">אותה בחירה! 🎉</span><br>שניכם בחרתם: ${esc(myPick)}`
        : `אני בחרתי <b>${esc(myPick)}</b> · ${esc(partnerName)} בחר/ה <b>${esc(theirPick)}</b>`}</div>`;
    }
  } else if (game.type === "never") {
    const myPick = mine ? JSON.parse(mine.pick).choice : null;
    const theirPick = theirs ? JSON.parse(theirs.pick).choice : null;
    body = `<div class="choice-row">
      <button class="choice-btn ${myPick === "done" ? "picked" : ""}" data-choice="done" ${mine ? "disabled" : ""}>🙋 עשיתי את זה</button>
      <button class="choice-btn ${myPick === "never" ? "picked" : ""}" data-choice="never" ${mine ? "disabled" : ""}>😇 אף פעם לא</button>
    </div>`;
    if (both) {
      const label = (v) => v === "done" ? "עשה/עשתה את זה 🙋" : "אף פעם לא 😇";
      body += `<div class="game-result">אני: <b>${label(myPick)}</b><br>${esc(partnerName)}: <b>${label(theirPick)}</b></div>`;
    }
  } else if (game.type === "knowme") {
    if (!mine) {
      body = `<label class="muted">התשובה שלי עליי:</label>
        <input id="knowme-mine" type="text" maxlength="200" placeholder="התשובה האמיתית שלי">
        <label class="muted">הניחוש שלי על ${esc(partnerName)}:</label>
        <input id="knowme-guess" type="text" maxlength="200" placeholder="מה נראה לי ש${esc(partnerName)} יענה/תענה">
        <button id="knowme-send" class="btn btn-primary">שליחה בסוד</button>`;
    } else if (both) {
      const mp = JSON.parse(mine.pick), tp = JSON.parse(theirs.pick);
      body = `<div class="answer-box"><div class="who">התשובה שלי</div>${esc(mp.mine)}</div>
        <div class="answer-box"><div class="who">הניחוש של ${esc(partnerName)} עליי</div>${esc(tp.guess)}</div>
        <div class="answer-box"><div class="who">התשובה של ${esc(partnerName)}</div>${esc(tp.mine)}</div>
        <div class="answer-box"><div class="who">הניחוש שלי על ${esc(partnerName)}</div>${esc(mp.guess)}</div>`;
    }
  } else if (game.type === "truthdare") {
    if (!mine) {
      if (!tdChoice) {
        body = `<div class="choice-row">
          <button class="choice-btn" id="td-truth">🤫 אמת</button>
          <button class="choice-btn" id="td-dare">🔥 חובה</button>
        </div>`;
      } else {
        const prompt = tdChoice === "truth" ? card.truth : card.dare;
        body = `<p class="game-card-text">${esc(prompt)}</p>
          <button id="td-done" class="btn btn-primary">ביצעתי ✓</button>
          <button id="td-back" class="btn btn-ghost">חזרה לבחירה</button>`;
      }
    } else if (both) {
      const mp = JSON.parse(mine.pick), tp = JSON.parse(theirs.pick);
      const label = (v) => v === "truth" ? "אמת 🤫" : "חובה 🔥";
      body = `<div class="game-result">אני בחרתי <b>${label(mp.choice)}</b> וביצעתי ✓<br>${esc(partnerName)} בחר/ה <b>${label(tp.choice)}</b> וביצע/ה ✓</div>`;
    }
  }

  let footer = "";
  if (mine && !both) {
    footer = `<p class="waiting-note" style="text-align:center;margin-top:14px">הבחירה שלך נשמרה בסוד 🔒 מחכים ל${esc(partnerName)}...</p>`;
  }
  if (both) {
    footer = idx < total - 1
      ? `<button id="game-next" class="btn btn-primary" style="margin-top:16px">הקלף הבא ←</button>`
      : `<p class="game-result"><span class="big">סיימתם את החבילה! 🏆</span></p>`;
  }
  if (idx > 0) {
    footer += `<button id="game-prev" class="btn btn-ghost">→ הקלף הקודם</button>`;
  }

  area.innerHTML = `<div class="card">
    ${modeToggleHtml()}
    <div class="game-progress">${esc(game.title)} · קלף ${idx + 1} מתוך ${total}</div>
    ${game.type !== "truthdare" || mine ? `<p class="game-card-text">${esc(game.type === "choice" ? "מה מעדיפים?" : card)}</p>` : ""}
    ${body}${footer}
  </div>`;

  bindModeToggle();
  area.querySelectorAll("[data-choice]").forEach((btn) => {
    btn.onclick = () => savePick(currentGame, idx, { choice: btn.dataset.choice });
  });
  const knowSend = $("knowme-send");
  if (knowSend) knowSend.onclick = () => {
    const mineVal = $("knowme-mine").value.trim();
    const guessVal = $("knowme-guess").value.trim();
    if (!mineVal || !guessVal) return toast("מלאו את שתי השורות 🙂");
    savePick(currentGame, idx, { mine: mineVal, guess: guessVal });
  };
  const tdTruth = $("td-truth"), tdDare = $("td-dare");
  if (tdTruth) tdTruth.onclick = () => { tdChoice = "truth"; renderGame(); };
  if (tdDare) tdDare.onclick = () => { tdChoice = "dare"; renderGame(); };
  const tdDone = $("td-done");
  if (tdDone) tdDone.onclick = () => { const c = tdChoice; tdChoice = null; savePick(currentGame, idx, { choice: c }); };
  const tdBack = $("td-back");
  if (tdBack) tdBack.onclick = () => { tdChoice = null; renderGame(); };
  const next = $("game-next");
  if (next) next.onclick = () => { gameViewIdx[currentGame] = idx + 1; tdChoice = null; renderGame(); };
  const prev = $("game-prev");
  if (prev) prev.onclick = () => { gameViewIdx[currentGame] = idx - 1; tdChoice = null; renderGame(); };
}

/* ---------- פתקים וציורים ---------- */
function renderNotes() {
  const list = $("notes-list");
  if (!data.notes.length) {
    list.innerHTML = `<p class="empty-note">עוד לא עבר ביניכם כלום כאן.<br>פתק קטן יכול לעשות את היום 💌</p>`;
    return;
  }
  list.innerHTML = data.notes.map((n) => {
    const author = data.members.find((m) => m.id === n.from_member);
    const who = n.from_member === me.memberId ? "אני" : (author ? author.name : "בן/בת הזוג");
    const content = n.kind === "drawing"
      ? `<img src="${esc(n.body)}" alt="ציור">`
      : `<p>${esc(n.body)}</p>`;
    return `<div class="note-item"><div class="meta"><b>${esc(who)}</b> · ${fmtTime(n.created_at)}</div>${content}</div>`;
  }).join("");
}

async function sendNote() {
  const body = $("note-text").value.trim();
  if (!body) return toast("כתבו משהו בפתק קודם 💌");
  $("btn-note-send").disabled = true;
  try {
    const { error } = await sb.from("notes").insert({
      couple_id: me.coupleId, from_member: me.memberId, kind: "note", body
    });
    if (error) throw error;
    $("note-text").value = "";
    toast("הפתק נשלח 💌");
    await refresh();
  } catch (e) {
    toast("לא הצלחנו לשלוח: " + (e.message || e));
  } finally {
    $("btn-note-send").disabled = false;
  }
}

/* ציור על קנבס */
let drawColor = DRAW_COLORS[0];
let drawing = false;
let lastPoint = null;

function setupDrawing() {
  const canvas = $("draw-canvas");
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff8f0";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 10;

  const colorsEl = $("draw-colors");
  colorsEl.innerHTML = "";
  for (const color of DRAW_COLORS) {
    const dot = document.createElement("button");
    dot.className = "color-dot" + (color === drawColor ? " selected" : "");
    dot.style.background = color;
    dot.setAttribute("aria-label", "צבע " + color);
    dot.onclick = () => {
      drawColor = color;
      colorsEl.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("selected"));
      dot.classList.add("selected");
    };
    colorsEl.appendChild(dot);
  }

  function point(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  }
  canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    lastPoint = point(e);
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    const p = point(e);
    ctx.strokeStyle = drawColor;
    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastPoint = p;
  });
  const stop = () => { drawing = false; lastPoint = null; };
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);

  $("btn-draw-clear").onclick = () => {
    ctx.fillStyle = "#fff8f0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  $("btn-draw-send").onclick = sendDrawing;
}

async function sendDrawing() {
  const canvas = $("draw-canvas");
  // הקטנה ל-480px כדי שהציור יישמר בקלות במסד הנתונים
  const small = document.createElement("canvas");
  small.width = 480; small.height = 480;
  small.getContext("2d").drawImage(canvas, 0, 0, 480, 480);
  const body = small.toDataURL("image/png");
  $("btn-draw-send").disabled = true;
  try {
    const { error } = await sb.from("notes").insert({
      couple_id: me.coupleId, from_member: me.memberId, kind: "drawing", body
    });
    if (error) throw error;
    toast("הציור נשלח 🎨");
    await refresh();
  } catch (e) {
    toast("לא הצלחנו לשלוח: " + (e.message || e));
  } finally {
    $("btn-draw-send").disabled = false;
  }
}

/* ---------- יומן ---------- */
function renderDiary() {
  const list = $("diary-list");
  if (!data.diary.length) {
    list.innerHTML = `<p class="empty-note">היומן עוד ריק.<br>הוסיפו את הזיכרון הראשון שלכם 📖</p>`;
    return;
  }
  list.innerHTML = data.diary.map((d) => {
    const author = data.members.find((m) => m.id === d.member_id);
    const who = d.member_id === me.memberId ? "אני" : (author ? author.name : "בן/בת הזוג");
    return `<div class="diary-item">
      <div class="date">${fmtDate(d.entry_date)}</div>
      <h3>${esc(d.title)}</h3>
      ${d.body ? `<p>${esc(d.body)}</p>` : ""}
      <div class="by">נכתב על ידי ${esc(who)}</div>
    </div>`;
  }).join("");
}

async function addDiary() {
  const title = $("diary-title").value.trim();
  const body = $("diary-body").value.trim();
  const entryDate = $("diary-date").value || israelToday();
  if (!title) return toast("תנו לזיכרון כותרת 📖");
  $("btn-diary-add").disabled = true;
  try {
    const { error } = await sb.from("diary_entries").insert({
      couple_id: me.coupleId, member_id: me.memberId,
      title, body, entry_date: entryDate
    });
    if (error) throw error;
    $("diary-title").value = "";
    $("diary-body").value = "";
    toast("הזיכרון נשמר ביומן 📖");
    await refresh();
  } catch (e) {
    toast("לא הצלחנו לשמור: " + (e.message || e));
  } finally {
    $("btn-diary-add").disabled = false;
  }
}

/* ---------- חבילת נועז: מתג, אישור גיל ושאלה יומית ---------- */
function renderSpicy() {
  const enabled = !!(data && data.couple.spicy_enabled);
  const mine = myMember();
  const confirmed = !!(mine && mine.age_confirmed);
  const toggle = $("spicy-toggle");
  toggle.checked = enabled;
  $("spicy-status").textContent = !enabled
    ? "כבוי. תוכן אינטימי לזוג בוגר, רק בהסכמה של שניכם."
    : confirmed
      ? "פעיל 🔥 התוכן הנועז פתוח אצלך."
      : "החבילה הופעלה, אבל התוכן ייפתח אצלך רק אחרי אישור גיל 18+.";
  $("btn-spicy-confirm").classList.toggle("hidden", !(enabled && !confirmed));
  $("spicy-daily-card").classList.toggle("hidden", !spicyUnlocked());
  if (spicyUnlocked()) renderSpicyDaily();
  const hotRow = $("extra-hot-row");
  if (hotRow) {
    hotRow.classList.toggle("hidden", !spicyUnlocked());
    $("extra-hot-toggle").checked = extraHotOn();
    $("extra-hot-status").textContent = extraHotOn()
      ? "פעיל 🔥🔥 שאלות ומשחקים חמים יותר פתוחים אצלך. כדי לשחק בשני טלפונים, גם בן/בת הזוג צריך/ה להפעיל אצלו/ה."
      : "כבוי. רמת חום שנייה: שאלות ומשחקים חמים יותר, רק למי שבוחר/ת.";
  }
  $("hot-daily-card").classList.toggle("hidden", !extraHotUnlocked());
  if (extraHotUnlocked()) renderHotDaily();
  renderGameMenu();
}

function renderSpicyDaily() {
  const today = israelToday();
  const idx = ((dayNumber(today) % SPICY_DAILY.length) + SPICY_DAILY.length) % SPICY_DAILY.length;
  $("spicy-daily-question").textContent = SPICY_DAILY[idx];
  const todays = data.answers.filter((a) => a.day === today && a.kind === "spicy");
  const mine = todays.find((a) => a.member_id === me.memberId);
  const theirs = todays.find((a) => a.member_id !== me.memberId);
  const p = partner();
  $("spicy-daily-form").classList.toggle("hidden", !!mine);
  const status = $("spicy-daily-status");
  const reveal = $("spicy-daily-reveal");
  if (mine && theirs) {
    status.classList.add("hidden");
    reveal.classList.remove("hidden");
    reveal.innerHTML =
      `<div class="answer-box"><div class="who">${esc(me.name)} (אני)</div>${esc(mine.answer)}</div>` +
      `<div class="answer-box"><div class="who">${esc(p ? p.name : "בן/בת הזוג")}</div>${esc(theirs.answer)}</div>`;
  } else if (mine) {
    reveal.classList.add("hidden");
    status.classList.remove("hidden");
    status.innerHTML = `<p class="waiting-note">נשמר בסוד 🔒 מחכים ל${esc(p ? p.name : "בן/בת הזוג")}...</p>`;
  } else {
    reveal.classList.add("hidden");
    status.classList.toggle("hidden", !theirs);
    if (theirs && p) status.innerHTML = `<p class="waiting-note">${esc(p.name)} כבר ענה/ענתה 🔥 עכשיו תורך.</p>`;
  }
}

async function sendSpicyDaily() {
  const answer = $("spicy-daily-answer").value.trim();
  if (!answer) return toast("כתבו תשובה קודם 🔥");
  $("btn-spicy-daily-send").disabled = true;
  try {
    const today = israelToday();
    const idx = ((dayNumber(today) % SPICY_DAILY.length) + SPICY_DAILY.length) % SPICY_DAILY.length;
    const { error } = await sb.from("daily_answers").insert({
      couple_id: me.coupleId, member_id: me.memberId,
      day: today, kind: "spicy", question_idx: idx, answer
    });
    if (error) throw error;
    $("spicy-daily-answer").value = "";
    await refresh();
  } catch (e) {
    toast("לא הצלחנו לשמור: " + (e.message || e));
  } finally {
    $("btn-spicy-daily-send").disabled = false;
  }
}


/* שאלת היום החמה 🔥🔥 + שאלה נוספת בלי הגבלה (לשיחה ביחד, בלי שרת) */
let hotDailyExtra = null;
let hotDailyRecent = [];
function renderHotDaily() {
  const today = israelToday();
  const idx = ((dayNumber(today) % HOT_DAILY.length) + HOT_DAILY.length) % HOT_DAILY.length;
  $("hot-daily-question").textContent = hotDailyExtra || HOT_DAILY[idx];
}
function nextHotQuestion() {
  let q = Math.random() < 0.5 ? pickOne(HOT_DAILY.concat(FREE_HOT_TRUTHS)) : generatedTruth(2);
  let tries = 0;
  while (hotDailyRecent.includes(q) && tries < 60) {
    q = Math.random() < 0.5 ? pickOne(HOT_DAILY.concat(FREE_HOT_TRUTHS)) : generatedTruth(2);
    tries++;
  }
  hotDailyRecent.push(q);
  if (hotDailyRecent.length > 40) hotDailyRecent.shift();
  hotDailyExtra = q;
  renderHotDaily();
}
function onExtraHotToggle() {
  const wantOn = $("extra-hot-toggle").checked;
  try { localStorage.setItem("beyahad-extra-hot", wantOn ? "1" : "0"); } catch {}
  if (!wantOn && currentGame && GAMES[currentGame].hot) currentGame = null;
  if (wantOn) hotDailyExtra = null;
  renderSpicy();
  renderGame();
  toast(wantOn ? "נועז מאוד הופעל 🔥🔥" : "נועז מאוד כובה");
}

function openAgeModal() {
  $("age-modal").classList.remove("hidden");
  $("age-check").checked = false;
  $("btn-age-confirm").disabled = true;
}
function closeAgeModal() {
  $("age-modal").classList.add("hidden");
  renderSpicy();
}

async function confirmAgeAndEnable() {
  $("btn-age-confirm").disabled = true;
  try {
    const { error: mErr } = await sb.from("members")
      .update({ age_confirmed: true }).eq("id", me.memberId);
    if (mErr) throw mErr;
    const { error: cErr } = await sb.from("couples")
      .update({ spicy_enabled: true }).eq("id", me.coupleId);
    if (cErr) throw cErr;
    closeAgeModal();
    await refresh();
    toast("חבילת נועז הופעלה 🔥");
  } catch (e) {
    toast("משהו השתבש: " + (e.message || e));
  }
}

async function onSpicyToggle() {
  const wantOn = $("spicy-toggle").checked;
  if (wantOn) {
    const mine = myMember();
    if (mine && mine.age_confirmed) {
      const { error } = await sb.from("couples")
        .update({ spicy_enabled: true }).eq("id", me.coupleId);
      if (error) toast("משהו השתבש: " + error.message);
      await refresh();
    } else {
      openAgeModal();
    }
  } else {
    const { error } = await sb.from("couples")
      .update({ spicy_enabled: false }).eq("id", me.coupleId);
    if (error) toast("משהו השתבש: " + error.message);
    if (currentGame && GAMES[currentGame].spicy) currentGame = null;
    await refresh();
    toast("חבילת נועז כובתה");
  }
}

/* ---------- אתחול וחיווט ---------- */
function showScreen(id) {
  for (const s of ["screen-setup", "screen-auth", "screen-main"]) {
    $(s).classList.toggle("hidden", s !== id);
  }
}

async function enterApp() {
  showScreen("screen-main");
  $("diary-date").value = israelToday();
  await refresh();
  renderSpicy();
}

function wireEvents() {
  $("btn-create").onclick = createCouple;
  $("btn-join").onclick = joinCouple;
  $("btn-copy-code").onclick = async () => {
    try {
      await navigator.clipboard.writeText(me.code);
      toast("הקוד הועתק 📋");
    } catch {
      toast("הקוד שלכם: " + me.code);
    }
  };
  $("btn-daily-send").onclick = sendDaily;
  $("btn-heart").onclick = sendHeart;
  $("start-date").onchange = setStartDate;
  $("btn-note-send").onclick = sendNote;
  $("btn-diary-add").onclick = addDiary;
  $("spicy-toggle").onchange = onSpicyToggle;
  $("btn-spicy-confirm").onclick = openAgeModal;
  $("btn-spicy-daily-send").onclick = sendSpicyDaily;
  $("extra-hot-toggle").onchange = onExtraHotToggle;
  $("btn-hot-next").onclick = nextHotQuestion;
  $("age-check").onchange = () => { $("btn-age-confirm").disabled = !$("age-check").checked; };
  $("btn-age-confirm").onclick = confirmAgeAndEnable;
  $("btn-age-cancel").onclick = closeAgeModal;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      for (const tab of ["home", "games", "notes", "diary"]) {
        $("tab-" + tab).classList.toggle("hidden", tab !== btn.dataset.tab);
      }
      if (btn.dataset.tab === "games") renderGameMenu();
    };
  });
  document.querySelectorAll(".game-tile").forEach((tile) => {
    tile.onclick = () => {
      currentGame = tile.dataset.game;
      tdChoice = null;
      renderGame();
    };
  });
}

async function init() {
  wireEvents();
  setupDrawing();
  if (!configReady) {
    showScreen("screen-setup");
    return;
  }
  me = loadIdentity();
  if (me && me.memberId && me.coupleId) {
    try {
      await fetchData();
      if (myMember()) {
        showScreen("screen-main");
        $("diary-date").value = israelToday();
        renderAll();
        renderSpicy();
      } else {
        me = null;
        localStorage.removeItem("beyahad-identity");
        showScreen("screen-auth");
      }
    } catch (e) {
      console.warn("identity check failed", e);
      showScreen("screen-auth");
    }
  } else {
    showScreen("screen-auth");
  }
  // סנכרון: רענון כל 5 שניות כשהאפליקציה פתוחה ומחוברת
  setInterval(() => {
    if (me && !$("screen-main").classList.contains("hidden")) {
      refresh().then(renderSpicy);
    }
  }, 5000);
}

document.addEventListener("DOMContentLoaded", init);
