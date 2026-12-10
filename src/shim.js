// Standalone backend for TASKLIST: implements the small `window.claude` API the app was written against
// (db collections with snapshots, user id, assets, downloads) on top of Supabase.
import { createClient } from "@supabase/supabase-js";

const cfg = window.TASKLIST_CONFIG || {};
let sb = null;
let session = null;

const mapError = (error) => {
  const e = new Error(error.message || "Fehler");
  // the app treats "invalid_argument" as "read-only"
  e.code = error.code === "42501" ? "invalid_argument" : error.code || "error";
  return e;
};

function collection(path) {
  return {
    doc(id) {
      return {
        async set(data) {
          const { error } = await sb.from("docs").upsert({ collection: path, id, data, updated_at: new Date().toISOString() }, { onConflict: "collection,id" });
          if (error) throw mapError(error);
        },
        async delete() {
          const { error } = await sb.from("docs").delete().eq("collection", path).eq("id", id);
          if (error) throw mapError(error);
        },
      };
    },
    onSnapshot(cb, errCb) {
      const cacheKey = "tasklist:snap:" + path;
      const map = new Map();
      let alive = true;
      const emit = (fromCache) => {
        if (!alive) return;
        cb({ docs: Array.from(map, ([id, data]) => ({ id, data: () => data })), metadata: { fromCache } });
      };
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
        if (cached) { Object.entries(cached).forEach(([k, v]) => map.set(k, v)); emit(true); }
      } catch (e) { /* no cache */ }
      const save = () => { try { localStorage.setItem(cacheKey, JSON.stringify(Object.fromEntries(map))); } catch (e) { /* full */ } };
      const load = async () => {
        const { data, error } = await sb.from("docs").select("id,data").eq("collection", path);
        if (!alive) return;
        if (error) { if (errCb) errCb(mapError(error)); return; }
        map.clear();
        data.forEach((r) => map.set(r.id, r.data));
        save();
        emit(false);
      };
      load();
      const channel = sb
        .channel("docs:" + path + ":" + Math.random().toString(36).slice(2))
        .on("postgres_changes", { event: "*", schema: "public", table: "docs", filter: "collection=eq." + path }, (p) => {
          if (p.eventType === "DELETE") map.delete(p.old.id);
          else map.set(p.new.id, p.new.data);
          save();
          emit(false);
        })
        .subscribe();
      // Safety net: realtime can drop on sleeping devices -> refetch regularly and when the app comes back.
      const poll = setInterval(load, 30000);
      const onVis = () => { if (document.visibilityState === "visible") load(); };
      document.addEventListener("visibilitychange", onVis);
      window.addEventListener("online", load);
      return () => {
        alive = false;
        clearInterval(poll);
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("online", load);
        sb.removeChannel(channel);
      };
    },
  };
}

const assetUrl = (id) => sb.storage.from("attachments").getPublicUrl(id).data.publicUrl;

const capabilities = () => ({
  db: { collection },
  user: {
    id: async () => session.user.id,
    me: async () => ({ id: session.user.id, name: session.user.email }),
    can: async () => null,
    canEdit: () => true,
    isOwner: () => true,
  },
  assets: {
    async upload(file, opts) {
      const ext = (file.name.match(/\.[A-Za-z0-9]{1,8}$/) || [""])[0];
      const path = crypto.randomUUID() + ext;
      const { error } = await sb.storage.from("attachments").upload(path, file, { contentType: (opts && opts.type) || file.type || undefined });
      if (error) throw mapError(error);
      return { id: path, url: assetUrl(path), sizeBytes: file.size, contentType: file.type };
    },
  },
  downloads: {
    async save({ filename, data }) {
      const blob = data instanceof Blob ? data : new Blob([data]);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    },
  },
});

function loginScreen() {
  return new Promise((resolve) => {
    const wrap = document.createElement("div");
    wrap.setAttribute("style", "position:fixed;inset:0;z-index:30000;background:#FAFAFA;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,system-ui,sans-serif");
    wrap.innerHTML = `
      <form style="width:100%;max-width:340px;background:#fff;border:1px solid #E4E4E7;border-radius:16px;padding:26px;box-shadow:0 8px 30px rgba(0,0,0,.06)">
        <div style="font:800 26px 'Space Grotesk',Inter,sans-serif;letter-spacing:.02em;margin-bottom:4px"><span style="color:#7CB93C">TASK</span>LIST</div>
        <div style="font-size:13px;color:#71717A;margin-bottom:18px" data-title>Bitte anmelden</div>
        <input name="email" type="email" required autocomplete="username" placeholder="E-Mail" style="width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid #D4D4D8;border-radius:10px;font-size:15px;margin-bottom:10px">
        <input name="password" type="password" required minlength="8" autocomplete="current-password" placeholder="Passwort (min. 8 Zeichen)" style="width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid #D4D4D8;border-radius:10px;font-size:15px;margin-bottom:12px">
        <div data-msg style="font-size:12.5px;color:#DC2626;min-height:16px;margin-bottom:8px"></div>
        <button type="submit" style="width:100%;padding:11px;border:0;border-radius:10px;background:#18181B;color:#fff;font:600 15px Inter,system-ui,sans-serif;cursor:pointer" data-go>Anmelden</button>
        <div style="display:flex;justify-content:space-between;margin-top:14px;font-size:12.5px">
          <a href="#" data-toggle style="color:#5B8C1E">Konto anlegen</a>
          <a href="#" data-reset style="color:#71717A">Passwort vergessen?</a>
        </div>
      </form>`;
    document.body.appendChild(wrap);
    const form = wrap.querySelector("form");
    const msg = wrap.querySelector("[data-msg]");
    let signup = false;
    const say = (t, ok) => { msg.textContent = t; msg.style.color = ok ? "#5B8C1E" : "#DC2626"; };
    wrap.querySelector("[data-toggle]").onclick = (e) => {
      e.preventDefault(); signup = !signup;
      wrap.querySelector("[data-go]").textContent = signup ? "Konto anlegen" : "Anmelden";
      wrap.querySelector("[data-toggle]").textContent = signup ? "Schon ein Konto? Anmelden" : "Konto anlegen";
      form.password.autocomplete = signup ? "new-password" : "current-password";
      say("");
    };
    wrap.querySelector("[data-reset]").onclick = async (e) => {
      e.preventDefault();
      if (!form.email.value) return say("Bitte zuerst die E-Mail-Adresse eintragen.");
      const { error } = await sb.auth.resetPasswordForEmail(form.email.value, { redirectTo: location.href.split("#")[0] });
      say(error ? error.message : "E-Mail zum Zurücksetzen ist unterwegs.", !error);
    };
    form.onsubmit = async (e) => {
      e.preventDefault();
      say("…", true);
      const creds = { email: form.email.value.trim(), password: form.password.value };
      const { data, error } = signup ? await sb.auth.signUp(creds) : await sb.auth.signInWithPassword(creds);
      if (error) return say(/Invalid login/i.test(error.message) ? "E-Mail oder Passwort stimmt nicht." : error.message);
      if (!data.session) return say("Bestätigungs-Mail verschickt – bitte den Link darin öffnen und danach anmelden.", true);
      session = data.session;
      wrap.remove();
      resolve();
    };
  });
}

export async function initBackend() {
  if (!cfg.url || !cfg.anonKey) {
    // Not configured yet: run local-only (data stays in this browser).
    window.claude = { use: async () => null };
    return;
  }
  sb = window.__TEST_SB || createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  const { data } = await sb.auth.getSession();
  session = data.session;
  if (!session) await loginScreen();
  sb.auth.onAuthStateChange((ev, s) => { if (s) session = s; if (ev === "SIGNED_OUT") location.reload(); });
  const caps = capabilities();
  window.__assetUrl = assetUrl;
  window.__tasklistSignOut = async () => { await sb.auth.signOut(); location.reload(); };
  window.claude = { use: async (name) => caps[name] || null };
  if (/[?&](import|restore)\b/.test(location.search)) await importScreen(/[?&]restore\b/.test(location.search));
}

// Einmaliger Import der Export-Datei aus der alten Claude-Version: Seite mit ?import öffnen.
function importScreen(restore) {
  return new Promise((resolve) => {
    const wrap = document.createElement("div");
    wrap.setAttribute("style", "position:fixed;inset:0;z-index:30000;background:#FAFAFA;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Inter,system-ui,sans-serif");
    wrap.innerHTML = `<div style="max-width:380px;background:#fff;border:1px solid #E4E4E7;border-radius:16px;padding:26px;text-align:center">
      <div style="font:800 22px 'Space Grotesk',Inter,sans-serif;margin-bottom:8px"><span style="color:#7CB93C">TASK</span>LIST – Import</div>
      <div style="font-size:13px;color:#71717A;margin-bottom:14px">Bitte die Datei <b>tasklist-export.json</b> auswählen. Bestehende Einträge mit gleicher ID werden überschrieben.</div>
      <input type="file" accept=".json,application/json" data-f style="margin-bottom:12px">
      <div data-msg style="font-size:13px;min-height:18px;margin-bottom:10px"></div>
      <button data-skip style="padding:9px 16px;border:1px solid #D4D4D8;border-radius:10px;background:#fff;cursor:pointer">Überspringen</button></div>`;
    document.body.appendChild(wrap);
    const msg = wrap.querySelector("[data-msg]");
    wrap.querySelector("[data-skip]").onclick = () => { wrap.remove(); resolve(); };
    wrap.querySelector("[data-f]").onchange = async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try {
        const j = JSON.parse(await file.text());
        const path = "data/users/" + session.user.id;
        if (restore) {
          // Nur Fälligkeitsdaten zurücksetzen: Aufgaben, die jetzt auf HEUTE stehen, vorher aber ein anderes Datum hatten.
          const d = new Date(); const today = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
          const { data: cur, error: e1 } = await sb.from("docs").select("id,data").eq("collection", path);
          if (e1) throw e1;
          const fix = [];
          (cur || []).forEach((r) => {
            const old = (j.docs || {})[r.id];
            if (old && r.id.startsWith("t_") && r.data && !r.data.completed && r.data.due === today && old.due && old.due !== today) {
              fix.push({ collection: path, id: r.id, data: { ...r.data, due: old.due }, updated_at: new Date().toISOString() });
            }
          });
          if (fix.length) { const { error } = await sb.from("docs").upsert(fix, { onConflict: "collection,id" }); if (error) throw error; }
          msg.style.color = "#5B8C1E";
          msg.textContent = "Fertig: " + fix.length + " Fälligkeitsdaten wiederhergestellt. Seite lädt neu …";
          setTimeout(() => { location.href = location.pathname; }, 1800);
          return;
        }
        const rows = Object.entries(j.docs || {}).map(([id, data]) => ({ collection: path, id, data, updated_at: new Date().toISOString() }));
        let done = 0;
        for (let i = 0; i < rows.length; i += 10) {
          const { error } = await sb.from("docs").upsert(rows.slice(i, i + 10), { onConflict: "collection,id" });
          if (error) throw error;
          done += Math.min(10, rows.length - i);
          msg.textContent = done + " / " + rows.length + " …";
        }
        msg.style.color = "#5B8C1E";
        msg.textContent = "Fertig: " + rows.length + " Einträge importiert. Seite lädt neu …";
        setTimeout(() => { location.href = location.pathname; }, 1500);
      } catch (err) { msg.style.color = "#DC2626"; msg.textContent = "Fehler: " + (err.message || err); }
    };
  });
}
