// Update check: compares this build with ./version.json on the server.
// New version found -> green banner "Jetzt aktualisieren"; it also reloads by itself when you come back to the app after a break.
/* global __BUILD_ID__ */
let found = false;

async function check() {
  if (found || !location.protocol.startsWith("http")) return;
  try {
    const r = await fetch("./version.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return;
    const { build } = await r.json();
    if (build && build !== __BUILD_ID__) { found = true; showBanner(); }
  } catch (e) { /* offline */ }
}

async function applyUpdate() {
  try {
    const regs = await navigator.serviceWorker?.getRegistrations?.();
    if (regs) await Promise.all(regs.map((g) => g.update().catch(() => {})));
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
  } catch (e) { /* ignore */ }
  try { localStorage.setItem("tl-updated", String(Date.now())); } catch (e) { /* ignore */ }
  location.reload();
}

function toast(text) {
  const t = document.createElement("div");
  t.setAttribute("style", "position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:20000;background:#7CB93C;color:#fff;padding:10px 16px;border-radius:12px;font:600 13px Inter,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.25)");
  t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 6000);
}

function showBanner() {
  if (document.getElementById("tl-update")) return;
  const b = document.createElement("div");
  b.id = "tl-update";
  b.setAttribute("style", "position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:20000;display:flex;gap:12px;align-items:center;background:#18181B;color:#fff;padding:10px 14px;border-radius:12px;font:500 13px Inter,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.3)");
  b.innerHTML = '<span>Neue Version von TASKLIST verfügbar</span><button style="border:0;border-radius:8px;background:#7CB93C;color:#fff;font:600 13px Inter,system-ui,sans-serif;padding:7px 12px;cursor:pointer">Jetzt aktualisieren</button>';
  b.querySelector("button").onclick = applyUpdate;
  document.body.appendChild(b);
}

export function startUpdateCheck() {
  try {
    const at = +localStorage.getItem("tl-updated");
    if (at) { localStorage.removeItem("tl-updated"); if (Date.now() - at < 5 * 60 * 1000) setTimeout(() => toast("✓ TASKLIST wurde auf die neue Version aktualisiert"), 800); }
  } catch (e) { /* ignore */ }
  setTimeout(check, 3000);
  setInterval(check, 3 * 60 * 1000);
  window.addEventListener("focus", check);
  let hiddenAt = 0;
  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState === "hidden") { hiddenAt = Date.now(); return; }
    await check();
    // Back after a longer break and an update is waiting: apply it right away (nothing is being edited then).
    if (found && hiddenAt && Date.now() - hiddenAt > 2 * 60 * 1000) applyUpdate();
  });
}
