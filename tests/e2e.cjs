// Local test: serves dist/, fakes Supabase in memory, checks load, save, sync, update banner.
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("/home/claude/.npm-global/lib/node_modules/playwright");
const dist = path.join(__dirname, "..", "dist");
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".css": "text/css" };
const srv = http.createServer((q, r) => { let f = path.join(dist, q.url.split("?")[0].replace(/\/$/, "/index.html")); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader("Content-Type", types[path.extname(f)] || "text/plain"); r.end(fs.readFileSync(f)); });
const fake = () => {
  const store = new Map(); const writes = []; const listeners = [];
  window.__store = store; window.__writes = writes;
  const key = (c, i) => c + "|" + i;
  store.set(key("data/users/u1", "cats"), { collection: "data/users/u1", id: "cats", data: { categories: [{ id: "v", name: "Vertrieb", color: "#16A34A" }] } });
  store.set(key("data/users/u1", "t_a"), { collection: "data/users/u1", id: "t_a", data: { id: "a", title: "Bestehende Aufgabe", category: "v", due: "2030-01-01", completed: false, createdAt: 1, attachments: [] } });
  const q = (rows) => ({ eq(col, v) { return q(rows.filter((r) => r[col] === v)); }, then(res) { res({ data: rows.map((r) => ({ id: r.id, data: r.data })), error: null }); } });
  window.__TEST_SB = {
    auth: { getSession: async () => ({ data: { session: { user: { id: "u1", email: "andreas@stargroup.at" } } } }), onAuthStateChange() {}, signOut: async () => {} },
    from() { return {
      select() { return q(Array.from(store.values())); },
      async upsert(row) { writes.push(row); store.set(key(row.collection, row.id), row); return { error: null }; },
      delete() { return { eq(c, v) { return { async eq(c2, v2) { store.delete(key(v, v2)); return { error: null }; } }; } }; },
    }; },
    channel() { const ch = { on() { return ch; }, subscribe() { return ch; } }; return ch; },
    removeChannel() {},
    storage: { from() { return { upload: async () => ({ error: null }), getPublicUrl: (p) => ({ data: { publicUrl: "https://x/" + p } }) }; } },
  };
};
(async () => {
  await new Promise((r) => srv.listen(4173, r));
  const b = await chromium.launch({ args: ["--no-sandbox"] });
  const ctx = await b.newContext({ viewport: { width: 1300, height: 900 }, serviceWorkers: "block" }); const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.route("**/config.js", (r) => r.fulfill({ contentType: "text/javascript", body: 'window.TASKLIST_CONFIG={url:"https://fake.supabase.co",anonKey:"k"}' }));
  let build = null;
  await p.route("**/version.json*", async (r) => { const real = JSON.parse(fs.readFileSync(path.join(dist, "version.json"))); r.fulfill({ contentType: "application/json", body: JSON.stringify({ build: build || real.build }) }); });
  await p.addInitScript(fake);
  await p.goto("http://localhost:4173/");
  await p.waitForSelector("text=Bestehende Aufgabe");
  console.log("1 loaded existing task from backend: OK");
  await p.keyboard.press("Control+n");
  await p.fill('input[placeholder="Was ist zu tun?"]', "Neue Testaufgabe");
  await p.click('button:has-text("Aufgabe hinzufügen")');
  await p.waitForTimeout(1500);
  const w = await p.evaluate(() => window.__writes.map((x) => x.collection + "/" + x.id));
  console.log("2 writes:", w.join(", "));
  console.log("3 sync badge:", (await p.locator("text=/synchronisiert|Synchronisiert/").count()) > 0 ? "visible" : "(none)");
  build = "999"; await p.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await p.evaluate(() => Object.defineProperty(document, "visibilityState", { value: "visible", configurable: true }));
  await p.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await p.waitForTimeout(800);
  console.log("4 update banner:", (await p.locator("#tl-update").count()) === 1 ? "shown" : "NOT shown");
  console.log("errors:", errs);
  await b.close(); srv.close();
})();
