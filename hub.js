(function () {
  'use strict';
  var CACHE = 'med-library-v1'; // same name as in sw.js
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var page = $('page'), tree = $('tree'), body = document.body;

  var root = false, note = null, saving = false, installer = null;
  function recall(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function keep(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // ---- Words ----
  var WORDS = {
    en: {
      ask: 'Allow visit counting?', askText: 'Google Analytics uses cookies to show which apps are used. It does not record what you type.', yes: 'Allow', no: 'No thanks', tallyOn: 'Visit counting is on', tallyOff: 'Visit counting is off', turnOn: 'Turn on', turnOff: 'Turn off',
      other: 'ไทย', otherHint: 'เปลี่ยนเป็นภาษาไทย', home: 'Home', search: 'Search apps, drugs, poisons', has: 'Includes <b>{0}</b>', menu: 'Menu', all: 'All', swap: 'Switch app', noSwap: 'Apps you star or open are listed here.',
      dark: 'Dark mode', light: 'Light mode', lead: 'Bedside medical apps in one place.', care: 'Decision support for healthcare professionals',
      share: 'Copy the link to {0}', copied: 'Link copied', byHand: 'Copy this link and send it.', privacy: 'Privacy', dated: 'Last updated {0}', log: 'Update log', checked: 'Sources checked: {0}', fresh: 'Updated', newer: 'New version ready', renew: 'Update', more: 'More', form: 'Feedback', formTitle: 'Send feedback (opens a form in a new tab)', send: 'Share', get: 'Install', soloMenu: 'Open the browser menu and choose <b>Install</b> or <b>Add to Home screen</b>.', soloChat: 'Already installed? Open it from its icon. If you came from LINE or Facebook, open this page in Chrome first.', install: 'Install app', save: 'Save for offline (25 MB)', none: 'No app matches.', clear: 'Show all apps', showing: '<b>{0}</b> of <b>{1}</b> apps',
      gives_kidney: 'Kidney dose: <b>{0}</b>', gives_dose: 'Dose and use: <b>{0}</b>', gives_opioid: 'Opioid dose conversion: <b>{0}</b>', gives_inr: 'Dose by INR: <b>{0}</b>', gives_warfarin: 'Warfarin interaction: <b>{0}</b>', gives_infection: 'Infection treatment: <b>{0}</b>', gives_poison: 'Poisoning pages: <b>{0}</b>', gives_gene: 'Gene and drug response: <b>{0}</b>', gives_liver: 'Liver injury check: <b>{0}</b>', gives_aki: 'Kidney injury check: <b>{0}</b>', gives_qt: 'QT risk check: <b>{0}</b>', // under an app in a drug search (MED.gives)
      soon: 'In construction', noApps: 'Pending apps', pending: 'Pending', fav: 'Favourites', list: 'List', grid: 'Icons', sort: 'Sort apps', filter: 'Filter', show: 'Show', live: 'Current', making: '<b>{0}</b> in construction', unfilter: 'Clear filter', kind: 'Kind of app', guide: 'Guides', tool: 'Calculators and tools', sim: 'Simulators', medicine: 'Internal Medicine', acute: 'Acute care', special: 'Other specialties', wipeAll: 'Clear', see: 'Show {0} apps', seeOne: 'Show 1 app', seeNone: 'Show', topic: 'By topic', most: 'Most apps', tries: 'Try', past: 'Recent searches', forget: 'Clear recent searches', apps: '{0} apps', one: '1 app', az: 'Name A–Z', big: 'Largest first', small: 'Smallest first', wipe: 'Clear search', similar: 'No exact match for <b>{0}</b>. Closest:', recent: 'Recent', pin: 'Add {0} to favourites', open: 'Show {0} apps',
      ios: 'To install on iPhone or iPad: tap Share, then Add to Home Screen.', saving: 'Saving {0} of {1}…',
      saved: 'All apps are saved and open without internet. Pathogen Map pictures are saved as you view them.',
      partly: 'Not fully saved: {0}. Try again when the connection is better.', cannot: 'This browser could not save the apps.',
      donate: 'Donate', gift: 'Support MED Library', close: 'Close', qr: 'PromptPay QR code for donations',
      intro: 'These apps are free to use. If they help your practice, you can support their development by scanning this PromptPay QR code with your banking app.',
      scan: 'Scan with a Thai banking app (PromptPay / Thai QR Payment).', free: 'Donations are voluntary and do not change the content of the apps.'
    },
    th: {
      ask: 'อนุญาตให้นับการเข้าชมหรือไม่', askText: 'Google Analytics ใช้คุกกี้เพื่อดูว่ามีการใช้แอปใดบ้าง โดยไม่บันทึกสิ่งที่คุณพิมพ์', yes: 'อนุญาต', no: 'ไม่อนุญาต', tallyOn: 'เปิดการนับการเข้าชมอยู่', tallyOff: 'ปิดการนับการเข้าชมอยู่', turnOn: 'เปิด', turnOff: 'ปิด',
      other: 'EN', otherHint: 'Switch to English', home: 'หน้าแรก', search: 'ค้นหาแอป ยา หรือสารพิษ', has: 'มี <b>{0}</b>', menu: 'เมนู', all: 'ทั้งหมด', swap: 'สลับแอป', noSwap: 'แอปที่ติดดาวหรือเพิ่งเปิดจะแสดงที่นี่',
      dark: 'โหมดมืด', light: 'โหมดสว่าง', lead: 'รวมแอปทางการแพทย์สำหรับใช้ข้างเตียง', care: 'เครื่องมือช่วยตัดสินใจสำหรับบุคลากรทางการแพทย์',
      share: 'คัดลอกลิงก์ {0}', copied: 'คัดลอกลิงก์แล้ว', byHand: 'คัดลอกลิงก์นี้เพื่อส่งต่อ', privacy: 'ความเป็นส่วนตัว', dated: 'ปรับปรุงล่าสุด {0}', log: 'ประวัติการอัปเดต', checked: 'ตรวจสอบแหล่งอ้างอิงล่าสุด: {0}', fresh: 'เพิ่งอัปเดต', newer: 'มีเวอร์ชันใหม่', renew: 'อัปเดต', more: 'เพิ่มเติม', form: 'ข้อเสนอแนะ', formTitle: 'ส่งข้อเสนอแนะ (เปิดแบบฟอร์มในแท็บใหม่)', send: 'แชร์', get: 'ติดตั้ง', soloHint: 'ติดตั้งเฉพาะแอปนี้', soloMenu: 'เปิดเมนูของเบราว์เซอร์ แล้วเลือก<b>ติดตั้ง</b>หรือ<b>เพิ่มลงในหน้าจอหลัก</b>', soloChat: 'หากติดตั้งแล้ว ให้เปิดจากไอคอน หากเปิดจาก LINE หรือ Facebook ให้เปิดหน้านี้ใน Chrome ก่อน', install: 'ติดตั้งแอป', save: 'บันทึกไว้ใช้ออฟไลน์ (25 MB)', none: 'ไม่พบแอปที่ค้นหา', clear: 'แสดงแอปทั้งหมด', showing: 'แสดง <b>{0}</b> จาก <b>{1}</b> แอป',
      gives_kidney: 'ขนาดยาตามไต: <b>{0}</b>', gives_dose: 'ขนาดและวิธีใช้ยา: <b>{0}</b>', gives_opioid: 'แปลงขนาดยา opioid: <b>{0}</b>', gives_inr: 'ปรับขนาดตามค่า INR: <b>{0}</b>', gives_warfarin: 'อันตรกิริยากับ warfarin: <b>{0}</b>', gives_infection: 'รักษาการติดเชื้อ: <b>{0}</b>', gives_poison: 'หน้าภาวะพิษ: <b>{0}</b>', gives_gene: 'ยีนที่มีผลต่อยา: <b>{0}</b>', gives_liver: 'ตรวจพิษต่อตับ: <b>{0}</b>', gives_aki: 'ตรวจพิษต่อไต: <b>{0}</b>', gives_qt: 'ตรวจความเสี่ยง QT: <b>{0}</b>', // under an app in a drug search (MED.gives)
      soon: 'กำลังพัฒนา', noApps: 'รอเพิ่มแอป', pending: 'รอเพิ่ม', fav: 'รายการโปรด', list: 'รายการ', grid: 'ไอคอน', sort: 'เรียงลำดับแอป', filter: 'ตัวกรอง', show: 'แสดง', live: 'ใช้งานได้แล้ว', making: 'กำลังพัฒนา <b>{0}</b> แอป', unfilter: 'ล้างตัวกรอง', kind: 'ประเภทแอป', guide: 'คู่มือ', tool: 'เครื่องคำนวณและเครื่องมือ', sim: 'แบบจำลอง', medicine: 'อายุรศาสตร์', acute: 'ภาวะฉุกเฉินและวิกฤต', special: 'สาขาอื่น', wipeAll: 'ล้าง', see: 'แสดง {0} แอป', seeOne: 'แสดง 1 แอป', seeNone: 'แสดง', topic: 'ตามหมวด', most: 'แอปมากสุดก่อน', tries: 'ลองค้นหา', past: 'ค้นหาล่าสุด', forget: 'ล้างประวัติการค้นหา', apps: '{0} แอป', one: '1 แอป', az: 'ชื่อ A–Z', big: 'ใหญ่สุดก่อน', small: 'เล็กสุดก่อน', wipe: 'ล้างคำค้นหา', similar: 'ไม่พบ <b>{0}</b> ตรงตัว รายการที่ใกล้เคียง:', recent: 'เปิดล่าสุด', pin: 'เพิ่ม {0} ในรายการโปรด', open: 'แสดงแอปในหมวด {0}',
      ios: 'ติดตั้งบน iPhone หรือ iPad: แตะแชร์ แล้วเลือกเพิ่มไปยังหน้าจอโฮม', saving: 'กำลังบันทึก {0} จาก {1}…',
      saved: 'บันทึกครบทุกแอปแล้ว เปิดใช้ได้โดยไม่ต้องต่ออินเทอร์เน็ต ภาพใน Pathogen Map จะบันทึกเมื่อเปิดดู',
      partly: 'ยังบันทึกไม่ครบ: {0} ลองใหม่เมื่อสัญญาณดีขึ้น', cannot: 'เบราว์เซอร์นี้บันทึกแอปไม่ได้',
      donate: 'สนับสนุน', gift: 'สนับสนุน MED Library', close: 'ปิด', qr: 'QR พร้อมเพย์สำหรับสนับสนุนผู้พัฒนา',
      intro: 'แอปเหล่านี้ใช้ได้ฟรี หากเป็นประโยชน์ต่อการทำงาน สามารถสนับสนุนการพัฒนาได้โดยสแกน QR พร้อมเพย์นี้ด้วยแอปธนาคาร',
      scan: 'สแกนด้วยแอปธนาคารของไทย (พร้อมเพย์ / Thai QR Payment)', free: 'การสนับสนุนเป็นความสมัครใจ และไม่มีผลต่อเนื้อหาของแอป'
    }
  };
  var lang = recall('medlib-lang') === 'th' ? 'th' : 'en';
  function w(k) { var a = arguments; return WORDS[lang][k].replace(/\{(\d)\}/g, function (_, i) { return a[+i + 1]; }); }

  // ---- Visit counting: Google Analytics, only after a yes ----
  // The answer to the bar (#ask) is kept on this device and can be changed on the Privacy page. Until a yes nothing is loaded from Tag Manager
  var tally = recall('medlib-count'), loaded = false;
  function counting() { return tally === 'yes' && !!window.gtag; }
  // Each view, star and install says whether it is from the installed app or the browser: "Content group" in the Pages report, with
  // nothing to set up there. Google takes it only with the event itself: put in a gtag('set'), it is dropped
  function via() { return standalone() ? 'Installed app' : 'Browser'; }
  function viewed() { gtag('event', 'page_view', { content_group: via() }); }
  function load() { // called after show() has named the page: a link straight to an app then counts once, as that app
    if (!counting() || loaded) return;
    loaded = true;
    gtag('set', { send_page_view: false }); // Google's own first view carries no label, so viewed() sends it
    gtag('js', new Date());
    viewed();
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5WBSD49R';
    document.head.appendChild(s);
  }
  function answer(v) {
    tally = v; keep('medlib-count', v); asking();
    if (v === 'yes') { load(); return; }
    window['ga-disable-G-CQC2E2FCGH'] = true;
    document.cookie.split('; ').forEach(function (c) {
      var name = c.split('=')[0];
      if (/^_ga/.test(name)) ['', '; domain=' + location.hostname].forEach(function (d) { document.cookie = name + '=; path=/; max-age=0' + d; });
    });
  }
  function asking() { // the open app and the end of the page stay clear of the bar
    $('ask').hidden = tally === 'yes' || tally === 'no';
    document.documentElement.style.setProperty('--ask', $('ask').offsetHeight + 'px');
  }
  $('ask-yes').addEventListener('click', function () { answer('yes'); if ($('tally')) show(); });
  $('ask-no').addEventListener('click', function () { answer('no'); if ($('tally')) show(); });
  if (window.ResizeObserver) new ResizeObserver(asking).observe($('ask')); // its height changes with the screen, language and fonts

  // ---- Site map ----
  var ICONS = MED.icons || {};
  function toApp(group) {
    return function (a) { var o = a[4] || {}; return { path: (group ? (o.at || group) + '/' : '') + a[0], group: group, tint: MED.tints[group], icon: ICONS[a[0]] ? svg(ICONS[a[0]], 22) : a[1], name: a[2], url: a[3].replace(/^(?!\/)/, '/'), opt: o }; };
  }
  var top = MED.top.map(toApp(''));
  var groups = MED.groups.map(function (g) { return { path: g[0], tint: MED.tints[g[0]], icon: g[1], name: g[2], apps: g[3].map(toApp(g[0])), building: (MED.building[g[0]] || []).map(function (b) { return { path: g[0] + '/' + b[0], tint: MED.tints[g[0]], icon: svg(ICONS[b[0]], 22), name: b[1], opt: {}, wip: true }; }) }; });
  var apps = top.concat.apply(top, groups.map(function (g) { return g.apps; }));
  var find = function (list, path) { return list.filter(function (x) { return x.path === path; })[0]; };
  // An app by its page address, or by the last part of it if the app has moved to another group
  function locate(p) { var slug = String(p).split('/').pop(); return find(apps, p) || apps.filter(function (a) { return a.path.split('/').pop() === slug; })[0]; }
  var link = function (x) { return '<a href="#/' + x.path + '"><span aria-hidden="true">' + x.icon + '</span>' + esc(x.name) + '</a>'; };
  function svg(d, n) { return '<svg width="' + (n || 18) + '" height="' + (n || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var LENS = svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    FUNNEL = svg('<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>', 16), GRID = svg('<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>', 16), ROWS = svg('<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>', 16), CROSS = svg('<path d="M18 6L6 18M6 6l12 12"/>'),
    STAR = svg('<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>', 20), PLAY = svg('<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>', 20), LIST = svg('<path d="M21 5H3"/><path d="M10 12H3"/><path d="M10 19H3"/><path d="M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"/>', 20),
    SUN = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    MOON = svg('<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>');

  // ---- Favourites and recent apps: kept on this device, as page addresses ----
  function listOf(k) {
    var l; try { l = JSON.parse(recall(k)); } catch (e) {}
    return (Array.isArray(l) ? l : []).map(locate).filter(Boolean);
  }
  function keepList(k, list) { keep(k, JSON.stringify(list.map(function (a) { return a.path; }))); }
  function without(list, a) { return list.filter(function (x) { return x !== a; }); }
  function opened(a) { keepList('medlib-recent', [a].concat(without(listOf('medlib-recent'), a)).slice(0, 12)); }
  function quick(open) { // open: the app on the screen, which the list under its name leaves out
    var fav = listOf('medlib-fav'), recent = listOf('medlib-recent').filter(function (a) { return fav.indexOf(a) < 0 && a !== open; }).slice(0, 4);
    return [['fav', without(fav, open)], ['recent', recent]].map(function (x) {
      return x[1].length ? '<section><h2>' + w(x[0]) + '</h2><ul class="tiles">' + x[1].map(function (a) {
        return '<li><a class="tile t-' + a.tint + '" href="#/' + a.path + '"><span class="ico" aria-hidden="true">' + a.icon + '</span>' + esc(a.opt.home || a.name) + '</a></li>';
      }).join('') + '</ul></section>' : '';
    }).join('');
  }

  // ---- Menu ----
  var chevron = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 6l5 5 5-5" stroke="currentColor" stroke-width="2"/></svg>';
  tree.innerHTML = '<li><div class="row"><a id="homelink" href="#/"></a></div></li>' +
    top.map(function (a) { return '<li data-app><div class="row">' + link(a) + '</div></li>'; }).join('') +
    Object.keys(MED.filters).map(function (s) { return '<li class="part" data-part="' + s + '"></li>' + MED.filters[s].map(function (p) { return branch(find(groups, p)); }).join(''); }).join('') +
    groups.filter(function (g) { return !Object.keys(MED.filters).some(function (s) { return MED.filters[s].indexOf(g.path) >= 0; }); }).map(branch).join('') +
    '<li class="last"><div class="row"><a id="privacylink" href="#/privacy"></a></div></li>';
  function branch(g) {
    return '<li class="t-' + g.tint + '" data-group="' + g.path + '"><div class="row' + (g.apps.length ? '' : ' soon') + '">' + (g.apps.length ? link(g) : link(g).replace('</a>', '<small></small></a>')) +
      (g.apps.length ? '<button aria-expanded="false">' + chevron + '</button>' : '') + '</div>' +
      (g.apps.length ? '<ul hidden>' + g.apps.map(function (a) { return '<li data-app><div class="row">' + link(a) + '</div></li>'; }).join('') + '</ul>' : '') + '</li>';
  }
  function expand(li, on) {
    var b = li.querySelector('button'), ul = li.querySelector('ul');
    if (b) { b.setAttribute('aria-expanded', on); ul.hidden = !on; }
  }
  tree.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) expand(b.closest('li'), b.getAttribute('aria-expanded') !== 'true');
    else if (e.target.closest('a')) drawer(false);
  });
  function drawer(open) {
    body.classList.toggle('open', open);
    $('shade').hidden = !open;
    $('menu').setAttribute('aria-expanded', open);
  }
  $('menu').addEventListener('click', function () { drawer(true); $('side').querySelector('.brand').focus(); });
  $('side').querySelector('.brand').addEventListener('click', function () { drawer(false); });
  $('shade').addEventListener('click', function () { drawer(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && body.classList.contains('open')) { drawer(false); $('menu').focus(); } });

  // ---- Search: filters the menu by app or group name ----
  $('find').addEventListener('input', function () {
    var q = this.value.trim().toLowerCase(), any = false;
    var drug = drugged(q);
    [].forEach.call(tree.querySelectorAll('[data-app] a'), function (l) { // an app found by a drug opens at it, as on the home page
      var a = find(apps, l.getAttribute('href').slice(2).split('?')[0]), d = drug[a.path];
      l.setAttribute('href', rank(a, q) < 4 ? '#/' + a.path : goal(a, d && d[1], q.length > 2 && q));
    });
    var hit = function (el) {
      var to = el.hasAttribute('data-app') && el.querySelector('a').getAttribute('href').slice(2).split('?')[0], app = to && MED.words[to.split('/').pop()];
      return !!drug[to] || (el.textContent + ' ' + (app || '')).toLowerCase().indexOf(q) >= 0;
    };
    [].forEach.call(tree.children, function (li) {
      if (li.dataset.part) return;
      var on = !q;
      if (q && li.dataset.group) {
        var whole = hit(li.querySelector('.row'));
        [].forEach.call(li.querySelectorAll('[data-app]'), function (a) { a.hidden = !(whole || hit(a)); if (!a.hidden) on = true; });
        on = on || whole;
        expand(li, on);
      } else if (q) on = hit(li);
      else { [].forEach.call(li.querySelectorAll('[data-app]'), function (a) { a.hidden = false; }); }
      li.hidden = !on;
      any = any || on;
    });
    [].forEach.call(tree.querySelectorAll('.part'), function (h) { // a heading shows while a topic under it does
      h.hidden = !MED.filters[h.dataset.part].some(function (p) { return !tree.querySelector('[data-group="' + p + '"]').hidden; });
    });
    $('none').hidden = any;
    if (!q) mark();
  });

  // ---- Pages ----
  var query = '', only = null, kind = null, live = true, wip = false; // home page filters; kept while you visit an app
  var SORTS = ['topic', 'most', 'az', 'big', 'small'];
  function sorting() { var s = recall('medlib-sort'); return SORTS.indexOf(s) > 0 ? s : 'topic'; }
  function size(a) { return MED.sizes[a.path.split('/').pop()] || 0; }
  function fresh(a) { return Date.now() - new Date(MED.updated[a.path.split('/').pop()] || 0) < 7 * 864e5; } // its content changed in the last 7 days
  function sorted(list, by) {
    return list.slice().sort(function (a, b) {
      var names = (a.opt.home || a.name).localeCompare(b.opt.home || b.name, 'en', { sensitivity: 'base' });
      if (by !== 'az' && a.wip !== b.wip) return a.wip ? 1 : -1; // no size yet
      return by === 'az' ? names : (by === 'big' ? size(b) - size(a) : size(a) - size(b)) || names;
    });
  }
  // The address of an app in a search result. An app that can open at a drug (MED.finds) gets the drug's name, or, where the
  // search found the app by other words, what was typed; the app leaves out words it has no drug for
  function goal(a, drug, typed) {
    var text = MED.finds.indexOf(slugOf(a)) >= 0 && (drug || typed);
    return '#/' + a.path + (text ? '?find=' + encodeURIComponent(text) : '');
  }
  function row(a, bySize, drug, typed) {
    if (a.wip) return making(a);
    return '<li><a class="app t-' + a.tint + '" href="' + goal(a, drug, typed) + '"><span class="ico' + (fresh(a) ? ' new" title="' + w('fresh') : '') + '" aria-hidden="true">' + a.icon + '</span><span class="txt"><strong>' + esc(a.opt.home || a.name) + '</strong>' +
      (a.opt.beta ? '<span class="tag">BETA</span>' : '') + (fresh(a) ? '<span class="sr"> ' + w('fresh') + '</span>' : '') + (bySize && size(a) ? '<span class="mb">' + (size(a) >= 1000 ? (size(a) / 1000).toFixed(1).replace('.0', '') + ' MB' : size(a) + ' KB') + '</span>' : '') + '<small' + (drug ? ' class="whole"' : '') + '>' + (drug ? given(a, drug) : esc(a.opt[lang] || '')) + '</small></span></a><button class="star t-' + a.tint + '" data-p="' + a.path + '" aria-pressed="' + (listOf('medlib-fav').indexOf(a) >= 0) + '" aria-label="' + esc(w('pin', a.name)) + '">' + STAR + '</button></li>';
  }
  function given(a, drug) { // what the app has for this drug: its kidney dose, its liver injury...
    var kinds = (MED.gives || {})[slugOf(a)] || {};
    return w(Object.keys(kinds).filter(function (k) { return (' ' + kinds[k] + ' ').indexOf(' ' + drug + ' ') >= 0; }).map(function (k) { return 'gives_' + k; })[0] || 'has', drug);
  }
  function making(b) { // the row of an app being made: not a link
    return '<li><div class="app wip t-' + b.tint + '"><span class="ico" aria-hidden="true">' + b.icon + '</span><span class="txt"><strong>' + esc(b.name) + '</strong><small>' + w('soon') + '</small></span></div></li>';
  }
  // A topic's heading closes and opens its list, and this device remembers the closed ones. With a filter on, everything found stays in view
  function shut() { return (recall('medlib-shut') || '').split(' ').filter(Boolean); }
  function folds(g) { return !!g.path && !g.pending && only === null && !kind; }
  function folder(g, count) {
    return '<button class="fold" data-g="' + g.path + '" aria-expanded="' + (shut().indexOf(g.path) < 0) + '"><span class="name"><span aria-hidden="true">' + g.icon + '</span>' + esc(g.name) + '</span><span class="mb' + (count ? ' on' : '') + '">' + w(g.apps.length === 1 ? 'one' : 'apps', g.apps.length) + '</span>' + chevron + '</button>';
  }
  function card(g, list, bySize, count, found) {
    return '<section class="card t-' + g.tint + (g.pending ? ' none' : '') + (folds(g) && shut().indexOf(g.path) >= 0 ? ' shut' : '') + '">' + (g.name ? '<h2>' + (folds(g) ? folder(g, count) : link(g)) + (folds(g) ? '' : g.pending ? '<span class="mb">' + w('noApps') + '</span>' : count ? '<span class="mb">' + w(g.apps.length === 1 ? 'one' : 'apps', g.apps.length) + '</span>' : '') + '</h2>' : '') + '<ul>' + list.map(function (a) { return row(a, bySize, found && found.has[a.path], found && found.typed[a.path]); }).join('') + '</ul></section>';
  }
  // ---- Search: best match first; if nothing matches, the closest spelling ----
  function slugOf(a) { return a.path.split('/').pop(); }
  function hay(a) { return [find(groups, a.group) ? find(groups, a.group).name : '', a.name, a.opt.home, a.opt.en, a.opt.th, MED.words[slugOf(a)]].join(' ').toLowerCase(); }
  function rank(a, q) { // lower is better
    var name = a.name.toLowerCase();
    return name === q ? 0 : name.indexOf(q) === 0 ? 1 : (' ' + name).indexOf(' ' + q) >= 0 ? 2 : name.indexOf(q) >= 0 ? 3 : 4;
  }
  // Drug names (drugs.js): { app address: [its place in the drug's list, the drug's name] } for drugs that start with these letters
  // and poisons (MED.poisons), which the Toxicology Guide has
  function drugged(q, close) {
    var out = {};
    if (q.length < 3 || !MED.drugs) return out;
    Object.keys(MED.drugs).concat(MED.poisons).forEach(function (d) {
      if (close ? slips(q, d) > (q.length < 8 ? 1 : 2) : d.indexOf(q)) return;
      (MED.drugs[d] || 'toxicology-guide').split(' ').forEach(function (s, i) { var p = locate(s).path; if (!out[p] || i < out[p][0]) out[p] = [i, d]; });
    });
    return out;
  }
  function slips(a, b) { // letters added, missing, wrong or swapped between two words
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) {
      d[i] = [i];
      for (j = 1; j <= b.length; j++) {
        d[i][j] = !i ? j : Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  function near(a, words) {
    var have = hay(a).split(/[^a-z0-9]+/), name = a.name.toLowerCase().split(/[^a-z0-9]+/), sum = 0;
    return words.every(function (x) {
      if (x.length < 4) return have.indexOf(x) >= 0;
      var best = Math.min.apply(null, have.map(function (y) { return y.length < 4 ? 9 : slips(x, y); }));
      sum += best + (name.some(function (y) { return y.length > 3 && slips(x, y) === best; }) ? 0 : 0.5); // names before descriptions
      return best <= (x.length < 8 ? 1 : 2);
    }) ? sum : -1;
  }
  function search(q, list) {
    var words = q.split(/\s+/), score = {}, drug = drugged(q), has = {}, typed = {};
    function pick(a) { if (drug[a.path]) has[a.path] = drug[a.path][1]; return !!drug[a.path]; }
    var out = list.filter(function (a) {
      var t = hay(a), d = pick(a);
      score[a.path] = Math.min(rank(a, q), d ? (q.length < 4 ? 4.5 : 3.5) + drug[a.path][0] / 100 : 9);
      if (score[a.path] < 3.5) delete has[a.path]; // the app is named after it
      else if (q.length > 2) typed[a.path] = q;
      return d || t.indexOf(q) >= 0 || words.every(function (x) { return t.indexOf(x) >= 0; });
    });
    var close = !out.length && /^[a-z0-9\s-]+$/.test(q);
    if (close) { // a misspelt drug, or else a misspelt app
      if (q.length > 4) drug = drugged(q, true);
      out = list.filter(function (a) { if (pick(a)) score[a.path] = drug[a.path][0] / 100; return has[a.path]; });
      if (!out.length) out = list.filter(function (a) { score[a.path] = near(a, words); return score[a.path] >= 0; });
    }
    var order = out.slice();
    out.sort(function (a, b) { return score[a.path] - score[b.path] || order.indexOf(a) - order.indexOf(b); });
    return { list: out, close: close && out.length > 0, has: has, typed: typed };
  }
  function kindOf(a) { var s = slugOf(a); return MED.kinds.tool.indexOf(s) >= 0 ? 'tool' : MED.kinds.sim.indexOf(s) >= 0 ? 'sim' : 'guide'; }
  function isKind(a, k) { k = typeof k === 'string' ? k : kind; return !k || kindOf(a) === k; }
  function chip(cls, data, text) { return '<button class="chip ' + cls + '" ' + data + '>' + text + ' <small></small></button>'; }
  function part(name, chips) { return '<h3>' + w(name) + '</h3><div class="chips" role="group" aria-label="' + w(name) + '">' + chips.join('') + '</div>'; }
  function pending(g) { return !!g.path && !find(groups, g.path).apps.length; } // a topic with no published app yet
  function seen(g) { return (live ? g.apps : []).concat(wip ? g.building || [] : []); }
  function results() {
    var q = query.trim().toLowerCase(), shown = [{ path: '', tint: MED.tints[''], apps: top }].concat(MED.homeOrder.map(function (p) { return find(groups, p); }))
      .map(function (g) { return { path: g.path, name: g.name, icon: g.icon, tint: g.tint, apps: seen(g).filter(isKind), pending: pending(g) }; })
      .filter(function (g) { return (g.apps.length || g.pending && wip && !kind) && (only === null || only === g.path); });
    var all = [].concat.apply([], shown.map(function (g) { return g.apps; })), found = q ? search(q, all) : { list: all };
    $('count').innerHTML = found.close ? w('similar', esc(query.trim())) : [live && w('showing', found.list.filter(function (a) { return !a.wip; }).length, apps.length), wip && w('making', found.list.filter(function (a) { return a.wip; }).length), found.list.some(fresh) && '<span class="new">' + w('fresh') + '</span>'].filter(Boolean).join(' · '); // the last one says what the dot means
    var by = q ? '' : all.length ? sorting() : 'topic'; // a search keeps its best match first
    $('sort').hidden = !!q;
    $('cards').classList.toggle('flat', by !== 'topic' && by !== 'most');
    $('cards').classList.toggle('heads', by === 'most');
    if (by === 'most') shown.sort(function (a, b) { return b.apps.length - a.apps.length; });
    $('cards').innerHTML = by === 'topic' || by === 'most' ? shown.map(function (g) { return card(g, g.apps, false, by === 'most'); }).join('') : by ? card({ tint: 'teal' }, sorted(all, by), by !== 'az') : found.list.length ? card({ tint: 'teal' }, found.list, false, false, found) : '';
    $('quick').innerHTML = q || only !== null || kind || !live ? '' : quick();
    $('empty').hidden = found.list.length > 0 || !q && shown.length > 0;
    $('qx').hidden = !query; $('lens').hidden = !!query;
    var g = only !== null && find(groups, only);
    var name = [g && g.name, kind && w(kind), wip && (live ? '+ ' : '') + w('soon')].filter(Boolean).join(' · ');
    $('filter').className = 'pill' + (name ? ' on t-' + (g ? g.tint : 'indigo') : '');
    $('filter').innerHTML = name ? (g ? g.icon + ' ' : '') + esc(name) : FUNNEL + w('filter');
    $('filter').setAttribute('aria-label', w('filter') + (name ? ': ' + name : ''));
    $('unfilter').hidden = $('reset').disabled = !name;
    $('see').textContent = !found.list.length ? w('seeNone') : found.list.length === 1 ? w('seeOne') : w('see', found.list.length);
    [].forEach.call($('topics').querySelectorAll('.chip'), function (c) { // each number counts what the other part of the filter leaves
      var k = c.dataset.k, s = c.dataset.s, t = find(groups, c.dataset.g), on = s ? (s === 'live' ? live : wip) : k ? k === kind : c.dataset.g === only;
      var from = g ? [g] : groups, all = function (x) { return [].concat.apply([], from.map(x)); };
      var n = (s ? all(function (x) { return s === 'live' ? x.apps : x.building; }).filter(isKind) : k ? all(seen).filter(function (a) { return isKind(a, k); }) : seen(t).filter(isKind)).length;
      c.setAttribute('aria-pressed', on);
      c.disabled = !n && !on && !s && !(t && pending(t) && wip && !kind);
      c.lastChild.textContent = n;
    });
    if (!$('topics').hidden) fit();
  }
  function view() { // list or icon grid
    var grid = recall('medlib-view') === 'grid', t = w(grid ? 'list' : 'grid');
    $('cards').classList.toggle('grid', grid);
    $('view').innerHTML = (grid ? ROWS : GRID) + '<span>' + t + '</span>'; $('view').setAttribute('aria-label', t);
  }
  function video(id, title, cover) { // cover: for a playlist, the video whose picture stands for it
    var list = id.indexOf('PL') === 0, pic = list ? cover : id;
    return '<a class="video" target="_blank" rel="noopener" href="https://www.youtube.com/' + (list ? 'playlist?list=' : 'watch?v=') + id + '"><span class="thumb">' + (list ? LIST : PLAY) +
      (pic ? '<img src="https://i.ytimg.com/vi/' + pic + '/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">' : '') + (list && pic ? '<i>' + LIST + '</i>' : '') + '</span><span>' + esc(title) + '</span></a>'; // the icon shows when there is no picture
  }
  function channel(handle, name, picture, videos) { // the channel's picture on the left, its links on the right
    return '<section class="channel"><a class="face" target="_blank" rel="noopener" href="https://www.youtube.com/@' + handle + '"><span>' + esc(name.charAt(0)) + '<img src="/assets/' + picture + '" alt="" width="88" height="88" loading="lazy" onerror="this.remove()"></span><b>' + esc(name).replace('_', '_<wbr>') + '</b></a><div class="videos">' + videos.join('') + '</div></section>';
  }
  function ext(url, text, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' target="_blank" rel="noopener" href="' + url + '">' + text + '</a>'; }
  var MADE = '<p class="made">Made by Warodom Phaenthong, M.D.</p>'; // at the foot of every page, as in the apps (version.js)
  function home() {
    return '<div class="wrap"><header class="head"><div><div class="title"><h1>MED Library</h1><p class="by">by Mark_Antonee RA54</p></div><p class="lead">' + w('lead') + '</p><p class="care">' + w('care') + '</p></div>' +
      '<div class="tools"><button id="install" class="pill main" hidden>' + w('install') + '</button><button id="send" class="pill">' + w('send') + '</button><button id="save" class="pill" hidden>' + w('save') + '</button><p id="note" role="status"></p></div></header>' +
      '<div class="finder"><div class="search"><input id="q" type="search" autocomplete="off" placeholder="' + w('search') + '" enterkeyhint="go" aria-label="' + w('search') + '"><span id="lens">' + LENS + '</span><button id="qx" aria-label="' + w('wipe') + '" hidden>' + CROSS + '</button><div id="hints" hidden></div></div>' +
      '<div class="line"><button id="filter" class="pill" aria-expanded="false" aria-controls="topics"></button><select id="sort" class="pill" aria-label="' + w('sort') + '">' + SORTS.map(function (s) { return '<option value="' + s + '"' + (s === sorting() ? ' selected' : '') + '>' + w(s) + '</option>'; }).join('') + '</select><button id="view" class="pill"></button>' +
      '<div id="topics" role="group" aria-label="' + w('filter') + '" hidden>' + part('show', ['live', 'wip'].map(function (s) { return chip('all tick', 'data-s="' + s + '"', w(s === 'live' ? 'live' : 'soon')); })) +
      part('kind', ['guide', 'tool', 'sim'].map(function (k) { return chip('all', 'data-k="' + k + '"', w(k)); })) +
      Object.keys(MED.filters).map(function (s) { return part(s, MED.filters[s].map(function (p) { var g = find(groups, p); return chip('t-' + g.tint, 'data-g="' + p + '"', g.icon + ' ' + esc(g.name)); })); }).join('') +
      '<div class="done"><button id="reset" class="pill">' + w('wipeAll') + '</button><button id="see" class="pill main"></button></div></div></div></div>' +
      '<div id="quick"></div><p class="count"><span id="count" role="status"></span> <button id="unfilter" hidden>' + w('unfilter') + '</button></p><div id="cards" class="cards"></div>' +
      '<div id="empty" class="empty" hidden><p>' + w('none') + '</p><button id="clear" class="pill">' + w('clear') + '</button></div>' +
      '<h2 class="sec">YouTube</h2><div class="channels">' +
      channel('mark_antonee9592', 'Mark_Antonee', 'yt-mark-antonee.jpg', [
        video('WJ-FLUp3FIM', 'Med in One Page - Sepsis [For นศพ./Extern/Intern]'),
        video('JJOkwaUFgZI', 'Med Topic Review - Alcohol Drinking Part 1 - คนไข้กินเหล้าเท่าไร')]) +
      channel('medifluous', 'Medifluous', 'yt-medifluous.jpg', [
        video('PL5-xyqO_aK0RGyKOxReJmJ1MMqXLxlmlY', 'Common Notify for Extern', 'aNHsr1Hc2JI'),
        video('PL5-xyqO_aK0RucG9ABVvODi0qYF_zI-_Q', 'Random pearls', 'uNZ7ocThMyk')]) + '</div>' +
      '<footer class="about"><img src="/assets/photo.jpg" alt="Mark_Antonee" width="104" height="104" loading="lazy"><div><h2>Mark_Antonee</h2><p>Warodom Phaenthong, M.D.</p><div class="tools">' +
      ext('https://www.facebook.com/profile.php?id=61595802609997', 'Facebook', 'pill') + ext('https://www.youtube.com/@mark_antonee9592', 'YouTube', 'pill') + '</div></div></footer>' +
      '<p id="release"><button id="version" class="pill" aria-haspopup="dialog" title="' + w('log') + '">v' + MED.log[0].v + '</button><a id="privacy" class="pill" href="#/privacy">' + w('privacy') + '</a><button id="renew" class="pill main" hidden>' + w('renew') + '</button></p>' + MADE + '</div>';
  }
  function privacy() { // the words are in privacy.js
    var p = MED.privacy[lang];
    return '<div class="wrap legal"><h1>' + p.title + '</h1><p class="lead count">' + w('dated', new Date(MED.privacy.date + 'T00:00').toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })) + '</p>' +
      '<div id="tally" class="card"><b role="status">' + w(counting() ? 'tallyOn' : 'tallyOff') + '</b><button class="pill">' + w(counting() ? 'turnOff' : 'turnOn') + '</button></div>' +
      '<ul class="card">' + p.short.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      p.parts.map(function (x) { return '<details class="card"><summary><h2>' + x[0] + '</h2>' + chevron + '</summary>' + x[1].join('') + '</details>'; }).join('') + MADE + '</div>';
  }
  function plain() { only = kind = null; live = true; wip = false; } // no filter: every published app
  function fit() { $('topics').style.maxHeight = Math.max(220, innerHeight - $('filter').getBoundingClientRect().bottom - 18) + 'px'; } // keeps its buttons on the screen
  addEventListener('resize', function () { if ($('topics') && !$('topics').hidden) fit(); });
  function topics(open) { // the panel under the Filter button
    $('topics').hidden = !open;
    fit();
    $('filter').setAttribute('aria-expanded', open);
  }
  document.addEventListener('click', function (e) { if ($('topics') && !$('topics').hidden && !e.target.closest('.line')) topics(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('topics') && !$('topics').hidden) { topics(false); $('filter').focus(); } });
  // Under the empty search box: what was searched before on this device, and examples (MED.tries)
  function past() { var l; try { l = JSON.parse(recall('medlib-searches')); } catch (e) {} return Array.isArray(l) ? l.map(String) : []; }
  function searched() { // kept once a search has opened an app
    var q = query.trim(), low = q.toLowerCase();
    if (q) keep('medlib-searches', JSON.stringify([q].concat(past().filter(function (x) { return x.toLowerCase() !== low; })).slice(0, 5)));
  }
  function hints(open) {
    var old = past(), low = old.map(function (x) { return x.toLowerCase(); });
    function list(name, words) { return words.length ? '<h3>' + w(name) + (name === 'past' ? '<button id="forget" aria-label="' + w('forget') + '">' + w('wipeAll') + '</button>' : '') + '</h3><div class="chips">' + words.map(function (x) { return '<button class="chip all" data-q="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' : ''; }
    $('hints').hidden = !open || !!query;
    if (!$('hints').hidden) $('hints').innerHTML = list('past', old) + list('tries', MED.tries.filter(function (x) { return low.indexOf(x) < 0; }));
  }
  document.addEventListener('click', function (e) { if ($('hints') && !e.target.closest('.search')) hints(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('hints') && !$('hints').hidden) { $('q').focus(); hints(false); } });
  function wireHome() {
    $('q').value = query;
    $('q').addEventListener('input', function () { query = this.value; results(); hints(true); });
    ['focus', 'click'].forEach(function (on) { $('q').addEventListener(on, function () { hints(true); }); });
    document.querySelector('.search').addEventListener('focusout', function (e) { if (e.relatedTarget && !this.contains(e.relatedTarget)) hints(false); });
    $('hints').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.id === 'forget') { keep('medlib-searches', '[]'); $('q').focus(); hints(true); e.stopPropagation(); return; }
      query = $('q').value = b.dataset.q; results(); hints(false);
      if (!e.detail) $('q').focus(); // chosen with the keyboard; after a tap the phone's keyboard stays away from the results
    });
    $('cards').addEventListener('click', function (e) {
      if (e.target.closest('a.app')) searched();
      var b = e.target.closest('.fold');
      if (!b) return;
      var g = b.dataset.g, open = b.getAttribute('aria-expanded') === 'true', rest = shut().filter(function (x) { return x !== g; });
      keep('medlib-shut', (open ? rest.concat(g) : rest).join(' '));
      b.setAttribute('aria-expanded', !open);
      b.closest('.card').classList.toggle('shut', open);
      b.scrollIntoView({ block: 'nearest' }); // on a wide screen the columns are evened out again
    });
    $('q').addEventListener('keydown', function (e) {
      var a = e.key === 'Enter' && !e.isComposing && query.trim() && $('cards').querySelector('a.app');
      if (a) { searched(); location.hash = a.getAttribute('href'); }
    });
    $('qx').addEventListener('click', function () { query = $('q').value = ''; results(); $('q').focus(); });
    $('sort').addEventListener('change', function () { keep('medlib-sort', this.value); results(); });
    $('view').addEventListener('click', function () { keep('medlib-view', recall('medlib-view') === 'grid' ? 'list' : 'grid'); view(); });
    $('filter').addEventListener('click', function () { topics($('topics').hidden); });
    $('unfilter').addEventListener('click', function () { plain(); results(); $('filter').focus(); });
    $('reset').addEventListener('click', function () { plain(); results(); });
    $('see').addEventListener('click', function () { topics(false); $('filter').focus(); });
    $('topics').addEventListener('click', function (e) {
      var c = e.target.closest('.chip');
      if (!c) return;
      if (c.dataset.s) { // unticking the last one ticks the other
        if (c.dataset.s === 'live') { live = !live; wip = wip || !live; } else { wip = !wip; live = live || !wip; }
      } else if (c.dataset.k) kind = kind === c.dataset.k ? null : c.dataset.k;
      else only = only === c.dataset.g ? null : c.dataset.g;
      results();
    });
    $('clear').addEventListener('click', function () { query = $('q').value = ''; plain(); results(); $('q').focus(); });
    view();
    results();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.star');
    if (!b) return;
    var a = find(apps, b.dataset.p), fav = listOf('medlib-fav'), on = fav.indexOf(a) < 0;
    keepList('medlib-fav', on ? fav.concat(a) : without(fav, a));
    b.setAttribute('aria-pressed', on);
    count(on ? 'favorite_add' : 'favorite_remove', a);
    if ($('quick') && !query.trim() && only === null && !kind && live) $('quick').innerHTML = quick();
  });
  // On a phone the filter and sort buttons slide away while scrolling down and come back when scrolling up
  // (a move that comes from the list itself growing or shrinking does not count)
  var lastY = 0, lastTall = 0;
  addEventListener('scroll', function () {
    var y = scrollY, tall = document.documentElement.scrollHeight, grew = tall !== lastTall;
    lastTall = tall;
    if (y < 200 || grew || y < lastY - 6) body.classList.remove('down'); else if (y > lastY + 6) body.classList.add('down'); else return;
    lastY = y;
  }, { passive: true });

  // Coming back to the home page returns to the same place. The list may have grown above it (Recent), so the
  // opened app's row is what stays put.
  history.scrollRestoration = 'manual';
  var place = null;
  function rowTop(path) { var el = page.querySelector('#cards a[href="#/' + path + '"],#cards a[href^="#/' + path + '?"]'); return el && el.getClientRects().length ? el.getBoundingClientRect().top + scrollY : null; }
  function leave(path) { if ($('cards')) place = { y: scrollY, path: path, top: rowTop(path) }; }
  function back() {
    var p = place, now = p && p.y > 0 && p.top !== null ? rowTop(p.path) : null;
    scrollTo(0, p ? p.y + (now !== null && p.top >= p.y && p.top < p.y + innerHeight ? now - p.top : 0) : 0);
  }

  // A damaged address (a broken % code) counts as unknown, and show() then opens the home page
  // Opened from an app's own icon (install.js), this page is at the app's address, /cardio/warfarin, and starts with that app
  var start = find(apps, location.pathname.slice(1));
  function route() { if (start && !location.hash) return start.path; try { return decodeURI(location.hash.replace(/^#\/?/, '').split('?')[0]).replace(/\/$/, ''); } catch (e) { return '?'; } }
  // The drug to open the app at: #/nephro/kidney-dose-helper?find=meropenem
  function wanted(app) { return MED.finds.indexOf(slugOf(app)) >= 0 && new URLSearchParams(location.hash.split('?')[1]).get('find') || ''; }
  function mark() {
    var now = '#/' + route(), app = find(apps, route());
    [].forEach.call(tree.querySelectorAll('a'), function (a) {
      if (a.getAttribute('href').split('?')[0] === now) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    [].forEach.call(tree.querySelectorAll('[data-group]'), function (li) { expand(li, (app ? app.group : route()) === li.dataset.group); });
  }
  // Pass the language and theme chosen here on to an app, through the settings the app itself saves, so it opens in them
  function carry(app) {
    var keys = MED.prefs[app.path.split('/').pop()], theme = recall('medlib-theme'), tongue = recall('medlib-lang');
    if (!keys) return;
    if (theme === 'light' || theme === 'dark') keep(keys[0], theme);
    if (keys[1] && (tongue === 'th' || tongue === 'en')) keep(keys[1], tongue);
  }
  // ---- The open app's own donate, feedback, language and theme buttons ----
  // The bar has these, so the app's are hidden while it is open here, and the bar presses them. Apps differ in how
  // they are built, so the buttons are found by their labels. Opened by itself, an app keeps its buttons.
  var THEME = /\btheme\b|\b(dark|light)\b.*\bmode\b|light \/ dark|ธีม|มืด|สว่าง/i, TONGUE = /^\W*(ไทย|TH|ENG?|English)$/;
  var GIFT = '[aria-label^="Support this"],[title^="Support this"],[aria-label^="สนับสนุน"],[title^="สนับสนุน"]', FORM = '[title^="Send feedback"],[title^="ส่งข้อเสนอแนะ"]', dot;
  function docs(frame) { // the app's page, and the pages shown inside it (CARDIO HELPER, RHEUMA Guide)
    var d; try { d = frame.contentDocument; } catch (e) {}
    if (!d || !d.body || !frame.getClientRects().length) return [];
    return [d].concat.apply([d], [].map.call(d.querySelectorAll('iframe'), docs));
  }
  function own(d) { // find and hide them; again after the app has drawn its header anew
    var o = d.medlib, held = function (b) { return b.isConnected && b.hasAttribute('data-in-bar'); };
    if (o && held(o.theme) && (!o.lang || held(o.lang))) return o;
    var found = [].filter.call(d.querySelectorAll('button'), function (b) {
      return THEME.test(b.getAttribute('aria-label') + ' ' + b.title) && b.textContent.trim().length < 3;
    });
    // one that shows, if there is one; some apps hide their whole row of buttons in here (Warfarin), which can still be pressed
    var theme = found.filter(function (b) { return b.getClientRects().length || held(b); })[0] || found[0], tongue = null, up, i;
    if (!theme) return null;
    for (up = theme.parentElement, i = 0; up && !tongue && i < 4; up = up.parentElement, i++) // beside it, not a TH chip further down
      tongue = [].filter.call(up.querySelectorAll('button'), function (b) { return TONGUE.test(b.textContent.trim()); })[0] || null;
    theme.setAttribute('data-in-bar', '');
    if (tongue) tongue.setAttribute('data-in-bar', '');
    d.medlib = { theme: theme, lang: tongue };
    if (!o) {
      new MutationObserver(function () { own(d); }).observe(d.body, { childList: true, subtree: true });
      agree(d);
    }
    return d.medlib;
  }
  function thai(d) { // from the words on its donate button; without one, its language button names the other language
    var gift = d.querySelector(GIFT);
    return gift ? /[ก-๙]/.test(gift.getAttribute('aria-label') || gift.title) : /EN/i.test(d.medlib.lang.textContent);
  }
  function night(d) { // from the colour of the page
    if (!dot) dot = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    d.body.style.setProperty('transition', 'none', 'important'); // the colour it is going to, not one on the way
    dot.clearRect(0, 0, 1, 1); dot.fillStyle = d.defaultView.getComputedStyle(d.body).backgroundColor; dot.fillRect(0, 0, 1, 1);
    d.body.style.removeProperty('transition');
    var c = dot.getImageData(0, 0, 1, 1).data;
    return c[3] > 128 && c[0] + c[1] + c[2] < 300;
  }
  function match(d) { // press the app's buttons if it is not in the language and theme of the bar
    if (!d.defaultView || !own(d)) return; // closed meanwhile
    if (d.medlib.lang && thai(d) !== (lang === 'th')) d.medlib.lang.click();
    if (night(d) !== document.documentElement.classList.contains('dark')) d.medlib.theme.click();
  }
  function agree(d) { match(d); setTimeout(match, 700, d); } // the second look is for quick taps and slow pages
  function each(f) { var fr = page.querySelector(':scope > iframe'); if (fr) docs(fr).forEach(f); }
  function sourced(d) { // the month its sources were last checked (MED.checked), under the version number of the app (version.js)
    var app = find(apps, route()), line = d.getElementById('bv-line'), note = d.getElementById('medlib-checked');
    if (!line || !app) return;
    if (!note) {
      note = d.createElement('span');
      note.id = 'medlib-checked'; note.style.cssText = 'display:block;margin-top:10px;font-size:12px;line-height:1.4;opacity:.75';
      line.appendChild(note);
    }
    var on = MED.checked[slugOf(app)], t = w('checked', on ? new Date(on + '-01T00:00').toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', { month: 'short', year: 'numeric' }) : 'N/A');
    if (note.textContent !== t) note.textContent = t;
  }
  // Many apps keep an empty strip at the top, on a phone, for their own buttons. Inside the library those are in the
  // bar, so the strip is taken away: only where nothing is drawn in it.
  function snug(d) {
    var h = d.querySelector('h1'), e = h && h.parentElement;
    for (; e && e !== d.body; e = e.parentElement) {
      var pad = parseFloat(d.defaultView.getComputedStyle(e).paddingTop), r = e.getBoundingClientRect();
      if (pad < 28 || r.top < 0 || !r.width) continue;
      var empty = true;
      for (var x = r.left + 8; x < r.right && empty; x += 24) for (var y = r.top + 4; y < r.top + pad && empty; y += 8) {
        var hit = d.elementFromPoint(x, y);
        if (hit && !hit.contains(e)) empty = false;
      }
      if (empty) e.style.paddingTop = Math.max(4, 12 - r.top) + 'px';
    }
  }
  function adopt() {
    var tongue = false;
    each(function (d) {
      if (d.readyState !== 'complete') return;
      if (!d.getElementById('medlib-bar')) {
        var css = d.createElement('style');
        css.id = 'medlib-bar'; css.textContent = '[data-in-bar],.bd-pair,button:is(' + GIFT + '),a:is(' + FORM + '){display:none!important}';
        d.head.appendChild(css);
      }
      sourced(d);
      snug(d);
      var o = own(d);
      if (o && o.lang) tongue = true;
    });
    $('lang').hidden = body.classList.contains('inapp') && !tongue; // some apps have one language
  }
  setInterval(function () { if (body.classList.contains('inapp')) adopt(); }, 400); // an app may redraw its header, or show another page

  // Opening screens. The library's own is in index.html, so it shows before anything else, once per visit.
  // An app's has its icon and name, until the app has loaded (or a tap, or 6 seconds).
  var first = true;
  function closer(s) {
    function end() { s.classList.add('gone'); setTimeout(function () { s.remove(); }, 250); }
    s.addEventListener('click', end);
    return end;
  }
  function splash(app, frame) {
    var old = $('splash'), start = Date.now();
    if (old) old.remove();
    if (!app) return;
    var s = document.createElement('div');
    s.id = 'splash'; s.className = 't-' + app.tint;
    s.innerHTML = '<span class="ico" aria-hidden="true">' + app.icon + '</span><b role="status">' + esc(app.name) + '</b><i aria-hidden="true"></i>';
    var end = closer(s);
    frame.addEventListener('load', function () { setTimeout(end, Math.max(0, 800 - (Date.now() - start))); });
    setTimeout(end, 6000);
    body.appendChild(s);
    grow(s.querySelector('.ico'));
  }
  var tapped = null; // Used by splash(): the icon last tapped; the opening screen's icon grows out of it
  addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#/"]'), i = a && a.querySelector('.ico,span');
    tapped = i ? { box: i.getBoundingClientRect(), at: Date.now() } : null;
  }, true);
  function grow(el) {
    if (!tapped || Date.now() - tapped.at > 1000 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var a = tapped.box, b = el.getBoundingClientRect();
    el.style.animation = 'none';
    el.animate([{ transform: 'translate(' + (a.left + a.width / 2 - b.left - b.width / 2) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2) + 'px) scale(' + a.width / b.width + ')' }, { transform: 'none' }],
      { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
  }
  var ASK = 'https://docs.google.com/forms/d/e/1FAIpQLScbY6YkArLj3KFmyzyeBIFd8iZJ_na9OmV8xD9SywNsKYbRHQ/viewform'; // the feedback form, as in support.js
  function show() {
    var path = route() === 'home' ? '' : route(), app = find(apps, path), group = find(groups, path), about = path === 'privacy';
    if (path && !app && !group && !about) {
      var moved = locate(path);
      location.replace('#/' + (moved ? moved.path : '')); return;
    }
    leave(path);
    body.classList.toggle('inapp', !!app);
    offer();
    var here = app || group;
    $('home').hidden = !here && !about;
    $('swap').hidden = !app; $('where').hidden = !!app;
    $('feedback').href = ASK + (app ? '?usp=pp_url&entry.1402707539=' + encodeURIComponent(app.name) : ''); // fills in the form's question "Which Applications?"
    $('pin').hidden = $('share').hidden = $('more').hidden = !app;
    said('');
    if (app) { $('pin').dataset.p = app.path; $('pin').setAttribute('aria-pressed', listOf('medlib-fav').indexOf(app) >= 0); $('pin').setAttribute('aria-label', w('pin', app.name)); }
    if (app) shareName(app);
    if (app) opened(app); else if (first && $('splash')) setTimeout(closer($('splash')), 1000); else splash();
    var counted = !first;
    first = false;
    $(app ? 'swap' : 'where').innerHTML = here ? '<span class="t-' + here.tint + '" aria-hidden="true">' + here.icon + '</span><b>' + esc(here.name) + '</b>' + (app ? chevron : '') : about ? '<b>' + w('privacy') + '</b>' : '<span class="plate"><img src="/assets/logo.png" alt="MED Library" width="62" height="20"></span>';
    document.title = here ? here.name + ' · MED Library' : about ? w('privacy') + ' · MED Library' : 'MED Library';
    // Google: one name and address for everything it records on an app, also by itself (the first view, scrolling, time).
    // The first address keeps its ?utm part, which says where the visitor came from
    if (window.gtag) gtag('set', { page_title: app ? app.name : about ? 'MED Library' : document.title, page_location: location.origin + '/' + (app ? app.path : '') + (counted ? '' : location.search) });
    if (app) {
      // A new frame each time: changing the address of an existing one would add an extra Back step
      carry(app);
      var place = new URLSearchParams(location.hash.split('?')[1]).get('at'); // a place in the app, from a link to the app's own address (library.js)
      var at = place ? app.url.split('#')[0] + '#' + place : app.url + (wanted(app) ? '#find=' + encodeURIComponent(wanted(app)) : '');
      var f = document.createElement('iframe');
      f.title = app.name; f.src = at; f.allow = 'fullscreen; clipboard-write; web-share; screen-wake-lock; vibrate; autoplay';
      f.addEventListener('load', adopt);
      splash(app, f);
      page.replaceChildren(f);
      // Google does not count a change of the #/ part by itself, so tell it which app was opened (its name and address only)
      // (not for the first view: load() sends that, after this)
      if (counting() && counted) viewed();
    } else if (group) {
      page.innerHTML = '<div class="wrap"><h1>' + group.icon + ' ' + esc(group.name) + '</h1><p class="lead count">' + (group.apps.length ? '' : w('noApps')) + '</p>' +
        (group.apps.length || group.building.length ? '<div class="cards">' + card({ tint: group.tint }, group.apps.concat(wip || pending(group) ? group.building : [])) + '</div>' : '') + '</div>';
    } else if (about) {
      page.innerHTML = privacy();
      $('tally').lastChild.onclick = function () { var off = counting(); answer(off ? 'no' : 'yes'); if (off) location.reload(); else show(); }; // a reload also drops Google's script
    } else {
      page.innerHTML = home(); wireHome(); homeTools();
      $('version').onclick = function () { $('log').showModal(); };
      $('renew').onclick = renew;
    }
    if (newer && !app) renew(true); else ready();
    adopt(); more(false); swap(false);
    mark();
    if (here || about) scrollTo(0, 0); else back();
  }

  // ---- Install, offline ----
  // The library's own Install button (home page) goes once it is installed on this device, as far as this page can tell: it saw
  // the install, or it ran in the installed window. The browser offers to install again once it has been removed.
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installer = e; keep('medlib-installed', ''); homeTools(); });
  addEventListener('appinstalled', function () { got(); });
  function got() { once('app_install'); keep('medlib-installed', '1'); installer = null; homeTools(); }
  function standalone() { return matchMedia('(display-mode: standalone)').matches || navigator.standalone; }
  var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  // Tell Google which app was starred or installed: the action and the app's name and address, nothing else.
  // As the name goes in the page title, the Pages report shows these per app without any setting there
  function count(event, app) {
    if (counting()) gtag('event', event, { content_group: via(), page_title: app ? app.name : 'MED Library', page_location: location.origin + '/' + (app ? app.path : '') });
  }
  // An install counts once for each app on a device (no app: the library)
  function once(event, app) {
    var k = 'medlib-counted:' + (app ? app.path : '');
    if (!counting() || recall(k)) return;
    keep(k, '1');
    if (recall(k)) count(event, app);
  }
  if (!start && standalone()) keep('medlib-installed', '1');
  // Show the browser's install box. A yes counts at once, as on a computer the new app then takes over this tab
  function ask() {
    installer.userChoice.then(function (c) { if (c.outcome === 'accepted') got(); }).catch(function () {});
    installer.prompt(); installer = null;
  }
  // iPhone and iPad never report an install, so there the first opening from the icon counts
  addEventListener('load', function () { if (ios && standalone() && navigator.onLine) once('app_install_iphone', start); });
  // In the window of an app installed by itself (before single apps stopped being offered), keep that app's manifest, so it
  // goes on updating as that app. Everywhere else the page offers the library.
  function offer() {
    var l = document.querySelector('link[rel=manifest]'), url = start && standalone() ? '/install/' + start.path + '/manifest.webmanifest' : '/manifest.webmanifest';
    if (l.getAttribute('href') !== url) l.setAttribute('href', url);
  }
  // The browser gives no install box: say how to do it by hand
  function how(name) {
    $('how-title').textContent = w('get') + ' ' + name;
    $('how-menu').className = ''; $('how-menu').innerHTML = w(ios ? 'ios' : 'soloMenu');
    $('how-chat').textContent = ios ? '' : w('soloChat');
    $('how').showModal();
  }
  $('how-x').addEventListener('click', function () { $('how').close(); });
  function homeTools() {
    var text = note ? w.apply(null, note) : '';
    $('keep').hidden = !root; $('keep').disabled = saving; $('keep-text').textContent = w('save'); $('keep-note').textContent = text;
    if (!$('install')) return;
    $('install').hidden = standalone() || !!recall('medlib-installed');
    $('send').onclick = function () { copy('MED Library', location.origin + '/'); };
    $('install').onclick = function () { if (installer) ask(); else how('MED Library'); };
    $('save').hidden = !root;
    $('save').disabled = saving;
    $('save').onclick = saveAll;
    $('note').textContent = text;
  }
  function tell() { note = arguments; homeTools(); } // kept as words + values, so it follows the language
  function saveAll() {
    var urls = [];
    apps.forEach(function (a) { [a.url.split('#')[0]].concat(a.opt.also || []).forEach(function (u) { urls.push([u, a.name]); }); });
    var done = 0, failed = [], next = 0;
    saving = true; tell('saving', 0, urls.length);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    caches.open(CACHE).then(function (c) {
      function one() {
        if (next >= urls.length) return Promise.resolve();
        var item = urls[next++], u = item[0], own = u.indexOf('http') !== 0;
        return fetch(u, own ? { cache: 'no-cache' } : { mode: 'no-cors' }).then(function (r) {
          if (!r.ok && r.type !== 'opaque') throw 0;
          return c.put(u, r);
        }).catch(function () { if (failed.indexOf(item[1]) < 0) failed.push(item[1]); }).then(function () { tell('saving', ++done, urls.length); return one(); });
      }
      return Promise.all([one(), one(), one(), one()]);
    }).then(function () {
      saving = false;
      if (failed.length) tell('partly', failed.join(', ')); else tell('saved');
    }, function () { saving = false; tell('cannot'); });
  }
  $('keep').addEventListener('click', saveAll); // the same button in the side menu, for phones
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(function (r) {
      // Apps in other repositories can open offline only when this page is at the root of the site
      root = new URL(r.scope).pathname === '/';
      homeTools();
    }).catch(function () {});
  }

  // ---- New versions ----
  // A phone keeps an installed app open in the background for days and shows the same page again, so nothing would load
  // the new version. Each time the app comes back, the dates of the open page and the open app are compared with the site.
  // On the home page the new version then loads at once; in an app a button offers it, as a reload clears what was typed.
  var newer = 0, asked = 0, again;
  function dated(doc, url) { // the date of a newer version online, or 0
    return fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
      var t = r.ok ? Date.parse(r.headers.get('last-modified')) : 0;
      return t > Date.parse(doc.lastModified) + 1000 ? t : 0;
    });
  }
  function look(back) {
    if (document.visibilityState !== 'visible' || Date.now() - asked < 5000) return;
    asked = Date.now(); clearTimeout(again);
    var f = page.querySelector(':scope > iframe'), jobs = [dated(document, location.pathname)];
    if (f && f.contentDocument) jobs.push(dated(f.contentDocument, f.src.split('#')[0]));
    Promise.all(jobs).then(function (t) {
      newer = Math.max.apply(null, t);
      if (newer && back && !f && !saving && !document.querySelector('dialog[open]') && !$('find').value) renew(true); else ready();
    }, function () { if (back) again = setTimeout(look, 8000, true); }); // the phone may still be connecting
  }
  function ready() {
    $('newer').hidden = !newer || !body.classList.contains('inapp');
    if ($('renew')) $('renew').hidden = !newer;
  }
  function renew(self) {
    if (self === true) { // by itself only once for each version, in case the site still gives the old one
      try { if (sessionStorage.getItem('medlib-newer') === String(newer)) { ready(); return; } sessionStorage.setItem('medlib-newer', newer); } catch (e) { ready(); return; }
    }
    location.reload();
  }
  document.addEventListener('visibilitychange', function () { look(true); });
  addEventListener('pageshow', function (e) { if (e.persisted) look(true); });
  addEventListener('online', function () { look(true); });
  setInterval(look, 1800000); // a computer that is never closed
  setTimeout(look, 8000); // a slow connection may have shown the saved copy
  $('newer-go').addEventListener('click', renew);
  $('newer-x').addEventListener('click', function () { newer = 0; ready(); });
  $('log-x').addEventListener('click', function () { $('log').close(); });
  $('log').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  // ---- Language and theme ----
  function words() {
    document.documentElement.lang = lang;
    $('lang').textContent = w('other'); $('lang').title = w('otherHint'); $('lang').setAttribute('aria-label', w('otherHint'));
    $('swap').title = w('swap'); $('swaps').setAttribute('aria-label', w('swap'));
    $('menu').setAttribute('aria-label', w('menu')); $('more').title = w('more'); $('more').setAttribute('aria-label', w('more'));
    [].forEach.call(tree.querySelectorAll('.part'), function (h) { h.textContent = w(h.dataset.part); });
    [].forEach.call(tree.querySelectorAll('.soon small'), function (t) { t.textContent = w('pending'); });
    $('homelink').textContent = w('home'); $('privacylink').textContent = $('ask').querySelector('a').textContent = w('privacy');
    $('ask-title').textContent = w('ask'); $('ask-text').textContent = w('askText'); $('ask-yes').textContent = w('yes'); $('ask-no').textContent = w('no'); asking(); $('home').title = w('home'); $('home').setAttribute('aria-label', w('home'));
    $('find').placeholder = w('search'); $('find').setAttribute('aria-label', w('search'));
    $('none').textContent = w('none');
    homeTools();
    $('donate').lastChild.textContent = w('donate'); $('donate').title = w('gift'); $('donate').setAttribute('aria-label', w('gift'));
    $('feedback').lastChild.textContent = w('form'); $('feedback').title = w('formTitle'); $('feedback').setAttribute('aria-label', w('formTitle'));
    $('gift-title').textContent = w('gift'); $('gift-x').setAttribute('aria-label', w('close')); $('how-x').setAttribute('aria-label', w('close')); $('log-x').setAttribute('aria-label', w('close')); $('newer-x').setAttribute('aria-label', w('close'));
    $('newer').firstChild.textContent = w('newer'); $('newer-go').textContent = w('renew');
    $('log-title').textContent = w('log');
    $('log-list').innerHTML = MED.log.map(function (e) { return '<h3>v' + e.v + '<small>' + e.date + '</small></h3><ul>' + e[lang].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; }).join('');
    $('gift-qr').alt = w('qr');
    $('gift-intro').textContent = w('intro'); $('gift-scan').textContent = w('scan'); $('gift-note').textContent = w('free');
    groups.forEach(function (g) { var b = tree.querySelector('[data-group="' + g.path + '"] button'); if (b) b.setAttribute('aria-label', w('open', g.name)); });
    paint();
  }
  function paint() {
    var dark = document.documentElement.classList.contains('dark'), t = w(dark ? 'light' : 'dark');
    $('theme').innerHTML = (dark ? SUN : MOON) + '<span>' + t + '</span>'; $('theme').title = t; $('theme').setAttribute('aria-label', t);
    document.querySelector('meta[name="theme-color"]').content = dark ? '#151f32' : '#ffffff';
  }
  $('lang').addEventListener('click', function () {
    lang = lang === 'th' ? 'en' : 'th'; keep('medlib-lang', lang); words(); said('');
    var open = find(apps, route()); if (open) shareName(open);
    if (!body.classList.contains('inapp')) { var y = scrollY; show(); scrollTo(0, y); }
    else each(function (d) { if (d.medlib) agree(d); });
  });
  $('theme').addEventListener('click', function () {
    function flip() { keep('medlib-theme', document.documentElement.classList.toggle('dark') ? 'dark' : 'light'); paint(); if (body.classList.contains('inapp')) each(function (d) { if (d.medlib) agree(d); }); }
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(flip); else flip();
  });

  // ---- Three dots (phones) ----
  function more(open) { $('extra').classList.toggle('open', open); $('more').setAttribute('aria-expanded', open); }
  $('more').addEventListener('click', function (e) { e.stopPropagation(); swap(false); more(!$('extra').classList.contains('open')); });
  document.addEventListener('click', function () { more(false); });
  addEventListener('blur', function () { more(false); }); // a tap in the app
  addEventListener('keydown', function (e) { if (e.key === 'Escape') more(false); });

  // ---- The name of the open app: favourites and recent apps, to switch without going home ----
  function swap(open) {
    if (open) $('swaps').innerHTML = quick(find(apps, route())) || '<p>' + w('noSwap') + '</p>';
    $('swaps').hidden = !open; $('swap').setAttribute('aria-expanded', open);
  }
  $('swap').addEventListener('click', function (e) { e.stopPropagation(); more(false); swap($('swaps').hidden); });
  document.addEventListener('click', function (e) { if (!e.target.closest('#swaps')) swap(false); });
  addEventListener('blur', function () { swap(false); }); // a tap in the app
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('swaps').hidden) { swap(false); $('swap').focus(); } });

  // ---- Share: copy the open app's address in the library, so whoever gets it has the top bar too ----
  var hush;
  function shareName(app) { $('share').title = w('share', app.name); $('share').setAttribute('aria-label', w('share', app.name)); }
  function said(text) { clearTimeout(hush); $('copied').textContent = text; if (text) hush = setTimeout(said, 2000, ''); }
  $('share').addEventListener('click', function () {
    var app = find(apps, route());
    copy(app.name, location.origin + '/#/' + app.path);
  });
  function copy(name, link) {
    function byHand() { // the browser would not copy: show the link to copy by hand
      $('how-title').textContent = name; $('how-menu').textContent = link; $('how-menu').className = 'link'; $('how-chat').textContent = w('byHand');
      $('how').showModal();
    }
    if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { said(w('copied')); }, byHand); else byHand();
  }

  // ---- Donate pop-up (Escape closes it by itself) ----
  $('donate').addEventListener('click', function () { $('gift').showModal(); });
  $('gift-x').addEventListener('click', function () { $('gift').close(); });
  $('gift').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  // Opened in a browser at an app's own address, as from Google: anything else opens at the library's address
  addEventListener('hashchange', function (e) { if (start && location.hash && !standalone()) { e.stopImmediatePropagation(); location.replace('/' + location.hash); } });
  addEventListener('hashchange', function () { drawer(false); if ($('gift').open) $('gift').close(); if ($('how').open) $('how').close(); if ($('log').open) $('log').close(); show(); });
  words();
  show();
  load();
  // The cards rise in once, when the page is first opened and its opening screen (if any) has gone
  (function begin() {
    var s = $('splash');
    if (s && !s.classList.contains('gone')) { setTimeout(begin, 50); return; }
    body.classList.add('start');
    setTimeout(function () { body.classList.remove('start'); }, 900);
  })();
})();
