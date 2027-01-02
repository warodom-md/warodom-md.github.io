// Collects what each app says about itself and writes details.js (updated, checked, sizes) and drugs.js (drug search).
//   node tools/collect.js            reads the apps on the live site, and those in apps/ from this folder
//   node tools/collect.js FOLDER     reads FOLDER/<repository>/<file> instead of the live site
//   add --check                      writes nothing; exits 1 when a file is out of date
// Each app holds its own details in its <head>:
//   <meta name="medlib" content="updated=2026-12-24; checked=2026-12">
//     updated   the day its content last changed: not for a new look, or a fix nobody sees
//     checked   the month its content was last checked against its sources: only after such a check, N/A when none is on record
//     pictures  KB of picture files the app loads as they are viewed, if it has any
// An app without this line keeps the details that details.js already has.
const fs = require('fs'), path = require('path');
const drugIndex = require('./drug-index.js');
const ROOT = path.join(__dirname, '..'), SITE = 'https://warodom-md.github.io';
const args = process.argv.slice(2), check = args.includes('--check'), folder = args.find((a) => a !== '--check');
const read = (f) => fs.existsSync(path.join(ROOT, f)) ? fs.readFileSync(path.join(ROOT, f), 'utf8') : '';
const MED = new Function('var MED = {}, window = { set MED(v) { MED = v; } };' + read('apps.js') + '\n' + read('details.js') + ';return MED;')();
const today = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); // in Thailand

async function load(url) {
  if (!url.startsWith('/')) return fs.readFileSync(path.join(ROOT, url));
  if (folder) return fs.readFileSync(path.join(folder, url.endsWith('/') ? url + 'index.html' : url));
  for (let left = 2; ; left--) {
    try {
      const r = await fetch(SITE + url, { cache: 'no-store' });
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) { if (!left) throw e; await new Promise((ok) => setTimeout(ok, 3000)); } // never write a list with an app missing
  }
}

// The app's own line, or null. A line that cannot be right stops everything: a wrong date must not reach the home page
function own(slug, html) {
  const head = html.slice(0, html.search(/<\/head>|<body/i) >>> 0), tag = head.match(/<meta name="medlib" content="([^"]*)">/);
  if (!tag) { if (/name=["']?medlib\b/.test(head)) throw new Error(slug + ': its medlib line cannot be read'); return null; }
  const d = Object.fromEntries(tag[1].split(';').map((x) => x.trim().split('=')));
  const day = (v) => /^\d{4}-\d\d-\d\d$/.test(v) && !isNaN(new Date(v)) && new Date(v).toISOString().startsWith(v) && v <= today;
  const ok = (d.updated === 'N/A' || day(d.updated)) && (d.checked === 'N/A' || (/^\d{4}-\d\d$/.test(d.checked) && day(d.checked + '-01'))) &&
    (d.pictures === undefined || /^\d+$/.test(d.pictures)) && Object.keys(d).every((k) => ['updated', 'checked', 'pictures'].includes(k));
  if (!ok) throw new Error(slug + ': cannot use "' + tag[1] + '"');
  return d;
}

(async () => {
  const apps = MED.groups.flatMap((g) => g[3]), old = { updated: MED.updated || {}, checked: MED.checked || {}, sizes: MED.sizes || {} };
  const now = { updated: {}, checked: {}, sizes: {} }, texts = {}, without = [];
  const files = await Promise.all(apps.map((a) => Promise.all([a[3].split('#')[0]].concat(((a[4] || {}).also || [])).map(load))));
  apps.forEach((a, i) => {
    const slug = a[0], d = own(slug, files[i][0].toString());
    texts[slug] = files[i].join('');
    if (!d) { without.push(slug); for (const k in now) if (old[k][slug]) now[k][slug] = old[k][slug]; return; }
    if (d.updated !== 'N/A') now.updated[slug] = d.updated;
    if (d.checked !== 'N/A') now.checked[slug] = d.checked;
    now.sizes[slug] = Math.round((files[i].reduce((n, f) => n + f.length, 0) / 1000 + +(d.pictures || 0)) / 10) * 10;
  });

  const list = (o) => '{\n' + Object.keys(o).sort().map((k) => `  '${k}': ${JSON.stringify(o[k]).replace(/"/g, "'")}`).join(',\n') + '\n};\n';
  const drugs = drugIndex(texts);
  const out = {
    'details.js': '// Written by tools/collect.js from the line <meta name="medlib"> in each app. Do not edit by hand: change that line in the app.\n' +
      "// The day each app's content last changed\nMED.updated = " + list(now.updated) +
      "// The month each app's content was last checked against its sources. An app that is not here has no such check on record and shows N/A.\n" +
      '// Genogram Maker shows its own, in its Help tab.\nMED.checked = ' + list(now.checked) +
      '// Size of each app in KB, for sorting by size\nMED.sizes = ' + list(now.sizes),
    'drugs.js': '// Written by tools/collect.js: the apps that include each drug, those that give its dose first. Do not edit by hand.\nMED.drugs = {\n' + drugs.lines.join(',\n') + '\n};\n' +
      '// What an app gives for these drugs (GIVES in tools/drug-index.js). For any other drug it only says that it includes it\nMED.gives = {\n' + drugs.more.join(',\n') + '\n};\n'
  };

  for (const k in now) for (const { 0: s } of apps) if (old[k][s] !== now[k][s]) console.log(`${s}: ${k} ${old[k][s] || 'N/A'} -> ${now[k][s] || 'N/A'}`);
  if (without.length) console.log('No medlib line, details kept as they were: ' + without.join(' '));
  if (drugs.lost.length) console.log('No drug entries found, look at GIVES in tools/drug-index.js: ' + drugs.lost.join(', '));
  const stale = Object.keys(out).filter((f) => read(f) !== out[f]);
  if (!check) {
    stale.forEach((f) => fs.writeFileSync(path.join(ROOT, f), out[f]));
    console.log(drugs.lines.length + ' drugs. In no app: ' + drugs.none.join(' '));
  }
  console.log(stale.length ? (check ? 'Out of date, run node tools/collect.js: ' : 'Written: ') + stale.join(', ') : 'Up to date');
  if (check && stale.length) process.exitCode = 1;
})().catch((e) => { console.error(e.message); process.exitCode = 1; });
