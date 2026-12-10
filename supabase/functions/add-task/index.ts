// TASKLIST – Aufgabe per Sprache/Kurzbefehl anlegen (Alexa-Skill + Siri-Kurzbefehl + einfacher Aufruf).
// Läuft als Supabase Edge Function. Secrets (Dashboard -> Edge Functions -> Secrets):
//   ADD_TASK_KEY  = langes Geheimwort (nur du kennst es)
//   OWNER_EMAIL   = andreas@stargroup.at  (Konto, in dessen Liste die Aufgaben landen)
// SUPABASE_URL und SUPABASE_SERVICE_ROLE_KEY stellt Supabase automatisch bereit.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});
const KEY = Deno.env.get("ADD_TASK_KEY") || "";
const OWNER = (Deno.env.get("OWNER_EMAIL") || "").toLowerCase();

const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8" } });

const alexa = (text: string, end = true) =>
  json({ version: "1.0", response: { outputSpeech: { type: "PlainText", text }, shouldEndSession: end } });

let ownerId: string | null = null;
async function getOwnerId(): Promise<string> {
  if (ownerId) return ownerId;
  const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (error) throw error;
  const u = data.users.find((x) => (x.email || "").toLowerCase() === OWNER);
  if (!u) throw new Error("OWNER_EMAIL nicht gefunden");
  ownerId = u.id;
  return u.id;
}

function viennaDate(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86400000);
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Vienna" }).format(d); // YYYY-MM-DD
}
function parseDue(v: unknown): string | null {
  if (!v || typeof v !== "string") return null;
  const s = v.trim().toLowerCase();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (s === "heute") return viennaDate(0);
  if (s === "morgen") return viennaDate(1);
  if (s === "übermorgen" || s === "uebermorgen") return viennaDate(2);
  return null;
}

async function addTask(title: string, due: string | null, categoryName: string | null) {
  const uid = await getOwnerId();
  const col = "data/users/" + uid;
  title = title.trim();
  title = title.charAt(0).toUpperCase() + title.slice(1);
  let category = "zuzuordnen";
  if (categoryName) {
    const { data } = await admin.from("docs").select("data").eq("collection", col).eq("id", "cats").maybeSingle();
    const cats: { id: string; name: string }[] = data?.data?.categories || [];
    const hit = cats.find((c) => c.name.toLowerCase() === categoryName.trim().toLowerCase());
    if (hit) category = hit.id;
  }
  const id = crypto.randomUUID();
  const task = {
    id, title, category, due, completed: false, createdAt: Date.now(),
    duration: null, notes: "", attachments: [], anchor: null, repeat: { type: "none" },
  };
  const { error } = await admin.from("docs").upsert(
    { collection: col, id: "t_" + id, owner: uid, data: task, updated_at: new Date().toISOString() },
    { onConflict: "collection,id" },
  );
  if (error) throw error;
  return task;
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  let body: any = {};
  if (req.method === "POST") { try { body = await req.json(); } catch { /* leer */ } }
  const key = url.searchParams.get("key") || req.headers.get("x-api-key") || body.key || "";
  if (!KEY || key !== KEY) return json({ error: "unauthorized" }, 401);

  try {
    // ---- Alexa ----
    if (body.request && body.version) {
      const r = body.request;
      if (r.type === "LaunchRequest") return alexa("Was soll ich zur Aufgabenliste hinzufügen?", false);
      if (r.type === "SessionEndedRequest") return json({ version: "1.0", response: {} });
      if (r.type === "IntentRequest") {
        const name = r.intent?.name;
        if (name === "AddTaskIntent") {
          const t = r.intent?.slots?.task?.value;
          if (!t) return alexa("Das habe ich nicht verstanden. Was soll ich hinzufügen?", false);
          const task = await addTask(t, null, null);
          return alexa(`Okay, ${task.title} ist auf deiner Aufgabenliste.`);
        }
        if (name === "AMAZON.HelpIntent") return alexa("Sag zum Beispiel: füge Rechnung bezahlen hinzu.", false);
        return alexa("Okay.");
      }
      return alexa("Okay.");
    }
    // ---- Siri / Kurzbefehl / Browser ----
    const title = body.title ?? url.searchParams.get("title");
    if (!title) return json({ error: "title fehlt" }, 400);
    const task = await addTask(String(title), parseDue(body.due ?? url.searchParams.get("due")), body.category ?? url.searchParams.get("category"));
    return json({ ok: true, title: task.title, due: task.due });
  } catch (e) {
    console.error(e);
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
