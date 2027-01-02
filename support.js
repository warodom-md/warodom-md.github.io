// Two buttons in the header of an app: Feedback opens the MED Library feedback form in a new tab, and Donate (a heart)
// opens the PromptPay QR code (the picture in assets/support-qr.jpg).
// Each app carries its own copy (put in by support-install.js), so it still works offline as one file.
// The settings are on the script tag:
//   data-app: the app's name in MED Library, filled in the form's question "Which Applications?"
//   data-at: the header button they go in front of; data-like: the header button they copy their look from
//   data-phone: on phones, the line they go at the end of, for apps with no room in the header
//   data-only="feedback": for apps that have their own donate button; the language is then read from that button
//   data-text="always": show the words on phones too; "never": only the icons, for headers with no room for words
//   data-th: the language button, for apps that do not put the language on <html>. The app is in Thai when the button
//     does not say ไทย, or, with data-on, when it says the text in data-on
//   data-word: other text for the English donate button
(function () {
  'use strict';
  var me = document.currentScript, set = me.dataset, root = document.documentElement;
  if (window.bedsideSupport || !window.MutationObserver) return;
  window.bedsideSupport = 1;
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScbY6YkArLj3KFmyzyeBIFd8iZJ_na9OmV8xD9SywNsKYbRHQ/viewform' + (set.app ? '?usp=pp_url&entry.1402707539=' + encodeURIComponent(set.app) : '');
  var donate = set.only !== 'feedback' && !!window.HTMLDialogElement;
  var QR = '__QR__';
  var T = {
    en: { form: 'Feedback', formTitle: 'Send feedback (opens a form in a new tab)', btn: set.word || 'Donate', title: 'Support this app', close: 'Close', alt: 'PromptPay QR code for donations',
      intro: 'This app is free to use. If it helps your practice, you can support its development by scanning this PromptPay QR code with your banking app.',
      scan: 'Scan with a Thai banking app (PromptPay / Thai QR Payment).', note: 'Donations are voluntary and do not change the content of the app.' },
    th: { form: 'ข้อเสนอแนะ', formTitle: 'ส่งข้อเสนอแนะ (เปิดแบบฟอร์มในแท็บใหม่)', btn: 'สนับสนุน', title: 'สนับสนุนแอปนี้', close: 'ปิด', alt: 'QR พร้อมเพย์สำหรับสนับสนุนผู้พัฒนา',
      intro: 'แอปนี้ใช้ได้ฟรี หากเป็นประโยชน์ต่อการทำงาน สามารถสนับสนุนการพัฒนาได้โดยสแกน QR พร้อมเพย์นี้ด้วยแอปธนาคาร',
      scan: 'สแกนด้วยแอปธนาคารของไทย (พร้อมเพย์ / Thai QR Payment)', note: 'การสนับสนุนเป็นความสมัครใจ และไม่มีผลต่อเนื้อหาของแอป' }
  };
  var HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';

  var ICON = donate ? '14px' : '12px'; // the donate buttons that the apps have use 12px
  var css = document.createElement('style');
  css.textContent =
    '.bd-pair{display:inline-flex;align-items:center;gap:6px;flex:none;vertical-align:middle}' +
    'p>.bd-line{margin-left:8px}' +
    '.bd-top{position:relative;display:inline-flex!important;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;white-space:nowrap;text-decoration:none;cursor:pointer}' +
    ':where(a.bd-top){color:inherit}' +
    (donate ? '' : '.bd-top::before{content:"\\200b";width:0;margin-right:-6px}') + // as tall as the donate button beside it
    '.bd-top::after{content:"";position:absolute;inset:-8px -3px}' + // a larger area to tap
    '.bd-top svg{display:block;width:' + ICON + ';height:' + ICON + ';flex:none;color:inherit!important;stroke:currentColor;fill:none}' +
    '.bd-top.bd-heart svg{color:#f43f5e!important}' +
    '.bd-top span{display:none' + (donate ? ';font-weight:700;font-size:12px;line-height:1' : '') + '}' +
    (set.text === 'always' ? '.bd-top span{display:inline}' : set.text === 'never' ? '' : '@media (min-width:1024px){.bd-top{width:auto!important;padding:0 11px!important}.bd-top span{display:inline}}') +
    '#bd-box{--bg:#fff;--bar:#f8fafc;--line:#e2e8f0;--ink:#1e293b;--soft:#475569;box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;border:1px solid var(--line);border-radius:16px;' +
    'width:min(384px,calc(100vw - 24px));max-width:none;height:fit-content;max-height:calc(100dvh - 24px);overflow:auto;background:var(--bg);color:var(--ink);font-family:inherit;text-align:center;box-shadow:0 25px 50px -12px #0006}' +
    '#bd-box.bd-dark{--bg:#151f32;--bar:#101a2b;--line:#263449;--ink:#f1f5f9;--soft:#cbd5e1}' +
    '#bd-box::backdrop{background:#0f172ab3}' +
    '#bd-box *{box-sizing:border-box}' +
    '#bd-box header{position:sticky;top:0;display:flex;align-items:center;gap:8px;margin:0;padding:8px 8px 8px 16px;border:0;border-bottom:1px solid var(--line);background:var(--bar)}' +
    '#bd-box h2{flex:1;margin:0;padding:0;border:0;font-family:inherit;font-size:16px;font-weight:800;line-height:1.4;letter-spacing:0;text-align:left;color:var(--ink)}' +
    '#bd-box svg{display:block;width:18px;height:18px;flex:none;color:#f43f5e}' +
    '#bd-box button{display:grid;place-items:center;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:none;box-shadow:none;color:var(--soft);cursor:pointer}' +
    '#bd-box button svg{color:inherit}' +
    '#bd-box button:focus-visible{outline:2px solid #6366f1;outline-offset:-4px}' +
    '#bd-box div{padding:14px 16px 16px}' +
    '#bd-box p{max-width:none;margin:0;font-size:14px;line-height:1.55;color:var(--soft)}' +
    '#bd-box p.bd-scan{font-weight:600;color:var(--ink)}' +
    '#bd-box p+p{margin-top:6px}' +
    '#bd-box img{display:block;width:auto;height:auto;max-width:100%;max-height:52vh;margin:12px auto;padding:6px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;filter:none}' + // stays white in dark mode so it scans
    '@media print{.bd-pair,#bd-box{display:none!important}}';

  var form = document.createElement('a'), btn = document.createElement('button'), pair = document.createElement('span'), box = null;
  var phone = matchMedia('(max-width:639px)');
  pair.className = 'bd-pair';
  form.href = FORM; form.target = '_blank'; form.rel = 'noopener noreferrer';
  form.setAttribute('data-feedback', '');
  form.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span></span>';
  btn.type = 'button';
  btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('data-donate-btn', '');
  btn.innerHTML = HEART + '<span></span>';
  pair.appendChild(form); if (donate) pair.appendChild(btn);

  function thai() {
    if (!donate) { var own = find(set.like); return !!own && /[ก-๙]/.test(own.title || own.getAttribute('aria-label')); }
    var b = set.th && document.querySelector(set.th);
    if (!b) return /^th/.test(root.lang);
    return set.on ? b.textContent.indexOf(set.on) >= 0 : b.textContent.indexOf('ไทย') < 0;
  }
  function dark() { // from the page itself, because the apps mark dark mode in different ways
    var c = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [];
    return c.length > 2 && c[3] !== '0' && +c[0] + +c[1] + +c[2] < 300;
  }
  function put(el, name, v) { if ((el.getAttribute(name) || '') !== v) el.setAttribute(name, v); }
  function find(q) { // not one of these two buttons, which have the same classes
    return [].find.call(document.querySelectorAll(q), function (el) { return !pair.contains(el); });
  }
  function dress(el, like, extra, text, title) {
    put(el, 'class', like.className + ' bd-top' + extra);
    put(el, 'style', like.getAttribute('style') || '');
    put(el, 'title', title); put(el, 'aria-label', title);
    if (el.lastChild.textContent !== text) el.lastChild.textContent = text;
  }
  // Changes the page only when something differs, because it runs again after every change of the page
  function place() {
    var at = find(set.at), like = find(set.like), line = set.phone && phone.matches && find(set.phone), t = T[thai() ? 'th' : 'en'];
    if (!at || !like) return;
    if (line) { if (line.lastElementChild !== pair) line.appendChild(pair); } else if (pair.nextElementSibling !== at) at.before(pair);
    put(pair, 'class', line ? 'bd-pair bd-line' : 'bd-pair');
    dress(form, like, '', t.form, t.formTitle);
    if (donate) dress(btn, like, ' bd-heart', t.btn, t.title);
  }
  function open() {
    var t = T[thai() ? 'th' : 'en'];
    if (!box) {
      box = document.createElement('dialog');
      box.id = 'bd-box'; box.setAttribute('data-donate-modal', '');
      box.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target === box || e.target.closest('button')) box.close();
      });
      box.addEventListener('keydown', function (e) { e.stopPropagation(); }); // the app's own shortcuts stay quiet
      document.body.appendChild(box);
    }
    box.className = dark() ? 'bd-dark' : '';
    box.setAttribute('aria-label', t.title);
    box.innerHTML = '<header>' + HEART + '<h2>' + t.title + '</h2><button type="button" aria-label="' + t.close + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>' +
      '<div><p>' + t.intro + '</p><img src="' + QR + '" width="480" height="604" alt="' + t.alt + '" data-donate-qr><p class="bd-scan">' + t.scan + '</p><p>' + t.note + '</p></div>';
    box.showModal();
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); open(); });

  function start() {
    document.head.appendChild(css);
    place();
    var due = 0; // at most once per frame, for apps that redraw all the time
    function soon() { if (!due) due = requestAnimationFrame(function () { due = 0; place(); }); }
    new MutationObserver(soon).observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['lang', 'class', 'title', 'aria-label'] });
    phone.addEventListener('change', soon);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
