// Test for apps/kidney-toxicity-checker.html: KDIGO staging at the cut-offs, odd creatinine values, drug classes for the triple-whammy flag.
// node tools/test-kidney-toxicity.js (needs Playwright)
const path = require('path'), { chromium } = require('playwright');
const day = (n) => new Date(Date.UTC(2027, 0, 1 + n)).toISOString().slice(0, 10);
const cr = (...a) => a.map(([d, mg]) => ({ d: day(d), mg }));
const STAGE = [ // name, case, expected stage (null: no result)
  ['no values', { cr: [] }, null],
  ['same as baseline', { base: '1.0', cr: cr([0, 1.0]) }, 0],
  ['1.49 x baseline', { base: '1.0', cr: cr([0, 1.49]) }, 0],
  ['1.5 x baseline', { base: '1.0', cr: cr([0, 1.5]) }, 1],
  ['1.99 x baseline', { base: '1.0', cr: cr([0, 1.99]) }, 1],
  ['2.0 x baseline', { base: '1.0', cr: cr([0, 2.0]) }, 2],
  ['2.99 x baseline', { base: '1.0', cr: cr([0, 2.99]) }, 2],
  ['3.0 x baseline', { base: '1.0', cr: cr([0, 3.0]) }, 3],
  ['4.0 mg/dL from 2.0', { base: '2.0', cr: cr([0, 4.0]) }, 3],
  ['3.9 mg/dL from 1.9', { base: '1.9', cr: cr([0, 3.9]) }, 2],
  ['rise 0.3 in 1 day, no baseline', { cr: cr([0, 0.8], [1, 1.1]) }, 1],
  ['rise 0.3 over 3 days, no baseline', { cr: cr([0, 0.8], [3, 1.1]) }, 0],
  ['rise 0.2 in 1 day', { cr: cr([0, 0.8], [1, 1.0]) }, 0],
  ['urine output stage 2', { base: '1.0', uo: 2, cr: cr([0, 1.0]) }, 2],
  ['urine output below creatinine stage', { base: '1.0', uo: 1, cr: cr([0, 2.5]) }, 2],
  ['dialysis started', { base: '1.0', rrt: true, cr: cr([0, 1.0]) }, 3],
  ['umol/L entered as 88.4', { unit: 'um', base: '88.4', cr: cr([0, 88.4 / 88.4]) }, 0],
  ['dates out of order', { base: '1.0', cr: cr([5, 2.0], [0, 1.0]) }, 2]
];
const BAD = ['', '0', '-1', 'abc', '1e3', '100', '0.05'];
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('file://' + path.join(__dirname, '../apps/kidney-toxicity-checker.html'));
  let failed = 0, total = 0;
  const check = (ok, what) => { total++; if (!ok) { failed++; console.log('FAIL ' + what); } };
  for (const [name, c, want] of STAGE) {
    const got = await page.evaluate((c) => { KT.set(Object.assign({ unit: 'mg', base: '', uo: 0, rrt: false, ex: [] }, c)); const a = KT.analyse(); return a ? a.stage : null; }, c);
    check(got === want, `${name}: stage ${got}, wanted ${want}`);
  }
  await page.evaluate(() => KT.set({ unit: 'mg', base: '', uo: 0, rrt: false, cr: [], ex: [] }));
  await page.click('[data-tab=case]');
  for (const v of BAD) {
    await page.fill('#cd', day(0)); await page.fill('#cv', v); await page.click('#addCr');
    check((await page.evaluate(() => KT.S().cr.length)) === 0, `creatinine "${v}" was accepted`);
  }
  await page.fill('#cv', '1,2'); await page.click('#addCr');
  check((await page.evaluate(() => KT.S().cr.length)) === 1, 'comma decimal "1,2" was not accepted');
  check(!/NaN|Infinity|undefined/.test(await page.textContent('.wrap')), 'NaN, Infinity or undefined on the page');
  const cls = await page.evaluate(() => { const o = {}; KT.DB.forEach((d) => { (o[d.c || '-'] = o[d.c || '-'] || []).push(d.n); }); return o; });
  for (const n of ['Ibuprofen', 'Naproxen', 'Diclofenac', 'Ketorolac']) check(cls.nsaid.includes(n), n + ' is not an NSAID');
  for (const n of ['Lisinopril', 'Captopril', 'Losartan', 'Valsartan', 'Enalapril']) check(cls.raas.includes(n), n + ' is not an ACE inhibitor or ARB');
  for (const n of ['Furosemide', 'Hydrochlorothiazide', 'Spironolactone']) check(cls.diur.includes(n), n + ' is not a diuretic');
  check(cls.raas.every((n) => /pril|sartan/i.test(n)), 'a drug is wrongly in the ACE inhibitor or ARB class: ' + cls.raas.filter((n) => !/pril|sartan/i.test(n)));
  check(!cls.raas.concat(cls.nsaid, cls.diur).includes('Amlodipine'), 'amlodipine in a triple-whammy class');
  await page.click('[data-tab=look]');
  const pick = async (q) => { await page.fill('#q', q); await page.click('#sug button'); };
  await pick('ibuprofen'); await pick('lisinopril');
  check(await page.$('#alerts .alert:not(.bad)') !== null && await page.$('#alerts .alert.bad') === null, 'two classes: expected the amber note, not the red alert');
  await pick('furosemide');
  check(await page.$('#alerts .alert.bad') !== null, 'three classes: red triple-whammy alert missing');
  await page.click('[data-rm="Ibuprofen"]'); await pick('aspirin');
  check(await page.$('#alerts .alert:not(.bad)') !== null && await page.$('#alerts .alert.bad') === null && /no source/.test(await page.textContent('#alerts')), 'aspirin as the only NSAID: expected the amber note with the N/A dose line, not the red alert');
  await pick('ibuprofen');
  check(await page.$('#alerts .alert.bad') !== null, 'aspirin plus ibuprofen: red alert missing');
  for (const n of ['Ibuprofen', 'Vancomycin', 'Ceftriaxone', 'Metformin']) { await page.click('[data-rm="' + n + '"]').catch(() => {}); }
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('ibuprofen'); await pick('ceftriaxone'); await pick('atenolol');
  const sc = await page.textContent('#cards');
  check(/Prerenal[^:]*: StatPearls; US label: .{0,40}renal toxicity/i.test(sc), 'ibuprofen: prerenal row with the label sentence missing');
  check(/Postrenal[^:]*: US label: .{0,60}Urolithiasis/.test(sc), 'ceftriaxone: postrenal row with the label sentence missing');
  check(/N\/A: no mechanism line/.test(sc), 'atenolol: expected N/A for the site of injury');
  check(!/Prerenal[^:]*: [^.]*atenolol/i.test(sc), 'atenolol wrongly has a prerenal row');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('pregabalin'); await pick('indinavir'); await pick('cimetidine');
  const nl = await page.textContent('#cards');
  check((nl.match(/US label, kidney lines:\s*N\/A/g) || []).length === 2, 'drugs with no label line should say N/A (expected 2)');
  check(!/found no kidney-injury line|No US label text found/.test(nl), 'old no-line wording is still shown');
  check(/creatinine/i.test(nl), 'cimetidine label line on creatinine missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('ibuprofen');
  const ib = await page.textContent('#cards');
  check(/papillary necrosis/i.test(ib) && /Bennett 1996/.test(ib) && /Atta 1997/.test(ib), 'ibuprofen papillary necrosis paper line missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('lithium'); await pick('acyclovir');
  const la = await page.textContent('#cards');
  check(/nephrogenic diabetes insipidus/i.test(la) && /Oliveira 2010/.test(la), 'lithium diabetes insipidus paper line missing');
  check(/haemolytic uraemic/i.test(la) && /US label, Warnings/.test(la), 'acyclovir TTP/HUS label line missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('zoledronic'); await pick('amphotericin'); await pick('ciclosporin');
  const zc = await page.textContent('#cards');
  check(/Wu 2023/.test(zc) && /Raymond 1988/.test(zc) && /Acott 2012/.test(zc), 'zoledronic acid / amphotericin B / ciclosporin paper lines missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('ketorolac'); await pick('tacrolimus');
  const kt = await page.textContent('#cards');
  check(/Papillary necrosis and chronic kidney insufficiency/.test(kt) && /higher with tacrolimus/.test(kt), 'ketorolac NSAID papillary line or tacrolimus BK line missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('colistin');
  check(/Ordooei Javan 2015/.test(await page.textContent('#cards')), 'colistin paper line missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('polymyxin');
  check(/Zavascki 2017/.test(await page.textContent('#cards')), 'polymyxin B paper line missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('nivolumab'); await pick('mannitol'); await pick('trimethoprim');
  const m16 = await page.textContent('#cards');
  check(/Barbir 2024/.test(m16) && /Nomani 2014/.test(m16) && /Yokoyama 2022/.test(m16), 'new PubMed lines for nivolumab, mannitol or trimethoprim missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('ibuprofen');
  const ml = await page.$eval('#cards a[href*="mims.com"]', (a) => a.href + '|' + a.rel);
  check(/mims\.com\/thailand\/drug\/semanticsearch\?q=Ibuprofen\|noopener/.test(ml), 'MIMS link on the card is wrong: ' + ml);
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('gadobutrol');
  const gd = await page.textContent('#cards');
  check(/Martino 2021/.test(gd) && /Not in DIRIL/i.test(gd), 'gadobutrol card should show the Martino 2021 line and Not in DIRIL');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('mesalazine'); await pick('colchicine'); await pick('sunitinib');
  const b1 = await page.textContent('#cards');
  check(/Moss 2022/.test(b1) && /Medani 2016/.test(b1) && /Abbas 2015/.test(b1), 'batch 1 PubMed lines for mesalazine, colchicine or sunitinib missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('fenofibrate'); await pick('carbamazepine');
  const b2 = await page.textContent('#cards');
  check(/Ncube 2012/.test(b2) && /Eijgenraam 1997/.test(b2), 'batch 2 PubMed lines for fenofibrate or carbamazepine missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('voriconazole'); await pick('ibandronate');
  const b3 = await page.textContent('#cards');
  check(/Kim 2016/.test(b3) && /Bobba 2006/.test(b3), 'batch 3 PubMed lines for voriconazole or ibandronate missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('metformin'); await pick('amiodarone');
  const b4 = await page.textContent('#cards');
  check(/Inzucchi 2014/.test(b4) && /Animal data only/.test(b4), 'batch 4 lines for metformin or amiodarone missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('phenazopyridine'); await pick('carboplatin'); await pick('bacitracin');
  const b5 = await page.textContent('#cards');
  check(/Singh 2014/.test(b5) && /Kintzel 2001/.test(b5) && /Wang 2008/.test(b5), 'batch 5 lines for phenazopyridine, carboplatin or bacitracin missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('capecitabine'); await pick('dasatinib'); await pick('isotretinoin');
  const b6 = await page.textContent('#cards');
  check(/Pelegrin Mateo 2024/.test(b6) && /Adegbite 2023/.test(b6) && /Forouzani-Haghighi 2020/.test(b6), 'batch 6 lines for capecitabine, dasatinib or isotretinoin missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('quetiapine'); await pick('risperidone');
  const b7 = await page.textContent('#cards');
  check(/Yamada 2018/.test(b7) && /Oshima 2023/.test(b7) && /Ong 2024/.test(b7), 'batch 7 lines for quetiapine or risperidone missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('clomipramine'); await pick('duloxetine'); await pick('tizanidine'); await pick('delavirdine');
  const b8 = await page.textContent('#cards');
  check(/Onishi 2007/.test(b8) && /Purvez 2026/.test(b8) && /Brucculeri 2021/.test(b8) && /Castro 2002/.test(b8), 'batch 8 lines for clomipramine, duloxetine, tizanidine or delavirdine missing');
  await page.evaluate(() => { document.querySelectorAll('[data-rm]').forEach((b) => b.click()); });
  await pick('amiloride'); await pick('eplerenone'); await pick('bumetanide'); await pick('bosentan'); await pick('nitrofurantoin'); await pick('phenformin');
  const b9 = await page.textContent('#cards');
  check(/Unruh 2017/.test(b9) && /Ji 2025/.test(b9) && /Patschan 2019/.test(b9) && /Di Poi 2023/.test(b9) && /Anupama 2021/.test(b9) && /Conlay 1976/.test(b9), 'batch 9 lines missing');
  await page.fill('#q', 'paracetamol');
  check((await page.textContent('#sug button')).startsWith('Acetaminophen'), 'paracetamol did not find Acetaminophen first');
  await page.fill('#q', 'advil');
  const adv = await page.textContent('#sug button');
  check(/Advil\s*\u2192\s*Ibuprofen/.test(adv), 'brand Advil did not lead to Ibuprofen: ' + adv);
  await page.fill('#q', 'lipitor');
  check(/Lipitor\s*\u2192\s*Atorvastatin/.test(await page.textContent('#sug button')), 'brand Lipitor did not lead to Atorvastatin');
  await page.fill('#q', 'zzzzqq');
  check(await page.$eval('#sug', (e) => e.hidden), 'suggestions open for a name that does not exist');
  console.log(`${total - failed} of ${total} kidney checks pass` + (errors.length ? ', page errors: ' + errors : ''));
  await browser.close();
  process.exitCode = failed || errors.length ? 1 : 0;
})();
