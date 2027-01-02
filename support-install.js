// Puts support.js into a single-file app, or refreshes the copy that is there.
// Usage: node support-install.js <app.html or src/shell.html> [app=…] [at=…] [like=…] [phone=…] [only=feedback] [text=always|never] [th=…] [on=…] [word=…]
//   The settings are explained in support.js. A refresh keeps the settings that are not given again.
const fs = require('fs'), path = require('path');
const OPEN = '<!-- <bedside-support> -->', CLOSE = '<!-- </bedside-support> -->';
const [file, ...opts] = process.argv.slice(2);
const qr = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'assets/support-qr.jpg')).toString('base64');
let s = fs.readFileSync(file, 'utf8');
const a = s.indexOf(OPEN), b = s.indexOf(CLOSE), old = a >= 0 && b > a;
const set = {};
if (old) for (const m of s.slice(a, b).match(/<script .*>\n/)[0].matchAll(/data-(\w+)="([^"]*)"/g)) set[m[1]] = m[2];
for (const o of opts) { const i = o.indexOf('='); set[o.slice(0, i)] = o.slice(i + 1).replace(/"/g, "'"); }
if (!set.at || !set.like) { console.error('at= and like= are needed for ' + file); process.exit(1); }
const js = fs.readFileSync(path.join(__dirname, 'support.js'), 'utf8').trim().replace('__QR__', () => (set.only === 'feedback' ? '' : qr));
const attrs = Object.entries(set).map(([k, v]) => ` data-${k}="${v}"`).join('');
const block = `${OPEN}\n<script id="bedside-support"${attrs}>\n${js}\n</script>\n${CLOSE}`;
if (old) s = s.slice(0, a) + block + s.slice(b + CLOSE.length);
else {
  const m = /<!-- <\/bedside-motion> -->[ \t]*\n?/.exec(s) || /<\/title>[ \t]*\n?/i.exec(s);
  if (!m) { console.error('no <title> in ' + file); process.exit(1); }
  const at = m.index + m[0].length;
  s = s.slice(0, at) + (m[0].endsWith('\n') ? '' : '\n') + block + '\n' + s.slice(at);
}
fs.writeFileSync(file, s);
console.log('ok ' + file);
