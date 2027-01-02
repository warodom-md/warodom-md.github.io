// Test for apps/delirium-helper.html: every 4AT answer combination, drug matching, odd input, nothing kept after a reload.
// node tools/test-delirium-helper.js (needs Playwright)
const path = require('path'), assert = require('assert'), { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 320, height: 700 } }), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const url = 'file://' + path.join(__dirname, '../apps/delirium-helper.html');
  await page.goto(url);

  // 4AT: each item left blank or answered, every combination
  const sizes = await page.evaluate(() => DH.ITEMS.map((i) => i.o.length)), points = await page.evaluate(() => DH.ITEMS.map((i) => i.o.map((o) => o[0])));
  assert.deepStrictEqual(points, [[0, 0, 4], [0, 1, 2], [0, 1, 2], [0, 4]]);
  let combos = [[]];
  for (const n of sizes) combos = combos.flatMap((c) => [null, ...Array(n).keys()].map((i) => [...c, i]));
  const now = [null, null, null, null];
  for (const c of combos) {
    for (let k = 0; k < 4; k++) if (c[k] !== now[k]) {
      await page.evaluate(([k, i]) => document.querySelectorAll('#items .item')[k].querySelectorAll('.opt')[i].click(), [k, c[k] === null ? now[k] : c[k]]);
      now[k] = c[k];
    }
    const total = c.reduce((t, i, k) => t + (i === null ? 0 : points[k][i]), 0), all = c.every((i) => i !== null);
    const want = total >= 4 ? 'Possible delirium' : !all ? 'Answer all 4 items' : total ? 'Possible cognitive impairment' : 'Delirium unlikely';
    const got = await page.evaluate(() => [document.querySelector('#result .big').textContent, document.querySelector('#result .lbl').textContent]);
    assert.strictEqual(got[0], want, JSON.stringify(c));
    assert.strictEqual(got[1], '4AT ' + (c.some((i) => i !== null) ? total : '–') + ' / 12', JSON.stringify(c));
  }
  console.log('ok 4AT, ' + combos.length + ' combinations');

  // Drugs: no name or alias twice, and the expected level
  const names = await page.evaluate(() => DH.DB.flatMap((d) => [d.n, ...d.a]));
  assert.strictEqual(new Set(names).size, names.length, 'a drug name is listed twice: ' + names.filter((n, i) => names.indexOf(n) !== i));
  assert(names.every((n) => n === n.toLowerCase().trim() && n), 'names are lower case');
  const level = (n) => page.evaluate((n) => DH.level(DH.find(n)), n);
  for (const [n, want] of [['Diazepam', 'n'], ['  HALOPERIDOL ', 'n'], ['chlorpheniramine', 'n'], ['CPM', 'n'], ['meperidine', 'n'], ['morphine', 'n'], ['ceftriaxone', 'n'], ['sertraline', 'w'],
    ['ibuprofen', 'w'], ['indomethacin', 'n'], ['gabapentin', 'x'], ['pregabalin', 'x'], ['paracetamol', 'x'], ['', 'x'], ['zzz', 'x']]) assert.strictEqual(await level(n), want, n);

  await page.click('[data-tab=drugs]');
  for (const n of ['lorazepam', 'Paracetamol', '<img src=x onerror=alert(1)>', 'x'.repeat(200), 'lorazepam', '   ']) { await page.fill('#q', n); await page.press('#q', 'Enter'); }
  assert.strictEqual(await page.locator('#cards .card').count(), 4, 'no repeats, no blank card');
  assert.strictEqual(await page.locator('#cards img').count(), 0, 'typed text is not read as HTML');
  assert.strictEqual(await page.textContent('#sum'), '1 of 4 linked to delirium.');
  assert.strictEqual(await page.locator('#cards .card').first().locator('b').first().textContent(), 'lorazepam', 'linked drugs come first');

  // The haloperidol dose, as in Weidmann 2025 Table 5 and its text, in both languages
  await page.click('[data-tab=causes]');
  for (let i = 0; i < 2; i++) {
    const manage = await page.textContent('#manage');
    for (const d of ['0.5–1 mg', '10 mg', '0.25–4 mg']) assert(manage.includes(d), 'dose ' + d);
    await page.click('#langBtn');
  }
  await page.click('[data-tab=drugs]');

  // The full list popup: every drug, search, tap to add and take off
  await page.click('#allBtn');
  assert.strictEqual(await page.locator('#alist button').count(), await page.evaluate(() => DH.DB.length));
  await page.fill('#aq', 'CPM');
  assert.strictEqual(await page.locator('#alist button').count(), 1);
  await page.click('#alist button');
  assert.strictEqual(await page.locator('#cards .card').count(), 5);
  await page.click('#alist button');
  assert.strictEqual(await page.locator('#cards .card').count(), 4);
  await page.fill('#aq', 'zzz');
  assert.strictEqual(await page.locator('#alist button').count(), 0);
  for (const lang of ['th', 'en']) {
    await page.keyboard.press('Escape'); await page.click('#langBtn'); await page.click('#allBtn');
    assert(await page.evaluate(() => document.querySelector('#alist').scrollWidth <= document.querySelector('#alist').clientWidth), lang + ' list scrolls sideways');
  }
  await page.click('#allX');
  assert(await page.isHidden('#all'));

  // The note, and no sideways scroll at 320 px in any tab or language
  await page.click('[data-tab=causes]');
  await page.locator('.cause input').first().check();
  await page.context().grantPermissions([]);
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }); });
  await page.click('#v-causes [data-copy]');
  const note = await page.inputValue('#noteOut');
  assert(/4AT \d+\/12/.test(note) && note.includes('Possible causes: Low oxygen') && note.includes('lorazepam: Linked to delirium') && note.includes('paracetamol: N/A'), note);
  for (const lang of ['en', 'th']) {
    for (const t of ['screen', 'causes', 'drugs']) {
      await page.click(`[data-tab=${t}]`);
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(wide <= 0, `${lang} ${t} scrolls sideways by ${wide}px`);
    }
    await page.click('#langBtn');
  }

  // One patient's answers do not stay for the next
  await page.reload();
  assert.strictEqual(await page.textContent('#result .lbl'), '4AT – / 12');
  assert.strictEqual(await page.locator('#cards .card').count(), 0);
  assert.deepStrictEqual(errors, []);
  console.log('ok drugs, note, layout');
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
