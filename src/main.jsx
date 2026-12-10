import React from "react";
import ReactDOM from "react-dom/client";
import { initBackend } from "./shim.js";
import { startUpdateCheck } from "./update.js";

// The app code (app.jsx) was written against the global React and talks to the storage through window.claude.
window.React = React;
window.ReactDOM = ReactDOM;

(async () => {
  await initBackend();      // shows the login screen first if needed
  await import("./app.jsx"); // renders into #root
  startUpdateCheck();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
