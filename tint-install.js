// Gives an app's title block the colour of its topic and its library icon. Screen only; print keeps the plain header.
// Usage: node tint-install.js <app.html or src/shell.html> app=<slug in apps.js>   (run again to refresh)
//   The colour comes from MED.tints (apps.js), the icon from icons.js. LAYOUT below says which element each app calls its header.
const fs = require('fs'), path = require('path'), vm = require('vm');
const OPEN = '<!-- <bedside-tint> -->', CLOSE = '<!-- </bedside-tint> -->';

// The --tt colours of hub.css
const COLOURS = { teal: '#0f766e', emerald: '#047857', rose: '#be123c', sky: '#0369a1', amber: '#b45309', yellow: '#a16207', blue: '#1d4ed8', fuchsia: '#a21caf',
  lime: '#4d7c0f', orange: '#c2410c', red: '#b91c1c', stone: '#57534e', indigo: '#4f46e5', cyan: '#0e7490', slate: '#475569', violet: '#6d28d9' };

// head: the element that holds the title, which gets the colour.
// over: buttons that sit above (or beside) the head, outside it. The head is pulled up behind them: up = how far, in px.
// wide: from this width on, the buttons are beside the title, so the head is not pulled up.
// lib: rules for inside the library, where the app's buttons are in the top bar.
const react = (over, up = 40) => ({ head: 'header.mb-3', over, up, wide: 768 });
const LAYOUT = {
  'bronchodilator': { ...react('header.mb-3~div.absolute,header.mb-3+*~div.absolute,div.absolute.top-0.right-0'), wide: 1024 }, // its long title runs under the buttons below this
  'anti-arrhythmics': react('div.absolute.top-3.right-3,div.absolute[class*="top-3"]'),
  'ht-guide': react('#ht-list-page>div.absolute.top-0'),
  'diuretics': react('#main-app-container>div.absolute.top-0'),
  'dm-guide': react('#main-app-container>div.absolute.top-0'),
  'icd-simulator': react('div.absolute.top-0.right-0'),
  'adult-dz-screening': react('div.relative>div.absolute.top-0', 36),
  'iv-fluids': react('div.absolute.top-0.right-0'),
  'tb-guide': react('div.absolute.top-0.right-0'),
  'hiv-guide': react('div.absolute.top-0.right-0'),
  'travel-med-guide': react('div.absolute.top-0.right-0'),
  'ons-guide': react('div.absolute.top-0.right-0', 32),
  'kidney-dose-helper': react('div.absolute.top-0.right-0'),
  'toxicology-guide': react('div.absolute.top-0.right-0'),
  'genes-finder': react('div.absolute.top-0.right-0'),
  'thyroid-guide': { head: 'header.mast', over: '.topctl', up: 40, wide: 768 },
  'cvs-exam': { head: 'header.app-header', over: '.top-controls', up: 46, wide: 640, narrow: 1, css: '@media (min-width:640px){.top-controls{margin-top:16px!important}header.app-header{padding-right:340px!important}.bt-lib header.app-header{padding-right:64px!important}}' },
  'warfarin': { head: '.top>.tp-id', over: '.top>.tp-pills', up: 52, pad: 4, css: '.top>.tp-pills{order:-1;flex:1 0 100%;justify-content:flex-end}', lib: '.top>.tp-pills{display:none!important}' },
  'dld-guide': { head: 'header.mb-3', css: 'header.mb-3{margin:8px 8px 12px!important;width:calc(100% - 16px)!important}' },
  'opiod-dose': { head: 'div.flex.items-start.justify-between:has(>header)' },
  'osa-guide': { head: '#app>header', css: '#app>header>.top{position:static!important;display:flex!important;justify-content:flex-end}' },
  'adult-vaccine': { head: 'header#hdr' },
  'time-of-death': { head: 'div.hdr' },
  'procedures': { head: 'header.topbar', css: 'header.topbar{margin:8px auto 0!important;width:calc(100% - 16px)!important}' },
  'rr-counter': { head: 'header.top', css: '@media (max-width:600px){header.top{flex-wrap:wrap!important;justify-content:flex-end!important}header.top>h1{order:9;flex:1 0 100%}}' },
  'blood-products': { head: 'header.app-header' },
  'cardio-helper': { head: 'div.top', embedded: 1, css: 'div.top{margin:8px 8px 0!important}' },
  'pathogen-map': { head: 'body>header', css: 'body>header{margin:8px 8px 0!important;width:calc(100% - 16px)!important}' },
  'genogram-maker': { head: '.app>header', plain: 1 },
  'rheuma-guide': { head: ':is(#home h1,div.top)', title: '#home h1,div.top h1', embedded: 1, outer: 1 },
  'ekg-simulator': { head: 'header.mast' },
  'gait-simulator': { head: 'header.mast' },
  'o2-venturi-magic-box': { head: 'header.mast' },
  'qt-drug-checker': { head: 'header.mast' },
  'blood-gas': { head: 'header.mast' },
  'kidney-toxicity-checker': { head: 'header.mast' },
  'anaphylaxis': { head: 'header.mast' },
  'sepsis': { head: 'header.mast' },
  'delirium-helper': { head: 'header.mast' },
  'bac-calculator': { head: 'header.mast' },
  'dili-timeline': { head: 'header.masthead', own: 1 }, // has its own tinted header and icon: only the colour changes
};

const [file, opt = ''] = process.argv.slice(2), slug = opt.replace(/^app=/, '');
const L = LAYOUT[slug];
if (!L) { console.error('app= must be one of: ' + Object.keys(LAYOUT).join(' ')); process.exit(1); }
const box = { window: null }; box.window = box; vm.createContext(box);
for (const f of ['apps.js', 'icons.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), box);
const MED = box.MED, group = MED.groups.find((g) => g[3].some((a) => a[0] === slug));
const colour = COLOURS[MED.tints[group[0]]], icon = MED.icons[slug];

const pre = (p, list) => list.split(',').map((s) => p + ' ' + s.trim()).join(',');
const H = L.head, T = (L.title || H + ' h1').split(','), h = (s) => s.split(',').map((x) => H + ' ' + x).join(',');
const grad = (a, b) => `linear-gradient(135deg,color-mix(in srgb,${colour} ${a}%,${b}),color-mix(in srgb,${colour} ${a - 12}%,${b}))`;
const rules = [`${H}{background:${grad(100, '#000')}!important;border:0!important;border-radius:20px!important;box-sizing:border-box}`,
  `.bv-dark ${H}{background:${grad(76, '#000')}!important}`];
if (!L.own) {
  const art = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${colour}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${icon.replace(/"/g, "'").replace(/currentColor/g, colour)}</svg>`;
  rules.push(`${H}{padding:14px!important}`, `${H} .mast-top{flex-wrap:wrap}`, `${H} h1{min-width:0;overflow-wrap:break-word}`, `${H} h1>span[class*="bg-"],${H} h1>.tag{flex:none}`);
  if (!L.plain) rules.push(
    `${T.join(',')}{display:flex!important;align-items:center;gap:10px}`,
    `${T.map((t) => t + '::before').join(',')}{content:"";flex:none;width:40px;height:40px;border-radius:12px;background:#fff url("data:image/svg+xml,${encodeURIComponent(art)}") center/26px no-repeat}`,
    `${h('h1>svg,h1>img')}{display:none}`);
}
if (L.over) rules.push(
  `${L.over}{z-index:5}`, ...(L.narrow ? [`@media (max-width:${L.wide - 1}px){${L.over}{position:relative}}`] : [`${L.over.split(',').map((s) => s + ':not(.absolute):not(.topctl)').join(',')}{position:relative}`]),
  `${H}{margin-top:-${L.up}px!important;padding-top:${L.up + (L.pad === undefined ? 14 : L.pad)}px!important}`,
  `${L.over}{margin-top:8px!important;padding-right:10px!important}`,
  ...(L.wide ? [`@media (min-width:${L.wide}px){${H}{margin-top:0!important;padding-top:14px!important}${L.over}{margin-top:12px!important;padding-right:12px!important}}`] : []),
  // inside the library the buttons are in the top bar: no room is kept for them
  `${pre('.bt-bare', H)}{margin-top:-${L.up - 12}px!important;padding-top:14px!important}`,
  ...(L.wide ? [`@media (min-width:${L.wide}px){${pre('.bt-bare', H)}{margin-top:0!important}}`] : []));
if (L.css) rules.push(L.css);
if (L.lib) rules.push(pre('.bt-lib', L.lib), `${pre('.bt-lib', H)}{margin-top:0!important}`);

// The words sit on the colour, except on buttons and badges that have their own background. Which is which differs from app to
// app and changes with the theme, so the page looks: words on the colour turn white, and words left unreadable on a button or badge are darkened.
rules.push(`${H} *{-webkit-text-fill-color:currentColor!important}`, '[data-bt="on"]{color:#fff!important}', '[data-bt="dark"]{color:#334155!important}', '[data-bt="light"]{color:#e2e8f0!important}');

// Runs in the app
function paint(head, over) {
  var dot = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), queued = 0;
  if (window.top !== window) document.documentElement.classList.add('bt-lib');
  function rgb(c) { dot.clearRect(0, 0, 1, 1); dot.fillStyle = c; dot.fillRect(0, 0, 1, 1); return dot.getImageData(0, 0, 1, 1).data; }
  function light(c) { var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  function walk(e, under) {
    if (e instanceof SVGElement && !(e instanceof SVGSVGElement)) return;
    var st = getComputedStyle(e), c = e.matches(head) ? null : rgb(st.backgroundColor), want = '';
    if (c && c[3] > 128) under = light(c);
    else if (c && st.backgroundImage.indexOf('gradient') >= 0) under = 1;
    if (under === null) want = 'on';
    else {
      var ink = light(rgb(st.color));
      if ((Math.max(ink, under) + 0.05) / (Math.min(ink, under) + 0.05) < 3) want = under > 0.35 ? 'dark' : 'light';
    }
    // a mark that is already there stays unless what is under it changed
    if (want ? e.getAttribute('data-bt') !== want : e.getAttribute('data-bt') === 'on') want ? e.setAttribute('data-bt', want) : e.removeAttribute('data-bt');
    if (!(e instanceof SVGElement)) [].forEach.call(e.children, function (k) { walk(k, under); });
  }
  function run() {
    queued = 0;
    // no room is kept above the title when none of the buttons up there is showing (inside the library they are in the top bar)
    if (over) document.documentElement.classList.toggle('bt-bare', ![].some.call(document.querySelectorAll(over), function (o) {
      return [].some.call(o.querySelectorAll('button,a'), function (b) { return b.getClientRects().length; });
    }));
    [].forEach.call(document.querySelectorAll(head), function (h) { walk(h, null); });
  }
  function later() { if (!queued) queued = setTimeout(run, 60); }
  new MutationObserver(function (list) {
    if (list.some(function (m) { return m.attributeName !== 'data-bt' && m.target !== document.documentElement; }) || list.some(function (m) { return m.attributeName === 'data-theme'; })) { later(); setTimeout(run, 450); } // again when colours have finished changing
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { setTimeout(run, 450); });
  run(); setTimeout(run, 500);
}

const block = `${OPEN}\n<style id="bedside-tint" data-app="${slug}">\n@media screen{\n${rules.join('\n')}\n}\n</style>\n` +
  `<script id="bedside-tint-paint">(${paint})(${JSON.stringify(H)}, ${JSON.stringify(L.over || '')})</script>\n${CLOSE}`;
let s = fs.readFileSync(file, 'utf8');
// Puts the block at the end of a page, so it wins over the app's own styles. Blocks that are there already are taken out first.
s = s.replace(new RegExp(OPEN + '[\\s\\S]*?' + CLOSE + '\\n?', 'g'), '');
function put(page, block, end) {
  const at = page.lastIndexOf(end);
  return at >= 0 ? page.slice(0, at) + block + '\n' + page.slice(at) : page.replace(/\n*$/, '\n') + block + '\n';
}
// CARDIO HELPER and RHEUMA Guide keep their planners as text inside the page, each shown in a frame; each of them gets the block
if (L.embedded) s = s.replace(/(<script type="text\/plain" id="src-[^"]+">)([\s\S]*?)(<\/script>)/g, (all, open, page, close) =>
  open + put(page, block.replace(/<\/script>/g, '<\\/script>'), page.includes('<\\/body>') ? '<\\/body>' : page.includes('</body>') ? '</body>' : '</html>') + close);
if (!L.embedded || L.outer) s = put(s, block, '</body>');
fs.writeFileSync(file, s);
console.log('ok ' + file);
