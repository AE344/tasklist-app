import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Every build gets an id; the running app compares it with version.json to detect new versions.
const BUILD_ID = String(Date.now());
const versionFile = () => ({
  name: "version-file",
  generateBundle() { this.emitFile({ type: "asset", fileName: "version.json", source: JSON.stringify({ build: BUILD_ID }) }); },
});

export default defineConfig({
  base: "./",
  plugins: [react(), versionFile()],
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
});
