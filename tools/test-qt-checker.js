// Test for apps/qt-drug-checker.html: QTc formulas, cut-offs, Tisdale score, odd inputs, drug tiers and pairs.
// node tools/test-qt-checker.js (needs Playwright)
const path = require('path'), { chromium } = require('playwright');
const base = { sex: 'm', age: '', qt: '', hr: '', base: '', k: '', qrs: false, loop: false, mi: false, hf: false, sepsis: false, nd: '0' };
const near = (a, b) => Math.abs(a - b) < 0.5;
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('file://' + path.join(__dirname, '../apps/qt-drug-checker.html'));
  let failed = 0, total = 0;
  const check = (ok, what) => { total++; if (!ok) { failed++; console.log('FAIL ' + what); } };
  const run = (c) => page.evaluate((c) => { QT.set(c); const a = QT.analyse(); return a; }, Object.assign({}, base, c));
  // formulas (seconds: RR = 60 / HR)
  let a = await run({ qt: '400', hr: '60' });
  check([a.f.b, a.f.f, a.f.m, a.f.h].every((x) => near(x, 400)), 'at 60 bpm all four formulas should give the QT: ' + JSON.stringify(a.f));
  a = await run({ qt: '400', hr: '75' });
  check(near(a.f.b, 447.2) && near(a.f.f, 430.9) && near(a.f.m, 430.8) && near(a.f.h, 426.25), 'QT 400 at 75 bpm: ' + JSON.stringify(a.f));
  // status cut-offs (AHA/ACCF: above 500, rise of 60; 470 / 480 99th percentile; 450 / 460 usual limit)
  const st = (q, sex, basev) => page.evaluate(([q, sex, b]) => { QT.set(Object.assign({}, { sex: sex, age: '', qt: '400', hr: '60', base: b || '', k: '', qrs: false, loop: false, mi: false, hf: false, sepsis: false, nd: '0' })); return QT.status(q, QT.analyse()).c; }, [q, sex, basev]);
  check(await st(500, 'm') === 'warn', '500 ms is not above 500');
  check(await st(501, 'm') === 'bad', '501 ms should be red');
  check(await st(449, 'm') === 'ok' && await st(450, 'm') === 'warn2', 'man: 450 cut-off');
  check(await st(459, 'f') === 'ok' && await st(460, 'f') === 'warn2', 'woman: 460 cut-off');
  check(await st(469, 'm') === 'warn2' && await st(470, 'm') === 'warn', 'man: 470 cut-off');
  check(await st(479, 'f') === 'warn2' && await st(480, 'f') === 'warn', 'woman: 480 cut-off');
  check(await st(439, 'm', '379') === 'bad' && await st(439, 'm', '380') === 'ok', 'rise of 60 ms from baseline');
  check(await st(430, '') === 'warn', 'no sex chosen: expected a prompt, not a normal result');
  // Tisdale (derivation paper Table 6 and 7): low under 7, moderate 7 to 10, high 11 or more
  const tis = async (c) => (await page.evaluate((c) => { QT.set(c); return QT.tisdale(); }, Object.assign({}, base, { qt: '400', hr: '60', k: '4' }, c)));
  let t = await tis({});
  check(t.score === 0 && t.cat === 'low', 'empty score');
  t = await tis({ sex: 'f', age: '70', loop: true, k: '3.5', nd: '0' });
  check(t.score === 5 && t.cat === 'low', 'score 5: ' + t.score);
  t = await tis({ sex: 'f', age: '68', loop: true, nd: '1' });
  check(t.score === 6 && t.cat === 'low', 'age 68 counts, one drug is 3: ' + t.score);
  t = await tis({ sex: 'f', age: '67', loop: true, nd: '1', mi: true });
  check(t.score === 7 && t.cat === 'mod', '7 is moderate: ' + t.score);
  t = await tis({ sex: 'f', age: '70', loop: true, nd: '1', mi: true, k: '3.6' });
  check(t.score === 8 && t.cat === 'mod', '8: ' + t.score);
  t = await tis({ sex: 'f', age: '70', loop: true, nd: '2', mi: true });
  check(t.score === 11 && t.cat === 'high' && t.rows.length === 6, 'two drugs add 3 more: ' + t.score);
  t = await tis({ sex: 'f', age: '70', loop: true, k: '3', nd: '2', mi: true, hf: true, sepsis: true, qt: '500' });
  check(t.score === 21, 'maximum score is 21: ' + t.score);
  t = await tis({ sex: 'm', age: '50', nd: '1', hf: true, sepsis: true, qt: '500' });
  check(t.score === 11 && t.cat === 'high', '11 is high (drug 3 + HF 3 + sepsis 3 + QTc 450 2): ' + t.score);
  // odd inputs
  const odd = async (qt, hr) => page.evaluate(([qt, hr]) => { QT.set(Object.assign({}, { sex: 'm', age: '', qt: qt, hr: hr, base: '', k: '', qrs: false, loop: false, mi: false, hf: false, sepsis: false, nd: '0' })); const a = QT.analyse(); return a.need ? 'need' : a.err ? a.err : 'ok'; }, [qt, hr]);
  for (const [q, h, want] of [['', '', 'need'], ['400', '', 'need'], ['abc', '60', 'need'], ['0', '60', 'bad'], ['-400', '60', 'need'], ['1e3', '60', 'need'], ['149', '60', 'bad'], ['150', '60', 'ok'], ['800', '60', 'ok'], ['801', '60', 'bad'], ['400', '19', 'bad'], ['400', '20', 'ok'], ['400', '300', 'ok'], ['400', '301', 'bad'], ['400', '0', 'bad'], ['400,5', '60', 'ok']])
    check(await odd(q, h) === want, `QT "${q}" HR "${h}": wanted ${want}`);
  check(!/NaN|Infinity|undefined/.test(await page.textContent('.wrap')), 'NaN, Infinity or undefined on the page');
  // drug tiers from the review table, and labels
  const tier = (n) => page.evaluate((n) => { const d = QT.db.find((d) => d.n === n); return d ? d.t : null; }, n);
  for (const [n, want] of [['Haloperidol', 'h'], ['Amiodarone', 'h'], ['Sotalol', 'h'], ['Ondansetron', 's'], ['Citalopram', 's'], ['Amitriptyline', 's'], ['Azithromycin', 'c'], ['Levofloxacin', 'c'], ['Metformin', ''], ['Amlodipine', '']])
    check(await tier(n) === want, `${n}: tier ${await tier(n)}, wanted ${want}`);
  check(await page.evaluate(() => QT.db.every((d) => d.t || d.u)), 'a drug has neither a tier nor a label');
  check(await page.evaluate(() => QT.db.filter((d) => d.u).every((d) => /^[0-9a-f-]{36}$/.test(d.u) && /^\d{8}$/.test(d.e))), 'a label id or date is malformed');
  check(await page.evaluate(() => QT.db.filter((d) => d.g === '-').every((d) => !d.u && !d.x)), 'a drug with no label shows label text');
  check(await page.evaluate(() => QT.db.filter((d) => ['B', 'C', 'W'].includes(d.g)).every((d) => d.x && d.x.length)), 'a drug graded B, C or W has no quoted sentence');
  check((await page.evaluate(() => QT.search('zofran').map((d) => d.n)))[0] === 'Ondansetron', 'zofran did not find Ondansetron first');
  // pairs and additive alert
  await page.click('[data-tab=look]');
  const pick = async (q) => { await page.fill('#q', q); await page.click('#sug button'); };
  await page.evaluate(() => QT.set({ sex: '', age: '', qt: '', hr: '', base: '', k: '', qrs: false, loop: false, mi: false, hf: false, sepsis: false, nd: 'auto' }));
  await pick('haloperidol');
  check(await page.$('#alerts .alert.bad') === null, 'one flagged drug: the red alert should not show');
  await pick('ondansetron');
  check(await page.$('#alerts .alert.bad') !== null, 'two flagged drugs: red alert missing');
  await pick('ketoconazole'); await pick('dofetilide');
  check(/Ketoconazole \+ Dofetilide/.test(await page.textContent('#alerts')), 'ketoconazole and dofetilide: pair warning missing');
  await page.fill('#q', 'zzzzqq');
  check(/Not found/.test(await page.textContent('#sug')), 'no "Not found" for a name that does not exist');
  await page.click('[data-sub=browse]'); await page.fill('#bq', 'ond');
  check(/Ondansetron/.test(await page.textContent('#blist')), 'browse search did not find Ondansetron');
  console.log(`${total - failed} of ${total} QT checks pass` + (errors.length ? ', page errors: ' + errors : ''));
  await browser.close();
  process.exitCode = failed || errors.length ? 1 : 0;
})();
