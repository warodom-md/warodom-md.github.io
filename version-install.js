// Puts version.js into a single-file app, or refreshes the copy that is there.
// Usage: node version-install.js <app.html or src/shell.html> [from=…] [in=… or after=…] [log=…] [show=…] [pad=…] [also=…]
//   The settings are explained in version.js. A refresh keeps the settings that are not given again.
const fs = require('fs'), path = require('path');
const OPEN = '<!-- <bedside-version> -->', CLOSE = '<!-- </bedside-version> -->';
const [file, ...opts] = process.argv.slice(2);
let s = fs.readFileSync(file, 'utf8');
const a = s.indexOf(OPEN), b = s.indexOf(CLOSE), old = a >= 0 && b > a;
const set = {};
if (old) for (const m of s.slice(a, b).match(/<script .*>\n/)[0].matchAll(/data-(\w+)="([^"]*)"/g)) set[m[1]] = m[2];
for (const o of opts) { const i = o.indexOf('='); set[o.slice(0, i)] = o.slice(i + 1).replace(/"/g, "'"); }
if (!set.from || !(set.in || set.after)) { console.error('from= and in= or after= are needed for ' + file); process.exit(1); }
const js = fs.readFileSync(path.join(__dirname, 'version.js'), 'utf8').trim();
const attrs = Object.entries(set).map(([k, v]) => ` data-${k}="${v}"`).join('');
const block = `${OPEN}\n<script id="bedside-version"${attrs}>\n${js}\n</script>\n${CLOSE}`;
if (old) s = s.slice(0, a) + block + s.slice(b + CLOSE.length);
else {
  const m = /<!-- <\/bedside-support> -->[ \t]*\n?/.exec(s) || /<\/title>[ \t]*\n?/i.exec(s);
  if (!m) { console.error('no <title> in ' + file); process.exit(1); }
  const at = m.index + m[0].length;
  s = s.slice(0, at) + (m[0].endsWith('\n') ? '' : '\n') + block + '\n' + s.slice(at);
}
fs.writeFileSync(file, s);
console.log('ok ' + file);
