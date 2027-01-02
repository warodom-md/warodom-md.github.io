// The checks that run on GitHub for each update, before it is merged (.github/workflows/checks.yml).
// By hand: node tools/check.js   (needs Playwright), or only some parts: node tools/check.js lists links. It exits with 1 if anything fails.
//   Lists    apps.js, icons.js and drugs.js name only apps that exist, and every app has what the home page needs
//   Links    every app, and every file saved for offline use, answers; other sites are only warned about
//   Pages    home page, topics and every app open without an error or sideways scrolling, on a phone and a computer
//   Offline  after "Save all apps for offline use", the home page and every app open without the server
// One app from its own repository, before it is published there (.github/workflows/app-checks.yml): node tools/check.js --app DM_Guide=../dm_guide
//   opens that app inside the live library, from that folder. Offline then means: once opened, it opens again without the server
// Files of this repository are served from this folder. The apps in other repositories come from the live site.
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const root = path.join(__dirname, '..'), out = path.join(root, 'check-output'), SITE = 'https://warodom-md.github.io';
const PHONE = { width: 375, height: 740 }, COMPUTER = { width: 1280, height: 800 };
const only = process.argv.slice(2), at = only.indexOf('--app');
const [repo, folder] = at < 0 ? [] : only.splice(at, 2)[1].split('='); // the app to check by itself, and where its files are
const wanted = (repo ? ['Links', 'Pages', 'Offline'] : ['Lists', 'Links', 'Pages', 'Offline']).filter((p) => !only.length || only.includes(p.toLowerCase()));
const failed = [], warned = [], count = {};
const fail = (part, where, what) => failed.push([part, where, what]);
const test = (part, where, ok, what) => { count[part] = (count[part] || 0) + 1; if (!ok) fail(part, where, what); };

// ---- Lists ----
function lists() {
  const window = {}, code = ['apps.js', 'details.js', 'icons.js', 'drugs.js', 'privacy.js'].filter((f) => fs.existsSync(path.join(root, f))).map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
  new Function('window', 'var MED;' + code.replace('window.MED =', 'MED = window.MED ='))(window);
  const MED = window.MED, apps = MED.groups.flatMap((g) => g[3].map((a) => ({ slug: a[0], name: a[2], url: a[3], opt: a[4] || {}, group: g[0], path: ((a[4] || {}).at || g[0]) + '/' + a[0] })));
  const slugs = apps.map((a) => a.slug), making = Object.values(MED.building).flat().map((b) => b[0]), topics = MED.groups.map((g) => g[0]);
  const known = (list, names, more = []) => names.forEach((s) => test('Lists', list, slugs.concat(more).includes(s), `"${s}" is not an app`));
  test('Lists', 'apps.js', new Set(slugs).size === slugs.length, 'two apps have the same short name');
  for (const a of apps) {
    test('Lists', a.name, a.opt.en && a.opt.th, 'has no English or no Thai description');
    test('Lists', a.name, MED.icons[a.slug], 'has no icon in icons.js');
    test('Lists', a.name, MED.sizes[a.slug] > 0, 'has no size in MED.sizes');
    test('Lists', a.name, MED.prefs[a.slug], 'has no line in MED.prefs, so it does not open in the chosen theme');
  }
  for (const list of ['prefs', 'updated', 'checked', 'words', 'sizes']) known('MED.' + list, Object.keys(MED[list]));
  known('MED.finds', MED.finds);
  test('Lists', 'MED.poisons', !MED.poisons.some((p) => MED.drugs[p] && !/toxicology-guide/.test(MED.drugs[p])), 'has a name that drugs.js lists without the Toxicology Guide');
  known('MED.kinds', Object.values(MED.kinds).flat(), making);
  known('drugs.js', [...new Set(Object.values(MED.drugs).join(' ').split(' '))]);
  known('MED.gives', Object.keys(MED.gives));
  const hub = fs.readFileSync(path.join(root, 'hub.js'), 'utf8');
  for (const k of new Set(Object.values(MED.gives).flatMap(Object.keys))) test('Lists', 'MED.gives', hub.split(`gives_${k}: '`).length === 3, `"${k}" has no words in English and Thai in hub.js`);
  MED.installable.forEach((p) => test('Lists', 'MED.installable', apps.some((a) => a.path === p), `"${p}" is not the address of an app`));
  topics.forEach((t) => test('Lists', t, MED.homeOrder.includes(t) && MED.tints[t], 'this topic has no place in MED.filters or no colour in MED.tints'));
  const shape = (p) => [p.short.length, ...p.parts.map((x) => x[1].length)];
  const day = (s) => /^\d{4}-\d\d(-\d\d)?$/.test(s) && !isNaN(new Date(s)) && new Date(s) < Date.now() + 864e5; // Thailand is ahead of GitHub's clock
  for (const list of ['updated', 'checked']) for (const s in MED[list]) test('Lists', 'MED.' + list, day(MED[list][s]), `"${s}" has a wrong or future date: ${MED[list][s]}`);
  for (const l of MED.log) test('Lists', 'Update log ' + l.v, day(l.date) && l.en.length === l.th.length, 'has a wrong date, or not the same number of English and Thai lines');
  test('Lists', 'privacy.js', day(MED.privacy.date) && JSON.stringify(shape(MED.privacy.en)) === JSON.stringify(shape(MED.privacy.th)), 'has a wrong date, or not the same parts and lines in English and Thai');
  return { MED, apps };
}

// ---- A server that answers like GitHub Pages ----
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml' };
const live = {}; // each file of the live site is asked for once
async function get(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (r.status < 500 || i === tries) return { status: r.status, type: r.headers.get('content-type') || '', body: Buffer.from(await r.arrayBuffer()) };
    } catch (e) { if (i === tries) return { status: 502, type: 'text/plain', body: Buffer.from(String(e.cause || e)) }; }
    await new Promise((ok) => setTimeout(ok, 2000 * i));
  }
}
async function answer(address) {
  const p = decodeURIComponent(address.split(/[?#]/)[0]), own = repo && p.startsWith(`/${repo}/`);
  const base = own ? path.resolve(folder) : root, file = path.join(base, own ? p.slice(repo.length + 1) : p);
  if (!file.startsWith(base)) return { status: 404 };
  for (const f of [file, file + '.html', path.join(file, 'index.html')])
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return { status: 200, type: TYPES[path.extname(f).slice(1)] || 'application/octet-stream', body: fs.readFileSync(f) };
  if (own || !p.slice(1).includes('/') || fs.existsSync(path.join(root, p.split('/')[1]))) return { status: 404 }; // it should be in this repository
  return live[p] = live[p] || get(SITE + encodeURI(p));
}
const serve = async (req, res) => {
  const a = await answer(req.url).catch((e) => ({ status: 500, body: Buffer.from(String(e)) }));
  res.writeHead(a.status, { 'content-type': a.type || 'text/plain', 'cache-control': 'no-store' });
  res.end(req.method === 'HEAD' ? undefined : a.body || 'Not found');
};
async function start() {
  const server = http.createServer(serve);
  await new Promise((ok) => server.listen(0, 'localhost', ok));
  return { server, base: 'http://localhost:' + server.address().port };
}

// ---- Links ----
async function links(MED, apps, outside) {
  const files = apps.flatMap((a) => [a.url].concat(a.opt.also || []).filter((u) => !/^http/.test(u)).map((u) => [a.name, u.replace(/^(?!\/)/, '/')]));
  if (!repo) for (const p of MED.installable) for (const f of ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']) files.push(['Install ' + p, `/install/${p}/${f}`]);
  if (!repo) for (const p of MED.installable) files.push(['Install ' + p, '/' + p]);
  if (!repo) for (const f of ['index.html', 'manifest.webmanifest']) // pictures, styles and scripts of the home page
    for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/"(?:src|href)"?\s*[:=]\s*"([^"#]+)"|(?:src|href)="([^"#]+)"/g)) if (!/^(https?|data):/.test(m[1] || m[2])) files.push([f, (m[1] || m[2]).replace(/^(?!\/)/, '/')]);
  await Promise.all(files.map(async ([where, u]) => { const r = await answer(u); test('Links', where, r.status === 200, `${u} answers ${r.status}`); }));
  // The home page takes the app's dates from this line, and a rebuild from a source without it drops it (tools/collect.js)
  if (repo) for (const a of apps) if (a.url.startsWith(`/${repo}/`) && !/<meta name="medlib"/.test((await answer(a.url)).body)) warned.push(['Links', a.name, 'the page has no <meta name="medlib"> line, so the home page does not see its new dates']);
  // Without this script the app's own address opens it without the library's top bar (library-install.js)
  for (const a of apps) if (!repo || a.url.startsWith(`/${repo}/`)) if (!(await answer(a.url.replace(/^(?!\/)/, '/').split('#')[0])).body.includes(`id="bedside-library" data-path="${a.path}"`)) warned.push(['Links', a.name, 'opens without the top bar at its own address: run library-install.js']);
  // Other sites may refuse robots or be down for an hour, and that should not hold back an update
  await Promise.all(outside.map(async (u) => { const r = await get(u, 2); if (r.status === 404 || r.status === 410) warned.push(['Links', 'Home page', `${u} answers ${r.status}`]); }));
}

// ---- Pages ----
let browser;
async function open(size, lang, theme, more) {
  const c = await browser.newContext({ viewport: size, reducedMotion: 'reduce', ...more });
  await c.route(/googletagmanager|google-analytics/, (r) => r.abort()); // a check is not a visit
  await c.addInitScript(([l, t]) => { try { localStorage.setItem('medlib-lang', l); localStorage.setItem('medlib-theme', t); } catch (e) {} }, [lang, theme]);
  return c;
}
// Open one address and note what is wrong with it. Gives back the links to other sites
// app: true for an app inside the library, 'alone' for one at its own address, where it shows its own buttons
async function look(part, base, c, where, hash, app) {
  const page = await c.newPage(), wrong = new Set();
  page.on('pageerror', (e) => wrong.add('error in the page: ' + String(e.message).split('\n')[0].slice(0, 200)));
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(base)) wrong.add(`${r.url().slice(base.length)} answers ${r.status()}`); });
  try {
    await page.goto(base + '/' + hash, { waitUntil: 'load', timeout: 60000 });
    let frame = page.mainFrame();
    if (app === true) {
      const el = await page.waitForSelector('#page > iframe', { timeout: 10000 });
      frame = await el.contentFrame();
      await frame.waitForLoadState('load', { timeout: 60000 });
    } else if (!app) await page.waitForSelector('#page h1', { timeout: 10000 });
    // An app is open when it shows words; some draw themselves a moment after loading, or show them in a page inside (CARDIO HELPER, RHEUMA Guide)
    await frame.waitForFunction((least) => {
      const words = (d) => !d || !d.body ? 0 : d.body.innerText.trim().length + [...d.querySelectorAll('iframe')].reduce((n, f) => n + (f.getClientRects().length ? words(f.contentDocument) : 0), 0);
      return words(document) > least;
    }, app ? 100 : 20, { timeout: 15000 }).catch(() => wrong.add('stays empty'));
    if (await frame.evaluate(() => document.body.innerText.startsWith('You are offline'))) wrong.add('is not saved for offline use');
    await page.waitForTimeout(700); // the bar sets the app's language and theme, and looks again after 700 ms
    for (const f of page.frames()) { // the page, the app in it, and any page inside the app
      const by = await f.evaluate(() => { scrollTo(9999, 0); const x = Math.round(scrollX); scrollTo(0, 0); return x; });
      if (by > 1) wrong.add(`scrolls sideways by ${by} px`);
    }
  } catch (e) { wrong.add('did not open: ' + e.message.split('\n')[0]); }
  test(part, where, !wrong.size, [...wrong].join('; '));
  if (wrong.size) await page.screenshot({ path: path.join(out, `${part} ${where}.png`.replace(/[^\w.]+/g, '-')) }).catch(() => {});
  const outside = app ? [] : await page.evaluate(() => [...document.querySelectorAll('a[href^="http"]')].map((a) => a.href).filter((u) => new URL(u).origin !== location.origin)).catch(() => []);
  await page.close();
  return outside;
}
async function several(jobs, n = 4) { await Promise.all(Array.from({ length: n }, async () => { while (jobs.length) await jobs.shift()(); })); }

async function pages(MED, apps) {
  const { base } = await start();
  const outside = new Set(), jobs = [];
  for (const [device, size] of [['phone', PHONE], ['computer', COMPUTER]]) for (const [lang, theme] of [['en', 'light'], ['th', 'dark']]) {
    const c = await open(size, lang, theme, { serviceWorkers: 'block' }), how = ` (${device}, ${lang === 'th' ? 'Thai' : 'English'}, ${theme})`;
    if (!repo) jobs.push(async () => (await look('Pages', base, c, 'Home page' + how, '')).forEach((u) => outside.add(u)), async () => (await look('Pages', base, c, 'Privacy page' + how, '#/privacy')).forEach((u) => outside.add(u)));
    if (!repo && device === 'phone') MED.groups.forEach((g) => jobs.push(() => look('Pages', base, c, 'Topic ' + g[2] + how, '#/' + g[0])));
    if (repo) apps.forEach((a) => jobs.push(() => look('Pages', base, c, a.name + ' by itself' + how, a.url.slice(1), 'alone')));
    if (device === 'phone' || lang === 'en') apps.forEach((a) => jobs.push(() => look('Pages', base, c, a.name + how, '#/' + a.path, true)));
    if (!repo && device === 'phone' && lang === 'en') MED.installable.forEach((p) => jobs.push(() => look('Pages', base, c, p + ' at its own address', p, true))); // as from Google
  }
  await several(jobs);
  return [...outside];
}

// ---- Offline ----
async function offline(apps) {
  const { server, base } = await start(); // its own server, as this one is stopped
  const c = await open(PHONE, 'en', 'light'), page = await c.newPage();
  try {
    await page.goto(base + '/');
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 30000 }).catch(() => { throw new Error('the offline copy did not start; a file named in SHELL (sw.js) may be missing'); });
    if (repo) await several(apps.map((a) => () => look('Offline', base, c, a.name + ' (first opening)', '#/' + a.path, true)));
    else {
      await page.click('#menu', { timeout: 10000 }); // on a phone the button is in the side menu
      await page.click('#keep', { timeout: 10000 });
      await page.waitForFunction(() => { const n = document.getElementById('keep-note').textContent; return n && !/^Saving/.test(n); }, null, { timeout: 300000 });
      const note = await page.textContent('#keep-note');
      test('Offline', 'Save all apps', /^All apps are saved/.test(note), note);
    }
  } catch (e) { test('Offline', 'Save all apps', false, 'did not work: ' + e.message.split('\n')[0]); await c.close(); return; }
  await page.close();
  await c.setOffline(true);
  await new Promise((ok) => { server.close(ok); server.closeAllConnections(); });
  await several((repo ? [] : [() => look('Offline', base, c, 'Home page', '')]).concat(apps.map((a) => () => look('Offline', base, c, a.name, '#/' + a.path, true))));
  await c.close();
}

// ---- Report ----
function report() {
  const bad = (p) => failed.filter((f) => f[0] === p).length;
  const same = {}; // one line for a problem, however many pages have it
  failed.forEach(([part, where, what]) => { const k = part + what; (same[k] = same[k] || [part, [], what])[1].push(where); });
  const problems = Object.values(same).map(([part, where, what]) => [part, where.slice(0, 4).join(', ') + (where.length > 4 ? ` and ${where.length - 4} more` : ''), what]);
  const cell = (s) => String(s).replace(/\|/g, '\\|');
  const text = ['## ' + (failed.length ? `${problems.length} problem${problems.length > 1 ? 's' : ''} found` : 'All checks passed'), '', '| Check | Result |', '|---|---|',
    ...wanted.map((p) => `| ${p} | ${bad(p) ? `❌ ${bad(p)} of ${count[p]} failed` : count[p] ? `✅ ${count[p]} passed` : '❌ did not run'} |`),
    ...(failed.length ? ['', '### To fix', '', '| Check | Where | Problem |', '|---|---|---|', ...problems.map((f) => '| ' + f.map(cell).join(' | ') + ' |')] : []),
    ...(warned.length ? ['', '### Worth a look (does not block)', '', ...warned.map((f) => '- ' + f.slice(1).join(': '))] : [])].join('\n') + '\n';
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
  if (process.env.GITHUB_ACTIONS) { // shown on the pull request too
    const line = (kind, f) => console.log(`::${kind} title=${f[0]}: ${f[1].replace(/[:,]/g, ' ')}::${f[2]}`);
    problems.slice(0, 10).forEach((f) => line('error', f)); warned.forEach((f) => line('warning', f));
  }
}

(async () => {
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
  try {
    const { MED, apps: all } = lists(), apps = all.filter((a) => !repo || [a.url].concat(a.opt.also || []).some((u) => u.startsWith(`/${repo}/`)));
    if (repo) failed.length = 0; // the library's own lists are not this app's fault
    if (!apps.length) throw new Error(repo + ' has no app in the library');
    const run = (part, f) => (wanted.includes(part) ? f() : []);
    browser = await chromium.launch();
    await Promise.all([
      Promise.resolve(run('Pages', () => pages(MED, apps))).then((outside) => run('Links', () => links(MED, apps, outside))),
      run('Offline', () => offline(apps))
    ]);
  } catch (e) { fail('Lists', 'The check itself', e.stack || String(e)); }
  if (browser) await browser.close();
  report();
  process.exit(failed.length ? 1 : 0);
})();
