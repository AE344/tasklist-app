(function () {

const { useState, useMemo, useRef, useEffect } = React;

// Small inline icon set (24x24, stroke based) — replaces lucide-react so the page stays self-contained.
function icon(children) {
  return function Icon(props) {
    const { size = 24, color = "currentColor", strokeWidth = 2, className, style } = props;
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
        className={className} style={style} aria-hidden="true">{children}</svg>
    );
  };
}
const Plus = icon(<><path d="M5 12h14" /><path d="M12 5v14" /></>);
const Trash2 = icon(<><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M10 11v6" /><path d="M14 11v6" /></>);
const Check = icon(<path d="M20 6 9 17l-5-5" />);
const AlertTriangle = icon(<><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></>);
const X = icon(<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>);
const Tag = icon(<><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" /></>);
const CalendarDays = icon(<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></>);
const CalendarRange = icon(<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /><path d="M17 14h-6" /><path d="M13 18H7" /><path d="M7 14h.01" /><path d="M17 18h.01" /></>);
const ListChecks = icon(<><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" /><path d="M13 6h8" /><path d="M13 12h8" /><path d="M13 18h8" /></>);
const RefreshCw = icon(<><path d="M21 12a9 9 0 0 0-15-6.7L3 8" /><path d="M3 3v5h5" /><path d="M3 12a9 9 0 0 0 15 6.7l3-2.7" /><path d="M16 16h5v5" /></>);
const Printer = icon(<><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>);
const StickyNote = icon(<><path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" /><path d="M15 3v6h6" /></>);
const Repeat = icon(<><path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" /></>);
const Eye = icon(<><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>);
const EyeOff = icon(<><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><path d="m2 2 20 20" /></>);
const ChevronDown = icon(<path d="m6 9 6 6 6-6" />);
const Bold = icon(<><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" /></>);
const Italic = icon(<><path d="M19 4h-9" /><path d="M14 20H5" /><path d="M15 4 9 20" /></>);
const Clock = icon(<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>);
const Search = icon(<><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>);
const Paperclip = icon(<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />);
const FileText = icon(<><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></>);
const Cake = icon(<><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" /><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" /><path d="M2 21h20" /><path d="M7 8v3" /><path d="M12 8v3" /><path d="M17 8v3" /><path d="M7 4h.01" /><path d="M12 4h.01" /><path d="M17 4h.01" /></>);
const PrinterOff = icon(<><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /><path d="m2 2 20 20" /></>);
const User = icon(<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>);
const Users = icon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>);
const Grip = icon(<><circle cx="9" cy="6" r="1.3" /><circle cx="9" cy="12" r="1.3" /><circle cx="9" cy="18" r="1.3" /><circle cx="15" cy="6" r="1.3" /><circle cx="15" cy="12" r="1.3" /><circle cx="15" cy="18" r="1.3" /></>);
const Award = icon(<><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></>);
const Download = icon(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></>);

// Stable (key-sorted) serialisation so two equal objects always compare equal as strings.
function stable(v) {
  if (v === undefined) return "null";
  if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
  if (v && typeof v === "object") {
    return "{" + Object.keys(v).sort().filter((k) => v[k] !== undefined)
      .map((k) => JSON.stringify(k) + ":" + stable(v[k])).join(",") + "}";
  }
  return JSON.stringify(v);
}
function cleanDoc(v) { return JSON.parse(JSON.stringify(v)); }


const PALETTE = [
  { name: "Indigo", value: "#6366F1" },
  { name: "Amber", value: "#D97706" },
  { name: "Smaragd", value: "#059669" },
  { name: "Rose", value: "#E11D48" },
  { name: "Violett", value: "#9333EA" },
  { name: "Cyan", value: "#0891B2" },
];


const pad2 = (n) => String(n).padStart(2, "0");
// Dates are handled in the viewer's LOCAL time zone (toISOString would shift them by a day in Austria).
const isoLocal = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const todayISO = () => isoLocal(new Date());

function addDays(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return isoLocal(d);
}

// Adds months without overflowing into the next month (31 Jan + 1 month = 28/29 Feb, not 3 Mar).
function addMonthsClamped(d, n) {
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, last));
}

// ---- Birthdays: birth date is "YYYY-MM-DD", or "--MM-DD" when the year is unknown ----
function parseBirth(str) {
  if (!str) return null;
  let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (m) return { y: +m[1], m: +m[2], d: +m[3] };
  m = /^--(\d{2})-(\d{2})$/.exec(str);
  if (m) return { y: null, m: +m[1], d: +m[2] };
  return null;
}
// Birthday reminder state, one entry per person and day: { dismissed: true } or { snoozeUntil: ms }.
// Kept in a small private document so closing/snoozing on one device counts on all of them.
function mergePrefs(a, b) {
  const out = { reminders: {} };
  const keys = new Set([...Object.keys((a && a.reminders) || {}), ...Object.keys((b && b.reminders) || {})]);
  keys.forEach((k) => {
    const x = (a && a.reminders && a.reminders[k]) || {};
    const y = (b && b.reminders && b.reminders[k]) || {};
    if (x.dismissed || y.dismissed) out.reminders[k] = { dismissed: true };
    else out.reminders[k] = { snoozeUntil: Math.max(x.snoozeUntil || 0, y.snoozeUntil || 0) };
  });
  return out;
}

function dayAfter(iso) {
  if (!iso) return todayISO();
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + 1);
  const next = isoLocal(d);
  const t = todayISO();
  return next > t ? next : t;
}
const isLeapYear = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
function birthdayInYear(b, year) {
  const day = b.m === 2 && b.d === 29 && !isLeapYear(year) ? 28 : b.d;
  return `${year}-${pad2(b.m)}-${pad2(day)}`;
}
// Next occurrence of the birthday on or after `fromISO` (default: today).
function nextBirthdayISO(birthStr, fromISO) {
  const b = parseBirth(birthStr);
  if (!b) return null;
  const from = fromISO || todayISO();
  const year = +from.slice(0, 4);
  const cand = birthdayInYear(b, year);
  return cand >= from ? cand : birthdayInYear(b, year + 1);
}
// Age the person turns on the given birthday date; null when the birth year is unknown.
function turningAge(birthStr, dueISO) {
  const b = parseBirth(birthStr);
  if (!b || !b.y || !dueISO) return null;
  return +dueISO.slice(0, 4) - b.y;
}

const QUICK_DUE_OFFSETS = [
  { label: "Heute", days: 0 },
  { label: "+1", days: 1 },
  { label: "+3", days: 3 },
  { label: "+5", days: 5 },
  { label: "+7", days: 7 },
  { label: "+14", days: 14 },
  { label: "+30", days: 30 },
];

const REPEAT_OPTIONS = [
  { id: "none", label: "Keine Wiederholung" },
  { id: "daily", label: "Täglich" },
  { id: "weekly", label: "Wöchentlich" },
  { id: "monthly", label: "Monatlich" },
  { id: "multimonthly", label: "Alle X Monate" },
  { id: "yearly", label: "Jährlich" },
];

// Notes are stored as small HTML snippets (bold/italic/line breaks from the editor). Before showing
// them they are rebuilt from a whitelist of harmless tags, so nothing else can sneak in.
const NOTE_TAGS = new Set(["B", "STRONG", "I", "EM", "U", "DIV", "P", "SPAN", "UL", "OL", "LI", "SUB", "SUP"]);
function escapeHtml(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function sanitizeNotesHtml(html) {
  const doc = new DOMParser().parseFromString("<body>" + (html || "") + "</body>", "text/html");
  const walk = (node) => {
    let out = "";
    node.childNodes.forEach((ch) => {
      if (ch.nodeType === 3) out += escapeHtml(ch.textContent);
      else if (ch.nodeType === 1) {
        if (ch.tagName === "BR") out += "<br>";
        else if (NOTE_TAGS.has(ch.tagName)) {
          const t = ch.tagName.toLowerCase();
          out += "<" + t + ">" + walk(ch) + "</" + t + ">";
        } else if (!["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED"].includes(ch.tagName)) out += walk(ch);
      }
    });
    return out;
  };
  return walk(doc.body);
}
function hasNotes(t) {
  return !!t.notes && (t.notes.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").trim() !== "");
}

function stripHtml(html) {
  return (html || "").replace(/<[^>]*>/g, " ");
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function durationLabel(minutes) {
  if (!minutes) return null;
  if (minutes < 60) return `${minutes} Min.`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} Std.` : `${h} Std. ${m} Min.`;
}

function repeatLabel(repeat) {
  if (!repeat || repeat.type === "none") return null;
  switch (repeat.type) {
    case "daily": return "Täglich";
    case "weekly": return "Wöchentlich";
    case "monthly": return "Monatlich";
    case "multimonthly": return `Alle ${repeat.interval || 2} Monate`;
    case "yearly": return "Jährlich";
    default: return null;
  }
}

// Computes the next due date for a recurring task, based on its current due date (or today if none).
// Keeps advancing by one interval until the result is today or later, so a task that's been
// overdue for a while jumps straight to the next upcoming occurrence in a single click.
// Recurring tasks keep a fixed "anchor" (the original date of the series). Postponing a single
// occurrence only moves `due`; the next one is always computed from the anchor, so a monthly
// task due on the 7th that was pushed to the 12th still comes back on the 7th of the next month.
function seriesDateISO(anchorISO, repeat, k) {
  const a = new Date(anchorISO + "T00:00:00");
  if (repeat.type === "daily" || repeat.type === "weekly") {
    const d = new Date(a);
    d.setDate(d.getDate() + k * (repeat.type === "weekly" ? 7 : 1));
    return isoLocal(d);
  }
  const step = repeat.type === "monthly" ? 1 : repeat.type === "yearly" ? 12 : (repeat.interval || 2);
  const first = new Date(a.getFullYear(), a.getMonth() + k * step, 1);
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  first.setDate(Math.min(a.getDate(), last)); // clamp (31st -> end of shorter months) without drifting
  return isoLocal(first);
}
// First date of the series that lies after the current due date and is not in the past.
function nextSeriesDate(task) {
  const repeat = task.repeat;
  const anchor = task.anchor || task.due;
  if (!anchor || !repeat || repeat.type === "none") return null;
  const today = todayISO();
  for (let k = 0; k < 20000; k++) {
    const iso = seriesDateISO(anchor, repeat, k);
    if (iso >= today && (!task.due || iso > task.due)) return iso;
  }
  return null;
}

function nextDueDate(dateISO, repeat) {
  const base = dateISO ? new Date(dateISO + "T00:00:00") : new Date(todayISO() + "T00:00:00");
  const d = new Date(base);
  const today = new Date(todayISO() + "T00:00:00");

  function advanceOnce() {
    switch (repeat.type) {
      case "daily": d.setDate(d.getDate() + 1); break;
      case "weekly": d.setDate(d.getDate() + 7); break;
      case "monthly": addMonthsClamped(d, 1); break;
      case "multimonthly": addMonthsClamped(d, repeat.interval || 2); break;
      case "yearly": addMonthsClamped(d, 12); break;
      default: break;
    }
  }

  advanceOnce();
  if (repeat.type === "none") return isoLocal(d);

  // Safety cap avoids any risk of an infinite loop for unexpected repeat configs.
  let guard = 0;
  while (d < today && guard < 1000) {
    advanceOnce();
    guard += 1;
  }
  return isoLocal(d);
}


function formatDate(iso) {
  if (!iso) return null;
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function daysDiff(iso) {
  const today = new Date(todayISO() + "T00:00:00");
  const target = new Date(iso + "T00:00:00");
  return Math.round((target - today) / 86400000);
}

function isOverdue(task) {
  return !task.completed && task.due && daysDiff(task.due) < 0;
}

function isDueSoon(task) {
  if (task.completed || !task.due) return false;
  const diff = daysDiff(task.due);
  return diff >= 0 && diff <= 7;
}

function isDueSoon3(task) {
  if (task.completed || !task.due) return false;
  const diff = daysDiff(task.due);
  return diff >= 0 && diff <= 3;
}

// Sort by due date ascending; tasks without a due date go to the end.
function byDueAsc(a, b) {
  if (a.due && b.due) return new Date(a.due) - new Date(b.due);
  if (a.due && !b.due) return -1;
  if (!a.due && b.due) return 1;
  return a.createdAt - b.createdAt;
}

// Print & "Vorschau" mode share an identical compact layout — the rules are defined once here
// and rendered twice (scoped to @media print, and to .page.print-preview) to avoid the two
// getting out of sync when the print styling is tweaked.
const PRINT_SHARED_RULES = [
  ["h1", "font-size: 14px !important; margin-bottom: 1px !important;"],
  [".app-logo-icon", "width: 16px !important; height: 16px !important;"],
  ["header", "margin-bottom: 4px !important;"],
  [".group-block", "break-inside: avoid; margin-bottom: 10px !important;"],
  [".group-block.print-excluded", "display: none !important;"],
  [".group-block:last-child", "margin-bottom: 0 !important;"],
  [".group-heading", "padding-bottom: 1px !important; margin-bottom: 1.5px !important; border-bottom: 1px solid #000 !important;"],
  [".cat-name", "font-size: 10px !important; font-weight: 800 !important;"],
  [".cat-dot", "width: 5px !important; height: 5px !important;"],
  [".cat-count", "font-size: 7.5px !important; background: none !important; padding: 0 !important; color: #666 !important;"],
  [".list-block", "gap: 0 !important;"],
  [".task-card", "border: none !important; box-shadow: none !important; border-radius: 0 !important; border-bottom: 0.3px solid #EFEFEF !important; padding: 0 !important; height: 19px !important; overflow: hidden !important; justify-content: center !important; align-items: stretch !important;"],
  ["__LINE_HEIGHT_RESET__", "line-height: 1 !important;"],
  [".task-title", "font-size: 10px !important; font-weight: 400 !important; line-height: 1 !important;"],
  [".task-due", "font-size: 8.5px !important; line-height: 1 !important; vertical-align: baseline !important;"],
  [".task-repeat", "font-size: 7.5px !important; padding: 0 4px !important; background: none !important; border: 0.5px solid #808080 !important; color: #808080 !important;"],
  [".task-duration", "font-size: 7.5px !important; padding: 0 4px !important; background: none !important; border: 0.5px solid #808080 !important; color: #808080 !important;"],
];

// Renders PRINT_SHARED_RULES scoped either to @media print (prefix "") or the on-screen
// "Vorschau" mode (prefix ".page.print-preview ").
function buildPrintCSS(prefix) {
  return PRINT_SHARED_RULES.map(([selector, decl]) => {
    if (selector === "__LINE_HEIGHT_RESET__") {
      return `${prefix}.task-card, ${prefix}.task-card * { ${decl} }`;
    }
    return `${prefix}${selector} { ${decl} }`;
  }).join("\n          ");
}

// ---- Two-month calendar (current + next month) with weekday header and ISO calendar weeks ----
const WD_SHORT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const MONTH_NAMES = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
function isoWeek(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dow = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dow);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y0) / 86400000 + 1) / 7);
}
// Austrian public holidays (gesetzliche Feiertage) for a year -> { "YYYY-MM-DD": name }
const holidayCache = {};
function atHolidays(y) {
  if (holidayCache[y]) return holidayCache[y];
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mon = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  const easter = new Date(y, mon - 1, day);
  const rel = (n) => isoLocal(new Date(y, mon - 1, day + n));
  const H = {};
  H[`${y}-01-01`] = "Neujahr"; H[`${y}-01-06`] = "Heilige Drei Könige"; H[rel(1)] = "Ostermontag"; H[`${y}-05-01`] = "Staatsfeiertag";
  H[rel(39)] = "Christi Himmelfahrt"; H[rel(50)] = "Pfingstmontag"; H[rel(60)] = "Fronleichnam"; H[`${y}-08-15`] = "Mariä Himmelfahrt";
  H[`${y}-10-26`] = "Nationalfeiertag"; H[`${y}-11-01`] = "Allerheiligen"; H[`${y}-12-08`] = "Mariä Empfängnis"; H[`${y}-12-25`] = "Christtag"; H[`${y}-12-26`] = "Stefanitag";
  H[isoLocal(easter)] = "Ostersonntag"; H[rel(49)] = "Pfingstsonntag";
  return (holidayCache[y] = H);
}
function MonthGrid({ year, month, todayKey, counts }) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // Monday-first
  const start = new Date(year, month, 1 - lead);
  const weeks = [];
  for (let w = 0; w < 6; w++) {
    const days = [];
    for (let i = 0; i < 7; i++) days.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + i));
    if (w >= 4 && days[0].getMonth() !== month) break; // skip a fully foreign trailing week
    weeks.push(days);
  }
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#27272A", textAlign: "center", marginBottom: 4 }}>{MONTH_NAMES[month]} {year}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1.25fr repeat(7, 1fr)", fontSize: 10, textAlign: "center", rowGap: 1 }}>
        <div style={{ color: "#A1A1AA" }}>KW</div>
        {WD_SHORT.map((n, i) => <div key={n} style={{ color: i > 4 ? "#DC8A8A" : "#71717A", fontWeight: 600 }}>{n}</div>)}
        {weeks.map((days) => (
          <React.Fragment key={isoLocal(days[0])}>
            <div style={{ color: "#A1A1AA", fontSize: 9.5, alignSelf: "center" }}>{isoWeek(days[3])}</div>
            {days.map((d, i) => {
              const key = isoLocal(d), inMonth = d.getMonth() === month, isToday = key === todayKey, n = counts[key] || 0;
              const hol = atHolidays(d.getFullYear())[key];
              return (
                <div key={key} title={[hol, n ? `${n} Aufgabe${n > 1 ? "n" : ""}` : ""].filter(Boolean).join(" · ") || undefined}
                  style={{ position: "relative", margin: "0 auto", width: "100%", maxWidth: 24, lineHeight: "19px", height: 19, borderRadius: 6,
                    color: !inMonth ? (hol ? "#EBC4C4" : "#D4D4D8") : isToday ? "#fff" : i > 4 || hol ? "#B45353" : "#3F3F46", fontWeight: isToday ? 700 : 500,
                    background: isToday ? "#6BA82F" : "transparent" }}>
                  {d.getDate()}
                  {n > 0 && inMonth && <span style={{ position: "absolute", left: "50%", bottom: 0, marginLeft: -1.5, width: 3, height: 3, borderRadius: 2, background: isToday ? "#fff" : "#D97706" }} />}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
function TwoMonthCalendar({ todayKey, counts }) {
  const [off, setOff] = useState(0); // months shifted relative to the current one
  const boxRef = useRef(null);
  const [count, setCount] = useState(2); // 2 months normally, 3 once the panel is dragged wide enough
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((es) => { const w = es[0].contentRect.width; setCount(w >= 520 ? 3 : 2); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [ty, tm] = todayKey.split("-").map(Number);
  const base = new Date(ty, tm - 1 + off, 1), nxt = new Date(ty, tm + off, 1), third = new Date(ty, tm + 1 + off, 1);
  const nav = { border: "none", background: "transparent", cursor: "pointer", color: "#71717A", borderRadius: 6, width: 22, height: 22, fontSize: 15, lineHeight: "20px", padding: 0 };
  return (
    <div ref={boxRef} style={{ marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid #F0F0F2" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 2 }}>
        <button type="button" style={nav} onClick={() => setOff((o) => o - 1)} aria-label="Vorheriger Monat" title="Zurück">‹</button>
        <button type="button" onClick={() => setOff(0)} disabled={off === 0}
          style={{ border: "none", background: "transparent", fontSize: 10.5, fontWeight: 600, color: off === 0 ? "transparent" : "#6BA82F", cursor: off === 0 ? "default" : "pointer", padding: "2px 6px" }}>Heute</button>
        <button type="button" style={nav} onClick={() => setOff((o) => o + 1)} aria-label="Nächster Monat" title="Weiter">›</button>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <MonthGrid year={base.getFullYear()} month={base.getMonth()} todayKey={todayKey} counts={counts} />
        <MonthGrid year={nxt.getFullYear()} month={nxt.getMonth()} todayKey={todayKey} counts={counts} />
        {count === 3 && <MonthGrid year={third.getFullYear()} month={third.getMonth()} todayKey={todayKey} counts={counts} />}
      </div>
    </div>
  );
}

// ---- Minimal dependency-free PDF writer (A4, Helvetica) used because window.print() is blocked in the published page ----
function makePdf() {
  const W = 595.28, H = 841.89;
  const pages = [];
  let cur = null;
  const f = (n) => (Math.round(n * 100) / 100).toString();
  const esc = (t) => String(t).replace(/[^\u0000-\u00FF]/g, "").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  let mctx = null;
  const measure = (t, size, bold) => {
    if (!mctx) mctx = document.createElement("canvas").getContext("2d");
    mctx.font = `${bold ? "bold " : ""}${size}px Helvetica, Arial, sans-serif`;
    return mctx.measureText(t).width;
  };
  const api = {
    W, H, measure,
    addPage() { cur = []; pages.push(cur); },
    color(c, stroke) { cur.push(`${f(c[0] / 255)} ${f(c[1] / 255)} ${f(c[2] / 255)} ${stroke ? "RG" : "rg"}`); },
    text(x, y, t, size, bold, c, align) {
      const w = measure(t, size, bold);
      const px = align === "right" ? x - w : x;
      api.color(c, false);
      cur.push(`BT /${bold ? "F2" : "F1"} ${f(size)} Tf ${f(px)} ${f(H - y)} Td (${esc(t)}) Tj ET`);
    },
    line(x1, y1, x2, y2, wd, c) { api.color(c, true); cur.push(`${f(wd)} w ${f(x1)} ${f(H - y1)} m ${f(x2)} ${f(H - y2)} l S`); },
    rect(x, y, w, h, wd, c) { api.color(c, true); cur.push(`${f(wd)} w ${f(x)} ${f(H - y - h)} ${f(w)} ${f(h)} re S`); },
    dot(x, y, r, c) { api.color(c, false); cur.push(`${f(x - r)} ${f(H - y - r)} ${f(2 * r)} ${f(2 * r)} re f`); },
    blob() {
      const objs = [];
      objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
      const kids = pages.map((_, i) => `${6 + i * 2} 0 R`).join(" ");
      objs[2] = `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`;
      objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
      objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
      objs[5] = "<< /Producer (TASKLIST) >>";
      pages.forEach((ops, i) => {
        const stream = ops.join("\n");
        objs[6 + i * 2] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${7 + i * 2} 0 R >>`;
        objs[7 + i * 2] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
      });
      let out = "%PDF-1.4\n"; const offs = [];
      for (let i = 1; i < objs.length; i++) { offs[i] = out.length; out += `${i} 0 obj\n${objs[i]}\nendobj\n`; }
      const xref = out.length;
      out += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
      for (let i = 1; i < objs.length; i++) out += String(offs[i]).padStart(10, "0") + " 00000 n \n";
      out += `trailer\n<< /Size ${objs.length} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF`;
      const bytes = new Uint8Array(out.length);
      for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
      return new Blob([bytes], { type: "application/pdf" });
    },
  };
  return api;
}

const lbBtn = { background: "rgba(255,255,255,0.14)", border: "none", color: "#fff", borderRadius: 8, minWidth: 32, height: 32, padding: "0 8px", fontSize: 18, cursor: "pointer", lineHeight: "30px" };

function TodoApp() {
  const [categories, setCategories] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [view, setView] = useState("alle"); // "alle" | "heute" | "naechste3" | "naechste7" | "ueberfaellig"
  const [categoryFilter, setCategoryFilter] = useState("alle");
  const [showDone, setShowDone] = useState(false); // completed tasks stay hidden unless switched on
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editDraft, setEditDraft] = useState({ title: "", category: "", due: "", birthDate: "", birthYearUnknown: false, anchor: "", duration: "", repeatType: "none", repeatInterval: 2, attachments: [] });
  const [attachError, setAttachError] = useState("");
  const editDueRef = useRef(null);
  const editTitleRef = useRef(null);
  const attachInputRef = useRef(null);
  const notesEditableRef = useRef(null);
  const [dueMenuTaskId, setDueMenuTaskId] = useState(null);
  const titleInputRef = useRef(null);
  const categorySelectRef = useRef(null);
  const [focusTarget, setFocusTarget] = useState("title");
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState(categories[0]?.id || "");
  const [newDue, setNewDue] = useState("");
  const [newBirthDate, setNewBirthDate] = useState("");
  const [newBirthYearUnknown, setNewBirthYearUnknown] = useState(false);
  const [newDuration, setNewDuration] = useState("");
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatColor, setNewCatColor] = useState(PALETTE[0].value);
  const [newRepeatType, setNewRepeatType] = useState("none");
  const [newRepeatInterval, setNewRepeatInterval] = useState(2);
  const [catManagerOpen, setCatManagerOpen] = useState(false);
  const [mgrCatName, setMgrCatName] = useState("");
  const [mgrCatColor, setMgrCatColor] = useState(PALETTE[0].value);
  const [previewMode, setPreviewMode] = useState(false);
  // Category lists start unfolded; an id is only folded when explicitly set to true.
  const [collapsedCats, setCollapsedCats] = useState({});
  const isCollapsed = (id) => !!collapsedCats[id];
  // The category filter bar (chips above the list) starts folded on every load.
  const [chipsOpen, setChipsOpen] = useState(false);
  function toggleChipsOpen() {
    setChipsOpen((o) => !o);
  }
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverCatId, setDragOverCatId] = useState(null);
  const [draggedCategoryId, setDraggedCategoryId] = useState(null);
  const [dragOverChipId, setDragOverChipId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedTaskId, setHighlightedTaskId] = useState(null);
  // Hover tooltip with the formatted notes of a task (tap the note icon on touch devices).
  const [noteTip, setNoteTip] = useState(null); // { id, left, top?, bottom?, pinned }
  const noteTipTimer = useRef(null);
  function showNoteTip(task, el, pinned) {
    clearTimeout(noteTipTimer.current);
    if (!hasNotes(task) || !el) return;
    const open = () => {
      const r = el.getBoundingClientRect();
      const width = Math.min(400, window.innerWidth - 16);
      const left = Math.max(8, Math.min(r.left + 36, window.innerWidth - width - 8));
      const below = window.innerHeight - r.bottom > 230;
      setNoteTip(below ? { id: task.id, left, top: r.bottom + 6, width, pinned } : { id: task.id, left, bottom: window.innerHeight - r.top + 6, width, pinned });
    };
    if (pinned) open(); else noteTipTimer.current = setTimeout(open, 220);
  }
  function hideNoteTip(force) {
    clearTimeout(noteTipTimer.current);
    setNoteTip((t) => (t && t.pinned && !force ? t : null));
  }
  useEffect(() => {
    if (!noteTip || !noteTip.pinned) return;
    const close = () => setNoteTip(null);
    const t = setTimeout(() => window.addEventListener("click", close, { once: true }), 0);
    return () => { clearTimeout(t); window.removeEventListener("click", close); };
  }, [noteTip]);
  const searchInputRef = useRef(null);
  const taskRefs = useRef({});

  // Drag a whole category (by its grip) to a new position. Pointer events, so it also works on
  // touch screens, and it works while the lists are folded because only the headings are needed.
  const [catDrag, setCatDrag] = useState(null); // { id, overId, after }
  const catDragRef = useRef(null);
  function moveCategory(dragId, targetId, after) {
    setCategories((cs) => {
      const item = cs.find((c) => c.id === dragId);
      if (!item) return cs;
      const rest = cs.filter((c) => c.id !== dragId);
      let to = rest.findIndex((c) => c.id === targetId);
      if (to < 0) return cs;
      if (after) to += 1;
      rest.splice(to, 0, item);
      return rest;
    });
  }
  function startCatDrag(e, id) {
    e.preventDefault();
    e.stopPropagation();
    const first = { id, overId: null, after: false };
    catDragRef.current = first;
    setCatDrag(first);
    const move = (ev) => {
      const blk = document.elementsFromPoint(ev.clientX, ev.clientY).find((el) => el.dataset && el.dataset.catid);
      if (blk && blk.dataset.catid !== id) {
        const r = blk.getBoundingClientRect();
        const next = { id, overId: blk.dataset.catid, after: ev.clientY > r.top + r.height / 2 };
        catDragRef.current = next;
        setCatDrag(next);
      } else if (blk) {
        const same = { id, overId: null, after: false };
        catDragRef.current = same;
        setCatDrag(same);
      }
      if (ev.clientY < 80) window.scrollBy(0, -16);
      else if (ev.clientY > window.innerHeight - 80) window.scrollBy(0, 16);
    };
    const finish = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      const st = catDragRef.current;
      if (st && st.overId) moveCategory(st.id, st.overId, st.after);
      catDragRef.current = null;
      setCatDrag(null);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  function reorderCategories(draggedId, targetId) {
    if (draggedId === targetId) return;
    setCategories((cats) => {
      const dragIdx = cats.findIndex((c) => c.id === draggedId);
      const targetIdx = cats.findIndex((c) => c.id === targetId);
      if (dragIdx === -1 || targetIdx === -1) return cats;
      const next = [...cats];
      const [moved] = next.splice(dragIdx, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
  }

  function moveTaskToCategory(taskId, categoryId) {
    setTasks((ts) => ts.map((t) => (t.id === taskId ? { ...t, category: categoryId } : t)));
  }

  // Per category: should it appear in the printout (and the "Vorschau")? Stored on the category, so it syncs.
  function toggleCategoryPrint(id) {
    setCategories((cs) => cs.map((c) => (c.id === id ? { ...c, noPrint: !c.noPrint } : c)));
  }

  function toggleCategoryCollapse(id) {
    setCollapsedCats((c) => ({ ...c, [id]: !c[id] }));
  }

  function collapseAllCategories() {
    setCollapsedCats((c) => {
      const next = { ...c };
      categories.forEach((cat) => { next[cat.id] = true; });
      return next;
    });
  }

  function expandAllCategories() {
    setCollapsedCats((c) => {
      const next = { ...c };
      categories.forEach((cat) => { next[cat.id] = false; });
      return next;
    });
  }

  // ---------------------------------------------------------------------------------
  // Sync with the artifact database. Two stores, so single categories can be shared:
  //   PRIVATE  data/users/<id>/   cats = { categories, order }, t_<taskId> = task   (only this person)
  //   SHARED   shared/            cats = { categories },        t_<taskId> = task   (everyone invited)
  // A task lives in the shared store exactly when its category is flagged shared. Sharing or
  // un-sharing a category therefore just re-homes its tasks (written to the new store first,
  // removed from the old one afterwards). Local keys in lastSaved are "P:..." / "S:...".
  // ---------------------------------------------------------------------------------
  const [syncState, setSyncState] = useState("connecting"); // connecting | synced | offline
  const [myUid, setMyUid] = useState(null);
  const [readOnlyShared, setReadOnlyShared] = useState(false);
  const [shareHint, setShareHint] = useState(null);
  const tasksRef = useRef(tasks);
  tasksRef.current = tasks;
  const categoriesRef = useRef(categories);
  categoriesRef.current = categories;
  const pcolRef = useRef(null);
  const scolRef = useRef(null);
  const readOnlyRef = useRef(false);
  const assetsRef = useRef(null);
  const lastSaved = useRef(new Map()); // "P:t_x" / "S:t_x" / "P:cats" / "S:cats" -> stable JSON the server holds
  const remoteCats = useRef({ priv: null, order: null, shared: null });
  const [prefs, setPrefs] = useState({ reminders: {} });
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const [nowTick, setNowTick] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 15000);
    const wake = () => { if (document.visibilityState !== "hidden") setNowTick(Date.now()); };
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    window.addEventListener("pageshow", wake);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", wake); window.removeEventListener("focus", wake); window.removeEventListener("pageshow", wake); };
  }, []);
  // Local calendar day; changes at midnight so every date-based list recomputes (nowTick re-renders us regularly).
  const dayKey = todayISO();
  const [spinning, setSpinning] = useState(false);
  const [lightbox, setLightbox] = useState(null); // { items: [{url,name}], index }
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setLightbox(null); }
      else if (e.key === "ArrowRight") setLightbox((l) => l && { ...l, index: (l.index + 1) % l.items.length });
      else if (e.key === "ArrowLeft") setLightbox((l) => l && { ...l, index: (l.index - 1 + l.items.length) % l.items.length });
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [lightbox]);
  const calCounts = useMemo(() => { const c = {}; tasks.forEach((t) => { if (!t.completed && t.due) c[t.due] = (c[t.due] || 0) + 1; }); return c; }, [tasks]);
  // Width of the right-hand panel on desktop: drag the handle on its left edge (remembered per device).
  const [panelW, setPanelW] = useState(() => { try { const v = parseInt(localStorage.getItem("tasklist.panelW"), 10); return v >= 240 && v <= 900 ? v : null; } catch (e) { return null; } });
  const [resizing, setResizing] = useState(false);
  function startResize(e) {
    e.preventDefault();
    const panel = e.currentTarget.parentElement;
    const startX = e.clientX, startW = panel.getBoundingClientRect().width;
    const max = Math.min(900, Math.round(window.innerWidth * 0.7));
    let w = startW;
    setResizing(true);
    const move = (ev) => { w = Math.max(240, Math.min(max, Math.round(startW + (startX - ev.clientX)))); setPanelW(w); };
    const up = () => {
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
      setResizing(false);
      try { localStorage.setItem("tasklist.panelW", String(w)); } catch (err) { /* ignore */ }
    };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  }
  function resetPanelW() { setPanelW(null); try { localStorage.removeItem("tasklist.panelW"); } catch (e) { /* ignore */ } }
  // window.print() is blocked in the published page, so "Drucken" builds a compact A4 PDF of the current view
  // (collapsed categories only show their heading, categories with the print icon off are left out).
  async function doPrint() {
    // 1) Try the normal print dialog first; it works wherever the page isn't sandboxed.
    let fired = false;
    const mark = () => { fired = true; };
    window.addEventListener("beforeprint", mark); window.addEventListener("afterprint", mark);
    const mql = window.matchMedia ? window.matchMedia("print") : null;
    if (mql && mql.addEventListener) mql.addEventListener("change", mark);
    try { window.print(); } catch (e) { /* blocked */ }
    await new Promise((r) => setTimeout(r, 600));
    window.removeEventListener("beforeprint", mark); window.removeEventListener("afterprint", mark);
    if (mql && mql.removeEventListener) mql.removeEventListener("change", mark);
    if (fired) return;
    // 2) Blocked (e.g. Safari inside the claude.ai frame): hand over a PDF instead.
    try {
      const dl = await window.claude.use("downloads");
      if (!dl) return;
      const pdf = makePdf();
      const M = 22.7, rowH = 13.5, catGap = 10, W = pdf.W, H = pdf.H;
      const clean = (t) => String(t || "").replace(/[^\u0000-\u00FF]/g, "").replace(/\s+/g, " ").trim();
      const rgb = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); const n = m ? parseInt(m[1], 16) : 0x6ba82f; return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
      const BLACK = [24, 24, 27], GREY = [113, 113, 122];
      pdf.addPage();
      let y = M;
      const fit = (txt, size, maxW) => { let t = txt; if (pdf.measure(t, size) <= maxW) return t; while (t.length > 1 && pdf.measure(t + "...", size) > maxW) t = t.slice(0, -1); return t + "..."; };
      const heading = (label, count, col) => {
        pdf.text(M, y + 10, label, 8.5, true, col);
        pdf.text(W - M, y + 10, String(count), 7, false, GREY, "right");
        y += 14; pdf.line(M, y, W - M, y, 0.7, BLACK); y += 1;
      };
      const row = (title, right) => {
        if (y + rowH > H - M) { pdf.addPage(); y = M; }
        pdf.rect(M + 1, y + 3.5, 6.5, 6.5, 0.6, [150, 150, 158]);
        const rw = right ? pdf.measure(right, 7) + 12 : 0;
        pdf.text(M + 15, y + 9.5, fit(clean(title), 8, W - 2 * M - 22 - rw), 8, false, BLACK);
        if (right) pdf.text(W - M, y + 9.5, right, 7, false, [63, 63, 70], "right");
        y += rowH; pdf.line(M, y, W - M, y, 0.3, [235, 235, 238]);
      };
      const groups = groupedTasks.filter((g) => !g.category.noPrint);
      groups.forEach(({ category, tasks: ts }, gi) => {
        const collapsed = isCollapsed(category.id);
        if (y + 16 + (collapsed ? 0 : rowH * Math.min(ts.length, 2)) > H - M) { pdf.addPage(); y = M; }
        if (gi > 0) y += catGap;
        pdf.dot(M + 3, y + 7, 2.2, rgb(category.color));
        heading("   " + clean(category.name).toUpperCase(), ts.length, rgb(category.color));
        if (!collapsed) ts.forEach((t) => { const d = dueLabel(t); row(t.title, d ? clean(d.text).replace("·", "-") : ""); });
      });
      if (upcomingBirthdays.length) {
        if (y + 16 + rowH * 2 > H - M) { pdf.addPage(); y = M; }
        y += 14;
        heading("GEBURTSTAGE - NÄCHSTE 20 TAGE", upcomingBirthdays.length, rgb("#6BA82F"));
        upcomingBirthdays.forEach(({ t, diff }) => {
          const age = turningAge(t.birthDate, t.due);
          row(`${t.title}${age !== null ? " - wird " + age : ""}`, `${formatDate(t.due)} - ${diff > 0 ? "+" + diff : diff}`);
        });
      }
      if (!groups.length && !upcomingBirthdays.length) pdf.text(M, y + 10, "Keine Aufgaben zum Drucken.", 10, false, BLACK);
      await dl.save({ filename: "TASKLIST.pdf", data: pdf.blob() });
    } catch (e) {
      /* declined or unavailable: nothing more to do */
    }
  }
  function refreshNow() {
    setNowTick(Date.now());
    setSpinning(true);
    setTimeout(() => setSpinning(false), 700);
  }
  const writingRef = useRef(false);
  const needFlushRef = useRef(false);
  const retryTimerRef = useRef(null);

  const withoutShare = (c) => { const { shared, ownerId, ...rest } = c; return rest; };
  const privDoc = (cats) => ({ categories: cats.filter((c) => !c.shared).map(withoutShare), order: cats.map((c) => c.id) });
  const sharedDoc = (cats) => ({ categories: cats.filter((c) => c.shared).map((c) => ({ ...c, shared: true })) });
  const storeOfTask = (t, cats) => (cats.some((c) => c.id === t.category && c.shared) ? "S" : "P");

  // Rebuild the displayed category list from the server copies, keeping unsaved local edits.
  function mergeCategories() {
    const ls = lastSaved.current;
    const cur = categoriesRef.current;
    const rc = remoteCats.current;
    const curPriv = cur.filter((c) => !c.shared);
    const curShared = cur.filter((c) => c.shared);
    const cleanP = ls.has("P:cats") ? ls.get("P:cats") === stable(privDoc(cur)) : curPriv.length === 0;
    const cleanS = ls.has("S:cats") ? ls.get("S:cats") === stable(sharedDoc(cur)) : curShared.length === 0;
    const privSrc = cleanP && rc.priv ? rc.priv : curPriv.map(withoutShare);
    const sharedSrc = cleanS && rc.shared ? rc.shared.map((c) => ({ ...c, shared: true })) : curShared;
    const orderSrc = cleanP && rc.order ? rc.order : cur.map((c) => c.id);
    if (cleanP && rc.priv) ls.set("P:cats", stable({ categories: rc.priv, order: rc.order || undefined }));
    if (cleanS && rc.shared) ls.set("S:cats", stable({ categories: rc.shared.map((c) => ({ ...c, shared: true })) }));
    const byId = new Map();
    [...privSrc, ...sharedSrc].forEach((c) => byId.set(c.id, c));
    const all = Array.from(byId.values());
    const idx = (c) => { const i = orderSrc.indexOf(c.id); return i === -1 ? 1e6 : i; };
    return all.map((c, i) => ({ c, i })).sort((x, y) => idx(x.c) - idx(y.c) || x.i - y.i).map((x) => cleanDoc(x.c));
  }

  function applySnapshot(store, snap) {
    const incoming = new Map();
    let incomingCats = null;
    let incomingOrder = null;
    let incomingPrefs = null;
    snap.docs.forEach((d) => {
      const data = d.data();
      if (!data) return;
      if (d.id === "prefs" && store === "P") incomingPrefs = data;
      else if (d.id === "cats") { incomingCats = Array.isArray(data.categories) ? data.categories : []; incomingOrder = Array.isArray(data.order) ? data.order : null; }
      else if (d.id.startsWith("t_")) incoming.set(d.id, data);
    });
    const ls = lastSaved.current;
    const partial = snap.metadata && snap.metadata.fromCache;

    if (incomingPrefs) {
      lastSaved.current.set("P:prefs", stable({ reminders: incomingPrefs.reminders || {} }));
      const merged = mergePrefs(prefsRef.current, incomingPrefs);
      if (stable(merged) !== stable(prefsRef.current)) { prefsRef.current = merged; setPrefs(merged); }
    }

    // 1) categories (needed first: they decide which store a task belongs to)
    if (store === "P") { remoteCats.current.priv = incomingCats || []; remoteCats.current.order = incomingOrder; }
    else remoteCats.current.shared = incomingCats || [];
    const mergedCats = mergeCategories();
    if (stable(mergedCats) !== stable(categoriesRef.current)) { categoriesRef.current = mergedCats; setCategories(mergedCats); }

    // 2) tasks of this store
    const prev = tasksRef.current;
    const prevIds = new Set(prev.map((t) => t.id));
    const next = [];
    const seen = new Set();
    prev.forEach((t) => {
      const mine = storeOfTask(t, mergedCats);
      if (mine !== store) { next.push(t); return; } // belongs to the other store
      const docId = "t_" + t.id;
      const key = store + ":" + docId;
      const inc = incoming.get(docId);
      const clean = ls.has(key) && ls.get(key) === stable(t);
      if (inc) {
        seen.add(docId);
        if (!clean) { next.push(t); return; }
        const sIn = stable(inc);
        if (sIn === ls.get(key)) next.push(t);
        else { ls.set(key, sIn); next.push(cleanDoc(inc)); }
      } else if (!ls.has(key) || !clean || partial) {
        next.push(t); // brand-new local task, unsaved edit, or incomplete first delivery
      } else {
        ls.delete(key); // deleted on another device / by the other person
      }
    });
    incoming.forEach((data, docId) => {
      if (seen.has(docId)) return;
      const key = store + ":" + docId;
      if (ls.has(key)) return; // deleted/moved locally, removal still pending
      if (prevIds.has(docId.slice(2))) return; // stale copy of a task that now lives in the other store
      if (storeOfTask(data, mergedCats) !== store) return;
      ls.set(key, stable(data));
      next.push(cleanDoc(data));
    });
    const changed = next.length !== prev.length || next.some((t, i) => t !== prev[i]);
    if (changed) { tasksRef.current = next; setTasks(next); }
  }

  async function flush() {
    if (writingRef.current) { needFlushRef.current = true; return; }
    writingRef.current = true;
    try {
      do {
        needFlushRef.current = false;
        const pcol = pcolRef.current;
        const scol = scolRef.current;
        if (!pcol && !scol) {
          // Not signed in / database unavailable: keep a local copy on this device only.
          try {
            localStorage.setItem("tasklist:data", JSON.stringify({ tasks: tasksRef.current, categories: categoriesRef.current, prefs: prefsRef.current }));
            setSaveError(false);
          } catch (e) { setSaveError(true); }
          continue;
        }
        const ls = lastSaved.current;
        const cats = categoriesRef.current;
        const colOf = (k) => (k[0] === "S" ? scol : pcol);
        const allowed = (k) => !!colOf(k) && !(k[0] === "S" && readOnlyRef.current);
        const desired = new Map();
        tasksRef.current.forEach((t) => desired.set(storeOfTask(t, cats) + ":t_" + t.id, t));
        // 1) write new/changed documents first ...
        for (const [key, t] of desired) {
          const sv = stable(t);
          if (ls.get(key) !== sv && allowed(key)) {
            await colOf(key).doc(key.slice(2)).set(cleanDoc(t));
            ls.set(key, sv);
          }
        }
        // 2) ... then remove documents that no longer belong in that store
        for (const key of Array.from(ls.keys())) {
          if (/^[PS]:t_/.test(key) && !desired.has(key) && allowed(key)) {
            await colOf(key).doc(key.slice(2)).delete();
            ls.delete(key);
          }
        }
        // 3) categories
        const pk = stable(privDoc(cats));
        if (pcol && ls.get("P:cats") !== pk) {
          const doc = cleanDoc(privDoc(cats));
          await pcol.doc("cats").set(doc);
          ls.set("P:cats", pk);
          remoteCats.current.priv = doc.categories;
          remoteCats.current.order = doc.order;
        }
        const prefKey = stable({ reminders: prefsRef.current.reminders });
        if (pcol && ls.get("P:prefs") !== prefKey) {
          const todayKey = todayISO();
          const keep = {};
          Object.entries(prefsRef.current.reminders).forEach(([k, v]) => { if (k.split("|")[1] >= todayKey) keep[k] = v; }); // drop old days
          await pcol.doc("prefs").set({ reminders: keep });
          ls.set("P:prefs", stable({ reminders: keep }));
        }
        const sk = stable(sharedDoc(cats));
        const hadShared = ls.has("S:cats") || cats.some((c) => c.shared);
        if (scol && !readOnlyRef.current && hadShared && ls.get("S:cats") !== sk) { const doc = cleanDoc(sharedDoc(cats)); await scol.doc("cats").set(doc); ls.set("S:cats", sk); remoteCats.current.shared = doc.categories; }
        setSaveError(false);
      } while (needFlushRef.current);
    } catch (err) {
      if (err && err.code === "invalid_argument") {
        // Not allowed to write the shared store (view-only access): stop trying, keep working privately.
        readOnlyRef.current = true;
        setReadOnlyShared(true);
      } else {
        setSaveError(true);
        clearTimeout(retryTimerRef.current);
        retryTimerRef.current = setTimeout(() => flush(), 10000);
      }
    } finally {
      writingRef.current = false;
    }
  }

  useEffect(() => {
    let unsubP = null;
    let unsubS = null;
    let cancelled = false;
    let loadedOnce = false;
    const firstDone = { P: false, S: false };
    const finishLoading = () => { if (!loadedOnce) { loadedOnce = true; setDataLoaded(true); } };
    const fallbackTimer = setTimeout(() => { if (!cancelled) finishLoading(); }, 5000);
    (async () => {
      let db = null;
      let user = null;
      try {
        db = await window.claude.use("db");
        user = await window.claude.use("user");
      } catch (e) { /* no runtime available */ }
      const uid = user ? await user.id() : null;
      if (cancelled) return;
      if (!db) {
        setSyncState("offline");
        try {
          const stored = localStorage.getItem("tasklist:data");
          if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed.tasks)) setTasks(parsed.tasks);
            if (Array.isArray(parsed.categories)) setCategories(parsed.categories);
            if (parsed.prefs && parsed.prefs.reminders) setPrefs(parsed.prefs);
          }
        } catch (e) { /* nothing stored */ }
        finishLoading();
        return;
      }
      setMyUid(uid);
      try { assetsRef.current = await window.claude.use("assets"); } catch (e) { assetsRef.current = null; }
      try {
        const canWrite = user ? await user.can("data.write") : null;
        if (canWrite === false) { readOnlyRef.current = true; setReadOnlyShared(true); }
      } catch (e) { /* unknown -> let a refused write decide */ }
      pcolRef.current = uid ? db.collection("data/users/" + uid) : null;
      scolRef.current = db.collection("shared");
      const onFirst = (store) => { firstDone[store] = true; if (firstDone.P && (firstDone.S)) finishLoading(); };
      const onErr = () => { setSyncState("offline"); finishLoading(); };
      if (pcolRef.current) {
        unsubP = pcolRef.current.onSnapshot((snap) => {
          applySnapshot("P", snap); setSyncState("synced");
          if (!(snap.metadata && snap.metadata.fromCache)) onFirst("P");
        }, onErr);
      } else firstDone.P = true;
      unsubS = scolRef.current.onSnapshot((snap) => {
        applySnapshot("S", snap); setSyncState("synced");
        if (!(snap.metadata && snap.metadata.fromCache)) onFirst("S");
      }, onErr);
    })();
    return () => { cancelled = true; clearTimeout(fallbackTimer); if (unsubP) unsubP(); if (unsubS) unsubS(); };
  }, []);

  // Recurring tasks created before the anchor existed: the current due date becomes the anchor.
  useEffect(() => {
    if (!dataLoaded) return;
    if (tasks.some((t) => t.repeat && t.repeat.type !== "none" && !t.birthDate && !t.anchor && t.due)) {
      setTasks((ts) => ts.map((t) => (t.repeat && t.repeat.type !== "none" && !t.birthDate && !t.anchor && t.due ? { ...t, anchor: t.due } : t)));
    }
  }, [tasks, dataLoaded]);

  // Debounced: a burst of quick edits (typing, toggling, dragging) becomes one write pass.
  useEffect(() => {
    if (!dataLoaded) return;
    const timer = setTimeout(() => flush(), 500);
    return () => clearTimeout(timer);
  }, [tasks, categories, prefs, dataLoaded]);

  // Categories flagged kind:"birthday" get birth-date fields and a reminder block in the side panel.
  const birthdayCatIds = useMemo(() => new Set(categories.filter((c) => c.kind === "birthday").map((c) => c.id)), [categories]);
  const anniversaryCatIds = useMemo(() => new Set(categories.filter((c) => c.kind === "anniversary").map((c) => c.id)), [categories]);
  // Both kinds work the same way: one yearly date per entry (birth date / start date of the anniversary).
  const yearlyCatIds = useMemo(() => new Set(categories.filter((c) => c.kind === "birthday" || c.kind === "anniversary").map((c) => c.id)), [categories]);
  const kindOf = (catId) => (categories.find((c) => c.id === catId) || {}).kind;

  // ---- Birthday reminder: from 08:00 on the birthday itself, once (unless snoozed) ----
  const birthdayReminders = useMemo(() => {
    if (!dataLoaded) return [];
    const now = new Date(nowTick);
    if (now.getHours() < 8) return [];
    const today = isoLocal(now);
    const year = now.getFullYear();
    return tasks
      .filter((t) => t.birthDate && yearlyCatIds.has(t.category))
      .filter((t) => { const b = parseBirth(t.birthDate); return b && birthdayInYear(b, year) === today; })
      .filter((t) => {
        const st = prefs.reminders[t.id + "|" + today];
        if (st && st.dismissed) return false;
        if (st && st.snoozeUntil && st.snoozeUntil > nowTick) return false;
        return true;
      })
      .sort((a, b) => a.title.localeCompare(b.title, "de"));
  }, [tasks, prefs, nowTick, dataLoaded, yearlyCatIds]);

  function updateReminders(list, patchFn) {
    const today = todayISO();
    setPrefs((p) => {
      const next = { reminders: { ...p.reminders } };
      list.forEach((t) => { next.reminders[t.id + "|" + today] = patchFn(); });
      return next;
    });
  }
  function dismissReminders() { updateReminders(birthdayReminders, () => ({ dismissed: true })); }
  function snoozeReminders(hours) { updateReminders(birthdayReminders, () => ({ snoozeUntil: Date.now() + hours * 3600 * 1000 })); setNowTick(Date.now()); }

  // Share / un-share a category. Only the person who shared it can take the sharing back.
  function toggleCategoryShare(id) {
    const c = categoriesRef.current.find((x) => x.id === id);
    if (!c || syncState !== "synced") return;
    if (c.shared && c.ownerId && c.ownerId !== myUid) return;
    if (!c.shared && readOnlyRef.current) return;
    setCategories((cs) => cs.map((x) => (x.id === id ? (x.shared ? withoutShare(x) : { ...x, shared: true, ownerId: myUid || "local" }) : x)));
    setShareHint(c.shared ? null : c.name);
  }

  // The category dropdown of the "new task" form needs a valid default once categories arrive.
  useEffect(() => {
    if (categories.length && !categories.some((c) => c.id === newCategory)) setNewCategory(categories[0].id);
  }, [categories]);

  // If a single category is selected in the filter bar, new tasks start in that category.
  useEffect(() => {
    if (categoryFilter !== "alle" && categories.some((c) => c.id === categoryFilter)) setNewCategory(categoryFilter);
  }, [categoryFilter, showForm]);

  useEffect(() => {
    // New task: ⌘N / Strg+N (not every browser lets a page use it – Chrome and Safari keep ⌘N for
    // "new window"), therefore also ⌥N / Alt+N (works while typing too) and a plain N key when
    // no input field is focused.
    function handleKeyDown(e) {
      if (e.code !== "KeyN" && (e.key || "").toLowerCase() !== "n") return;
      const el = e.target;
      const typing = !!el && (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || el.isContentEditable);
      const mod = e.metaKey || e.ctrlKey;
      const plain = !mod && !e.altKey && !e.shiftKey && !typing;
      if (!mod && !e.altKey && !plain) return;
      e.preventDefault();
      setAddingCategory(false);
      setFocusTarget("category");
      setShowForm(true);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!showForm) return;
    if (focusTarget === "category" && categorySelectRef.current) {
      categorySelectRef.current.focus();
    } else if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [showForm, focusTarget]);

  useEffect(() => {
    if (editingTaskId && editTitleRef.current) {
      editTitleRef.current.focus();
      editTitleRef.current.select();
    }
  }, [editingTaskId]);

  // contentEditable notes fields are uncontrolled (to avoid cursor-jump issues while typing),
  // so their HTML is synced in imperatively whenever a different task starts being edited.
  useEffect(() => {
    if (editingTaskId && notesEditableRef.current) {
      const current = tasks.find((t) => t.id === editingTaskId);
      notesEditableRef.current.innerHTML = current?.notes || "";
    }
  }, [editingTaskId]);

  const catMap = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories]);
  const overdueCount = useMemo(() => tasks.filter(isOverdue).length, [tasks, dayKey]);
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return tasks
      .filter((t) => t.title.toLowerCase().includes(q) || stripHtml(t.notes).toLowerCase().includes(q))
      .slice(0, 8);
  }, [tasks, searchQuery]);
  const dueSoonCount = useMemo(() => tasks.filter((t) => isDueSoon(t) || isOverdue(t)).length, [tasks, dayKey]);
  const dueTodayCount = useMemo(() => tasks.filter((t) => !t.completed && t.due && daysDiff(t.due) === 0).length, [tasks, dayKey]);
  const dueSoon3Count = useMemo(() => tasks.filter((t) => isDueSoon3(t) || isOverdue(t)).length, [tasks, dayKey]);
  // Categories flagged kind:"birthday" get birth-date fields and a reminder block in the side panel.
  const isBirthdayTask = (t) => !!t.birthDate && yearlyCatIds.has(t.category); // birthday OR anniversary entry
  const todayTasks = useMemo(
    () => tasks.filter((t) => !t.completed && t.due && daysDiff(t.due) === 0 && !(t.birthDate && yearlyCatIds.has(t.category))).sort(byDueAsc),
    [tasks, yearlyCatIds, dayKey]
  );
  // Birthdays in the next 20 days (including today), nearest first.
  const upcomingAnniversaries = useMemo(
    () => tasks
      .filter((t) => !t.completed && t.due && t.birthDate && anniversaryCatIds.has(t.category))
      .map((t) => ({ t, diff: daysDiff(t.due) }))
      .filter((x) => x.diff >= 0 && x.diff <= 20)
      .sort((a, b) => a.diff - b.diff),
    [tasks, anniversaryCatIds, dayKey]
  );
  const upcomingBirthdays = useMemo(
    () => tasks
      .filter((t) => !t.completed && t.due && t.birthDate && birthdayCatIds.has(t.category))
      .map((t) => ({ t, diff: daysDiff(t.due) }))
      .filter((x) => x.diff >= 0 && x.diff <= 20)
      .sort((a, b) => a.diff - b.diff),
    [tasks, birthdayCatIds, dayKey]
  );
  const overduePanelTasks = useMemo(() => tasks.filter(isOverdue).sort(byDueAsc), [tasks, dayKey]);

  // Group tasks by category (heading = category), sorted by due date ascending within each group.
  const groupedTasks = useMemo(() => {
    let list = tasks;
    if (view === "ueberfaellig") {
      list = list.filter(isOverdue);
    } else if (view === "heute") {
      list = list.filter((t) => !t.completed && t.due && daysDiff(t.due) === 0);
    } else if (view === "naechste3") {
      list = list.filter((t) => isDueSoon3(t) || isOverdue(t));
    } else if (view === "naechste7") {
      list = list.filter((t) => isDueSoon(t) || isOverdue(t));
    } else if (!showDone) {
      list = list.filter((t) => !t.completed);
    }
    if (categoryFilter !== "alle") {
      list = list.filter((t) => t.category === categoryFilter);
    }
    const groups = categories
      .map((cat) => ({
        category: cat,
        tasks: list.filter((t) => t.category === cat.id).sort(byDueAsc),
      }))
      .filter((g) => g.tasks.length > 0);
    return groups;
  }, [tasks, categories, view, categoryFilter, showDone, dayKey]);

  function toggleComplete(id) {
    setTasks((ts) =>
      ts.map((t) => {
        if (t.id !== id) return t;
        // Completing a recurring task advances it to its next occurrence instead of leaving it checked off.
        if (!t.completed && t.repeat && t.repeat.type !== "none") {
          if (t.birthDate) return { ...t, due: nextBirthdayISO(t.birthDate, dayAfter(t.due)) || nextDueDate(t.due, t.repeat), completed: false };
          const anchor = t.anchor || t.due || null;
          return { ...t, anchor, due: nextSeriesDate({ ...t, anchor }) || nextDueDate(t.due, t.repeat), completed: false };
        }
        return { ...t, completed: !t.completed };
      })
    );
  }

  function deleteTask(id) {
    setTasks((ts) => ts.filter((t) => t.id !== id));
  }

  function setTaskDue(id, iso) {
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, due: iso } : t)));
  }

  function bumpOverdueToToday() {
    const today = todayISO();
    setTasks((ts) => ts.map((t) => (isOverdue(t) && !(t.birthDate && yearlyCatIds.has(t.category)) ? { ...t, due: today } : t)));
  }

  // Self-heal: a birthday/anniversary entry must always be due on its own day (earlier "bump to today" moved some).
  useEffect(() => {
    if (!dataLoaded) return;
    setTasks((ts) => {
      let changed = false;
      const out = ts.map((t) => {
        if (t.completed || !t.birthDate || !t.due || !yearlyCatIds.has(t.category)) return t;
        const b = parseBirth(t.birthDate);
        if (!b || t.due.slice(5) === birthdayInYear(b, +t.due.slice(0, 4)).slice(5)) return t;
        changed = true;
        return { ...t, due: nextBirthdayISO(t.birthDate) };
      });
      return changed ? out : ts;
    });
  }, [dataLoaded, yearlyCatIds]);


  function openEdit(task) {
    setEditDraft({
      title: task.title,
      category: task.category,
      due: task.due || "",
      birthDate: (() => {
        const b = parseBirth(task.birthDate);
        if (!b) return "";
        return `${b.y || 2000}-${pad2(b.m)}-${pad2(b.d)}`;
      })(),
      birthYearUnknown: !!task.birthDate && !parseBirth(task.birthDate)?.y,
      duration: task.duration || "",
      repeatType: task.repeat?.type || "none",
      repeatInterval: task.repeat?.interval || 2,
      anchor: task.anchor || task.due || "",
      attachments: task.attachments || [],
    });
    setAttachError("");
    setEditingTaskId(task.id);
  }

  // Opened from the side panel: the task might be hidden by the current tab/category filter,
  // so switch to a view where it's guaranteed to be visible before opening the edit panel.
  function openEditFromPanel(task) {
    setView("alle");
    setCategoryFilter("alle");
    setCollapsedCats((c) => ({ ...c, [task.category]: false }));
    openEdit(task);
    // also scroll the list to the task and flash it, so you see where it sits
    setHighlightedTaskId(task.id);
    setTimeout(() => {
      const el = taskRefs.current[task.id];
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 150);
    setTimeout(() => setHighlightedTaskId(null), 2200);
  }

  // Used by the search box: makes sure the matched task is visible (resets filters, expands its
  // category), scrolls to it and briefly highlights it so it's easy to spot in a long list.
  function jumpToTask(task) {
    setView("alle");
    setCategoryFilter("alle");
    if (task.completed) setShowDone(true); // only a search hit that is already done needs them shown
    setCollapsedCats((c) => ({ ...c, [task.category]: false }));
    setSearchOpen(false);
    setSearchQuery("");
    setHighlightedTaskId(task.id);
    setTimeout(() => {
      const el = taskRefs.current[task.id];
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
    setTimeout(() => setHighlightedTaskId(null), 2200);
  }

  useEffect(() => {
    if (searchOpen && searchInputRef.current) searchInputRef.current.focus();
  }, [searchOpen]);

  // Photos, PDFs and CSV/text files go to the artifact's asset storage (shared by all devices).
  // Other types (e.g. Excel) can't be stored there, so small ones are embedded in the task itself.
  const ASSET_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp", "image/svg+xml", "application/pdf",
    "text/csv", "text/plain", "text/markdown", "application/json", "video/mp4", "video/webm"];
  const MAX_ASSET_BYTES = 15 * 1024 * 1024;
  const MAX_INLINE_BYTES = 100 * 1024;
  const MAX_INLINE_TOTAL = 140 * 1024;

  function guessAssetType(file) {
    const n = (file.name || "").toLowerCase();
    if (n.endsWith(".csv")) return "text/csv";
    if (n.endsWith(".md")) return "text/markdown";
    if (n.endsWith(".txt")) return "text/plain";
    if (n.endsWith(".json")) return "application/json";
    if (n.endsWith(".jpg") || n.endsWith(".jpeg")) return "image/jpeg";
    if (n.endsWith(".png")) return "image/png";
    if (n.endsWith(".pdf")) return "application/pdf";
    return file.type || "";
  }

  function attachUrl(a) {
    return a.assetId ? (window.__assetUrl ? window.__assetUrl(a.assetId) : "/_blob/" + a.assetId) : a.dataUrl;
  }

  async function addAttachmentFiles(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    setAttachError("");
    let inlineTotal = editDraft.attachments.filter((a) => a.dataUrl).reduce((sum, a) => sum + (a.size || 0), 0);
    const accepted = [];
    const rejected = [];

    for (const file of files) {
      const type = guessAssetType(file);
      try {
        if (assetsRef.current && ASSET_TYPES.includes(type)) {
          if (file.size > MAX_ASSET_BYTES) { rejected.push(`${file.name} (zu groß, max. 15 MB)`); continue; }
          const res = await assetsRef.current.upload(file, { type });
          accepted.push({ id: crypto.randomUUID(), name: file.name, type, size: file.size, assetId: res.id });
        } else {
          if (file.size > MAX_INLINE_BYTES) {
            rejected.push(`${file.name} (dieser Dateityp kann nur bis 100 KB direkt angehängt werden – bitte als PDF, CSV oder JPG speichern)`);
            continue;
          }
          if (inlineTotal + file.size > MAX_INLINE_TOTAL) { rejected.push(`${file.name} (Platz für direkte Anhänge in dieser Aufgabe ist voll)`); continue; }
          const dataUrl = await fileToDataUrl(file);
          accepted.push({ id: crypto.randomUUID(), name: file.name, type: file.type, size: file.size, dataUrl });
          inlineTotal += file.size;
        }
      } catch (err) {
        rejected.push(`${file.name} (Upload fehlgeschlagen${err && err.code ? ": " + err.code : ""})`);
      }
    }

    if (accepted.length > 0) {
      setEditDraft((d) => ({ ...d, attachments: [...d.attachments, ...accepted] }));
    }
    if (rejected.length > 0) {
      setAttachError(`Nicht angehängt: ${rejected.join(", ")}`);
    }
  }

  function removeAttachment(attachmentId) {
    setEditDraft((d) => ({ ...d, attachments: d.attachments.filter((a) => a.id !== attachmentId) }));
  }

  function saveEdit(id) {
    const notesHtml = notesEditableRef.current ? notesEditableRef.current.innerHTML.trim() : "";
    const bd = yearlyCatIds.has(editDraft.category);
    setTasks((ts) =>
      ts.map((t) => {
        if (t.id !== id) return t;
        const base = {
          ...t,
          title: editDraft.title.trim() || t.title,
          category: editDraft.category || t.category,
          duration: editDraft.duration ? Number(editDraft.duration) : null,
          notes: notesHtml,
          attachments: editDraft.attachments,
        };
        if (bd && editDraft.birthDate) {
          // Birthdays always repeat yearly; the due date is the next birthday. It is only recomputed
          // when the birth date itself changed, so ticking a birthday off (-> next year) is kept.
          const b = parseBirth(editDraft.birthDate);
          const stored = editDraft.birthYearUnknown ? `--${pad2(b.m)}-${pad2(b.d)}` : editDraft.birthDate;
          const changed = stored !== t.birthDate;
          return { ...base, birthDate: stored, repeat: { type: "yearly" }, due: changed || !t.due ? nextBirthdayISO(stored) : t.due };
        }
        const repeat = editDraft.repeatType === "multimonthly"
          ? { type: "multimonthly", interval: Number(editDraft.repeatInterval) || 2 }
          : { type: editDraft.repeatType };
        const due = editDraft.due || null;
        // The anchor only changes when edited explicitly; changing "Fällig bis" just postpones this occurrence.
        const anchor = repeat.type !== "none" ? (editDraft.anchor || t.anchor || due || null) : null;
        return { ...base, due, repeat, anchor };
      })
    );
    setEditingTaskId(null);
  }

  function cancelEdit() {
    setEditingTaskId(null);
  }
  // ESC closes an open task without saving, wherever the focus is (date picker / notes / body).
  useEffect(() => {
    if (!editingTaskId || lightbox) return;
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      cancelEdit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editingTaskId, lightbox]);

  function addCategory() {
    if (!newCatName.trim()) return;
    const id = newCatName.trim().toLowerCase().replace(/\s+/g, "-") + "-" + Math.random().toString(36).slice(2, 6);
    setCategories((cs) => [...cs, { id, name: newCatName.trim(), color: newCatColor }]);
    setNewCategory(id);
    setNewCatName("");
    setAddingCategory(false);
  }

  function createCategoryStandalone() {
    if (!mgrCatName.trim()) return;
    const id = mgrCatName.trim().toLowerCase().replace(/\s+/g, "-") + "-" + Math.random().toString(36).slice(2, 6);
    setCategories((cs) => [...cs, { id, name: mgrCatName.trim(), color: mgrCatColor }]);
    setMgrCatName("");
    setMgrCatColor(PALETTE[0].value);
    setCatManagerOpen(false);
  }

  function deleteCategory(id) {
    const inUse = tasks.some((t) => t.category === id);
    if (inUse) return; // don't orphan tasks — category must be emptied first
    setCategories((cs) => cs.filter((c) => c.id !== id));
    if (categoryFilter === id) setCategoryFilter("alle");
  }

  function submitTask(e) {
    e.preventDefault();
    if (!newTitle.trim() || !newCategory) return;
    const bd = yearlyCatIds.has(newCategory) && newBirthDate;
    let birthFields = {};
    if (bd) {
      const b = parseBirth(newBirthDate);
      const stored = newBirthYearUnknown ? `--${pad2(b.m)}-${pad2(b.d)}` : newBirthDate;
      birthFields = { birthDate: stored, due: nextBirthdayISO(stored), repeat: { type: "yearly" } };
    }
    setTasks((ts) => [
      ...ts,
      {
        id: crypto.randomUUID(),
        title: newTitle.trim(),
        category: newCategory,
        due: newDue || null,
        duration: newDuration ? Number(newDuration) : null,
        completed: false,
        createdAt: Date.now(),
        repeat: newRepeatType === "multimonthly"
          ? { type: "multimonthly", interval: Number(newRepeatInterval) || 2 }
          : { type: newRepeatType },
        ...(!bd && newRepeatType !== "none" && newDue ? { anchor: newDue } : {}),
        ...birthFields,
      },
    ]);
    setNewTitle("");
    setNewDue("");
    setNewBirthDate("");
    setNewBirthYearUnknown(false);
    setNewDuration("");
    setNewRepeatType("none");
    setNewRepeatInterval(2);
    setShowForm(false);
    setCollapsedCats((cc) => ({ ...cc, [newCategory]: false })); // show the task that was just added
  }

  const dueLabel = (task) => {
    if (!task.due) return null;
    const diff = daysDiff(task.due);
    const sign = diff > 0 ? `+${diff}` : `${diff}`;
    if (!task.completed && diff < 0) return { text: `${formatDate(task.due)} · ${sign}`, tone: "overdue" };
    if (diff === 0) return { text: `${formatDate(task.due)} · 0`, tone: "today" };
    if (diff === 1) return { text: `${formatDate(task.due)} · ${sign}`, tone: "soon" };
    return { text: `${formatDate(task.due)} · ${sign}`, tone: "normal" };
  };

  if (!dataLoaded) {
    return (
      <div style={styles.loadingScreen}>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <div style={styles.loadingSpinner} />
        <div style={{ fontSize: 13.5, color: "#71717A" }}>Aufgaben werden geladen …</div>
      </div>
    );
  }

  return (
    <div style={styles.page} className={`page${previewMode ? " print-preview" : ""}`}>
      <style>{`
        * { box-sizing: border-box; }
        .page { color-scheme: light; }
        input, select, textarea { color-scheme: light; }
        input[type="date"] { color-scheme: light; }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: none; opacity: 0.6; }
        input, select, textarea { font-family: inherit; }
        input:focus, select:focus, textarea:focus { outline: 2px solid #7CB93C40; border-color: #7CB93C !important; }
        .task-card:hover .task-actions { opacity: 1; }
        .task-actions:hover { background: #F4F4F5; opacity: 1 !important; }
        .task-card:active { cursor: grabbing !important; }
        .task-card-editing, .task-card-editing:active { cursor: auto !important; }
        .task-card-editing:hover { box-shadow: none !important; border-color: inherit !important; }
        .task-card-editing .task-title { user-select: text; }
        .task-card:hover { border-color: #D4D4D8 !important; box-shadow: 0 2px 8px rgba(0,0,0,0.05) !important; }
        .cat-swatch { transition: transform .12s ease; }
        .cat-swatch:hover { transform: scale(1.15); }
        .icon-btn:hover { background: #F4F4F5; }
        .primary-btn:hover { background: #5C9328 !important; }
        .segmented-btn:hover:not(.segmented-active) { color: #18181B !important; }
        .cat-delete:hover { color: #DC2626 !important; background: #FEF2F2; }
        .quick-due-btn:hover { background: #F4F4F5 !important; border-color: #D4D4D8 !important; }
        .format-btn:hover { background: #F4F4F5; border-color: #D4D4D8; }
        .notes-editable:empty:before { content: attr(data-placeholder); color: #A1A1AA; }
        .notes-editable:focus { outline: 2px solid #7CB93C40; border-color: #7CB93C; }
        .group-heading:hover .cat-name { text-decoration: underline; }
        .today-panel-item:hover { background: #F4F4F5; }
        .cat-print-toggle:hover { background: #F0F0F1 !important; }
        .cat-bar-toggle:hover { color: #18181B !important; }
        .cat-grip:hover { color: #71717A !important; }
        .cat-grip:active { cursor: grabbing; }
        .bday-snooze:hover { background: #F1F8E5 !important; }
        .bday-close:hover { background: #3F3F46 !important; }
        .search-result-item:hover { background: #F4F4F5; }
        .task-card-highlight { animation: taskHighlightPulse 2s ease; }
        @keyframes taskHighlightPulse {
          0% { box-shadow: 0 0 0 3px #7CB93C; }
          70% { box-shadow: 0 0 0 3px #7CB93C; }
          100% { box-shadow: 0 1px 2px rgba(0,0,0,0.03); }
        }
        .no-print { }
        .print-bday { display: none; }

        .layout { display: flex; gap: 20px; align-items: flex-start; }
        .main-col { flex: 1; min-width: 0; }
        .today-panel {
          width: var(--pw, clamp(270px, 27vw, 440px)); flex-shrink: 0; position: sticky; top: 20px;
          background: #fff; border: 1px solid #EEEEF0; border-radius: 16px; padding: clamp(14px, 1.3vw, 20px);
          box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04);
        }
        .panel-resizer { position: absolute; left: -13px; top: 0; bottom: 0; width: 12px; cursor: col-resize; touch-action: none; border-radius: 6px; }
        .panel-resizer::after { content: ""; position: absolute; left: 5px; top: 50%; width: 3px; height: 36px; margin-top: -18px; border-radius: 2px; background: #D4D4D8; opacity: 0; transition: opacity .15s; }
        .panel-resizer:hover::after, .panel-resizer.active::after { opacity: 1; background: #7CB93C; }
        @media (max-width: 900px) {
          .panel-resizer { display: none; }
          .layout { flex-direction: column; }
          .today-panel { width: 100%; position: static; }
        }

        /* Touch devices have no hover state, so keep row actions reachable without hovering */
        @media (hover: none) {
          .task-actions { opacity: 1 !important; }
        }

        html, body { overflow-x: hidden; }
        .page { overflow-x: hidden; }
        .tabs-row {
          max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .tabs-row::-webkit-scrollbar { display: none; }
        .tab { white-space: nowrap; }

        /* Prevent iOS Safari from auto-zooming on focus, and tighten spacing on small screens */
        @media (max-width: 640px) {
          /* The layout column must be exactly as wide as the screen, otherwise one wide item
             (a long badge row, a nowrap label) stretches the whole page past the right edge. */
          .layout { align-items: stretch !important; }
          .main-col { width: 100%; max-width: 100%; }
          /* Task rows: title first (wraps freely), badges and due date underneath / beside it. */
          .task-content { flex-wrap: wrap !important; align-items: center !important; column-gap: 8px !important; row-gap: 4px !important; }
          .task-title-group { display: contents !important; }
          .task-due-wrap { margin-left: auto; }
          /* Header: icon-only Vorschau/Drucken so all three buttons fit in one line. */
          .btn-label { display: none; }
          .print-controls { width: 100%; }
          .print-controls .primary-btn { margin-left: auto; }
          input, select, textarea { font-size: 16px !important; }
          .page { padding: 20px 14px 48px !important; }
          .task-actions { opacity: 1; }
          .layout { gap: 0 !important; }
          .app-logo-icon { width: 30px !important; height: 30px !important; }
          .app-logo-text { font-size: 26px !important; }
          header { gap: 10px; }
          .form { padding: 14px !important; }
          .search-popover { width: calc(100vw - 32px) !important; max-width: 340px; }

          /* The "Heute fällig / Überfällig" side panel duplicates info already in the main
             list and just eats space on a phone screen — hide it entirely on narrow screens. */
          .today-panel { display: none !important; }

          /* No side panel to keep titles short for anymore — let task titles wrap onto a
             second line instead of truncating with an ellipsis. */
          .task-title {
            white-space: normal !important; overflow: visible !important;
            text-overflow: clip !important; word-break: break-word !important;
          }

          /* Horizontal swipe-scrolling is unreliable on some mobile browsers, so on narrow
             screens the tabs simply wrap onto a second line instead — no gesture required. */
          .tabs-row {
            display: flex !important; flex-wrap: wrap !important; width: 100% !important;
            overflow-x: visible !important;
          }
        }

        @media (max-width: 420px) {
          .app-logo-icon { width: 26px !important; height: 26px !important; }
          .app-logo-text { font-size: 22px !important; }
          .chip { padding: 5px 10px !important; font-size: 11.5px !important; }
        }

        @media print {
          @page { size: A4; margin: 8mm; }
          html, body { height: auto !important; }
          body { background: #fff !important; margin: 0 !important; }
          .no-print, .print-controls { display: none !important; }
          .print-only { display: inline-block !important; }
          .print-bday { display: block !important; }
          .print-checkbox { width: 8px !important; height: 8px !important; border-radius: 2px !important; }
          .page { background: #fff !important; padding: 0 !important; max-width: 100% !important; min-height: auto !important; font-size: 10px !important; }
          ${buildPrintCSS("")}
        }

        /* On-screen "Vorschau" mode: mirrors the print rules above but stays visible in the app
           so the compact printed layout can be checked without opening the OS print dialog. */
        .page.print-preview { background: #fff !important; min-height: auto !important; }
        .page.print-preview .no-print { display: none !important; }
        .page.print-preview .print-only { display: inline-block !important; }
        .page.print-preview .print-bday { display: block !important; }
        .page.print-preview .print-checkbox { width: 8px !important; height: 8px !important; border-radius: 2px !important; }
        .page.print-preview .preview-sheet {
          background: #fff; border: 1px solid #E4E4E7; box-shadow: 0 2px 10px rgba(0,0,0,0.06);
          max-width: 210mm; min-height: 100mm; margin: 0 auto; padding: 14mm 12mm; font-size: 10px;
        }
        ${buildPrintCSS(".page.print-preview ")}
      `}</style>

      <div className="layout">
      <div className="main-col">
      <header style={styles.header}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="app-logo-icon" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="10" stroke="#9CA88A" strokeWidth="2" />
              <path d="M7 12.3l3.2 3.2L17 8.5" stroke="#52525B" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h1 style={styles.h1} className="app-logo-text">
              <span style={{ color: "#7CB93C" }}>TASK</span>
              <span style={{ color: "#18181B" }}>LIST</span>
            </h1>
            <div
              className="no-print"
              style={{ position: "relative" }}
              onMouseEnter={() => setSearchOpen(true)}
              onMouseLeave={() => { if (!searchQuery) setSearchOpen(false); }}
            >
              <button
                type="button"
                className="icon-btn"
                style={styles.searchIconBtn}
                onClick={() => setSearchOpen((o) => !o)}
                aria-label="Aufgaben durchsuchen"
              >
                <Search size={17} />
              </button>
              {searchOpen && (
                <div style={styles.searchPopover} className="search-popover">
                  <input
                    ref={searchInputRef}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") { setSearchQuery(""); setSearchOpen(false); }
                      if (e.key === "Enter" && searchResults[0]) jumpToTask(searchResults[0]);
                    }}
                    placeholder="Aufgaben & Notizen durchsuchen…"
                    style={styles.searchInput}
                  />
                  {searchQuery.trim() && (
                    <div style={styles.searchResults}>
                      {searchResults.length === 0 ? (
                        <div style={styles.searchEmpty}>Keine Treffer.</div>
                      ) : (
                        searchResults.map((t) => {
                          const cat = catMap[t.category];
                          return (
                            <button
                              type="button"
                              key={t.id}
                              style={styles.searchResultItem}
                              className="search-result-item"
                              onClick={() => jumpToTask(t)}
                            >
                              {cat && <span style={{ width: 7, height: 7, borderRadius: "50%", background: cat.color, display: "inline-block", flexShrink: 0 }} />}
                              <span style={styles.searchResultTitle}>{t.title}</span>
                              {cat && <span style={styles.searchResultCat}>{cat.name}</span>}
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <p style={styles.sub} className="no-print">{tasks.filter((t) => !t.completed).length} offen{overdueCount > 0 ? ` · ${overdueCount} überfällig` : ""}{syncState === "synced" ? " · ☁ synchronisiert" : syncState === "offline" ? " · nur auf diesem Gerät" : ""}</p>
          {saveError && (
            <p className="no-print" style={{ margin: "2px 0 0", fontSize: 11.5, color: "#DC2626" }}>
              ⚠ Speichern fehlgeschlagen — Änderungen bleiben nur für diese Sitzung erhalten.
            </p>
          )}
        </div>
        <div style={{ display: "flex", gap: 8 }} className="print-controls">
          <button className="icon-btn refresh-btn" style={{ ...styles.printBtn, padding: "9px 10px" }} onClick={refreshNow} title="Aktualisieren (Tag & Listen neu berechnen)" aria-label="Aktualisieren">
            <span style={{ display: "inline-flex", transition: "transform .7s", transform: spinning ? "rotate(360deg)" : "none" }}><RefreshCw size={16} /></span>
          </button>
          <button className="icon-btn" style={styles.printBtn} onClick={() => setPreviewMode((p) => !p)}>
            {previewMode ? <EyeOff size={16} /> : <Eye size={16} />}
            <span className="btn-label">{previewMode ? "Vorschau schließen" : "Vorschau"}</span>
          </button>
          <button className="icon-btn" style={styles.printBtn} onClick={doPrint}>
            <Printer size={16} /> <span className="btn-label">Drucken</span>
          </button>
          <button className="primary-btn" style={styles.addBtn} onClick={() => { setFocusTarget("title"); setShowForm((s) => !s); }} title="Tastenkürzel: N, ⌥N oder ⌘N / Strg+N">
            {showForm ? <X size={16} /> : <Plus size={16} />}
            <span style={{ whiteSpace: "nowrap" }}>{showForm ? "Abbrechen" : "Neue Aufgabe"}</span>
          </button>
        </div>
      </header>

      {lightbox && lightbox.items[lightbox.index] && (
        <div className="no-print" onClick={() => setLightbox(null)} role="dialog" aria-label="Bildvorschau"
          style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(10,10,12,0.82)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <img src={lightbox.items[lightbox.index].url} alt={lightbox.items[lightbox.index].name} onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "94vw", maxHeight: "82vh", objectFit: "contain", borderRadius: 10, background: "#fff", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }} />
          <div onClick={(e) => e.stopPropagation()} style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 12, color: "#fff", fontSize: 13 }}>
            {lightbox.items.length > 1 && (
              <button type="button" aria-label="Vorheriges Bild" onClick={() => setLightbox((l) => ({ ...l, index: (l.index - 1 + l.items.length) % l.items.length }))} style={lbBtn}>‹</button>
            )}
            <span style={{ maxWidth: "60vw", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{lightbox.items[lightbox.index].name}{lightbox.items.length > 1 ? `  (${lightbox.index + 1}/${lightbox.items.length})` : ""}</span>
            {lightbox.items.length > 1 && (
              <button type="button" aria-label="Nächstes Bild" onClick={() => setLightbox((l) => ({ ...l, index: (l.index + 1) % l.items.length }))} style={lbBtn}>›</button>
            )}
            <a href={lightbox.items[lightbox.index].url} download={lightbox.items[lightbox.index].name} style={{ ...lbBtn, textDecoration: "none", display: "inline-flex", alignItems: "center" }} title="Herunterladen"><Download size={15} /></a>
            <button type="button" aria-label="Schließen" onClick={() => setLightbox(null)} style={lbBtn}><X size={15} /></button>
          </div>
        </div>
      )}
      {shareHint && (
        <div className="no-print" style={styles.noticeGreen}>
          <Users size={16} color="#5B8C1E" style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <b>„{shareHint}“ ist jetzt geteilt.</b> Alle angemeldeten Personen sehen und bearbeiten diese Kategorie sofort. Geteilt wird nur diese Kategorie – alle anderen bleiben privat.
          </div>
          <button type="button" onClick={() => setShareHint(null)} style={styles.noticeClose} aria-label="Hinweis schließen"><X size={14} /></button>
        </div>
      )}
      {readOnlyShared && categories.some((c) => c.shared) && (
        <div className="no-print" style={styles.noticeAmber}>
          Geteilte Kategorien sind für dich nur lesbar – Änderungen daran werden nicht gespeichert.
        </div>
      )}

      {showForm && (
        <form onSubmit={submitTask} style={styles.form} className="no-print">
          <input
            placeholder="Was ist zu tun?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={styles.titleInput}
            ref={titleInputRef}
          />
          <div style={styles.formRow}>
            <div style={styles.formField}>
              <label style={styles.label}><Tag size={13} /> Kategorie</label>
              <div style={{ display: "flex", gap: 6, minWidth: 0 }}>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  style={{ ...styles.select, flex: 1, minWidth: 0 }}
                  ref={categorySelectRef}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <button type="button" style={{ ...styles.smallBtn, flexShrink: 0 }} onClick={() => setAddingCategory((v) => !v)}>
                  {addingCategory ? "×" : "+ Neu"}
                </button>
              </div>
            </div>
            {yearlyCatIds.has(newCategory) ? (
            <div style={styles.formField}>
              <label style={styles.label}>{kindOf(newCategory) === "anniversary" ? <Award size={13} /> : <Cake size={13} />} {kindOf(newCategory) === "anniversary" ? "Jubiläumsdatum" : "Geburtsdatum"}</label>
              <input type="date" value={newBirthDate} onChange={(e) => setNewBirthDate(e.target.value)} style={{ ...styles.select, colorScheme: "light" }} />
              <label style={{ ...styles.checkboxLabel, marginTop: 6 }}>
                <input type="checkbox" checked={newBirthYearUnknown} onChange={(e) => setNewBirthYearUnknown(e.target.checked)} style={{ accentColor: "#6BA82F" }} />
                {kindOf(newCategory) === "anniversary" ? "Jahr unbekannt (dann ohne Jahresanzeige)" : "Jahr unbekannt (dann ohne Altersanzeige)"}
              </label>
              {kindOf(newCategory) === "anniversary" && <div style={{ fontSize: 11, color: "#A1A1AA", marginTop: 4 }}>Datum des Beginns, z. B. Eintritt oder Hochzeit – daraus ergibt sich die Zahl der Jahre.</div>}
            </div>
            ) : (
            <div style={styles.formField}>
              <label style={styles.label}><CalendarDays size={13} /> Fällig bis</label>
              <input type="date" value={newDue} onChange={(e) => setNewDue(e.target.value)} style={{ ...styles.select, colorScheme: "light" }} />
              <div style={styles.quickDueRow}>
                {QUICK_DUE_OFFSETS.map((o) => (
                  <button
                    type="button"
                    key={o.label}
                    className="quick-due-btn" style={styles.quickDueBtn}
                    onClick={() => setNewDue(addDays(o.days))}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            )}
            {!yearlyCatIds.has(newCategory) && (
            <div style={styles.formField}>
              <label style={styles.label}><Repeat size={13} /> Wiederholung</label>
              <div style={{ display: "flex", gap: 6 }}>
                <select value={newRepeatType} onChange={(e) => setNewRepeatType(e.target.value)} style={styles.select}>
                  {REPEAT_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>{o.label}</option>
                  ))}
                </select>
                {newRepeatType === "multimonthly" && (
                  <input
                    type="number"
                    min={2}
                    max={24}
                    value={newRepeatInterval}
                    onChange={(e) => setNewRepeatInterval(e.target.value)}
                    style={{ ...styles.select, width: 64 }}
                    title="Anzahl Monate"
                  />
                )}
              </div>
            </div>
            )}
            <div style={styles.formField}>
              <label style={styles.label}><Clock size={13} /> Dauer (Min.)</label>
              <input
                type="number"
                min={0}
                step={5}
                placeholder="z. B. 30"
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                style={styles.select}
              />
            </div>
          </div>

          {addingCategory && (
            <div style={styles.newCategoryRow}>
              <label style={styles.label}>Neue Kategorie</label>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <input
                  autoFocus
                  placeholder="Kategoriename"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  style={{ ...styles.select, flex: 1, minWidth: 140 }}
                />
                <div style={{ display: "flex", gap: 4 }}>
                  {PALETTE.map((p) => (
                    <button
                      type="button"
                      key={p.value}
                      className="cat-swatch"
                      onClick={() => setNewCatColor(p.value)}
                      title={p.name}
                      style={{
                        width: 20, height: 20, borderRadius: "50%", background: p.value,
                        border: newCatColor === p.value ? "2px solid #18181B" : "2px solid transparent",
                        boxShadow: newCatColor === p.value ? "0 0 0 2px #fff inset" : "none",
                        cursor: "pointer",
                      }}
                    />
                  ))}
                </div>
                <button type="button" style={styles.smallBtn} onClick={addCategory}>Speichern</button>
              </div>
            </div>
          )}

          <button type="submit" className="primary-btn" style={styles.submitBtn}>Aufgabe hinzufügen</button>
        </form>
      )}

      <div style={styles.tabs} className="no-print tabs-row">
        <button
          className={`segmented-btn ${view === "alle" ? "segmented-active" : ""}`}
          style={{ ...styles.tab, ...(view === "alle" ? styles.tabActive : {}) }}
          onClick={() => setView("alle")}
        >
          <ListChecks size={14} /> Alle Aufgaben
        </button>
        <button
          className={`segmented-btn ${view === "heute" ? "segmented-active" : ""}`}
          style={{ ...styles.tab, ...(view === "heute" ? styles.tabActiveUpcoming : {}) }}
          onClick={() => setView("heute")}
        >
          <CalendarDays size={14} /> Heute fällig
          {dueTodayCount > 0 && <span style={{ ...styles.badge, background: "#D97706" }}>{dueTodayCount}</span>}
        </button>
        <button
          className={`segmented-btn ${view === "naechste3" ? "segmented-active" : ""}`}
          style={{ ...styles.tab, ...(view === "naechste3" ? styles.tabActiveUpcoming : {}) }}
          onClick={() => setView("naechste3")}
        >
          <CalendarRange size={14} /> Nächste 3 Tage
          {dueSoon3Count > 0 && <span style={{ ...styles.badge, background: "#D97706" }}>{dueSoon3Count}</span>}
        </button>
        <button
          className={`segmented-btn ${view === "naechste7" ? "segmented-active" : ""}`}
          style={{ ...styles.tab, ...(view === "naechste7" ? styles.tabActiveUpcoming : {}) }}
          onClick={() => setView("naechste7")}
        >
          <CalendarRange size={14} /> Nächste 7 Tage
          {dueSoonCount > 0 && <span style={{ ...styles.badge, background: "#D97706" }}>{dueSoonCount}</span>}
        </button>
        <button
          className={`segmented-btn ${view === "ueberfaellig" ? "segmented-active" : ""}`}
          style={{ ...styles.tab, ...(view === "ueberfaellig" ? styles.tabActiveOverdue : {}) }}
          onClick={() => setView("ueberfaellig")}
        >
          <AlertTriangle size={14} /> Überfällig
          {overdueCount > 0 && <span style={styles.badge}>{overdueCount}</span>}
        </button>
      </div>

      <div style={styles.controls} className="no-print">
        <div style={{ flex: "1 1 100%", minWidth: 0 }}>
        <button type="button" className="cat-bar-toggle" onClick={toggleChipsOpen} style={styles.catBarToggle} aria-expanded={chipsOpen}>
          <ChevronDown size={14} style={{ transition: "transform .15s ease", transform: chipsOpen ? "rotate(0deg)" : "rotate(-90deg)" }} />
          Kategorien
          {!chipsOpen && (
            <span style={styles.catBarHint}>
              {categoryFilter === "alle" ? "Alle" : (catMap[categoryFilter]?.name || "Alle")}
              {" · "}{categories.length}
            </span>
          )}
        </button>
        {chipsOpen && (
        <div style={styles.chipRow}>
          <button
            className="chip"
            style={{ ...styles.chip, ...(categoryFilter === "alle" ? styles.chipActiveNeutral : {}) }}
            onClick={() => setCategoryFilter("alle")}
          >
            Alle Kategorien
          </button>
          {categories.map((c) => {
            const count = tasks.filter((t) => t.category === c.id).length;
            return (
              <span
                key={c.id}
                className="cat-chip-wrap"
                style={{
                  display: "inline-flex", alignItems: "center",
                  opacity: draggedCategoryId === c.id ? 0.4 : 1,
                  outline: dragOverChipId === c.id && draggedCategoryId && draggedCategoryId !== c.id ? "2px solid #7CB93C" : "none",
                  outlineOffset: 2, borderRadius: 999,
                }}
                draggable
                onDragStart={(e) => { setDraggedCategoryId(c.id); e.dataTransfer.effectAllowed = "move"; }}
                onDragEnd={() => { setDraggedCategoryId(null); setDragOverChipId(null); }}
                onDragOver={(e) => { e.preventDefault(); if (draggedCategoryId) setDragOverChipId(c.id); }}
                onDragLeave={() => setDragOverChipId((id) => (id === c.id ? null : id))}
                onDrop={(e) => {
                  e.preventDefault();
                  if (draggedCategoryId) reorderCategories(draggedCategoryId, c.id);
                  setDraggedCategoryId(null);
                  setDragOverChipId(null);
                }}
                title="Ziehen, um die Reihenfolge zu ändern"
              >
                <button
                  className="chip"
                  style={{
                    ...styles.chip,
                    cursor: "grab",
                    ...(categoryFilter === c.id ? { background: c.color, color: "#fff" } : {}),
                  }}
                  onClick={() => { setCategoryFilter(c.id); setCollapsedCats((cc) => ({ ...cc, [c.id]: false })); }}
                >
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: categoryFilter === c.id ? "#fff" : c.color, display: "inline-block" }} />
                  {c.name}
                </button>
                {count === 0 && (
                  <button
                    className="cat-delete"
                    onClick={(e) => { e.stopPropagation(); deleteCategory(c.id); }}
                    title="Leere Kategorie löschen"
                    style={styles.catDeleteBtn}
                  >
                    <X size={11} />
                  </button>
                )}
              </span>
            );
          })}
          {!catManagerOpen ? (
            <button style={styles.chipAdd} onClick={() => setCatManagerOpen(true)}>
              <Plus size={12} /> Kategorie
            </button>
          ) : (
            <div style={styles.catManager}>
              <input
                autoFocus
                placeholder="Kategoriename"
                value={mgrCatName}
                onChange={(e) => setMgrCatName(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") createCategoryStandalone(); if (e.key === "Escape") setCatManagerOpen(false); }}
                style={{ ...styles.select, minWidth: 130 }}
              />
              <div style={{ display: "flex", gap: 4 }}>
                {PALETTE.map((p) => (
                  <button
                    type="button"
                    key={p.value}
                    className="cat-swatch"
                    onClick={() => setMgrCatColor(p.value)}
                    title={p.name}
                    style={{
                      width: 20, height: 20, borderRadius: "50%", background: p.value,
                      border: mgrCatColor === p.value ? "2px solid #18181B" : "2px solid transparent",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
              <button type="button" style={styles.smallBtn} onClick={createCategoryStandalone}>Speichern</button>
              <button type="button" style={styles.smallBtnGhost} onClick={() => setCatManagerOpen(false)}>×</button>
            </div>
          )}
        </div>
        )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", rowGap: 8 }}>
          {view === "alle" && (
            <label style={styles.checkboxLabel}>
              <input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} style={{ accentColor: "#6BA82F" }} />
              Erledigte anzeigen
            </label>
          )}
          {view === "ueberfaellig" && overdueCount > 0 && (
            <button type="button" style={styles.smallBtnGhost} onClick={bumpOverdueToToday}>
              Alle auf heute setzen
            </button>
          )}
          {groupedTasks.length > 0 && (
            <>
              <button type="button" style={styles.tinyBtnGhost} onClick={collapseAllCategories}>
                Alle einklappen
              </button>
              <button type="button" style={styles.tinyBtnGhost} onClick={expandAllCategories}>
                Alle ausklappen
              </button>
            </>
          )}
        </div>
      </div>

      <div style={styles.groupsGrid}>
        {groupedTasks.length === 0 && (
          <div style={styles.empty}>
            {view === "ueberfaellig"
              ? "Keine überfälligen Aufgaben. Alles im grünen Bereich."
              : view === "heute"
              ? "Heute ist nichts fällig."
              : view === "naechste3"
              ? "In den nächsten 3 Tagen ist nichts fällig."
              : view === "naechste7"
              ? "In den nächsten 7 Tagen ist nichts fällig."
              : "Keine Aufgaben in dieser Ansicht."}
          </div>
        )}
        {groupedTasks.map(({ category, tasks: catTasks }) => (
          <div
            key={category.id}
            className={`group-block${category.noPrint ? " print-excluded" : ""}`}
            data-catid={category.id}
            style={{
              minWidth: 0, borderRadius: 12, transition: "background .12s ease, box-shadow .12s ease",
              opacity: catDrag && catDrag.id === category.id ? 0.45 : 1,
              background: dragOverCatId === category.id ? "#F1F8E5" : "transparent",
              boxShadow: catDrag && catDrag.overId === category.id
                ? (catDrag.after ? "0 4px 0 0 #7CB93C" : "0 -4px 0 0 #7CB93C")
                : dragOverCatId === category.id ? "0 0 0 2px #A8D66B inset" : "none",
              padding: dragOverCatId === category.id ? 6 : 0,
            }}
            onDragOver={(e) => { e.preventDefault(); if (draggedTaskId) setDragOverCatId(category.id); }}
            onDragLeave={() => setDragOverCatId((id) => (id === category.id ? null : id))}
            onDrop={(e) => {
              e.preventDefault();
              if (draggedTaskId) moveTaskToCategory(draggedTaskId, category.id);
              setDraggedTaskId(null);
              setDragOverCatId(null);
            }}
          >
            <div
              style={{ ...styles.groupHeading, cursor: "pointer" }}
              className="group-heading no-print-clickable"
              onClick={() => toggleCategoryCollapse(category.id)}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  type="button"
                  className="no-print cat-grip"
                  title="Ziehen, um die Reihenfolge der Kategorien zu ändern"
                  aria-label={`Kategorie ${category.name} verschieben`}
                  onPointerDown={(e) => startCatDrag(e, category.id)}
                  onClick={(e) => e.stopPropagation()}
                  style={styles.catGripBtn}
                >
                  <Grip size={16} />
                </button>
                <ChevronDown
                  size={14}
                  className="no-print"
                  style={{
                    color: "#A1A1AA", flexShrink: 0, transition: "transform .15s ease",
                    transform: isCollapsed(category.id) ? "rotate(-90deg)" : "rotate(0deg)",
                  }}
                />
                <span className="cat-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: category.color, display: "inline-block" }} />
                <span className="cat-name" style={{ color: category.color, textTransform: "uppercase", letterSpacing: "0.04em", fontSize: 12.5, fontWeight: 700 }}>{category.name}</span>
                <button
                  type="button"
                  className="no-print cat-print-toggle"
                  title={category.noPrint ? "Wird NICHT mitgedruckt – klicken zum Aktivieren" : "Wird mitgedruckt – klicken zum Deaktivieren"}
                  aria-label={category.noPrint ? "Kategorie nicht mitdrucken" : "Kategorie mitdrucken"}
                  aria-pressed={!category.noPrint}
                  onClick={(e) => { e.stopPropagation(); toggleCategoryPrint(category.id); }}
                  style={{ ...styles.catPrintBtn, color: category.noPrint ? "#C4C4CB" : "#6BA82F" }}
                >
                  {category.noPrint ? <PrinterOff size={15} /> : <Printer size={15} />}
                </button>
                {(() => {
                  const foreign = category.shared && category.ownerId && category.ownerId !== myUid;
                  const disabled = syncState !== "synced" || foreign || (!category.shared && readOnlyShared);
                  const title = category.shared
                    ? (foreign ? "Geteilte Kategorie – nur die Person, die sie geteilt hat, kann die Freigabe beenden" : "Geteilt – für alle sichtbar, die zu dieser Seite eingeladen sind. Klicken zum Beenden")
                    : (syncState !== "synced" ? "Teilen ist nur mit Synchronisierung möglich" : "Nicht geteilt – klicken, um diese Kategorie zu teilen");
                  return (
                    <button
                      type="button"
                      className="no-print cat-print-toggle"
                      title={title}
                      aria-label={category.shared ? "Freigabe beenden" : "Kategorie teilen"}
                      aria-pressed={!!category.shared}
                      disabled={disabled}
                      onClick={(e) => { e.stopPropagation(); toggleCategoryShare(category.id); }}
                      style={{ ...styles.catPrintBtn, color: category.shared ? "#6BA82F" : "#C4C4CB", opacity: disabled && !category.shared ? 0.5 : 1, cursor: disabled ? "default" : "pointer" }}
                    >
                      {category.shared ? <Users size={15} /> : <User size={15} />}
                    </button>
                  );
                })()}
              </div>
              <span className="cat-count" style={styles.groupCount}>{catTasks.length}</span>
            </div>
            <div className="list-block" style={{ ...styles.list, display: isCollapsed(category.id) ? "none" : "flex" }}>
              {catTasks.map((task) => {
                const due = dueLabel(task);
                const isEditing = editingTaskId === task.id;
                return (
                  <div
                    key={task.id}
                    ref={(el) => { taskRefs.current[task.id] = el; }}
                    className={`task-card${isEditing ? " task-card-editing" : ""}${highlightedTaskId === task.id ? " task-card-highlight" : ""}`}
                    draggable={!isEditing}
                    onMouseEnter={(e) => { if (!isEditing && !draggedTaskId) showNoteTip(task, e.currentTarget, false); }}
                    onMouseLeave={() => hideNoteTip(false)}
                    onDragStart={(e) => { hideNoteTip(true); setDraggedTaskId(task.id); e.dataTransfer.effectAllowed = "move"; }}
                    onDragEnd={() => { setDraggedTaskId(null); setDragOverCatId(null); }}
                    style={{
                      ...styles.row,
                      opacity: draggedTaskId === task.id ? 0.35 : task.completed ? 0.55 : 1,
                      cursor: isEditing ? "auto" : "grab",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleComplete(task.id); }}
                        style={{ ...styles.checkBox, ...(task.completed ? styles.checkBoxDone : {}) }}
                        aria-label={task.completed ? "Als offen markieren" : "Als erledigt markieren"}
                        className="no-print"
                      >
                        {task.completed && <Check size={10} color="#fff" strokeWidth={3} />}
                      </button>
                      <span className="print-only print-checkbox" style={{ display: "none", width: 14, height: 14, border: "1.5px solid #A1A1AA", borderRadius: 4, marginTop: 2, flexShrink: 0 }} />
                      <div className="task-content" style={{ flex: 1, minWidth: 0, display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
                        <div className="task-title-group" style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                          <div
                            style={{ ...styles.rowTitle, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textDecoration: task.completed ? "line-through" : "none", cursor: isEditing ? "text" : "pointer" }}
                            className="task-title"
                            onClick={() => { if (editingTaskId !== task.id) openEdit(task); }}
                            title="Klicken zum Bearbeiten"
                          >
                            {task.title}
                          </div>
                          {hasNotes(task) && !isEditing && (
                            <span
                              className="no-print"
                              title="Notizen anzeigen"
                              onClick={(e) => { e.stopPropagation(); showNoteTip(task, e.currentTarget.closest(".task-card"), true); }}
                              style={{ display: "flex", alignItems: "center", flexShrink: 0, cursor: "pointer", padding: 2 }}
                            >
                              <StickyNote size={12} color="#D97706" />
                            </span>
                          )}
                          {task.attachments && task.attachments.length > 0 && !isEditing && (
                            <span
                              className="no-print"
                              title={`${task.attachments.length} Anhang/Anhänge`}
                              style={{ display: "flex", alignItems: "center", flexShrink: 0, color: "#71717A" }}
                            >
                              <Paperclip size={12} />
                            </span>
                          )}
                          {isBirthdayTask(task) && (() => {
                            const ann = kindOf(task.category) === "anniversary";
                            const n = turningAge(task.birthDate, task.due);
                            return (
                              <span className="task-repeat" title={ann ? "Jubiläum" : "Geburtstag"} style={styles.repeatBadge}>
                                {ann ? <Award size={10} /> : <Cake size={10} />}
                                {n !== null ? (ann ? `${n} Jahre` : `wird ${n}`) : (ann ? "Jubiläum" : "Geburtstag")}
                              </span>
                            );
                          })()}
                          {repeatLabel(task.repeat) && !isBirthdayTask(task) && (
                            <span
                              className="task-repeat"
                              title={`Wiederholung: ${repeatLabel(task.repeat)}${task.anchor ? " · Basis " + formatDate(task.anchor) : ""}`}
                              style={styles.repeatBadge}
                            >
                              <Repeat size={10} />
                              {repeatLabel(task.repeat)}
                            </span>
                          )}
                          {durationLabel(task.duration) && (
                            <span
                              className="task-duration"
                              title={`Geschätzte Dauer: ${durationLabel(task.duration)}`}
                              style={styles.durationBadge}
                            >
                              <Clock size={10} />
                              {durationLabel(task.duration)}
                            </span>
                          )}
                        </div>
                        {due ? (
                          <span style={{ position: "relative", flexShrink: 0 }} className="no-print-wrap task-due-wrap">
                            <button
                              type="button"
                              className="task-due no-print"
                              onClick={(e) => { e.stopPropagation(); setDueMenuTaskId((id) => (id === task.id ? null : task.id)); }}
                              style={{
                                ...styles.dueTag,
                                marginTop: 0,
                                whiteSpace: "nowrap",
                                background: "none", border: "none", cursor: "pointer", padding: "2px 4px", borderRadius: 6,
                                color: due.tone === "overdue" ? "#DC2626" : due.tone === "today" ? "#D97706" : "#A1A1AA",
                                fontWeight: due.tone === "overdue" ? 700 : 500,
                              }}
                            >
                              {due.text}
                            </button>
                            <span className="print-only task-due" style={{ display: "none", marginLeft: "auto", textAlign: "right" }}>{due.text}</span>
                            {dueMenuTaskId === task.id && (
                              <>
                                <div className="no-print" style={styles.dueMenuOverlay} onClick={() => setDueMenuTaskId(null)} />
                                <div className="no-print" style={styles.dueMenu} onClick={(e) => e.stopPropagation()}>
                                  <input
                                    type="date"
                                    autoFocus
                                    value={task.due || ""}
                                    onChange={(e) => setTaskDue(task.id, e.target.value || null)}
                                    style={{ ...styles.select, colorScheme: "light" }}
                                  />
                                  <div style={styles.quickDueRow}>
                                    <button
                                      type="button"
                                      className="quick-due-btn"
                                      style={styles.quickDueBtn}
                                      onClick={() => { setTaskDue(task.id, addDays(QUICK_DUE_OFFSETS[0].days)); setDueMenuTaskId(null); }}
                                    >
                                      {QUICK_DUE_OFFSETS[0].label}
                                    </button>
                                    <button
                                      type="button"
                                      className="quick-due-btn"
                                      style={styles.quickDueBtnClear}
                                      title="Datum entfernen"
                                      onClick={() => { setTaskDue(task.id, null); setDueMenuTaskId(null); }}
                                    >
                                      <X size={11} />
                                    </button>
                                    {QUICK_DUE_OFFSETS.slice(1).map((o) => (
                                      <button
                                        type="button"
                                        key={o.label}
                                        className="quick-due-btn"
                                        style={styles.quickDueBtn}
                                        onClick={() => { setTaskDue(task.id, addDays(o.days)); setDueMenuTaskId(null); }}
                                      >
                                        {o.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </>
                            )}
                          </span>
                        ) : (
                          // Invisible on screen; reserves an identical print line-box to due-date rows
                          // so every printed row has exactly the same height.
                          <span
                            className="print-only task-due"
                            aria-hidden="true"
                            style={{ display: "none", marginLeft: "auto", textAlign: "right" }}
                          >
                            &nbsp;
                          </span>
                        )}
                      </div>
                      <button className="task-actions no-print" onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }} style={styles.deleteBtn} aria-label="Löschen">
                        <Trash2 size={15} />
                      </button>
                    </div>

                    {isEditing ? (
                      <div className="no-print" style={styles.editPanel} onKeyDown={(e) => { if (e.key === "Escape") cancelEdit(); }}>
                        <div style={styles.formField}>
                          <label style={styles.label}>Titel</label>
                          <input
                            ref={editTitleRef}
                            value={editDraft.title}
                            onChange={(e) => setEditDraft((d) => ({ ...d, title: e.target.value }))}
                            style={styles.titleInput}
                          />
                        </div>
                        <div style={styles.editRow}>
                          <div style={styles.formField}>
                            <label style={styles.label}><Tag size={13} /> Kategorie</label>
                            <select
                              value={editDraft.category}
                              onChange={(e) => setEditDraft((d) => ({ ...d, category: e.target.value }))}
                              style={styles.select}
                            >
                              {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                              ))}
                            </select>
                          </div>
                          {yearlyCatIds.has(editDraft.category) ? (
                          <div style={styles.formField}>
                            <label style={styles.label}>{kindOf(editDraft.category) === "anniversary" ? <Award size={13} /> : <Cake size={13} />} {kindOf(editDraft.category) === "anniversary" ? "Jubiläumsdatum" : "Geburtsdatum"}</label>
                            <input
                              type="date"
                              value={editDraft.birthDate}
                              onChange={(e) => setEditDraft((d) => ({ ...d, birthDate: e.target.value }))}
                              style={{ ...styles.select, colorScheme: "light" }}
                            />
                            <label style={{ ...styles.checkboxLabel, marginTop: 6 }}>
                              <input type="checkbox" checked={editDraft.birthYearUnknown} onChange={(e) => setEditDraft((d) => ({ ...d, birthYearUnknown: e.target.checked }))} style={{ accentColor: "#6BA82F" }} />
                              {kindOf(editDraft.category) === "anniversary" ? "Jahr unbekannt (dann ohne Jahresanzeige)" : "Jahr unbekannt (dann ohne Altersanzeige)"}
                            </label>
                            {kindOf(editDraft.category) === "anniversary" && <div style={{ fontSize: 11, color: "#A1A1AA", marginTop: 4 }}>Datum des Beginns, z. B. Eintritt oder Hochzeit.</div>}
                          </div>
                          ) : (
                          <div style={styles.formField}>
                            <label style={styles.label}><CalendarDays size={13} /> Fällig bis</label>
                            <input
                              ref={editDueRef}
                              type="date"
                              value={editDraft.due}
                              onChange={(e) => setEditDraft((d) => ({ ...d, due: e.target.value }))}
                              style={{ ...styles.select, colorScheme: "light" }}
                            />
                            <div style={styles.quickDueRow}>
                              {QUICK_DUE_OFFSETS.map((o) => (
                                <button
                                  type="button"
                                  key={o.label}
                                  className="quick-due-btn" style={styles.quickDueBtn}
                                  onClick={() => setEditDraft((d) => ({ ...d, due: addDays(o.days) }))}
                                >
                                  {o.label}
                                </button>
                              ))}
                            </div>
                          </div>
                          )}
                          {!yearlyCatIds.has(editDraft.category) && (
                          <div style={styles.formField}>
                            <label style={styles.label}><Repeat size={13} /> Wiederholung</label>
                            <div style={{ display: "flex", gap: 6 }}>
                              <select
                                value={editDraft.repeatType}
                                onChange={(e) => setEditDraft((d) => ({ ...d, repeatType: e.target.value }))}
                                style={styles.select}
                              >
                                {REPEAT_OPTIONS.map((o) => (
                                  <option key={o.id} value={o.id}>{o.label}</option>
                                ))}
                              </select>
                              {editDraft.repeatType === "multimonthly" && (
                                <input
                                  type="number"
                                  min={2}
                                  max={24}
                                  value={editDraft.repeatInterval}
                                  onChange={(e) => setEditDraft((d) => ({ ...d, repeatInterval: e.target.value }))}
                                  style={{ ...styles.select, width: 64 }}
                                  title="Anzahl Monate"
                                />
                              )}
                            </div>
                          </div>
                          )}
                          {!yearlyCatIds.has(editDraft.category) && editDraft.repeatType !== "none" && (
                          <div style={styles.formField}>
                            <label style={styles.label}><Repeat size={13} /> Ursprungstermin</label>
                            <input
                              type="date"
                              value={editDraft.anchor}
                              onChange={(e) => setEditDraft((d) => ({ ...d, anchor: e.target.value }))}
                              style={{ ...styles.select, colorScheme: "light" }}
                              title="Basis der Wiederholung: Verschiebst du nur das Fälligkeitsdatum, bleibt dieser Termin bestehen."
                            />
                            <div style={{ fontSize: 11, color: "#A1A1AA", marginTop: 4, lineHeight: 1.35 }}>
                              Basis der Wiederholung. Verschieben ändert ihn nicht.
                            </div>
                          </div>
                          )}
                          <div style={styles.formField}>
                            <label style={styles.label}><Clock size={13} /> Dauer (Min.)</label>
                            <input
                              type="number"
                              min={0}
                              step={5}
                              placeholder="z. B. 30"
                              value={editDraft.duration}
                              onChange={(e) => setEditDraft((d) => ({ ...d, duration: e.target.value }))}
                              style={styles.select}
                            />
                          </div>
                        </div>
                        <div style={styles.formField}>
                          <label style={styles.label}><StickyNote size={13} /> {yearlyCatIds.has(editDraft.category) ? "Notizen / Geschenke" : "Notizen"}</label>
                          <div style={styles.formatToolbar}>
                            <button
                              type="button"
                              title="Fett (Auswahl markieren, dann klicken)"
                              className="format-btn" style={styles.formatBtn}
                              onMouseDown={(e) => { e.preventDefault(); document.execCommand("bold"); }}
                            >
                              <Bold size={13} />
                            </button>
                            <button
                              type="button"
                              title="Kursiv (Auswahl markieren, dann klicken)"
                              className="format-btn" style={styles.formatBtn}
                              onMouseDown={(e) => { e.preventDefault(); document.execCommand("italic"); }}
                            >
                              <Italic size={13} />
                            </button>
                          </div>
                          <div
                            ref={notesEditableRef}
                            contentEditable
                            suppressContentEditableWarning
                            className="notes-editable"
                            data-placeholder={yearlyCatIds.has(editDraft.category) ? "Geschenke je Jahr, z. B. 2025: Buch … (wird nicht mitgedruckt)" : "Zusatzinfos zu dieser Aufgabe … Text markieren und B/I nutzen (wird nicht mitgedruckt)"}
                            style={styles.notesTextarea}
                          />
                        </div>
                        <div style={styles.formField}>
                          <label style={styles.label}><Paperclip size={13} /> Anhänge</label>
                          <input
                            ref={attachInputRef}
                            type="file"
                            multiple
                            style={{ display: "none" }}
                            onChange={(e) => { addAttachmentFiles(e.target.files); e.target.value = ""; }}
                          />
                          <button
                            type="button"
                            style={styles.smallBtnGhost}
                            onClick={() => attachInputRef.current?.click()}
                          >
                            + Datei anhängen (Foto, PDF, CSV, Excel …)
                          </button>
                          {attachError && (
                            <div style={{ fontSize: 11.5, color: "#DC2626", marginTop: 6 }}>{attachError}</div>
                          )}
                          {editDraft.attachments.length > 0 && (
                            <div style={styles.attachmentList}>
                              {editDraft.attachments.map((a) => {
                                const isImage = a.type && a.type.startsWith("image/");
                                return (
                                  <div key={a.id} style={styles.attachmentItem}>
                                    {isImage ? (
                                      <img
                                        src={attachUrl(a)} alt={a.name}
                                        style={{ ...styles.attachmentThumb, cursor: "zoom-in" }}
                                        title="Klicken für große Vorschau"
                                        onClick={() => {
                                          const imgs = editDraft.attachments.filter((x) => x.type && x.type.startsWith("image/"));
                                          setLightbox({ items: imgs.map((x) => ({ url: attachUrl(x), name: x.name })), index: Math.max(0, imgs.findIndex((x) => x.id === a.id)) });
                                        }}
                                      />
                                    ) : (
                                      <div style={styles.attachmentFileIcon}><FileText size={16} /></div>
                                    )}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                      <div style={styles.attachmentName}>{a.name}</div>
                                      <div style={styles.attachmentMeta}>{formatFileSize(a.size)}</div>
                                    </div>
                                    {isImage && (
                                      <button type="button" style={styles.attachmentAction} title="Vorschau" onClick={() => {
                                        const imgs = editDraft.attachments.filter((x) => x.type && x.type.startsWith("image/"));
                                        setLightbox({ items: imgs.map((x) => ({ url: attachUrl(x), name: x.name })), index: Math.max(0, imgs.findIndex((x) => x.id === a.id)) });
                                      }}><Eye size={14} /></button>
                                    )}
                                    <a
                                      href={attachUrl(a)}
                                      download={a.name}
                                      style={styles.attachmentAction}
                                      title="Herunterladen / öffnen"
                                    >
                                      <Download size={14} />
                                    </a>
                                    <button
                                      type="button"
                                      style={styles.attachmentAction}
                                      title="Anhang entfernen"
                                      onClick={() => removeAttachment(a.id)}
                                    >
                                      <X size={14} />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button type="button" className="primary-btn" style={styles.submitBtn} onClick={() => saveEdit(task.id)}>Speichern</button>
                          <button type="button" style={styles.smallBtnGhost} onClick={cancelEdit}>Abbrechen</button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      {upcomingBirthdays.length > 0 && (
        <div className="print-bday" style={{ marginTop: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid #18181B", paddingBottom: 2, marginBottom: 1 }}>
            <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.04em", color: "#6BA82F" }}>GEBURTSTAGE – NÄCHSTE 20 TAGE</span>
            <span style={{ fontSize: 8, color: "#71717A" }}>{upcomingBirthdays.length}</span>
          </div>
          {upcomingBirthdays.map(({ t, diff }) => {
            const age = turningAge(t.birthDate, t.due);
            return (
              <div key={t.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 10, lineHeight: "17px", borderBottom: "0.3px solid #EFEFEF" }}>
                <span>{t.title}{age !== null ? ` – wird ${age}` : ""}</span>
                <span style={{ whiteSpace: "nowrap" }}>{formatDate(t.due)} · {diff > 0 ? `+${diff}` : diff}</span>
              </div>
            );
          })}
        </div>
      )}
      </div>
      </div>

      <aside className="today-panel no-print" style={panelW ? { "--pw": panelW + "px" } : undefined}>
        <div className={`panel-resizer${resizing ? " active" : ""}`} onPointerDown={startResize} onDoubleClick={resetPanelW} title="Breite ziehen (Doppelklick = zurücksetzen)" />
        <TwoMonthCalendar todayKey={dayKey} counts={calCounts} />
        {[
          { key: "b", title: "Geburtstage", Icon: Cake, list: upcomingBirthdays, plain: "Geburtstag", unit: (n) => `wird ${n}` },
          { key: "a", title: "Jubiläen", Icon: Award, list: upcomingAnniversaries, plain: "Jubiläum", unit: (n) => `${n} Jahre` },
        ].map((blk) => blk.list.length > 0 && (
          <div key={blk.key} style={styles.birthdayPanelSection}>
            <div style={styles.birthdayPanelHeader}>
              <blk.Icon size={13} color="#6BA82F" />
              {blk.title}
              <span style={styles.birthdayPanelBadge}>{blk.list.length}</span>
            </div>
            <div style={styles.birthdayPanelList}>
              {blk.list.map(({ t, diff }) => {
                const age = turningAge(t.birthDate, t.due);
                return (
                  <div
                    key={t.id}
                    style={{ ...styles.birthdayPanelItem, cursor: "pointer" }}
                    title="Doppelklick zum Bearbeiten"
                    onDoubleClick={() => openEditFromPanel(t)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={styles.birthdayPanelName}>{t.title}</div>
                      <div style={styles.birthdayPanelMeta}>
                        {age !== null ? blk.unit(age) : blk.plain} · {formatDate(t.due).slice(0, 6)}
                      </div>
                    </div>
                    <span style={{ ...styles.birthdayPanelWhen, ...(diff === 0 ? styles.birthdayPanelToday : {}) }}>
                      {diff === 0 ? "heute!" : diff === 1 ? "morgen" : `in ${diff} Tagen`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div style={styles.todayPanelHeader}>
          <span style={styles.todayPanelDot} />
          Heute fällig
          {todayTasks.length > 0 && <span style={styles.todayPanelBadge}>{todayTasks.length}</span>}
        </div>
        {todayTasks.length === 0 ? (
          <div style={styles.todayPanelEmpty}>Für heute ist nichts fällig.</div>
        ) : (
          <div style={styles.todayPanelList}>
            {todayTasks.map((t) => {
              const cat = catMap[t.category];
              return (
                <div
                  key={t.id}
                  style={{ ...styles.todayPanelItem, cursor: "pointer" }}
                  className="today-panel-item"
                  onDoubleClick={() => openEditFromPanel(t)}
                  title="Doppelklick zum Bearbeiten"
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleComplete(t.id); }}
                    style={styles.todayPanelCheck}
                    aria-label="Als erledigt markieren"
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.todayPanelTitle}>{t.title}</div>
                    {cat && (
                      <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 3 }}>
                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: cat.color, display: "inline-block" }} />
                        <span style={{ fontSize: 12, color: "#71717A" }}>{cat.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {overduePanelTasks.length > 0 && (
          <div style={styles.overduePanelSection}>
            <div style={styles.overduePanelHeader}>
              <AlertTriangle size={12} color="#DC2626" />
              Überfällig
              <span style={styles.overduePanelBadge}>{overduePanelTasks.length}</span>
            </div>
            <div style={styles.overduePanelList}>
              {overduePanelTasks.map((t) => {
                const cat = catMap[t.category];
                return (
                  <div
                    key={t.id}
                    style={{ ...styles.overduePanelItem, cursor: "pointer" }}
                    title={`${t.title} — Doppelklick zum Bearbeiten`}
                    onDoubleClick={() => openEditFromPanel(t)}
                  >
                    {cat && <span style={{ width: 6, height: 6, borderRadius: "50%", background: cat.color, display: "inline-block", flexShrink: 0 }} />}
                    <span style={styles.overduePanelTitle}>{t.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </aside>
      </div>
      {birthdayReminders.length > 0 && (
        <div className="no-print" style={styles.bdayOverlay} role="dialog" aria-modal="true" aria-label="Erinnerung: Geburtstag oder Jubiläum">
          <div style={styles.bdayCard}>
            <div style={styles.bdayTopBar}>
              <span style={styles.bdayRemindLabel}>Erneut erinnern in</span>
              {[1, 2, 3].map((h) => (
                <button key={h} type="button" className="bday-snooze" style={styles.bdaySnoozeBtn} onClick={() => snoozeReminders(h)}>{h} Std.</button>
              ))}
              <button type="button" className="bday-close" style={styles.bdayCloseBtn} onClick={dismissReminders} aria-label="Erinnerung schließen" title="Schließen"><X size={22} /></button>
            </div>
            <div style={styles.bdayBody}>
              {[
                { key: "b", list: birthdayReminders.filter((t) => kindOf(t.category) !== "anniversary"), Icon: Cake, one: "Heute hat Geburtstag", many: "Heute haben Geburtstag", plain: "Geburtstag", unit: (n) => `wird ${n}`, notes: "Notizen / bisherige Geschenke" },
                { key: "a", list: birthdayReminders.filter((t) => kindOf(t.category) === "anniversary"), Icon: Award, one: "Heute hat Jubiläum", many: "Heute haben Jubiläum", plain: "Jubiläum", unit: (n) => `${n} Jahre`, notes: "Notizen / bisherige Geschenke" },
              ].filter((g) => g.list.length > 0).map((g) => (
                <div key={g.key} style={styles.bdayGroup}>
                  <div style={styles.bdayCakeCircle}><g.Icon size={64} color="#fff" strokeWidth={1.6} /></div>
                  <div style={styles.bdayHeadline}>{g.list.length > 1 ? g.many : g.one}</div>
                  <div style={styles.bdayList}>
                    {g.list.map((t) => {
                      const age = turningAge(t.birthDate, todayISO());
                      return (
                        <div key={t.id} style={styles.bdayPerson}>
                          <div style={styles.bdayName}>{t.title}</div>
                          <div style={styles.bdayAge}>{age !== null ? g.unit(age) : g.plain}</div>
                          {hasNotes(t) && (
                            <div style={styles.bdayNotes}>
                              <div style={styles.bdayNotesHead}>{g.notes}</div>
                              <div style={{ whiteSpace: "pre-wrap" }} dangerouslySetInnerHTML={{ __html: sanitizeNotesHtml(t.notes) }} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {noteTip && (() => {
        const tipTask = tasks.find((t) => t.id === noteTip.id);
        if (!tipTask || !hasNotes(tipTask)) return null;
        return (
          <div
            className="no-print"
            style={{ ...styles.noteTip, left: noteTip.left, width: noteTip.width, top: noteTip.top, bottom: noteTip.bottom }}
          >
            <div style={styles.noteTipHead}><StickyNote size={12} color="#D97706" /> Notizen · {tipTask.title}</div>
            <div className="note-tip-body" style={styles.noteTipBody} dangerouslySetInnerHTML={{ __html: sanitizeNotesHtml(tipTask.notes) }} />
          </div>
        );
      })()}
    </div>
  );
}

const styles = {
  loadingScreen: {
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    gap: 12, minHeight: "100vh", background: "#FAFAFA", fontFamily: "'Inter', system-ui, sans-serif",
  },
  loadingSpinner: {
    width: 28, height: 28, borderRadius: "50%", border: "3px solid #E4E4E7", borderTopColor: "#7CB93C",
    animation: "spin 0.8s linear infinite",
  },
  page: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    background: "#FAFAFA",
    color: "#18181B",
    minHeight: "100vh",
    padding: "32px clamp(16px, 3vw, 32px) 60px",
    width: "100%",
    margin: "0 auto",
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 },
  h1: {
    fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
    fontSize: 41, fontWeight: 800, margin: 0, letterSpacing: "0.01em",
  },
  sub: { margin: "4px 0 0", fontSize: 13.5, color: "#71717A" },
  addBtn: {
    display: "flex", alignItems: "center", gap: 6, background: "#6BA82F", color: "#fff",
    border: "none", borderRadius: 10, padding: "9px 15px", fontSize: 13.5, fontWeight: 600, cursor: "pointer",
    transition: "background .12s ease",
  },
  printBtn: {
    display: "flex", alignItems: "center", gap: 6, background: "#fff", color: "#3F3F46",
    border: "1px solid #E4E4E7", borderRadius: 10, padding: "9px 15px", fontSize: 13.5, fontWeight: 600, cursor: "pointer",
    transition: "background .12s ease",
  },
  searchIconBtn: {
    display: "flex", alignItems: "center", justifyContent: "center", width: 36, height: 36,
    background: "#fff", color: "#3F3F46", border: "1px solid #E4E4E7", borderRadius: 10, cursor: "pointer",
  },
  searchPopover: {
    position: "absolute", top: "calc(100% + 8px)", left: 0, zIndex: 30, width: 300,
    background: "#fff", border: "1px solid #EEEEF0", borderRadius: 12, padding: 8,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  },
  searchInput: {
    width: "100%", border: "1px solid #E4E4E7", background: "#FAFAFA", borderRadius: 8,
    padding: "9px 11px", fontSize: 13.5, outline: "none",
  },
  searchResults: { display: "flex", flexDirection: "column", gap: 2, marginTop: 6, maxHeight: 280, overflowY: "auto" },
  searchEmpty: { fontSize: 12.5, color: "#A1A1AA", padding: "8px 6px" },
  searchResultItem: {
    display: "flex", alignItems: "center", gap: 7, width: "100%", textAlign: "left",
    background: "none", border: "none", borderRadius: 7, padding: "7px 8px", cursor: "pointer",
  },
  searchResultTitle: {
    fontSize: 13, color: "#18181B", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1, minWidth: 0,
  },
  searchResultCat: { fontSize: 11, color: "#A1A1AA", flexShrink: 0 },
  form: {
    background: "#fff", border: "1px solid #EEEEF0", borderRadius: 16, padding: 18, marginBottom: 22,
    display: "flex", flexDirection: "column", gap: 14, maxWidth: 640,
    boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04)",
  },
  titleInput: {
    border: "1px solid #E4E4E7", background: "#FAFAFA", borderRadius: 10, padding: "11px 13px", fontSize: 15, outline: "none",
  },
  formRow: { display: "flex", gap: 16, flexWrap: "wrap" },
  newCategoryRow: {
    display: "flex", flexDirection: "column", gap: 6, background: "#FAFAFA",
    border: "1px solid #E4E4E7", borderRadius: 10, padding: 10,
  },
  formField: { display: "flex", flexDirection: "column", gap: 6, flex: 1, minWidth: 180 },
  label: { display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#71717A", fontWeight: 600 },
  select: { border: "1px solid #E4E4E7", background: "#FAFAFA", borderRadius: 10, padding: "9px 11px", fontSize: 13.5, outline: "none" },
  quickDueRow: { display: "flex", gap: 4, flexWrap: "wrap", marginTop: 6 },
  quickDueBtn: {
    border: "1px solid #E4E4E7", background: "#fff", color: "#3F3F46", borderRadius: 7,
    padding: "3px 8px", fontSize: 11.5, fontWeight: 500, cursor: "pointer",
  },
  quickDueBtnClear: {
    border: "1px solid #E4E4E7", background: "#fff", color: "#DC2626", borderRadius: 7,
    padding: "3px 6px", fontSize: 11.5, fontWeight: 500, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  dueMenuOverlay: { position: "fixed", inset: 0, zIndex: 20, background: "transparent" },
  dueMenu: {
    position: "absolute", top: "calc(100% + 6px)", right: 0, zIndex: 21,
    background: "#fff", border: "1px solid #EEEEF0", borderRadius: 12, padding: 10,
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)", minWidth: 180,
  },
  smallBtn: { border: "none", background: "#6BA82F", color: "#fff", borderRadius: 8, padding: "8px 11px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" },
  smallBtnGhost: { border: "1px solid #E4E4E7", background: "#fff", color: "#71717A", borderRadius: 8, padding: "8px 11px", fontSize: 13, cursor: "pointer" },
  tinyBtnGhost: { whiteSpace: "nowrap", border: "1px solid #E4E4E7", background: "#fff", color: "#A1A1AA", borderRadius: 6, padding: "3px 8px", fontSize: 11, cursor: "pointer" },
  submitBtn: {
    alignSelf: "flex-start", background: "#6BA82F", color: "#fff", border: "none", borderRadius: 10,
    padding: "10px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer", transition: "background .12s ease",
  },
  tabs: {
    display: "inline-flex", gap: 2, marginBottom: 18, background: "#F0F0F1",
    borderRadius: 12, padding: 4, width: "fit-content", maxWidth: "100%",
  },
  tab: {
    display: "flex", alignItems: "center", gap: 6, background: "transparent", border: "none",
    borderRadius: 9, padding: "7px 14px", fontSize: 13.5,
    color: "#71717A", cursor: "pointer", fontWeight: 600, transition: "color .12s ease",
  },
  tabActive: { color: "#18181B", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,0.06)" },
  tabActiveUpcoming: { color: "#D97706", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,0.06)" },
  tabActiveOverdue: { color: "#DC2626", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,0.06)" },
  badge: {
    background: "#DC2626", color: "#fff", fontSize: 10.5, fontWeight: 700, borderRadius: 10,
    padding: "1px 6px", marginLeft: 2,
  },
  controls: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  catBarToggle: {
    display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", padding: "2px 0",
    margin: "0 0 8px", fontSize: 12.5, fontWeight: 700, color: "#52525B", cursor: "pointer",
    textTransform: "uppercase", letterSpacing: "0.04em",
  },
  catBarHint: {
    textTransform: "none", letterSpacing: 0, fontWeight: 500, color: "#71717A", fontSize: 12.5,
    background: "#F0F0F1", borderRadius: 999, padding: "2px 9px",
  },
  chipRow: { display: "flex", gap: 6, flexWrap: "wrap" },
  chip: {
    display: "flex", alignItems: "center", gap: 6, border: "none", background: "#F0F0F1",
    borderRadius: 999, padding: "6px 13px", fontSize: 12.5, fontWeight: 500, color: "#3F3F46", cursor: "pointer",
    transition: "background .12s ease",
  },
  chipActiveNeutral: { background: "#6BA82F", color: "#fff" },
  chipAdd: {
    display: "flex", alignItems: "center", gap: 4, border: "1px dashed #D4D4D8", background: "transparent",
    borderRadius: 999, padding: "5px 12px", fontSize: 12.5, fontWeight: 500, color: "#71717A", cursor: "pointer",
  },
  catManager: {
    display: "flex", alignItems: "center", gap: 6, background: "#fff", border: "1px solid #EEEEF0",
    borderRadius: 12, padding: "6px 8px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", flexWrap: "wrap",
  },
  catDeleteBtn: {
    background: "transparent", border: "none", color: "#A1A1AA", cursor: "pointer",
    marginLeft: 2, padding: 2, borderRadius: 999, display: "flex",
  },
  checkboxLabel: { whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#71717A", cursor: "pointer" },
  groupHeading: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    marginBottom: 10, paddingLeft: 2, paddingBottom: 8, borderBottom: "1px solid #ECECEE",
  },
  groupCount: { fontSize: 12, color: "#A1A1AA", fontWeight: 600, background: "#F4F4F5", borderRadius: 999, padding: "2px 8px" },
  list: { display: "flex", flexDirection: "column", gap: 4 },
  row: {
    display: "flex", flexDirection: "column", alignItems: "stretch", gap: 0,
    background: "#fff", border: "1px solid #EEEEF0", borderRadius: 10, padding: "5px 12px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.03)", transition: "box-shadow .12s ease, border-color .12s ease",
  },
  checkBox: {
    width: 17, height: 17, borderRadius: 5, border: "1.5px solid #D4D4D8", background: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, marginTop: 0,
    transition: "background .12s ease, border-color .12s ease",
  },
  repeatBadge: {
    display: "flex", alignItems: "center", gap: 3, flexShrink: 0, marginTop: 1,
    background: "#F4F4F5", color: "#52525B", fontSize: 10, fontWeight: 600,
    padding: "2px 6px", borderRadius: 999, whiteSpace: "nowrap",
  },
  durationBadge: {
    display: "flex", alignItems: "center", gap: 3, flexShrink: 0, marginTop: 1,
    background: "#F1F8E5", color: "#5B8C1E", fontSize: 10, fontWeight: 600,
    padding: "2px 6px", borderRadius: 999, whiteSpace: "nowrap",
  },
  checkBoxDone: { background: "#7CB93C", borderColor: "#7CB93C" },
  rowTitle: { fontSize: 15, lineHeight: 1.3, fontWeight: 500 },
  dueTag: { fontSize: 11.5 },
  notesTextarea: {
    width: "100%", minHeight: 54, border: "1px solid #E4E4E7", borderRadius: 8, padding: "8px 10px",
    fontSize: 12.5, fontFamily: "'Inter', system-ui, sans-serif", outline: "none", background: "#FAFAFA",
    lineHeight: 1.5, overflowWrap: "break-word",
  },
  formatToolbar: { display: "flex", gap: 4, marginBottom: 6 },
  formatBtn: {
    border: "1px solid #E4E4E7", background: "#fff", color: "#3F3F46", borderRadius: 6,
    padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
  },
  attachmentList: { display: "flex", flexDirection: "column", gap: 6, marginTop: 8 },
  attachmentItem: {
    display: "flex", alignItems: "center", gap: 8, border: "1px solid #E4E4E7", borderRadius: 8,
    padding: "6px 8px", background: "#FAFAFA",
  },
  attachmentThumb: { width: 32, height: 32, borderRadius: 6, objectFit: "cover", flexShrink: 0 },
  attachmentFileIcon: {
    width: 32, height: 32, borderRadius: 6, background: "#F0F0F1", color: "#71717A",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  attachmentName: {
    fontSize: 12.5, color: "#18181B", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
  },
  attachmentMeta: { fontSize: 11, color: "#A1A1AA" },
  attachmentAction: {
    color: "#71717A", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
    padding: 5, borderRadius: 6, background: "none", border: "none", cursor: "pointer", textDecoration: "none",
  },
  editPanel: {
    marginTop: 10, paddingTop: 10, borderTop: "1px dashed #E4E4E7",
    display: "flex", flexDirection: "column", gap: 10,
  },
  editRow: { display: "flex", gap: 12, flexWrap: "wrap" },
  deleteBtn: {
    background: "transparent", border: "none", color: "#A1A1AA", cursor: "pointer", opacity: 0.1,
    transition: "opacity .12s ease, background .12s ease", padding: 8, flexShrink: 0, borderRadius: 6, marginTop: -6, marginRight: -6,
  },
  empty: { padding: "40px 16px", textAlign: "center", color: "#A1A1AA", fontSize: 13.5, background: "#fff", borderRadius: 12, border: "1px solid #EEEEF0" },
  todayPanelHeader: {
    display: "flex", alignItems: "center", gap: 7, fontSize: 14.5, fontWeight: 700, color: "#18181B",
    marginBottom: 12, paddingBottom: 10, borderBottom: "1px solid #EEEEF0",
  },
  todayPanelDot: { width: 8, height: 8, borderRadius: "50%", background: "#D97706", display: "inline-block" },
  todayPanelBadge: {
    marginLeft: "auto", background: "#D97706", color: "#fff", fontSize: 11, fontWeight: 700,
    borderRadius: 999, padding: "2px 8px",
  },
  todayPanelEmpty: { fontSize: 13, color: "#A1A1AA", padding: "8px 2px" },
  todayPanelList: { display: "flex", flexDirection: "column", gap: 3 },
  todayPanelItem: { display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 6px", borderRadius: 9 },
  todayPanelCheck: {
    width: 20, height: 20, borderRadius: 6, border: "2px solid #D4D4D8", background: "#fff",
    cursor: "pointer", flexShrink: 0, marginTop: 1, transition: "background .12s ease, border-color .12s ease",
  },
  todayPanelTitle: { fontSize: 14, fontWeight: 600, lineHeight: 1.35, color: "#18181B" },
  birthdayPanelSection: { marginBottom: 16, paddingBottom: 14, borderBottom: "1px solid #EEEEF0" },
  birthdayPanelHeader: {
    display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700, color: "#5B8C1E",
    textTransform: "uppercase", letterSpacing: "0.03em", marginBottom: 8,
  },
  birthdayPanelBadge: {
    marginLeft: "auto", background: "#7CB93C", color: "#fff", fontSize: 10.5, fontWeight: 700,
    borderRadius: 999, padding: "1px 7px",
  },
  birthdayPanelList: { display: "flex", flexDirection: "column", gap: 6 },
  birthdayPanelItem: {
    display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8,
    background: "#F6FAEF", border: "1px solid #E4EFD2", borderRadius: 10, padding: "7px 9px",
  },
  birthdayPanelName: { fontSize: 13.5, fontWeight: 600, color: "#18181B", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  birthdayPanelMeta: { fontSize: 11.5, color: "#71717A", marginTop: 1 },
  birthdayPanelWhen: { fontSize: 11.5, fontWeight: 600, color: "#5B8C1E", whiteSpace: "nowrap", flexShrink: 0 },
  birthdayPanelToday: { background: "#7CB93C", color: "#fff", borderRadius: 999, padding: "2px 8px" },
  overduePanelSection: { marginTop: 16, paddingTop: 14, borderTop: "1px solid #EEEEF0" },
  overduePanelHeader: {
    display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700, color: "#DC2626",
    textTransform: "uppercase", letterSpacing: "0.03em", marginBottom: 8,
  },
  overduePanelBadge: {
    marginLeft: "auto", background: "#DC2626", color: "#fff", fontSize: 10.5, fontWeight: 700,
    borderRadius: 999, padding: "1px 7px",
  },
  overduePanelList: { display: "flex", flexDirection: "column", gap: 5 },
  overduePanelItem: { display: "flex", alignItems: "center", gap: 6, padding: "2px 0" },
  overduePanelTitle: {
    fontSize: 12.5, color: "#3F3F46", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0,
  },
  catPrintBtn: {
    display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none",
    padding: 4, margin: "-4px 0", borderRadius: 6, cursor: "pointer", flexShrink: 0,
  },
  noteTip: {
    position: "fixed", zIndex: 60, maxHeight: "50vh", overflowY: "auto", pointerEvents: "none",
    background: "#fff", border: "1px solid #E4E4E7", borderRadius: 12, padding: "10px 12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.16)",
  },
  noteTipHead: {
    display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 700, color: "#71717A",
    marginBottom: 6, paddingBottom: 6, borderBottom: "1px solid #F0F0F1",
  },
  noteTipBody: { fontSize: 13.5, lineHeight: 1.5, color: "#18181B", whiteSpace: "pre-wrap", overflowWrap: "anywhere" },
  noticeGreen: {
    display: "flex", gap: 10, alignItems: "flex-start", background: "#F6FAEF", border: "1px solid #E4EFD2",
    color: "#3F3F46", borderRadius: 12, padding: "10px 12px", marginBottom: 16, fontSize: 13, lineHeight: 1.45,
  },
  noticeAmber: {
    background: "#FFFBEB", border: "1px solid #FDE68A", color: "#92400E", borderRadius: 12,
    padding: "9px 12px", marginBottom: 16, fontSize: 13,
  },
  noticeClose: { background: "none", border: "none", cursor: "pointer", color: "#71717A", padding: 2, flexShrink: 0 },
  bdayOverlay: {
    position: "fixed", inset: 0, zIndex: 100, background: "rgba(24,24,27,0.55)",
    display: "flex", alignItems: "center", justifyContent: "center", padding: "3vh 3vw",
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  bdayCard: {
    width: "100%", height: "100%", maxWidth: 1200, maxHeight: 820, background: "#fff", borderRadius: 28,
    boxShadow: "0 30px 80px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", overflow: "hidden",
    border: "3px solid #7CB93C",
  },
  bdayTopBar: {
    display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, flexWrap: "wrap",
    padding: "16px 18px", background: "#F6FAEF", borderBottom: "1px solid #E4EFD2",
  },
  bdayRemindLabel: { fontSize: 14, fontWeight: 600, color: "#52525B", marginRight: 4 },
  bdaySnoozeBtn: {
    background: "#fff", border: "1px solid #CFE3AE", color: "#3F6212", borderRadius: 999, padding: "9px 16px",
    fontSize: 14, fontWeight: 700, cursor: "pointer",
  },
  bdayCloseBtn: {
    display: "flex", alignItems: "center", justifyContent: "center", width: 42, height: 42, marginLeft: 6,
    background: "#18181B", color: "#fff", border: "none", borderRadius: "50%", cursor: "pointer",
  },
  bdayBody: {
    flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "flex-start", gap: 18, padding: "24px 28px 36px", textAlign: "center",
  },
  bdayCakeCircle: {
    width: 120, height: 120, borderRadius: "50%", background: "#7CB93C", display: "flex",
    alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  bdayHeadline: { fontFamily: "'Space Grotesk', 'Inter', sans-serif", fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 800, color: "#52525B" },
  bdayGroup: { display: "flex", flexDirection: "column", alignItems: "center", gap: 18, width: "100%", margin: "auto 0" }, // auto margins centre a single group but let several groups scroll from the top
  bdayList: { display: "flex", flexDirection: "column", gap: 28, width: "100%", alignItems: "center" },
  bdayPerson: { display: "flex", flexDirection: "column", alignItems: "center", gap: 6, maxWidth: 760, width: "100%" },
  bdayName: { fontFamily: "'Space Grotesk', 'Inter', sans-serif", fontSize: "clamp(40px, 8vw, 96px)", fontWeight: 800, color: "#18181B", lineHeight: 1.05, overflowWrap: "anywhere" },
  bdayAge: { fontSize: "clamp(24px, 4vw, 44px)", fontWeight: 700, color: "#6BA82F" },
  bdayNotes: {
    marginTop: 10, textAlign: "left", background: "#FAFAFA", border: "1px solid #EEEEF0", borderRadius: 14,
    padding: "12px 16px", fontSize: 16, lineHeight: 1.5, color: "#3F3F46", width: "100%", maxHeight: 180, overflowY: "auto",
  },
  bdayNotesHead: { fontSize: 12, fontWeight: 700, color: "#71717A", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 4 },
  catGripBtn: {
    display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none",
    color: "#C4C4CB", cursor: "grab", padding: "6px 2px", margin: "-6px -2px", touchAction: "none",
    userSelect: "none", WebkitUserSelect: "none", flexShrink: 0,
  },
  groupsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
};


ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(TodoApp));
})();
