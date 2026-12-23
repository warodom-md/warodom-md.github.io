// The page of one app at its own address (/cardio/warfarin). In a browser it shows how to install the app;
// opened from the installed icon it is the app, full screen. The pages are written by tools/install-pages.js.
(function () {
  'use strict';
  var CACHE = 'med-library-v1'; // same name as in sw.js
  var path = document.body.dataset.app, part = path.split('/'), app;
  MED.groups.forEach(function (g) { if (g[0] === part[0]) g[3].forEach(function (a) { if (a[0] === part[1]) app = a; }); });
  function recall(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var th = recall('medlib-lang') === 'th';
  var W = th ? {
    install: 'ติดตั้ง', open: 'เปิดโดยไม่ติดตั้ง', done: 'ติดตั้งแล้ว เปิดได้จากหน้าจอโฮมหรือรายการแอป',
    lead: 'ติดตั้งเฉพาะแอปนี้ มีไอคอนของตัวเองและใช้ออฟไลน์ได้',
    ios: 'แตะแชร์ แล้วเลือก<b>เพิ่มไปยังหน้าจอโฮม</b> จากนั้นเปิดจากไอคอนหนึ่งครั้งขณะต่ออินเทอร์เน็ต เพื่อบันทึกไว้ใช้ออฟไลน์',
    menu: 'หากไม่มีปุ่มติดตั้ง ให้เปิดเมนูของเบราว์เซอร์ แล้วเลือก<b>ติดตั้ง</b>หรือ<b>เพิ่มลงในหน้าจอหลัก</b> หากเปิดจาก LINE หรือ Facebook ให้เปิดหน้านี้ใน Chrome หรือ Safari ก่อน'
  } : {
    install: 'Install', open: 'Open without installing', done: 'Installed. Open it from your home screen or app list.',
    lead: 'Install only this app, with its own icon and offline use.',
    ios: 'Tap Share, then <b>Add to Home Screen</b>. Then open it from its icon once while online, to save it for offline use.',
    menu: 'No Install button? Open the browser menu and choose <b>Install</b> or <b>Add to Home screen</b>. If you came from LINE or Facebook, open this page in Chrome or Safari first.'
  };
  document.documentElement.lang = th ? 'th' : 'en';
  var theme = recall('medlib-theme'), dark = theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#151f32' : '#ffffff';

  var tint = 't-' + MED.tints[part[0]];
  var icon = '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + MED.icons[part[1]] + '</svg></span>';
  var box = document.createElement('div');
  var windowed = matchMedia('(display-mode: standalone)');

  if (windowed.matches || navigator.standalone) run(); else offer();
  save();

  function run() {
    count();
    box.id = 'splash'; box.className = tint;
    box.innerHTML = icon + '<b role="status">' + app[2] + '</b><i aria-hidden="true"></i>';
    var frame = document.createElement('iframe'), start = Date.now();
    frame.title = app[2]; frame.src = app[3]; frame.allow = 'fullscreen; clipboard-write; web-share; screen-wake-lock; vibrate; autoplay';
    function end() { box.classList.add('gone'); setTimeout(function () { box.remove(); }, 250); }
    frame.addEventListener('load', function () { setTimeout(end, Math.max(0, 800 - (Date.now() - start))); });
    box.addEventListener('click', end);
    setTimeout(end, 6000);
    document.body.className = 'solo';
    document.body.append(frame, box);
  }

  function offer() {
    var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    box.id = 'offer'; box.className = tint;
    box.innerHTML = icon + '<h1>' + app[2] + '</h1><p>' + W.lead + '</p><button class="pill main" hidden>' + W.install + '</button>' +
      '<p class="how" role="status">' + (ios ? W.ios : W.menu) + '</p><a class="pill" href="/#/' + path + '">' + W.open + '</a>';
    document.body.append(box);
    var button = box.querySelector('button'), how = box.querySelector('.how'), ask;
    addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; button.hidden = false; how.hidden = true; });
    button.addEventListener('click', function () { ask.prompt(); button.hidden = true; how.hidden = false; }); // a prompt works once; Chrome offers a new one if it is dismissed
    addEventListener('appinstalled', function () { button.hidden = true; how.hidden = false; how.textContent = W.done; });
    windowed.addEventListener('change', function (e) { if (e.matches) location.reload(); }); // on a computer the installed app takes over this tab
  }

  // Keep this page and the app for offline use
  function save() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(function () {});
    caches.open(CACHE).then(function (c) {
      ['/' + path, '/install.js', '/install/' + path + '/manifest.webmanifest', app[3].split('#')[0]].concat(app[4].also || []).forEach(function (u) {
        fetch(u, u.indexOf('http') ? { cache: 'no-cache' } : { mode: 'no-cors' }).then(function (r) { if (r.ok || r.type === 'opaque') return c.put(u, r); }).catch(function () {});
      });
    }).catch(function () {});
  }

  // Google Tag Manager, as on the home page: counts that the app was opened, nothing inside it
  function count() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    dataLayer.push({ 'gtm.blocklist': ['customScripts', 'nonGoogleScripts'] });
    gtag('js', new Date());
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5WBSD49R';
    document.head.append(s);
  }
})();
