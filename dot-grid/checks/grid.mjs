// Drives the built Excalidraw app in headless Chrome and measures what the grid looks like
// on the real canvas.
//
//   node grid.mjs lines   the stock grid ("Toggle grid") still draws lines        (guard)
//   node grid.mjs dots    "Dot grid" draws dots instead, and survives a reload    (proof)
//
// Needs the app built into $APEX_BUILD/app (the build command does that) and Google
// Chrome or Chromium (set CHROME to its path if it is somewhere unusual).
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const mode = process.argv[2];
if (mode !== "lines" && mode !== "dots") {
  console.error("usage: node grid.mjs lines|dots");
  process.exit(2);
}
const ROOT = path.join(process.env.APEX_BUILD || "", "app");
if (!fs.existsSync(path.join(ROOT, "index.html"))) {
  console.error(`no built app at ${ROOT} (run the build first)`);
  process.exit(2);
}

const findChrome = () => {
  const candidates = [
    process.env.CHROME,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((c) => fs.existsSync(c));
  if (!found) {
    console.error("no Chrome/Chromium found; set CHROME");
    process.exit(2);
  }
  return found;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (msg) => {
  console.error(`FAIL: ${msg}`);
  cleanup();
  process.exit(1);
};

// ---- a tiny static server for the build ------------------------------------------------
const TYPES = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json", ".wasm": "application/wasm",
};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(ROOT, path.normalize(p));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    return res.end();
  }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const appUrl = `http://127.0.0.1:${server.address().port}/`;

// ---- headless Chrome over the DevTools protocol ----------------------------------------
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "dotgrid-chrome-"));
const chrome = spawn(
  findChrome(),
  [
    // --no-sandbox: the check already runs inside the operating-system sandbox, and Chrome
    // cannot start its own sandbox nested inside that one
    "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-crash-reporter",
    "--disable-breakpad", "--no-first-run", "--no-default-browser-check",
    "--disable-extensions", "--disable-background-networking", "--disable-sync",
    "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,800",
    `--user-data-dir=${profile}`, "--remote-debugging-port=0", "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);
let chromeErr = "";
chrome.stderr.on("data", (d) => (chromeErr += d));
function cleanup() {
  done = true;
  try { chrome.kill("SIGKILL"); } catch {}
  try { server.close(); } catch {}
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
process.on("exit", cleanup);
setTimeout(() => fail("timed out"), 240_000);
chrome.on("exit", (code, sig) => {
  if (!done) fail(`Chrome stopped (${code ?? sig}): ${chromeErr.slice(-800)}`);
});
let done = false;

let port;
for (let i = 0; i < 300 && !port; i++) {
  const f = path.join(profile, "DevToolsActivePort");
  if (fs.existsSync(f)) port = fs.readFileSync(f, "utf8").split("\n")[0].trim() || undefined;
  if (!port) await sleep(100);
}
if (!port) fail(`Chrome did not start: ${chromeErr.slice(-500)}`);
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let nextId = 1;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`no answer from Chrome to ${method}`));
    }, 20_000);
    pending.set(id, {
      resolve: (v) => { clearTimeout(timer); resolve(v); },
      reject: (e) => { clearTimeout(timer); reject(e); },
    });
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const waitFor = async (expr, what, ms = 60_000) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try { if (await evaluate(expr)) return; } catch {}
    await sleep(250);
  }
  fail(`waited ${ms / 1000}s for ${what}`);
};
const mouse = async (type, x, y, button = "left") =>
  send("Input.dispatchMouseEvent", { type, x, y, button, clickCount: 1 });

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 800, deviceScaleFactor: 1, mobile: false });

const load = async () => {
  await send("Page.navigate", { url: appUrl });
  await waitFor(`!!document.querySelector("canvas.excalidraw__canvas.static") && !document.querySelector(".LoadingMessage")`, "the canvas");
  // the welcome screen draws nothing on the static canvas, but give fonts/layout a moment
  await sleep(1500);
};

// right-click an empty spot of the canvas, then click the context-menu item with this label
const contextMenu = async (label) => {
  await mouse("mouseMoved", 900, 650);
  await mouse("mousePressed", 900, 650, "right");
  await mouse("mouseReleased", 900, 650, "right");
  await waitFor(`!!document.querySelector(".context-menu")`, "the context menu", 10_000);
  const box = await evaluate(`(() => {
    const items = [...document.querySelectorAll(".context-menu li")];
    const li = items.find((el) => (el.querySelector(".context-menu-item__label")?.textContent || "").trim() === ${JSON.stringify(label)});
    if (!li) return { missing: items.map((el) => el.textContent.trim()) };
    const r = li.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()`);
  if (box.missing) return { ok: false, items: box.missing };
  await mouse("mouseMoved", box.x, box.y);
  await mouse("mousePressed", box.x, box.y);
  await mouse("mouseReleased", box.x, box.y);
  await sleep(800);
  return { ok: true };
};

// What the grid looks like: per row and column of the static canvas, the share of pixels
// that are not background. Lines give rows/columns that are mostly ink; dots never do.
const measure = () =>
  evaluate(`(() => {
    const c = document.querySelector("canvas.excalidraw__canvas.static");
    const ctx = c.getContext("2d");
    const { width: w, height: h } = c;
    const d = ctx.getImageData(0, 0, w, h).data;
    // background = the most common colour (a grid line may well cross pixel 0,0)
    const counts = new Map();
    for (let i = 0; i < d.length; i += 4 * 97) { const k = (d[i] << 16) | (d[i+1] << 8) | d[i+2]; counts.set(k, (counts.get(k) || 0) + 1); }
    const top = [...counts].sort((a, b) => b[1] - a[1])[0][0];
    const bg = [(top >> 16) & 255, (top >> 8) & 255, top & 255];
    const x0 = Math.floor(w * 0.1), x1 = Math.floor(w * 0.9), y0 = Math.floor(h * 0.1), y1 = Math.floor(h * 0.9);
    const ink = (x, y) => { const i = (y * w + x) * 4; return Math.abs(d[i]-bg[0]) + Math.abs(d[i+1]-bg[1]) + Math.abs(d[i+2]-bg[2]) > 12; };
    let total = 0, maxRow = 0, maxCol = 0;
    for (let y = y0; y < y1; y++) { let n = 0; for (let x = x0; x < x1; x++) if (ink(x, y)) n++; total += n; maxRow = Math.max(maxRow, n / (x1 - x0)); }
    for (let x = x0; x < x1; x++) { let n = 0; for (let y = y0; y < y1; y++) if (ink(x, y)) n++; maxCol = Math.max(maxCol, n / (y1 - y0)); }
    return { total, inkShare: total / ((x1 - x0) * (y1 - y0)), maxRow, maxCol };
  })()`);

const looksLikeLines = (m) => m.maxRow > 0.45 && m.maxCol > 0.45;
const looksLikeDots = (m) => m.maxRow < 0.35 && m.maxCol < 0.35 && m.inkShare > 0.002;

await load();
const blank = await measure();
console.log("no grid:", JSON.stringify(blank));
if (blank.inkShare > 0.001) fail("the empty canvas is not empty before the grid is switched on");

const r1 = await contextMenu("Toggle grid");
if (!r1.ok) fail(`no "Toggle grid" in the canvas menu: ${JSON.stringify(r1.items)}`);
const lines = await measure();
console.log("grid on:", JSON.stringify(lines));
if (!looksLikeLines(lines)) fail("the stock grid does not look like lines");

if (mode === "lines") {
  console.log("OK: the default grid draws lines");
  cleanup();
  process.exit(0);
}

const r2 = await contextMenu("Dot grid");
if (!r2.ok) fail(`no "Dot grid" in the canvas menu: ${JSON.stringify(r2.items)}`);
const dots = await measure();
console.log("dot grid:", JSON.stringify(dots));
if (!looksLikeDots(dots)) fail("after choosing Dot grid the canvas does not show a grid of dots");

await load();
const reloaded = await measure();
console.log("after reload:", JSON.stringify(reloaded));
if (!looksLikeDots(reloaded)) fail("the dot grid was not kept after reloading the page");

const r3 = await contextMenu("Dot grid");
if (!r3.ok) fail(`no "Dot grid" in the canvas menu after reload`);
const back = await measure();
console.log("dot grid off again:", JSON.stringify(back));
if (!looksLikeLines(back)) fail("switching Dot grid off does not bring the lines back");

console.log("OK: Dot grid draws dots, is kept after a reload, and switches back to lines");
cleanup();
process.exit(0);
