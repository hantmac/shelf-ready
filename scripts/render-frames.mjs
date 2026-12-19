// Renders an HTML animation frame by frame through Chrome's DevTools protocol.
// The page must define window.render(t) that draws the scene at t seconds.
// usage: node render-frames.mjs 'page.html?query' width height seconds fps outDir
// Requires Node 22+ (global WebSocket) and Chrome; set CHROME to another binary if needed.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import path from 'node:path';

const [page, W, H, secs, fps, out] = process.argv.slice(2);
const width = +W, height = +H, frames = Math.round(+secs * +fps);
mkdirSync(out, { recursive: true });
const port = 9300 + Math.floor(Math.random() * 500);
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
  `--remote-debugging-port=${port}`, `--user-data-dir=/tmp/chr-render-${port}`,
  `--window-size=${width},${height}`, '--force-device-scale-factor=1', 'about:blank',
], { stdio: 'ignore' });
process.on('exit', () => chrome.kill('SIGKILL'));

let target;
for (let i = 0; i < 60 && !target; i++) {
  await sleep(250);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    target = list.find((t) => t.type === 'page');
  } catch {}
}
if (!target) throw new Error('chrome did not start');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const waiting = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
});
const send = (method, params = {}) => new Promise((r) => {
  const n = ++id; waiting.set(n, r); ws.send(JSON.stringify({ id: n, method, params }));
});

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
const [file, query] = page.split('?');
await send('Page.navigate', { url: 'file://' + path.resolve(file) + (query ? '?' + query : '') });
for (let i = 0; i < 80; i++) {
  await sleep(250);
  const r = await send('Runtime.evaluate', { expression: 'typeof window.render === "function" && document.fonts.status === "loaded"', returnByValue: true });
  if (r.result?.result?.value) break;
}
await sleep(500);
const t0 = Date.now();
for (let f = 0; f < frames; f++) {
  const t = f / +fps;
  await send('Runtime.evaluate', { expression: `window.render(${t})`, awaitPromise: true });
  const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width, height, scale: 1 } });
  writeFileSync(path.join(out, `f${String(f).padStart(4, '0')}.png`), Buffer.from(shot.result.data, 'base64'));
  if (f % 30 === 0) console.log(`frame ${f}/${frames} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
ws.close();
chrome.kill('SIGKILL');
console.log('done', frames);
process.exit(0);
