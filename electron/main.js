// Mac-App: a window around the hosted TASKLIST web app. Because the app loads the current web version,
// every update of the web app reaches the Mac app automatically (the app itself also shows an "update" banner).
// Only a change to this shell (rare) needs a new .dmg – the app checks for that on start and offers the download.
const { app, BrowserWindow, Menu, shell, dialog, nativeImage } = require("electron");
const path = require("path");

const APP_URL = "https://ae344.github.io/tasklist-app/";
const RELEASES_API = "https://api.github.com/repos/AE344/tasklist-app/releases/latest";
let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 420, minHeight: 500,
    backgroundColor: "#FAFAFA",
    titleBarStyle: "hiddenInset",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { contextIsolation: true, nodeIntegration: false, spellcheck: true },
  });
  win.loadURL(APP_URL);
  win.webContents.on("did-fail-load", (_e, code, _d, url, isMain) => {
    if (isMain && code !== -3) win.loadFile(path.join(__dirname, "offline.html"));
  });
  // links to other sites open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith(APP_URL)) { e.preventDefault(); shell.openExternal(url); } });
}

function buildMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { role: "appMenu" },
    { label: "Ablage", submenu: [
      { label: "Drucken …", accelerator: "CmdOrCtrl+P", click: () => win && win.webContents.print({ printBackground: true }) },
      { type: "separator" }, { role: "close" } ] },
    { role: "editMenu" },
    { label: "Ansicht", submenu: [
      { label: "Neu laden / Aktualisieren", accelerator: "CmdOrCtrl+R", click: () => win && win.webContents.reloadIgnoringCache() },
      { role: "togglefullscreen" }, { role: "zoomIn" }, { role: "zoomOut" }, { role: "resetZoom" } ] },
    { role: "windowMenu" },
  ]));
}

function newer(a, b) { // is version a newer than b?
  const pa = String(a).replace(/^v/, "").split(".").map(Number), pb = String(b).replace(/^v/, "").split(".").map(Number);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) > (pb[i] || 0)) return true; if ((pa[i] || 0) < (pb[i] || 0)) return false; }
  return false;
}

async function checkShellUpdate() {
  try {
    const r = await fetch(RELEASES_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) return;
    const rel = await r.json();
    if (!rel.tag_name || !newer(rel.tag_name, app.getVersion())) return;
    const { response } = await dialog.showMessageBox(win, {
      type: "info", buttons: ["Herunterladen", "Später"], defaultId: 0,
      message: "Neue Version der TASKLIST-App verfügbar",
      detail: "Die Inhalte aktualisieren sich automatisch. Für diese Änderung an der App selbst bitte die neue Version laden und die alte ersetzen.",
    });
    if (response === 0) shell.openExternal(rel.html_url);
  } catch (e) { /* offline */ }
}

app.whenReady().then(() => {
  buildMenu();
  createWindow();
  setTimeout(checkShellUpdate, 8000);
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
