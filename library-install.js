// Puts library.js into a single-file app, or refreshes the copy that is there.
// Usage: node library-install.js <app.html or src/shell.html> [path=cardio/warfarin]
//   path: the app's address in the library, as in MED.installable (apps.js). A refresh keeps it when it is not given again.
const fs = require('fs'), path = require('path');
const OPEN = '<!-- <bedside-library> -->', CLOSE = '<!-- </bedside-library> -->';
const [file, opt = ''] = process.argv.slice(2);
let s = fs.readFileSync(file, 'utf8');
const a = s.indexOf(OPEN), b = s.indexOf(CLOSE), old = a >= 0 && b > a;
const to = opt.replace(/^path=/, '') || (old && (s.slice(a, b).match(/data-path="([^"]*)"/) || [])[1]);
if (!to) { console.error('path= is needed for ' + file); process.exit(1); }
const js = fs.readFileSync(path.join(__dirname, 'library.js'), 'utf8').trim();
const block = `${OPEN}\n<script id="bedside-library" data-path="${to}">\n${js}\n</script>\n${CLOSE}`;
if (old) s = s.slice(0, a) + block + s.slice(b + CLOSE.length);
else {
  const m = /<\/title>[ \t]*\r?\n?/i.exec(s); // before the other shared scripts, so the page moves on before it draws
  if (!m) { console.error('no <title> in ' + file); process.exit(1); }
  const at = m.index + m[0].length;
  s = s.slice(0, at) + (m[0].endsWith('\n') ? '' : '\n') + block + '\n' + s.slice(at);
}
fs.writeFileSync(file, s);
console.log('ok ' + file);
