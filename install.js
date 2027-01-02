// The page of one app at its own address (/cardio/warfarin): the library, with its top bar, starting with that app.
// Google lists these addresses (sitemap.xml), and installed icons open them. On iPhone and iPad the Install button (hub.js)
// comes here with ?install, because Safari installs the page it is on. The pages are written by tools/install-pages.js.
(function () {
  'use strict';
  var CACHE = 'med-library-v1'; // same name as in sw.js
  var path = document.body.dataset.app, slug = path.split('/')[1], app;
  MED.groups.forEach(function (g) { g[3].forEach(function (a) { if (a[0] === slug) app = a; }); });
  var url = app[3].replace(/^(?!\/)/, '/'); // this page is one folder down, the addresses in apps.js are not
  function recall(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  save();
  if (installed || !ios || location.search !== '?install') {
    // The library's own page, shown at this address: a move to /index.html would leave the installed app, and Google would list only the home page.
    // It keeps this page's own lines for Google: title, description, address, and noindex if it has one
    var own = [].map.call(document.querySelectorAll('title,meta[name=description],link[rel=canonical],meta[name=robots]'), function (e) { return e.outerHTML; }).join('');
    fetch('/index.html').then(function (r) { return r.text(); }).then(function (html) {
      html = html.replace(/<title>.*?<\/title>\s*<meta name="description"[^>]*>/, function () { return own; });
      document.open(); document.write(html); document.close();
    });
    return;
  }

  var th = recall('medlib-lang') === 'th';
  var W = th ? {
    title: 'ติดตั้ง ', close: 'ปิด', how: 'แตะแชร์ แล้วเลือก<b>เพิ่มไปยังหน้าจอโฮม</b>',
    note: 'จากนั้นเปิดจากไอคอนหนึ่งครั้งขณะต่ออินเทอร์เน็ต เพื่อบันทึกไว้ใช้ออฟไลน์ หากเปิดจาก LINE หรือ Facebook ให้เปิดหน้านี้ใน Safari ก่อน'
  } : {
    title: 'Install ', close: 'Close', how: 'Tap Share, then <b>Add to Home Screen</b>.',
    note: 'Then open it from its icon once while online, to save it for offline use. If you came from LINE or Facebook, open this page in Safari first.'
  };
  document.documentElement.lang = th ? 'th' : 'en';
  var theme = recall('medlib-theme'), dark = theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#151f32' : '#ffffff';

  var frame = document.createElement('iframe');
  frame.title = app[2]; frame.src = url; frame.allow = 'fullscreen; clipboard-write; web-share; screen-wake-lock; vibrate; autoplay';
  document.body.className = 'solo';
  document.body.append(frame);
  how();

  // iPhone and iPad: the steps, over the app. Closing them goes back to the library.
  function how() {
    var d = document.createElement('dialog');
    d.innerHTML = '<div class="gift-head"><h2>' + W.title + app[2] + '</h2><button class="pill round" aria-label="' + W.close + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>' +
      '<div class="gift-body how"><p>' + W.how + '</p><p>' + W.note + '</p></div>';
    d.querySelector('button').addEventListener('click', function () { d.close(); });
    d.addEventListener('close', function () { location.replace('/#/' + path); });
    document.body.append(d);
    d.showModal();
  }

  // Keep this page and the app for offline use
  function save() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(function () {});
    caches.open(CACHE).then(function (c) {
      ['/index.html', '/' + path, '/install.js', '/install/' + path + '/manifest.webmanifest', url.split('#')[0]].concat(app[4].also || []).forEach(function (u) {
        fetch(u, u.indexOf('http') ? { cache: 'no-cache' } : { mode: 'no-cors' }).then(function (r) { if (r.ok || r.type === 'opaque') return c.put(u, r); }).catch(function () {});
      });
    }).catch(function () {});
  }
})();
