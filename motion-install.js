// Puts motion.js into a single-file app, or refreshes the copy that is there.
// Usage: node motion-install.js <app.html or src/shell.html> ...
const fs = require('fs'), path = require('path');
const OPEN = '<!-- <bedside-motion> -->', CLOSE = '<!-- </bedside-motion> -->';
const js = fs.readFileSync(path.join(__dirname, 'motion.js'), 'utf8').trim();
const block = OPEN + '\n<script id="bedside-motion">\n' + js + '\n</script>\n' + CLOSE;
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8');
  const a = s.indexOf(OPEN), b = s.indexOf(CLOSE);
  if (a >= 0 && b > a) s = s.slice(0, a) + block + s.slice(b + CLOSE.length);
  else {
    const m = /<\/title>[ \t]*\n?/i.exec(s); // early in the page, so it hears each tap before the app does
    if (!m) { console.error('no <title> in ' + f); process.exitCode = 1; continue; }
    const at = m.index + m[0].length;
    s = s.slice(0, at) + (m[0].endsWith('\n') ? '' : '\n') + block + '\n' + s.slice(at);
  }
  fs.writeFileSync(f, s);
  console.log('ok ' + f);
}
