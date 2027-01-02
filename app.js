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

const MOODS = ["😊 שמח/ה", "🥰 מאוהב/ת", "😌 רגוע/ה", "😴 עייף/ה", "🤔 חושב/ת", "😢 עצוב/ה", "🔥 אנרגטי/ת", "🤗 צריך/ה חיבוק", "🥵 חרמן/ית"];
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

/* זהות נשמרת בשני מקומות: localStorage + עוגייה לשנה.
   iOS עלול לנקות localStorage (או להפריד בין ספארי לאייקון מסך הבית),
   אז העוגייה היא גיבוי, וכל טעינה מתקנת את המקום החסר. */
const IDENTITY_KEY = "beyahad-identity";
function validIdentity(v) {
  return !!(v && typeof v === "object" && v.memberId && v.coupleId);
}
function writeIdentityCookie(value) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = IDENTITY_KEY + "=" + encodeURIComponent(value) +
    "; Max-Age=31536000; Path=/; SameSite=Lax" + secure;
}
function readIdentityCookie() {
  const prefix = IDENTITY_KEY + "=";
  for (const part of document.cookie.split(";")) {
    const c = part.trim();
    if (c.startsWith(prefix)) {
      try { return JSON.parse(decodeURIComponent(c.slice(prefix.length))); }
      catch { return null; }
    }
  }
  return null;
}
function saveIdentity() {
  if (!validIdentity(me)) return;
  me.savedAt = Date.now();
  const value = JSON.stringify(me);
  try { localStorage.setItem(IDENTITY_KEY, value); } catch (e) { console.warn("localStorage save failed", e); }
  try { writeIdentityCookie(value); } catch (e) { console.warn("cookie save failed", e); }
}
function loadIdentity() {
  let fromStorage = null;
  try { fromStorage = JSON.parse(localStorage.getItem(IDENTITY_KEY)); } catch { fromStorage = null; }
  const fromCookie = readIdentityCookie();
  const candidates = [fromStorage, fromCookie].filter(validIdentity);
  if (!candidates.length) return null;
  // אם שני המקומות קיימים אבל שונים, החדש יותר מנצח
  candidates.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  const chosen = candidates[0];
  // תיקון עצמי: כותבים את הזהות לשני המקומות ומחדשים את תוקף העוגייה
  me = chosen;
  saveIdentity();
  return chosen;
}
function clearIdentity() {
  // נקרא רק כשהשרת מאשר שהחבר באמת לא קיים, אף פעם לא בגלל כשל רשת
  try { localStorage.removeItem(IDENTITY_KEY); } catch {}
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = IDENTITY_KEY + "=; Max-Age=0; Path=/; SameSite=Lax" + secure;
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
    const existing = members.find((m) => m.name.trim().toLowerCase() === name.toLowerCase());
    if (existing) {
      // אותו שם כבר בזוג: זה אנחנו, חוזרים לזהות הקיימת במקום להיתקע על "מלא"
      me = { memberId: existing.id, coupleId: couple.id, code: couple.code, name: existing.name, token: existing.token };
      saveIdentity();
      await enterApp();
      toast("ברוכים השבים ❤️");
      return;
    }
    if (members.length >= 2) return authError("הזוג הזה כבר מלא (שני בני זוג מחוברים), ואין בו חבר בשם הזה. אם כבר הייתם בזוג, השתמשו ב\"חזרה עם קוד\" עם השם המדויק שנרשמתם איתו.");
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

/* חזרה לזוג קיים: שם + קוד צימוד משחזרים את הזהות מהשרת,
   בלי ליצור חבר חדש ובלי להיתקע על "הזוג מלא". */
async function recoverCouple() {
  const name = $("recover-name").value.trim();
  const code = $("recover-code").value.trim().toUpperCase();
  if (!name) return authError("כתבו את השם המדויק שנרשמתם איתו לזוג.");
  if (!code) return authError("הזינו את קוד הצימוד של הזוג שלכם.");
  $("btn-recover").disabled = true;
  try {
    const { data: couple, error } = await sb.from("couples")
      .select().eq("code", code).maybeSingle();
    if (error) throw error;
    if (!couple) return authError("לא נמצא זוג עם הקוד הזה. בדקו את הקוד ונסו שוב.");
    const { data: members, error: mErr } = await sb.from("members")
      .select().eq("couple_id", couple.id);
    if (mErr) throw mErr;
    const existing = members.find((m) => m.name.trim().toLowerCase() === name.toLowerCase());
    if (!existing) {
      if (members.length >= 2) {
        return authError("בזוג הזה אין חבר בשם \"" + name + "\", והוא כבר מלא. נסו את השם המדויק שנרשמתם איתו.");
      }
      return authError("בזוג הזה עוד אין חבר בשם \"" + name + "\". אם זו הפעם הראשונה, הצטרפו מהכרטיס \"הצטרפות לזוג\" למעלה.");
    }
    me = { memberId: existing.id, coupleId: couple.id, code: couple.code, name: existing.name, token: existing.token };
    saveIdentity();
    await enterApp();
    toast("ברוכים השבים ❤️");
  } catch (e) {
    authError("משהו השתבש: " + (e.message || e));
  } finally {
    $("btn-recover").disabled = false;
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
  renderPhotoDay();
  renderCountdown();
  renderDistance();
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

/* ---------- כרטיסי בית: תמונת היום, ספירה לאחור, מרחק ומיקום חי ----------
   בלי שינוי סכמה: הכל נשמר ב-game_picks הקיימת.
   photo-day / round=תאריך ישראל, countdown / round=event, city / round=home. */
function pickRow(game, round) {
  const rows = data.picks.filter((p) => p.game === game && p.round_key === String(round));
  return {
    mine: rows.find((p) => p.member_id === me.memberId) || null,
    theirs: rows.find((p) => p.member_id !== me.memberId) || null,
    rows
  };
}
function parsePick(row) {
  if (!row) return null;
  try { return JSON.parse(row.pick); } catch { return row.pick; }
}
async function saveHomePick(game, round, obj) {
  const { error } = await sb.from("game_picks").upsert({
    couple_id: me.coupleId, member_id: me.memberId,
    game, round_key: String(round), pick: JSON.stringify(obj)
  }, { onConflict: "couple_id,member_id,game,round_key" });
  if (error) { toast("לא הצלחנו לשמור: " + error.message); return false; }
  return true;
}
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371, rad = (d) => d * Math.PI / 180;
  const dLat = rad(lat2 - lat1), dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function bearingDeg(lat1, lon1, lat2, lon2) {
  const rad = (d) => d * Math.PI / 180;
  const y = Math.sin(rad(lon2 - lon1)) * Math.cos(rad(lat2));
  const x = Math.cos(rad(lat1)) * Math.sin(rad(lat2)) -
    Math.sin(rad(lat1)) * Math.cos(rad(lat2)) * Math.cos(rad(lon2 - lon1));
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function compassHe(deg) {
  return ["צפון", "צפון-מזרח", "מזרח", "דרום-מזרח", "דרום", "דרום-מערב", "מערב", "צפון-מערב"][Math.round(deg / 45) % 8];
}
function agoHe(ts) {
  if (!ts) return "";
  const sec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (sec < 45) return "עודכן עכשיו";
  if (sec < 3600) return `עודכן לפני ${Math.max(1, Math.round(sec / 60))} דק׳`;
  if (sec < 86400) return `עודכן לפני ${Math.round(sec / 3600)} שעות`;
  return `עודכן לפני ${Math.round(sec / 86400)} ימים`;
}

/* --- תמונת היום של שנינו 📸 --- */
function renderPhotoDay() {
  const { mine, theirs } = pickRow("photo-day", israelToday());
  const myImg = mine ? (parsePick(mine) || {}).img : null;
  const theirImg = theirs ? (parsePick(theirs) || {}).img : null;
  const p = partner();
  const area = $("photo-day-area");
  $("btn-photo-day").textContent = myImg ? "החלפת התמונה שלי 📷" : "העלאת התמונה שלי 📷";
  if (myImg && theirImg) {
    area.innerHTML = `<div class="polaroid-row">
      <div class="polaroid"><img src="${esc(myImg)}" alt=""><div class="who">${esc(me.name)} (אני)</div></div>
      <div class="polaroid"><img src="${esc(theirImg)}" alt=""><div class="who">${esc(p ? p.name : "בן/בת הזוג")}</div></div>
    </div>`;
  } else if (myImg) {
    area.innerHTML = `<div class="polaroid-row">
      <div class="polaroid"><img src="${esc(myImg)}" alt=""><div class="who">${esc(me.name)} (אני)</div></div>
      <div class="photo-waiting">🔒<br>${p ? `מחכים ש${esc(p.name)} יעלה/תעלה את התמונה של היום` : "כשבן/בת הזוג יצטרפו, התמונות ייחשפו יחד"}</div>
    </div>`;
  } else if (theirImg && p) {
    area.innerHTML = `<div class="photo-waiting">👀 ${esc(p.name)} כבר העלה/העלתה את תמונת היום, מחכה לך.<br>התמונה תיחשף כשתעלה/י גם.</div>`;
  } else {
    area.innerHTML = `<div class="photo-waiting">עוד לא העליתם תמונה היום.<br>מי ראשון? 📸</div>`;
  }
}
async function onPhotoDayFile(file) {
  if (!file) return;
  try {
    const url = URL.createObjectURL(file);
    const img = await new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const scale = Math.min(1, 480 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
    if (await saveHomePick("photo-day", israelToday(), { img: dataUrl, ts: Date.now() })) {
      toast("התמונה נשמרה 📸");
      await refresh();
    }
  } catch {
    toast("לא הצלחנו לקרוא את התמונה, נסו תמונה אחרת");
  }
}

/* --- ספירה לאחור לאירוע ⏳ --- */
let countdownCelebratedFor = null;
function countdownEvent() {
  const { rows } = pickRow("countdown", "event");
  let best = null;
  for (const row of rows) {
    const v = parsePick(row);
    if (v && typeof v === "object" && (!best || (v.ts || 0) > (best.ts || 0))) best = v;
  }
  return best && !best.deleted && best.date ? best : null;
}
function countdownParts(targetMs, nowMs) {
  const diff = targetMs - nowMs;
  if (diff <= 0) return { done: true, days: 0, hours: 0, minutes: 0 };
  return {
    done: false,
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff % 86400000 / 3600000),
    minutes: Math.floor(diff % 3600000 / 60000)
  };
}
function renderCountdown() {
  const ev = countdownEvent();
  const disp = $("countdown-display");
  $("btn-countdown-clear").classList.toggle("hidden", !ev);
  if (!ev) {
    disp.innerHTML = `<p class="muted">אין אירוע עדיין. קבעו משהו שמחכים לו ביחד ❤️</p>`;
    return;
  }
  if (document.activeElement !== $("countdown-title")) $("countdown-title").value = ev.title || "";
  if (document.activeElement !== $("countdown-date")) $("countdown-date").value = ev.date;
  const target = new Date(ev.date + "T00:00:00").getTime();
  const parts = countdownParts(target, Date.now());
  const title = esc(ev.title || "האירוע שלנו");
  if (parts.done) {
    const today = israelToday();
    disp.innerHTML = `<div class="countdown-title">${title}</div>
      <div class="countdown-big">${ev.date === today ? "היום זה קורה! 🎉" : "זה כבר קרה 🎉"}</div>
      <div class="countdown-sub">${fmtDate(ev.date)} · אפשר לקבוע את האירוע הבא למטה</div>`;
    const key = ev.date + "|" + (ev.title || "");
    if (ev.date === today && countdownCelebratedFor !== key) {
      countdownCelebratedFor = key;
      rainHearts();
    }
  } else {
    const bits = [];
    if (parts.days) bits.push(`${parts.days} ימים`);
    if (parts.hours || parts.days) bits.push(`${parts.hours} שעות`);
    bits.push(`${parts.minutes} דקות`);
    disp.innerHTML = `<div class="countdown-title">${title}</div>
      <div class="countdown-big">${parts.days ? parts.days + " ימים" : bits.join(" ו")}</div>
      <div class="countdown-sub">נותרו ${bits.join(", ")} · ${fmtDate(ev.date)}</div>`;
  }
}
async function saveCountdown() {
  const title = $("countdown-title").value.trim();
  const date = $("countdown-date").value;
  if (!title) return toast("כתבו למה סופרים 🙂");
  if (!date) return toast("בחרו תאריך לאירוע 📅");
  if (await saveHomePick("countdown", "event", { title, date, ts: Date.now() })) {
    countdownCelebratedFor = null;
    toast("האירוע נשמר ⏳");
    await refresh();
  }
}
async function clearCountdown() {
  if (await saveHomePick("countdown", "event", { deleted: true, ts: Date.now() })) {
    $("countdown-title").value = "";
    $("countdown-date").value = "";
    await refresh();
  }
}

/* --- מרחק, שעה, מזג אוויר ומיקום חי 🌍📍 --- */
const weatherCache = {}; // "lat,lon" מעוגל -> { ts, text, tz }
function weatherHe(code) {
  if (code === 0) return "☀️ בהיר";
  if (code <= 2) return "🌤️ מעונן חלקית";
  if (code === 3) return "☁️ מעונן";
  if (code === 45 || code === 48) return "🌫️ ערפל";
  if (code >= 51 && code <= 57) return "🌦️ טפטוף";
  if (code >= 61 && code <= 67) return "🌧️ גשם";
  if (code >= 71 && code <= 77) return "❄️ שלג";
  if (code >= 80 && code <= 82) return "🌦️ ממטרים";
  if (code >= 85 && code <= 86) return "🌨️ שלג";
  if (code >= 95) return "⛈️ סופת רעמים";
  return "🌡️";
}
async function fetchWeather(lat, lon) {
  const key = lat.toFixed(2) + "," + lon.toFixed(2);
  const hit = weatherCache[key];
  if (hit && Date.now() - hit.ts < 10 * 60000) return hit;
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`);
    if (!r.ok) throw new Error("weather");
    const j = await r.json();
    const entry = {
      ts: Date.now(),
      tz: j.timezone || null,
      text: `${weatherHe(j.current.weather_code)} ${Math.round(j.current.temperature_2m)}°`
    };
    weatherCache[key] = entry;
    return entry;
  } catch {
    // מסמנים ניסיון כושל כדי לא להציף בקשות בכל רענון
    weatherCache[key] = { ts: Date.now(), text: hit ? hit.text : null, tz: hit ? hit.tz : null };
    return hit && hit.text ? hit : null;
  }
}
function placeOf(row) {
  const v = parsePick(row);
  if (!v || typeof v !== "object" || v.off) return null;
  if (typeof v.lat !== "number" || typeof v.lon !== "number") return null;
  return v;
}
function localTimeHe(tz) {
  try {
    return new Intl.DateTimeFormat("he-IL", {
      timeZone: tz || undefined, hour: "2-digit", minute: "2-digit"
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("he-IL", { hour: "2-digit", minute: "2-digit" }).format(new Date());
  }
}
function placeBoxHtml(who, place) {
  if (!place) {
    return `<div class="place-box"><div class="who">${esc(who)}</div>
      <div class="place-meta">עוד אין מיקום.<br>מפעילים שיתוף חי או מזינים עיר.</div></div>`;
  }
  const wKey = place.lat.toFixed(2) + "," + place.lon.toFixed(2);
  const w = weatherCache[wKey];
  const tz = place.tz || (w && w.tz);
  const live = place.source === "live";
  return `<div class="place-box"><div class="who">${esc(who)}${live ? " 📍 חי" : ""}</div>
    <div class="place-name">${esc(place.name || (live ? "מיקום חי" : "עיר"))}</div>
    <div>🕐 ${localTimeHe(tz)}${w && w.text ? " · " + esc(w.text) : ""}</div>
    <div class="place-meta">${live ? agoHe(place.ts) : "עיר קבועה · " + agoHe(place.ts)}</div></div>`;
}
function renderDistance() {
  const { mine, theirs } = pickRow("city", "home");
  const myPlace = placeOf(mine);
  const theirPlace = placeOf(theirs);
  const p = partner();
  const main = $("distance-main");
  if (myPlace && theirPlace) {
    const km = haversineKm(myPlace.lat, myPlace.lon, theirPlace.lat, theirPlace.lon);
    const dist = km < 1 ? `${Math.max(0, Math.round(km * 1000))} מטר` :
      `${km < 10 ? km.toFixed(1) : Math.round(km).toLocaleString("he-IL")} ק"מ`;
    const dir = compassHe(bearingDeg(myPlace.lat, myPlace.lon, theirPlace.lat, theirPlace.lon));
    const maps = `https://www.google.com/maps/search/?api=1&query=${theirPlace.lat},${theirPlace.lon}`;
    main.innerHTML = `<div class="distance-big">${dist}</div>
      <div class="distance-dir">🧭 ${esc(p ? p.name : "בן/בת הזוג")} בכיוון ${dir} ממך ·
      <a href="${maps}" target="_blank" rel="noopener">פתיחה במפה</a></div>`;
  } else {
    main.innerHTML = `<div class="distance-dir">כשלשניכם יהיה מיקום, תראו כאן את המרחק ביניכם ❤️</div>`;
  }
  $("distance-people").innerHTML = `<div class="place-row">
    ${placeBoxHtml(me.name + " (אני)", myPlace)}
    ${placeBoxHtml(p ? p.name : "בן/בת הזוג", theirPlace)}
  </div>`;
  const toggle = $("live-loc-toggle");
  if (document.activeElement !== toggle) toggle.checked = liveLocOn();
  // מזג אוויר ברקע, ואז ציור מחדש רק אם הגיע משהו חדש
  for (const place of [myPlace, theirPlace]) {
    if (!place) continue;
    const key = place.lat.toFixed(2) + "," + place.lon.toFixed(2);
    const hit = weatherCache[key];
    if (!hit || Date.now() - hit.ts >= 10 * 60000) {
      fetchWeather(place.lat, place.lon).then((w) => { if (w && data) renderDistance(); });
    }
  }
}
function distanceMsg(msg) {
  const el = $("distance-msg");
  el.textContent = msg || "";
  el.classList.toggle("hidden", !msg);
}
async function saveManualCity() {
  const name = $("city-input").value.trim();
  if (!name) return toast("כתבו שם עיר קודם 🙂");
  $("btn-city-save").disabled = true;
  distanceMsg("מחפשים את העיר...");
  try {
    const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=he&format=json`);
    if (!r.ok) throw new Error("net");
    const j = await r.json();
    const hit = j.results && j.results[0];
    if (!hit) {
      distanceMsg(`לא מצאנו עיר בשם "${name}". בדקו את האיות ונסו שוב.`);
      return;
    }
    if (liveLocOn()) await stopLiveLocation(false); // עיר ידנית מחליפה שיתוף חי
    const place = {
      name: hit.name + (hit.country ? ", " + hit.country : ""),
      lat: hit.latitude, lon: hit.longitude,
      tz: hit.timezone || null, source: "city", ts: Date.now()
    };
    if (await saveHomePick("city", "home", place)) {
      localStorage.setItem("beyahad-manual-city", JSON.stringify(place));
      $("city-input").value = "";
      distanceMsg("");
      toast("העיר נשמרה 🌍");
      await refresh();
    }
  } catch {
    distanceMsg("אין חיבור כרגע, לא הצלחנו לחפש את העיר. נסו שוב בעוד רגע.");
  } finally {
    $("btn-city-save").disabled = false;
  }
}

/* מיקום חי: watchPosition, עדכון רק אחרי 100 מטר או 60 שניות */
let liveWatchId = null;
let liveLastPos = null;   // { lat, lon }
let liveLastSent = null;  // { lat, lon, ts }
let livePlaceName = null; // { name, lat, lon }
let liveHeartbeat = null;
function liveLocOn() {
  return liveWatchId !== null || localStorage.getItem("beyahad-live-loc") === "1";
}
async function reverseName(lat, lon) {
  if (livePlaceName && haversineKm(lat, lon, livePlaceName.lat, livePlaceName.lon) < 1) {
    return livePlaceName.name;
  }
  try {
    const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=he`);
    if (!r.ok) throw new Error("geo");
    const j = await r.json();
    const name = j.city || j.locality || j.principalSubdivision || "מיקום חי";
    livePlaceName = { name, lat, lon };
    return name;
  } catch {
    return livePlaceName ? livePlaceName.name : "מיקום חי";
  }
}
async function sendLivePosition(lat, lon, force) {
  const now = Date.now();
  if (!force && liveLastSent) {
    const movedM = haversineKm(lat, lon, liveLastSent.lat, liveLastSent.lon) * 1000;
    if (movedM < 100 && now - liveLastSent.ts < 60000) return;
  }
  liveLastSent = { lat, lon, ts: now };
  const name = await reverseName(lat, lon);
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  await saveHomePick("city", "home", { name, lat, lon, tz, source: "live", ts: now });
  if (data) await refresh();
}
function startLiveLocation(userInitiated) {
  if (!("geolocation" in navigator)) {
    distanceMsg("הדפדפן הזה לא תומך במיקום. אפשר להזין עיר ידנית למטה.");
    localStorage.setItem("beyahad-live-loc", "0");
    $("live-loc-toggle").checked = false;
    return;
  }
  localStorage.setItem("beyahad-live-loc", "1");
  if (liveWatchId !== null) return;
  distanceMsg("מבקשים הרשאת מיקום מהטלפון...");
  liveWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      distanceMsg("");
      liveLastPos = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      sendLivePosition(liveLastPos.lat, liveLastPos.lon, false);
    },
    (err) => {
      const denied = err && err.code === 1;
      distanceMsg(denied
        ? "הרשאת המיקום נדחתה. אפשר לאשר בהגדרות הדפדפן, או להזין עיר ידנית למטה."
        : "לא הצלחנו לקבל מיקום כרגע. בדקו שהמיקום דלוק בטלפון ונסו שוב.");
      stopLiveLocation(true, true); // גם מוחק מיקום מדויק ישן מהשרת
      if (userInitiated) toast("שיתוף המיקום לא הופעל 📍");
    },
    { enableHighAccuracy: true, maximumAge: 30000, timeout: 20000 }
  );
  // פעימת לב: גם בלי תנועה, עדכון פעם בדקה כדי שיראו שהשיתוף חי
  liveHeartbeat = setInterval(() => {
    if (liveLastPos) sendLivePosition(liveLastPos.lat, liveLastPos.lon, false);
  }, 60000);
}
async function stopLiveLocation(restoreManual, keepMsg) {
  if (liveWatchId !== null) navigator.geolocation.clearWatch(liveWatchId);
  liveWatchId = null;
  liveLastPos = null;
  liveLastSent = null;
  if (liveHeartbeat) clearInterval(liveHeartbeat);
  liveHeartbeat = null;
  localStorage.setItem("beyahad-live-loc", "0");
  $("live-loc-toggle").checked = false;
  if (!keepMsg) distanceMsg("");
  if (!me || !data) return;
  // כיבוי מוחק את המיקום המדויק מהשרת; אם יש עיר ידנית שמורה, חוזרים אליה
  let manual = null;
  try { manual = JSON.parse(localStorage.getItem("beyahad-manual-city")); } catch { manual = null; }
  if (restoreManual && manual && typeof manual.lat === "number") {
    await saveHomePick("city", "home", { ...manual, source: "city", ts: Date.now() });
  } else if (restoreManual) {
    await saveHomePick("city", "home", { off: true, ts: Date.now() });
  }
  if (restoreManual) await refresh();
}
async function onLiveLocToggle() {
  if ($("live-loc-toggle").checked) {
    startLiveLocation(true);
    toast("שיתוף מיקום חי הופעל 📍");
  } else {
    await stopLiveLocation(true);
    toast("שיתוף המיקום כובה");
  }
}
async function resumeLiveLocation() {
  if (localStorage.getItem("beyahad-live-loc") !== "1") return;
  // ממשיכים אוטומטית רק אם ההרשאה כבר ניתנה, בלי להקפיץ בקשה בפתיחה
  try {
    if (navigator.permissions && navigator.permissions.query) {
      const st = await navigator.permissions.query({ name: "geolocation" });
      if (st.state !== "granted") {
        localStorage.setItem("beyahad-live-loc", "0");
        if (data) renderDistance();
        return;
      }
    }
  } catch { /* ממשיכים לניסיון רגיל */ }
  startLiveLocation(false);
}

/* ---------- נועז מאוד 🔥🔥 (רמה נועזת אחת, לזוג בוגר בהסכמה) ---------- */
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
  { truth: "איך אתה/את הכי אוהב/ת שיורדים לך, בדיוק?", dare: "תרד/י לפרטנר שלך במשך דקה שלמה" },
  { truth: "מה הדבר הכי גס שהיית רוצה שאעשה לך?", dare: "תוריד/י פריט לבוש אחד לבחירת הפרטנר" },
  { truth: "איפה הכי בא לך שהפה שלי יהיה עכשיו?", dare: "תרד/י לפרטנר במשך שתי דקות, בלי ידיים" },
  { truth: "מה היית רוצה שאעשה לך ביד?", dare: "תענג/י את הפרטנר ביד במשך שתי דקות, בקצב שהוא/היא בוחר/ת" },
  { truth: "איזו תנוחה הכי מטריפה אותך איתי?", dare: "תוביל/י את הפרטנר לתנוחה שבא לך ותישארו ככה דקה" },
  { truth: "מה הפנטזיה הכי מלוכלכת שלך שלא סיפרת לי?", dare: "תתפשט/י לגמרי מול הפרטנר, פריט אחרי פריט" },
  { truth: "איך היית רוצה שאגמור אותך?", dare: "תענג/י את הפרטנר בפה עד שהוא/היא אומר/ת לעצור" },
  { truth: "מה הכי מדליק אותך: מהר וחזק או לאט ומתגרה?", dare: "שב/י על הפרטנר ותרכב/י עליו/ה לאט במשך דקה" },
  { truth: "איזה חלק בגוף שלי הכי בא לך לטעום?", dare: "תלקק/י את הפרטנר מהצוואר ומטה, כמה נמוך שתרצה/י" },
  { truth: "מה היית עושה לי אם הייתי קשור/ה בעדינות?", dare: "קשור/י את ידי הפרטנר בעדינות ותעשה/י בו/ה מה שבא לך במשך דקה" },
  { truth: "איפה הכי בא לך שנעשה את זה בבית?", dare: "קח/י את הפרטנר למקום שהוא/היא בוחר/ת ותתחילו שם" },
  { truth: "מה המילה הכי גסה שמדליקה אותך במיטה?", dare: "תגיד/י לפרטנר בדיוק מה אתה/את הולך/ת לעשות לו/לה, בלי צנזורה" },
  { truth: "איך אתה/את הכי אוהב/ת לגמור?", dare: "תגרום/י לפרטנר לגמור, בדרך שהוא/היא הכי אוהב/ת" },
  { truth: "מה הדבר הכי פרוע שעשינו שהיית חוזר/ת עליו עכשיו?", dare: "מקלחת ביחד, ידיים ופה בכל מקום, חמש דקות" },
  { truth: "איזה סוד חם עליך עוד לא סיפרת לי?", dare: "קוביית קרח אחת, לאורך הגב שלי, לאט" },
  { truth: "מה הדבר הכי גס שהיית רוצה שאעשה לך עכשיו, בלי לעצור?", dare: "תרד/י לפרטנר שלך במשך שלוש דקות, בלי ידיים" },
  { truth: "איך אתה/את הכי אוהב/ת שמענגים אותך ביד, מהר או לאט?", dare: "תענג/י את הפרטנר ביד במשך שלוש דקות, בקצב שהוא/היא מכתיב/ה" },
  { truth: "מה היית רוצה שאעשה לך עם הפה עד שתגמור/י?", dare: "תענג/י את הפרטנר בפה וביד לסירוגין במשך שלוש דקות" },
  { truth: "איזה פריט לבוש שלי הכי בא לך לקרוע ממני?", dare: "תוריד/י את כל הבגדים לבחירת הפרטנר, פריט אחרי פריט" },
  { truth: "מה התנוחה הכי פרועה שהיית רוצה לנסות איתי הלילה?", dare: "תוביל/י את הפרטנר לתנוחה שבחרת ותתנועעו ככה שתי דקות" },
  { truth: "איפה הכי בא לך שהיד שלי תהיה מתחת לבגדים עכשיו?", dare: "שים/י יד בין הרגליים של הפרטנר מתחת לבגדים במשך שתי דקות" },
  { truth: "מה היית רוצה שאלחש לך תוך כדי שאני מענג/ת אותך?", dare: "תענג/י את הפרטנר ביד ותלחש/י לו/לה דברים גסים באוזן" },
  { truth: "כמה זמן היית רוצה שארד לך בלי לעצור?", dare: "תרד/י לפרטנר ועצור/י רגע לפני הסוף, שלוש פעמים ברצף" },
  { truth: "מה הדבר הכי מלוכלך שהיית רוצה שנעשה במקלחת?", dare: "מקלחת ביחד: תענג/י את הפרטנר ביד ובפה, חמש דקות" },
  { truth: "איך היית רוצה שאתפשט מולך הלילה?", dare: "סטריפטיז מלא מול הפרטנר, עד הסוף, בלי למהר" },
  { truth: "מה היית עושה לי אם הייתי כבול/ה בעדינות וכולי שלך?", dare: "קשור/י את ידי הפרטנר בעדינות ותענג/י אותו/ה במשך שלוש דקות" },
  { truth: "איזה סוד גס על הגוף שלך עוד לא גילית לי?", dare: "תן/י לפרטנר לבחור: יד, פה או גוף צמוד, ותבצע/י שלוש דקות" },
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
  "מה היית רוצה שיקרה בינינו הלילה, בפרטי פרטים?",
  "מה הדבר הכי גס שהיית רוצה שאעשה לך ביד?",
  "איך אתה/את הכי אוהב/ת שיורדים לך, מהר, לאט או עם ידיים?",
  "מה היית רוצה שאעשה לך עד שתגמור/י?",
  "איזו תנוחה הכי בא לך לנסות איתי עכשיו?",
  "מה היית רוצה ללחוש לי תוך כדי?",
  "איפה הכי בא לך שהפה שלי יהיה הלילה?",
  "מה הפנטזיה הכי פרועה שלך עלינו במקלחת?",
  "כמה פעמים היית רוצה לגמור הלילה, ואיך?"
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
  "תרד/י לפרטנר שלך במשך דקה שלמה",
  "תוריד/י פריט לבוש אחד לבחירת הפרטנר",
  "תרד/י לפרטנר במשך שתי דקות, בלי ידיים",
  "תענג/י את הפרטנר ביד במשך שתי דקות",
  "תענג/י את הפרטנר בפה עד שהוא/היא אומר/ת לעצור",
  "תתפשט/י לגמרי מול הפרטנר, לאט",
  "שב/י על הפרטנר ותרכב/י עליו/ה במשך דקה",
  "תלקק/י את הפרטנר מהצוואר ומטה, כמה נמוך שתרצה/י",
  "שים/י יד בין הרגליים של הפרטנר מתחת לבגדים, דקה שלמה",
  "תגרום/י לפרטנר לגמור, בדרך שהוא/היא בוחר/ת",
  "קשור/י את ידי הפרטנר בעדינות ותענג/י אותו/ה במשך דקה",
  "כיסוי עיניים לפרטנר, ותענג/י אותו/ה ביד ובפה לסירוגין",
  "תוריד/י לפרטנר את התחתונים עם הפה",
  "מקלחת ביחד: תרחץ/י את הפרטנר בכל הגוף, לאט",
  "תשכב/י על הגב ותן/י לפרטנר לעשות בך מה שבא לו/לה במשך דקה",
  "תגיד/י לפרטנר בדיוק מה אתה/את הולך/ת לעשות לו/לה, ואז תעשה/י את זה",
  "נשיקות וליקוקים בכל הגוף, מהצוואר ומטה, שתי דקות",
  "תענג/י את עצמך מול הפרטנר במשך דקה",
  "תבחר/י תנוחה ותוביל/י את הפרטנר אליה עכשיו",
  "עיסוי עם שמן בין הרגליים, דקה שלמה",
  "תרד/י לפרטנר ותעצור/י רגע לפני הסוף, שלוש פעמים",
  "תלחש/י לפרטנר את הדבר הכי גס שעובר לך בראש תוך כדי מגע",
  "תוריד/י שני פריטי לבוש לבחירת הפרטנר",
  "תן/י לפרטנר לבחור: יד, פה או גוף, ותבצע/י במשך דקה",
  "תקרב/י אותי לקיר ותנשק/י אותי כמו בסרט",
  "תרד/י לפרטנר שלך במשך שלוש דקות, בלי ידיים",
  "תענג/י את הפרטנר ביד במשך שלוש דקות, בקצב שהוא/היא בוחר/ת",
  "תענג/י את הפרטנר בפה וביד לסירוגין, שתי דקות",
  "תוריד/י את כל הבגדים לבחירת הפרטנר, לאט",
  "שים/י יד בין הרגליים של הפרטנר מתחת לבגדים, שתי דקות",
  "תרד/י לפרטנר ועצור/י רגע לפני הסוף, שלוש פעמים",
  "שב/י על הפרטנר בלי בגדים ותרכב/י עליו/ה שתי דקות",
  "תגרום/י לפרטנר לגמור ביד, בלי לעצור באמצע",
  "תגרום/י לפרטנר לגמור בפה, בדרך שהוא/היא הכי אוהב/ת",
  "מקלחת ביחד: ידיים ופה בכל מקום, חמש דקות",
  "קשור/י את ידי הפרטנר בעדינות ותענג/י אותו/ה שלוש דקות",
  "תן/י לפרטנר לבחור איך תענג/י אותו/ה, ותבצע/י עד הסוף"
];

/* ---------- קיצוני 🔥🔥🔥: רק משימות מיניות, בלי שאלות ---------- */
const EXTREME_MISSIONS = [
  "תרד/י לפרטנר שלך במשך דקה שלמה, בלי לעצור",
  "תוריד/י פריט לבוש אחד לבחירת הפרטנר, לאט",
  "תרד/י לפרטנר במשך שתי דקות, בלי ידיים",
  "תענג/י את הפרטנר ביד במשך שלוש דקות, בקצב שהוא/היא מכתיב/ה",
  "תתפשט/י לגמרי מול הפרטנר, פריט אחרי פריט",
  "שב/י על הפרטנר בלי בגדים ותרכב/י עליו/ה שתי דקות",
  "תגרום/י לפרטנר לגמור בפה, בדרך שהוא/היא הכי אוהב/ת",
  "תגרום/י לפרטנר לגמור ביד, בלי לעצור באמצע",
  "שים/י יד בין הרגליים של הפרטנר מתחת לבגדים, שלוש דקות",
  "תרד/י לפרטנר ועצור/י רגע לפני הסוף, שלוש פעמים ברצף",
  "מקלחת ביחד: ידיים ופה בכל מקום, חמש דקות",
  "קשור/י את ידי הפרטנר בעדינות ותענג/י אותו/ה שלוש דקות",
  "כיסוי עיניים לפרטנר, ותענג/י אותו/ה ביד ובפה לסירוגין",
  "תוריד/י לפרטנר את התחתונים עם הפה",
  "תענג/י את עצמך מול הפרטנר במשך שתי דקות",
  "תן/י לפרטנר לבחור: יד, פה או גוף צמוד, ותבצע/י עד הסוף",
  "תרד/י לפרטנר שלך במשך שלוש דקות, בלי ידיים",
  "תענג/י את הפרטנר בפה וביד לסירוגין, שלוש דקות",
  "תוריד/י את כל הבגדים לבחירת הפרטנר",
  "תוביל/י את הפרטנר לתנוחה שהוא/היא בוחר/ת ותתנועעו ככה שלוש דקות",
  "עיסוי עם שמן בין הרגליים של הפרטנר, שלוש דקות",
  "תלקק/י את הפרטנר מהצוואר ומטה, כמה נמוך שתרצה/י",
  "תשכב/י על הגב ותן/י לפרטנר לעשות בך מה שבא לו/לה, שלוש דקות",
  "תלחש/י לפרטנר את הדבר הכי גס שעובר לך בראש תוך כדי שאתה/את מענג/ת אותו/ה ביד",
  "סטריפטיז מלא מול הפרטנר, עד הסוף, בלי למהר",
  "תרד/י לפרטנר עד שהוא/היא אומר/ת לעצור, ואז עוד חצי דקה",
  "תענג/י את הפרטנר ביד עד רגע לפני הסוף, עצור/י, וחזור/י על זה שלוש פעמים",
  "תקרב/י את הפרטנר לקיר, תוריד/י לו/לה את הבגדים ותנשק/י בכל הגוף",
  "תן/י לפרטנר להכתיב בדיוק איך תענג/י אותו/ה, ותבצע/י בלי לשאול שאלות",
  "תרד/י לפרטנר במקלחת, שתי דקות",
  "שב/י על הפנים של הפרטנר ותן/י לו/לה לענג אותך דקה שלמה",
  "תענג/י את הפרטנר עם הפה והיד ביחד, שתי דקות",
  "תוריד/י שני פריטי לבוש לבחירת הפרטנר ואז תרד/י לו/לה דקה",
  "קשור/י את ידי הפרטנר בעדינות, כיסוי עיניים, ותענג/י אותו/ה בפה",
  "תגרום/י לפרטנר לגמור פעמיים, בדרכים שונות",
  "תתנועע/י על הפרטנר בלי בגדים עד שהוא/היא מתחנן/ת לעוד",
  "תרד/י לפרטנר במשך חמש דקות, עם הפסקות התגרות באמצע",
  "תענג/י את הפרטנר ביד מתחת לשמיכה, שלוש דקות, בלי להסתכל",
  "תן/י לפרטנר לבחור מקום בבית, ותענג/י אותו/ה שם ביד ובפה",
  "תוריד/י לפרטנר את כל הבגדים עם הפה והידיים, לאט",
  "שב/י מול הפרטנר ותענג/י את עצמך עד שהוא/היא לא יכול/ה יותר",
  "תרד/י לפרטנר ותלחש/י לו/לה דברים גסים בין לבין",
  "תענג/י את הפרטנר ביד בקצב הכי מהר שהוא/היא מבקש/ת, דקה שלמה",
  "תוביל/י את הפרטנר למיטה, תוריד/י לו/לה הכל ותענג/י אותו/ה עד הסוף",
  "חמש דקות של ידיים ופה בכל מקום, בלי דיבורים",
  "תגרום/י לפרטנר לגמור, ואז מיד תתחיל/י שוב מהתחלה",
  "תרד/י לפרטנר שתי דקות, ואז תחליפו תפקידים",
  "תן/י לפרטנר שלוש דקות לעשות בך מה שהוא/היא רוצה, בלי להתנגד"
];
const FREE_EXTREME_MISSIONS = [
  "תרד/י לפרטנר דקה שלמה, בלי ידיים",
  "תענג/י את הפרטנר ביד שתי דקות, בקצב שהוא/היא בוחר/ת",
  "תוריד/י פריט לבוש לבחירת הפרטנר ואז תנשק/י אותו/ה בכל הגוף",
  "תגרום/י לפרטנר לגמור בדרך שהוא/היא הכי אוהב/ת",
  "שים/י יד בין הרגליים של הפרטנר מתחת לבגדים, שתי דקות",
  "שב/י על הפרטנר בלי בגדים ותרכב/י עליו/ה דקה",
  "תרד/י לפרטנר ועצור/י רגע לפני הסוף, פעמיים",
  "תתפשט/י לגמרי מול הפרטנר, לאט",
  "מקלחת ביחד: תענג/י את הפרטנר ביד ובפה",
  "כיסוי עיניים לפרטנר ותענג/י אותו/ה איך שבא לך",
  "תוריד/י לפרטנר את התחתונים עם הפה",
  "תענג/י את עצמך מול הפרטנר דקה שלמה",
  "קשור/י את ידי הפרטנר בעדינות ותענג/י אותו/ה שלוש דקות",
  "תרד/י לפרטנר שלוש דקות, בלי לעצור",
  "תענג/י את הפרטנר בפה עד שהוא/היא אומר/ת לעצור",
  "תן/י לפרטנר לבחור איך תענג/י אותו/ה, ותבצע/י עד הסוף",
  "עיסוי שמן בין הרגליים, שתי דקות",
  "תלקק/י את הפרטנר מהצוואר ומטה",
  "תוביל/י את הפרטנר לתנוחה שבא לך ותתנועעו שתי דקות",
  "תלחש/י דברים גסים באוזן תוך כדי עינוג ביד",
  "תרד/י לפרטנר שתי דקות ואז תחליפו",
  "תגרום/י לפרטנר לגמור ביד, בלי לעצור",
  "תגרום/י לפרטנר לגמור בפה, בלי לעצור",
  "תוריד/י את כל הבגדים לבחירת הפרטנר",
  "שב/י על הפנים של הפרטנר דקה",
  "תענג/י את הפרטנר ביד ובפה לסירוגין, שלוש דקות",
  "תשכב/י ותן/י לפרטנר שלוש דקות לעשות בך מה שבא לו/לה",
  "תרד/י לפרטנר במקלחת, דקה שלמה",
  "תענג/י את הפרטנר ביד עד רגע לפני הסוף, שלוש פעמים",
  "חמש דקות ידיים ופה בכל מקום, בלי דיבורים",
  "תקרב/י את הפרטנר לקיר ותוריד/י לו/לה את הבגדים",
  "סטריפטיז מלא, עד הסוף",
  "תרד/י לפרטנר חמש דקות עם התגרות באמצע",
  "תענג/י את הפרטנר ביד מתחת לשמיכה, שלוש דקות",
  "תן/י לפרטנר להכתיב את הקצב ותבצע/י",
  "תגרום/י לפרטנר לגמור פעמיים",
  "תתנועע/י על הפרטנר בלי בגדים שתי דקות",
  "קשור/י וכסה עיניים, ותענג/י בפה",
  "תוריד/י שני פריטים לבחירת הפרטנר ואז תרד/י לו/לה",
  "תבחר/י מקום בבית ותענג/י שם את הפרטנר עד הסוף"
];

/* ---------- משחקים ---------- */
const GAMES = {
  thisorthat: { title: "זה או זה", deck: THIS_OR_THAT, type: "choice" },
  knowme: { title: "כמה אתה מכיר אותי", deck: KNOW_ME, type: "knowme" },
  never: { title: "אף פעם לא", deck: NEVER_HAVE_I, type: "never" },
  truthdare: { title: "אמת או חובה", deck: TRUTH_OR_DARE, type: "truthdare" },
  thisorthat_hot: { title: "זה או זה 🔥🔥", deck: HOT_THIS_OR_THAT, type: "choice", spicy: true, hot: true, level: 2 },
  knowme_hot: { title: "מכיר אותי 🔥🔥", deck: HOT_KNOW_ME, type: "knowme", spicy: true, hot: true, level: 2 },
  truthdare_hot: { title: "אמת או חובה 🔥🔥", deck: HOT_TRUTH_OR_DARE, type: "truthdare", spicy: true, hot: true, level: 2 },
  missions_extreme: { title: "משימות קיצוני 🔥🔥🔥", deck: EXTREME_MISSIONS, type: "missions", spicy: true, hot: true, extreme: true, level: 3 }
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
  choiceItems: ["בוקר מוקדם", "לילה ארוך", "ים", "הרים", "עיר גדולה", "כפר שקט", "סרט בבית", "קולנוע", "בישול ביחד", "מסעדה", "טיול רגלי", "נסיעה ארוכה", "קפה", "תה", "מתוק", "מלוח", "קיץ", "חורף", "ריקודים", "שקט", "הרפתקה", "מנוחה", "צחוקים", "שיחה עמוקה", "זריחה", "שקיעה", "כלב", "חתול", "ספר טוב", "סדרה ממכרת"],
  neverActions: ["נרדמתי באמצע שיחה", "שרתי בקולי קולות במקלחת", "רקדתי לבד בבית", "אכלתי קינוח לפני הארוחה", "שלחתי הודעה לאדם הלא נכון", "בכיתי מסרט", "דיברתי עם חיית מחמד", "שכחתי יום הולדת חשוב", "ניסיתי מתכון והרסתי אותו", "צפיתי בסדרה שלמה ביום", "איחרתי לדייט", "עשיתי כאילו אני בטלפון", "אכלתי חטיף של מישהו אחר", "נשארתי ער/ה כל הלילה", "רקדתי מול המראה", "דיברתי לעצמי בקול רם"],
  knowTopics: ["המאכל האהוב", "השיר האהוב", "המקום האהוב", "הסרט האהוב", "החלום הכי גדול", "הפחד הכי מצחיק", "ההרגל הכי מוזר", "המתנה הכי טובה", "הזיכרון הכי מתוק", "הדבר שהכי מרגיע", "הצבע האהוב", "החיה האהובה", "העונה האהובה", "המשקה האהוב"],
  knowContexts: ["", "בבוקר", "בערב", "בחופשה", "ביום גשום", "כשעייפים", "כשחוגגים", "בסוף שבוע", "בבית", "בחוץ", "עם חברים", "ביום חופש"],
  hotTouches: ["נשיקות מהצוואר ומטה", "עיסוי עם שמן חם", "קרח לאורך הגב", "ידיים נודדות מתחת לבגדים", "נשיקות בכל הגוף", "חיבוק צמוד לקיר", "לחישות מלוכלכות באוזן", "התגרות בלי לגעת"],
  hotWords: ["הפנטזיה הכי מלוכלכת שלך עלינו", "מה תעשה/י לי הלילה", "איפה הכי בא לך שאגע בך", "מה הכי מטריף אותך בי", "איזה משחק פרוע בא לך"],
  hotPlaces: ["במיטה, באור נרות", "במקלחת חמה", "בג׳קוזי", "על הספה, בית ריק", "מול המראה", "בחופשה, רק שנינו"],
  hotChoiceItems: ["כיסוי עיניים", "ידיים קשורות בעדינות", "קרח על העור", "שמן חם", "סטריפטיז איטי", "בגדים נקרעים", "התגרות ארוכה", "ישר לעניין", "משחק תפקידים", "ספונטני ופרוע", "מראה", "חושך מוחלט", "מקלחת לוהטת", "לילה בלי שינה", "להוביל", "להתמסר"],
  hotKnowTopics: ["הנקודה הכי מטריפה בגוף", "הפנטזיה הכי מלוכלכת", "הקצב הכי נכון במיטה", "המגע הכי מדליק", "המילה הכי חמה", "המקום הכי פרוע בבית", "הדרך הכי מדליקה לפתות אותו/ה", "הלבוש הכי מטריף"],
  hotKnowContexts: ["בלילה", "כשאנחנו לבד", "בחופשה", "אחרי ערב רומנטי", "בבוקר במיטה", "בג׳קוזי", "באור נרות"],
  hotDurations: ["דקה שלמה", "שתי דקות", "שלוש דקות", "חמש דקות", "עד שהפרטנר אומר/ת לעצור", "עד שהפרטנר גומר/ת"],
  hotDareActions: ["תרד/י לפרטנר שלך", "תענג/י את הפרטנר ביד", "תענג/י את הפרטנר בפה", "שים/י יד בין הרגליים של הפרטנר מתחת לבגדים", "תלקק/י את הפרטנר מהצוואר ומטה", "שב/י על הפרטנר ותרכב/י עליו/ה לאט", "תנשק/י ותלקק/י את הפרטנר בכל הגוף", "עיסוי עם שמן בין הרגליים של הפרטנר", "תתנועע/י על הפרטנר בלי בגדים", "תענג/י את הפרטנר ביד ובפה לסירוגין", "תגרום/י לפרטנר לגמור ביד", "תגרום/י לפרטנר לגמור בפה", "תרד/י לפרטנר בלי ידיים", "תענג/י את הפרטנר ביד בקצב שהוא/היא מכתיב/ה"],
  hotStripItems: ["פריט לבוש אחד", "שני פריטי לבוש", "החולצה", "המכנסיים", "התחתונים", "הכל, עד הסוף"],
  extremeActions: ["תרד/י לפרטנר שלך", "תענג/י את הפרטנר ביד", "תענג/י את הפרטנר בפה", "שים/י יד בין הרגליים של הפרטנר מתחת לבגדים", "שב/י על הפרטנר בלי בגדים ותרכב/י עליו/ה", "תלקק/י את הפרטנר מהצוואר ומטה", "עיסוי עם שמן בין הרגליים של הפרטנר", "תענג/י את הפרטנר ביד ובפה לסירוגין", "תרד/י לפרטנר בלי ידיים", "תענג/י את הפרטנר ביד בקצב שהוא/היא מכתיב/ה", "תתנועע/י על הפרטנר בלי בגדים", "תנשק/י ותלקק/י את הפרטנר בכל הגוף"],
  extremeDurations: ["דקה שלמה", "שתי דקות", "שלוש דקות", "חמש דקות", "עד שהפרטנר אומר/ת לעצור", "עד שהפרטנר גומר/ת", "עד רגע לפני הסוף, שלוש פעמים"],
  extremePlaces: ["במיטה", "במקלחת", "על הספה", "מול המראה", "צמוד לקיר", "בחדר חשוך", "מתחת לשמיכה"]
};

function generatedExtremeMission() {
  return pickOne([
    () => `${pickOne(GEN.extremeActions)} במשך ${pickOne(GEN.extremeDurations)}`,
    () => `${pickOne(GEN.extremeActions)} ${pickOne(GEN.extremePlaces)}, במשך ${pickOne(GEN.extremeDurations)}`,
    () => `תוריד/י ${pickOne(GEN.hotStripItems)} לבחירת הפרטנר, ואז ${pickOne(GEN.extremeActions)} במשך ${pickOne(GEN.extremeDurations)}`,
    () => `תן/י לפרטנר לבחור איך תענג/י אותו/ה ${pickOne(GEN.extremePlaces)}, ותבצע/י במשך ${pickOne(GEN.extremeDurations)}`,
    () => `${pickOne(GEN.extremeActions)} במשך ${pickOne(GEN.extremeDurations)}, ואז תחליפו תפקידים`,
    () => `תגרום/י לפרטנר לגמור ${pickOne(["ביד", "בפה", "בדרך שהוא/היא הכי אוהב/ת"])} ${pickOne(GEN.extremePlaces)}`,
    () => `קשור/י את ידי הפרטנר בעדינות ${pickOne(GEN.extremePlaces)} ותענג/י אותו/ה במשך ${pickOne(GEN.extremeDurations)}`,
    () => `כיסוי עיניים לפרטנר ${pickOne(GEN.extremePlaces)}, ו${pickOne(GEN.extremeActions)} במשך ${pickOne(GEN.extremeDurations)}`
  ])();
}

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
    () => `${pickOne(GEN.hotDareActions)} במשך ${pickOne(GEN.hotDurations)}`,
    () => `${pickOne(GEN.hotDareActions)} במשך ${pickOne(GEN.hotDurations)}, בקצב שהפרטנר בוחר/ת`,
    () => `תוריד/י ${pickOne(GEN.hotStripItems)} לבחירת הפרטנר`,
    () => `תן/י לפרטנר לבחור איך תענג/י אותו/ה במשך ${pickOne(GEN.hotDurations)}`,
    () => `${pickOne(GEN.hotDareActions)} ${pickOne(GEN.hotPlaces)}, במשך ${pickOne(GEN.hotDurations)}`,
    () => `תגרום/י לפרטנר לגמור, בדרך שהוא/היא הכי אוהב/ת`,
    () => `תבחר/י מקום ${pickOne(GEN.hotPlaces)} ותוביל/י אותי לשם`,
    () => `${pickOne(GEN.hotDareActions)} במשך ${pickOne(GEN.hotDurations)}, ואז תחליפו תפקידים`,
    () => `תוריד/י ${pickOne(GEN.hotStripItems)} ואז ${pickOne(GEN.hotDareActions)} במשך ${pickOne(GEN.hotDurations)}`,
    () => `תן/י לפרטנר להכתיב את הקצב: ${pickOne(GEN.hotDareActions)} במשך ${pickOne(GEN.hotDurations)}`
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
  if (game.type === "missions") {
    return Math.random() < 0.5
      ? pickOne(game.deck.concat(FREE_EXTREME_MISSIONS))
      : generatedExtremeMission();
  }
  if (game.type === "truthdare") {
    const base = game.deck.map((c) => c[kind]);
    const extra = level === 2
      ? (kind === "truth" ? FREE_HOT_TRUTHS : FREE_HOT_DARES)
      : (kind === "truth" ? FREE_TRUTHS : FREE_DARES);
    // חצי מהזמן קלף ממאגר, חצי מהזמן קלף חדש מהמחולל
    return Math.random() < 0.5
      ? pickOne(base.concat(extra))
      : (kind === "truth" ? generatedTruth(level) : generatedDare(level));
  }
  if (game.type === "choice") {
    if (Math.random() < 0.4) return pickOne(game.deck);
    const items = level === 2 ? GEN.hotChoiceItems : GEN.choiceItems;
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
  const topic = pickOne(level === 2 ? GEN.hotKnowTopics : GEN.knowTopics);
  const ctx = pickOne(level === 2 ? GEN.hotKnowContexts : GEN.knowContexts);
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

  if (game.type === "missions") {
    if (!st.card) drawFreeCard(currentGame);
    body = `<div class="free-kind">🔥🔥🔥 משימה</div>
      <p class="game-card-text">${esc(st.card)}</p>
      <button id="free-done" class="btn btn-primary">ביצעתי ✓</button>
      <button id="free-swap" class="btn btn-secondary" style="margin-top:10px">החלף משימה 🔀</button>`;
  } else if (game.type === "truthdare") {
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
/* נועז מאוד 🔥🔥: רמה נועזת אחת, מתג אחד + אישור גיל, כבוי כברירת מחדל */
function extraHotUnlocked() { return spicyUnlocked(); }
/* קיצוני 🔥🔥🔥: מתג נפרד לכל מכשיר, רק משימות מיניות */
function extremeOn() { return localStorage.getItem("beyahad-extreme") === "1"; }
function extremeUnlocked() { return spicyUnlocked() && extremeOn(); }

function renderGameMenu() {
  document.querySelectorAll(".game-tile").forEach((tile) => {
    const g = tile.dataset.game;
    tile.classList.toggle("selected", g === currentGame);
    if (GAMES[g] && GAMES[g].extreme) {
      tile.classList.toggle("hidden", !extremeUnlocked());
    } else if (GAMES[g] && GAMES[g].hot) {
      tile.classList.toggle("hidden", !extraHotUnlocked());
    } else if (GAMES[g] && GAMES[g].spicy) {
      tile.classList.toggle("hidden", !spicyUnlocked());
    }
  });
  $("spicy-games-locked").classList.toggle("hidden", extremeUnlocked());
  $("spicy-games-locked").textContent = !spicyUnlocked()
    ? "🔒 משחקי נועז מאוד 🔥🔥 וקיצוני 🔥🔥🔥 נפתחים מהמתגים במסך הבית, אחרי אישור גיל."
    : "🔒 משימות קיצוני 🔥🔥🔥 נפתחות מהמתג במסך הבית. כל אחד מפעיל אצלו.";
}

function renderGame() {
  renderGameMenu();
  const area = $("game-area");
  if (!currentGame) { area.innerHTML = ""; return; }
  const game = GAMES[currentGame];
  if (game.extreme && !extremeUnlocked()) { currentGame = null; area.innerHTML = ""; return; }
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
  } else if (game.type === "missions") {
    if (!mine) {
      body = `<button id="ext-done" class="btn btn-primary">ביצעתי ✓</button>
        <p class="muted" style="text-align:center;margin-top:10px">רק משימות, בלי שאלות. לא מתאים? עוברים הלאה ביחד או משחקים חופשי מטלפון אחד.</p>`;
    } else if (both) {
      body = `<div class="game-result">שניכם ביצעתם את המשימה ✓🔥🔥🔥</div>`;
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
  const extDone = $("ext-done");
  if (extDone) extDone.onclick = () => savePick(currentGame, idx, { choice: "done" });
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

/* ---------- נועז מאוד: מתג אחד, אישור גיל ושאלה חמה ---------- */
function renderSpicy() {
  const enabled = !!(data && data.couple.spicy_enabled);
  const mine = myMember();
  const confirmed = !!(mine && mine.age_confirmed);
  const toggle = $("spicy-toggle");
  toggle.checked = enabled;
  $("spicy-status").textContent = !enabled
    ? "כבוי. תוכן מיני ישיר לזוג בוגר, רק בהסכמה של שניכם. כדי לשחק בשני טלפונים, גם בן/בת הזוג צריך/ה לאשר גיל אצלו/ה."
    : confirmed
      ? "פעיל 🔥🔥 התוכן הלוהט פתוח אצלך."
      : "החבילה הופעלה, אבל התוכן ייפתח אצלך רק אחרי אישור גיל 18+.";
  $("btn-spicy-confirm").classList.toggle("hidden", !(enabled && !confirmed));
  $("extreme-row").classList.toggle("hidden", !spicyUnlocked());
  $("extreme-toggle").checked = extremeOn();
  $("extreme-status").textContent = extremeOn()
    ? "פעיל 🔥🔥🔥 משימות קיצוני פתוחות אצלך. כדי לשחק בשני טלפונים, גם בן/בת הזוג צריך/ה להפעיל אצלו/ה."
    : "כבוי. רק משימות מיניות, בלי שאלות. כל אחד מפעיל אצלו בטלפון.";
  $("hot-daily-card").classList.toggle("hidden", !spicyUnlocked());
  if (spicyUnlocked()) renderHotDaily();
  renderGameMenu();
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
    toast("נועז מאוד הופעל 🔥🔥");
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
    toast("נועז מאוד כובה");
  }
}

/* ---------- אתחול וחיווט ---------- */
function showScreen(id) {
  for (const s of ["screen-setup", "screen-loading", "screen-auth", "screen-main"]) {
    $(s).classList.toggle("hidden", s !== id);
  }
}

async function enterApp() {
  saveIdentity(); // מחדש עוגייה + localStorage בכל כניסה מוצלחת
  showScreen("screen-main");
  $("diary-date").value = israelToday();
  await refresh();
  renderSpicy();
  resumeLiveLocation();
}

function wireEvents() {
  $("btn-create").onclick = createCouple;
  $("btn-join").onclick = joinCouple;
  $("btn-recover").onclick = recoverCouple;
  $("btn-retry-connect").onclick = () => connectWithSavedIdentity();
  $("btn-copy-code").onclick = async () => {
    try {
      await navigator.clipboard.writeText(me.code);
      toast("הקוד הועתק 📋");
    } catch {
      toast("הקוד שלכם: " + me.code);
    }
  };
  $("btn-daily-send").onclick = sendDaily;
  $("btn-photo-day").onclick = () => $("photo-day-file").click();
  $("photo-day-file").onchange = (e) => { onPhotoDayFile(e.target.files[0]); e.target.value = ""; };
  $("btn-countdown-save").onclick = saveCountdown;
  $("btn-countdown-clear").onclick = clearCountdown;
  $("btn-city-save").onclick = saveManualCity;
  $("live-loc-toggle").onchange = onLiveLocToggle;
  $("btn-heart").onclick = sendHeart;
  $("start-date").onchange = setStartDate;
  $("btn-note-send").onclick = sendNote;
  $("btn-diary-add").onclick = addDiary;
  $("spicy-toggle").onchange = onSpicyToggle;
  $("extreme-toggle").onchange = () => {
    const on = $("extreme-toggle").checked;
    localStorage.setItem("beyahad-extreme", on ? "1" : "0");
    if (!on && currentGame && GAMES[currentGame].extreme) currentGame = null;
    renderSpicy();
    renderGame();
    toast(on ? "קיצוני הופעל 🔥🔥🔥" : "קיצוני כובה");
  };
  $("btn-spicy-confirm").onclick = openAgeModal;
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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* חיבור עם זהות שמורה: מנסים שוב בכשל רשת/שרת ומציגים "מתחבר...",
   ולא זורקים למסך כניסה ולא מוחקים זהות. מחיקה רק אם השרת
   מאשר במפורש שהחבר לא קיים יותר. */
async function connectWithSavedIdentity() {
  showScreen("screen-loading");
  $("btn-retry-connect").classList.add("hidden");
  const delays = [0, 1500, 3000, 6000, 10000];
  for (let attempt = 0; attempt < delays.length; attempt++) {
    if (delays[attempt]) await sleep(delays[attempt]);
    $("loading-msg").textContent = attempt === 0
      ? "מתחבר לזוג שלכם..."
      : "מתחבר לזוג שלכם... ניסיון " + (attempt + 1) + " מתוך " + delays.length;
    try {
      const { data: member, error } = await sb.from("members")
        .select().eq("id", me.memberId).maybeSingle();
      if (error) throw error;
      if (!member || member.couple_id !== me.coupleId) {
        // השרת אישר: החבר לא קיים (או לא בזוג הזה). רק עכשיו מוחקים.
        me = null;
        clearIdentity();
        showScreen("screen-auth");
        return;
      }
      // הזהות תקפה, מרעננים שם/קוד מהשרת אם חסר
      me.name = member.name;
      me.token = member.token;
      if (!me.code) {
        const { data: couple } = await sb.from("couples")
          .select().eq("id", me.coupleId).maybeSingle();
        if (couple) me.code = couple.code;
      }
      saveIdentity();
      await fetchData();
      showScreen("screen-main");
      $("diary-date").value = israelToday();
      renderAll();
      renderSpicy();
      resumeLiveLocation();
      return;
    } catch (e) {
      console.warn("connect attempt " + (attempt + 1) + " failed", e);
      // כשל רשת/שרת: לא מוחקים זהות, מנסים שוב
    }
  }
  $("loading-msg").textContent = "אין חיבור כרגע. הזהות שלכם שמורה, נסו שוב בעוד רגע.";
  $("btn-retry-connect").classList.remove("hidden");
}

async function init() {
  wireEvents();
  setupDrawing();
  if (!configReady) {
    showScreen("screen-setup");
    return;
  }
  me = loadIdentity();
  if (validIdentity(me)) {
    connectWithSavedIdentity();
  } else {
    me = null;
    showScreen("screen-auth");
  }
  setInterval(() => {
    if (me && data && !$("screen-main").classList.contains("hidden")) {
      renderCountdown();
      renderDistance();
    }
  }, 30000);
  // סנכרון: רענון כל 5 שניות כשהאפליקציה פתוחה ומחוברת
  setInterval(() => {
    if (me && !$("screen-main").classList.contains("hidden")) {
      refresh().then(renderSpicy);
    }
  }, 5000);
}

document.addEventListener("DOMContentLoaded", init);
