// Moves the version number of an app from its header to the bottom of the page, as on the MED Library home page, with the credit below it.
// The new pill taps the app's own (now hidden) version button, so each app keeps its own update log.
// Each app carries its own copy (put in by version-install.js), so it still works offline as one file.
// The settings are on the script tag:
//   data-from: the version number in the header; data-log: the button that opens the log, if that one does not
//   data-in: the part of the page it goes at the end of; or data-after: the part it goes right after (for React apps)
//   data-show: the place of the log in the box that opens, for an app that keeps its log at the end of another box
//   data-pad: extra room below, up to 1023 px wide, for apps with a bar at the bottom of the screen
//   data-also: anything else to hide, such as a second version number
//   data-by: the credit ("Made by …") in the header; it is shown below the version number instead, and stays in the header in print
(function () {
  'use strict';
  var me = document.currentScript, set = me.dataset, root = document.documentElement;
  if (window.bedsideVersion || !window.MutationObserver) return;
  window.bedsideVersion = 1;
  var line = document.createElement('p'), pill = document.createElement('button'), css = document.createElement('style');
  line.id = 'bv-line'; pill.type = 'button'; pill.id = 'bv-pill';
  pill.setAttribute('aria-haspopup', 'dialog');
  line.appendChild(pill);
  var by = document.createElement('span');
  by.id = 'bv-by';
  line.appendChild(by);
  css.textContent =
    [set.from, set.also].filter(Boolean).join(',') + '{display:none!important}' +
    '#bv-line{box-sizing:border-box;grid-column:1/-1;flex:none;width:auto;max-width:none;margin:0;padding:18px 12px calc(18px + env(safe-area-inset-bottom));text-align:center}' +
    (set.by ? '@media screen{' + set.by + '{display:none!important}}' : '') +
    '#bv-line:not([hidden]){display:flex;flex-direction:column;align-items:center;gap:8px}' +
    '#bv-by{color:#64748b;font-size:12px;font-weight:600;line-height:1.4}.bv-dark #bv-by{color:#94a3b8}' +
    '#bv-pill{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;width:auto;height:auto;min-height:36px;margin:0;padding:0 13px;border:1px solid #e2e8f0;border-radius:99px;' +
    'background:#fff;box-shadow:0 1px 2px #0f172a0d;color:#64748b;font-family:inherit;font-size:12px;font-weight:700;line-height:1.2;letter-spacing:0;text-transform:none;white-space:nowrap;cursor:pointer}' +
    '#bv-pill[hidden]{display:none}' +
    '#bv-pill::before{content:"";width:7px;height:7px;border-radius:50%;background:#10b981}' +
    '#bv-pill::after{content:"";position:absolute;inset:-5px}' + // a larger area to tap
    '#bv-pill:hover{background:#f8fafc}' +
    '#bv-pill:focus-visible{outline:2px solid #6366f1;outline-offset:2px}' +
    '.bv-dark #bv-pill{border-color:#263449;background:#151f32;color:#94a3b8}.bv-dark #bv-pill:hover{background:#1b2740}' +
    (set.pad ? '@media (max-width:1023px){#bv-line{margin-bottom:' + set.pad + '}}' : '') +
    '@media print{#bv-line{display:none!important}}';
  document.head.appendChild(css); // at once, so the header does not show it first

  function dark() { // from the page itself, because the apps mark dark mode in different ways
    var c = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [];
    return c.length > 2 && c[3] !== '0' && +c[0] + +c[1] + +c[2] < 300;
  }
  function find(q) { return q && document.querySelector(q); }
  function put(name, v) { if (pill.getAttribute(name) !== v) pill.setAttribute(name, v); }
  // Changes the page only when something differs, because it runs again after every change of the page
  function place() {
    var from = find(set.from), box = find(set.in), after = find(set.after), v = from && from.textContent.match(/\d+(\.\d+)+/);
    // The credit, without the version number that some apps write after the name
    var who = set.by ? [].map.call(document.querySelectorAll(set.by), function (e) { return e.textContent; }).join(' ').replace(/[\s·•]*(v\d[\d.]*)?\s*$/, '').trim() : '';
    who = who || 'Made by Warodom Phaenthong, M.D.';
    if (line.hidden) line.hidden = false;
    if (by.textContent !== who) by.textContent = who;
    if (pill.hidden !== !v) pill.hidden = !v;
    if (v) {
      if (pill.textContent !== 'v' + v[0]) pill.textContent = 'v' + v[0];
      put('title', /[ก-๙]/.test(from.title) || /^th/.test(root.lang) ? 'ประวัติการอัปเดต' : 'Update log');
    }
    if (box && box.lastElementChild !== line) box.appendChild(line);
    else if (after && after.nextElementSibling !== line) after.after(line);
    var d = dark() ? 'bv-dark' : '';
    if (line.className !== d) line.className = d;
  }
  pill.addEventListener('click', function (e) {
    e.stopPropagation(); // a tap outside closes some logs
    (find(set.log) || find(set.from)).click();
    var log = find(set.show);
    if (log) log.scrollIntoView();
  });

  function start() {
    place();
    var due = 0; // at most once per frame, for apps that redraw all the time
    function soon() { if (!due) due = requestAnimationFrame(function () { due = 0; place(); }); }
    new MutationObserver(soon).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['lang', 'class', 'title', 'data-theme'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
