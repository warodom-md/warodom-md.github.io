// Writes the install page, manifest and icons of each app in MED.installable (apps.js), so it can be installed by itself.
// Also writes sitemap.xml, the list of pages for Google.
// Run after changing the name, icon, colour or address of one of these apps: node tools/install-pages.js   (needs Playwright)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const root = path.join(__dirname, '..'), read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const window = {};
new Function('window', 'var MED;' + read('apps.js').replace('window.MED =', 'MED = window.MED =') + read('icons.js'))(window);
const MED = window.MED, css = read('hub.css'), esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const site = 'https://warodom-md.github.io/';
const page = (p, a) => `<!doctype html>
<!-- Written by tools/install-pages.js: change it there -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(a[2])} · MED Library</title>
<meta name="description" content="${esc(a[4].en)}. From MED Library by Mark_Antonee.">
${a[4].beta ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site}${p}">`}
<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-title" content="${esc(a[2])}">
<link rel="manifest" href="/install/${p}/manifest.webmanifest">
<link rel="icon" href="/install/${p}/icon-192.png">
<link rel="apple-touch-icon" href="/install/${p}/apple-touch-icon.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700;800&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/hub.css">
</head>
<body data-app="${p}">
<noscript>This page needs JavaScript.</noscript>
<script src="/apps.js"></script>
<script src="/icons.js"></script>
<script src="/install.js"></script>
</body>
</html>
`;
const manifest = (p, a) => JSON.stringify({
  id: '/' + p, name: a[2], short_name: a[2], description: a[4].en + '. From MED Library by Mark_Antonee.',
  // Only this address, so that other apps and the library can be installed beside it
  start_url: '/' + p, scope: '/' + p,
  display: 'standalone', background_color: '#f1f5f9', theme_color: '#ffffff', categories: ['medical', 'education'],
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2) + '\n';

// The home page and the page of each app inside the library, never the app's own file, which has no top bar. Apps marked beta join when the mark goes.
const beta = new Set(MED.groups.flatMap((g) => g[3]).filter((a) => a[4].beta).map((a) => a[0]));
const urls = [site].concat(MED.installable.filter((p) => !beta.has(p.split('/')[1])).map((p) => site + p));
fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `<url><loc>${esc(u)}</loc></url>\n`).join('') + '</urlset>\n');

(async () => {
  const browser = await chromium.launch(), tab = await browser.newPage();
  for (const p of MED.installable) {
    // The address may name an older group (at: in apps.js); the colour is that of the group the app is in now
    const [folder, slug] = p.split('/'), group = MED.groups.find((g) => g[3].some((x) => x[0] === slug)), a = group[3].find((x) => x[0] === slug);
    if (!MED.icons[slug]) throw new Error(p + ' has no icon in icons.js');
    if (MED.installable.some((q) => q !== p && q.startsWith(p))) throw new Error(p + ' is the start of another address, so the two could not be installed together');
    const dir = path.join(root, 'install', p);
    fs.mkdirSync(dir, { recursive: true });
    fs.mkdirSync(path.join(root, folder), { recursive: true });
    fs.writeFileSync(path.join(root, p + '.html'), page(p, a));
    fs.writeFileSync(path.join(dir, 'manifest.webmanifest'), manifest(p, a));
    // Same tile as on the home page. Phones cut the corners of the square ones themselves.
    for (const [file, size, round, glyph] of [['icon-192', 192, 22, 58], ['icon-512', 512, 22, 58], ['icon-maskable-512', 512, 0, 46], ['apple-touch-icon', 180, 0, 56]]) {
      await tab.setViewportSize({ width: size, height: size });
      await tab.setContent(`<style>${css}html,body{background:none}</style><div class="t-${MED.tints[group[0]]}" style="width:100vw;height:100vh;display:grid;place-items:center;border-radius:${round}%;background:var(--tb)">` +
        `<svg style="width:${glyph}%;color:var(--tt)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${MED.icons[slug]}</svg></div>`);
      await tab.screenshot({ path: path.join(dir, file + '.png'), omitBackground: true });
    }
    console.log(p);
  }
  await browser.close();
})();
