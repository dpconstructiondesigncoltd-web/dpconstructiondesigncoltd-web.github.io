// Run: node scripts/verify-site.mjs [optional live URL]
// Uses an isolated headless Chrome profile; no packages or existing browser session.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { resolve, extname, join, sep } from 'node:path';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';

const root = resolve(import.meta.dirname, '..');
const output = join(root, 'outputs', 'website-review-2026-12-12');
const types = { '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.xml': 'application/xml' };
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const file = resolve(root, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(root + sep)) { res.writeHead(403); return res.end(); }
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
await mkdir(output, { recursive: true });
const profile = await mkdtemp(join(tmpdir(), 'dp-site-check-'));
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
], { windowsHide: true, stdio: 'ignore' });
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
let socket;
try {
  let port;
  for (let attempt = 0; attempt < 100; attempt++) {
    try { port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]; break; }
    catch { await pause(100); }
  }
  assert.ok(port, 'Headless Chrome did not start');
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let sequence = 0;
  const pending = new Map();
  const failures = [];
  socket.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') failures.push('JavaScript exception');
    if (message.method === 'Network.loadingFailed') failures.push(message.params.errorText);
    if (message.method === 'Network.responseReceived' && message.params.response.status >= 400) failures.push(message.params.response.url);
    const request = pending.get(message.id);
    if (request) { pending.delete(message.id); clearTimeout(request.timer); message.error ? request.reject(new Error(JSON.stringify(message.error))) : request.resolve(message.result); }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timed out: ${method}`)); }, 15000);
    pending.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  const target = process.argv[2] || `http://127.0.0.1:${server.address().port}/`;
  await send('Page.navigate', { url: target });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await evaluate(`document.readyState === 'complete' && !!document.querySelector('.app-grid')`)) break;
    await pause(100);
  }
  assert.equal(await evaluate(`!!document.querySelector('.app-grid')`), true, 'New app collection did not load');
  await evaluate(`(async () => { for (const img of document.images) img.loading = 'eager'; await document.fonts.ready; await Promise.all([...document.images].map(img => img.decode())); })()`);
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const checks = [];
  for (const width of [1440, 768, 720, 375, 320]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 641 });
    await evaluate('window.scrollTo(0, 0)');
    await pause(100);
    const state = await evaluate(`({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      imagesLoaded: [...document.images].every(i => i.complete && i.naturalWidth > 0),
      missingAnchors: [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1))).length,
      outside: [...document.querySelectorAll('h1,h2,h3,.navigation,.button,.store-link,.app,.support-email')].filter(el => { const r=el.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > innerWidth + 1); }).map(el => el.className || el.tagName),
      smallTargets: [...document.querySelectorAll('.button,.navigation a,.store-link,summary')].filter(el => el.getBoundingClientRect().height < 44).length,
    })`);
    assert.equal(state.width, width);
    assert.ok(state.scrollWidth <= width, `Horizontal overflow at ${width}`);
    assert.equal(state.imagesLoaded, true);
    assert.equal(state.missingAnchors, 0);
    assert.deepEqual(state.outside, []);
    assert.equal(state.smallTargets, 0);
    checks.push(state);
    if ([1440, 375].includes(width)) {
      const label = width === 1440 ? 'desktop' : 'mobile';
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      await writeFile(join(output, `${label}-preview.png`), Buffer.from(shot.data, 'base64'));
      const layout = await send('Page.getLayoutMetrics');
      const full = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: Math.ceil(layout.cssContentSize.height), scale: 1 } });
      await writeFile(join(output, `${label}-full.png`), Buffer.from(full.data, 'base64'));
    }
  }
  const interactions = await evaluate(`(() => {
    const link = document.querySelector('.actions .button'); link.click();
    const appNavigation = location.hash === '#apps';
    const summary = document.querySelector('summary'); summary.click();
    const faq = summary.parentElement.open;
    const privacy = [...document.querySelectorAll('a')].filter(a=>a.textContent.trim()==='Privacy Policy').every(a=>a.href==='https://sites.google.com/view/dp-construction-ltd');
    const stores = [...document.querySelectorAll('.store-link')].map(a=>a.href);
    const mail = document.querySelector('.support .button').href.startsWith('mailto:dpconstructiondesign.co.ltd@gmail.com');
    document.querySelector('.skip-link').focus();
    const skipLinkVisible = document.activeElement.className==='skip-link' && document.activeElement.getBoundingClientRect().top >= 0;
    return {appNavigation, faq, privacy, stores, mail, skipLinkVisible};
  })()`);
  for (const key of ['appNavigation','faq','privacy','mail','skipLinkVisible']) assert.equal(interactions[key], true, key);
  assert.deepEqual(interactions.stores, [
    'https://play.google.com/store/apps/details?id=com.fidgettrade.dumplingfun',
    'https://play.google.com/store/apps/details?id=com.retro.gba.emulator.classic.gamuclassic.gbalite',
  ]);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  assert.equal(await evaluate(`document.activeElement.classList.contains('brand')`), true, 'Keyboard Tab must reach brand link');
  assert.deepEqual(failures, [], 'Network or JavaScript errors');
  const report = { target, checkedAt: new Date().toISOString(), checks, interactions, failures, note: '720px checks reflow equivalent to the CSS width of a 1440px desktop at 200% zoom; physical-device and assistive-technology testing are separate.' };
  await writeFile(join(output, 'verification.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
  await send('Browser.close').catch(() => {});
} finally {
  socket?.close();
  chrome.kill();
  server.close();
  await pause(200);
  // Remove only the temporary profile this script created, never a user profile.
  if (resolve(profile).startsWith(resolve(tmpdir()) + sep) && profile.includes('dp-site-check-')) {
    await rm(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }).catch(() => {});
  }
}
