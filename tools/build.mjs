// Builds dist/smc-tracker.js (one file: styles, logo, starter data, app) and a preview page.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const r = p => readFileSync(new URL("../" + p, import.meta.url));
const b64 = p => "data:image/webp;base64," + r(p).toString("base64");
const css = r("src/app.css").toString().replace(/\s*\n\s*/g, "\n");
const bundle = `/*! Austin Soundwaves SMC Tracker */
(function () {
${r("src/seed.js")}
const SMC_CSS = ${JSON.stringify(css)};
const ASSETS = { mark: ${JSON.stringify(b64("src/mark.webp"))}, word: ${JSON.stringify(b64("src/wordmark.webp"))} };
window.SMC_SEED = { students: ${r("tools/students.json")} };
${r("src/app.js")}
})();
`;
mkdirSync(new URL("../docs", import.meta.url), { recursive: true });
writeFileSync(new URL("../docs/smc-tracker.js", import.meta.url), bundle);
writeFileSync(new URL("../docs/index.html", import.meta.url), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SMC Tracker · Austin Soundwaves</title>
<style>html,body{margin:0;background:#FAF8F6}</style></head>
<body><div id="smc-tracker"></div>
<script src="smc-tracker.js"></script>
<script>
  // Optional: put your Supabase project here so every visitor shares the same live data.
  SMCTracker.mount("#smc-tracker", { supabaseUrl: "", supabaseKey: "" });
</script></body></html>
`);
console.log("docs/smc-tracker.js", (bundle.length / 1024).toFixed(0) + " KB");
