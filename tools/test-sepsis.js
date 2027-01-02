// Dose test for apps/sepsis.html: usual and extreme body sizes, pressures and norepinephrine doses. node tools/test-sepsis.js (needs Playwright)
const path = require('path'), { chromium } = require('playwright');
// sex, height, weight, HR, SBP, DBP, then the text expected in the MAP, shock index, 30 mL/kg and 10 mL/kg boxes
const CASES = [
  ['m', '170', '60', '110', '90', '50', '63 mmHg', '2.2', '1980 mL', '660 mL'], // ideal 66.0 kg, even when lighter
  ['f', '160', '55', '100', '120', '80', '93 mmHg', '1.25', '1572 mL', '524 mL'], // ideal 52.4 kg
  ['m', '170', '120', '140', '80', '40', '53 mmHg', '3.5', '2628 mL', '876 mL'], // BMI 41.5: adjusted 87.6 kg
  ['m', '170', '70', '128', '82', '42', '55 mmHg', '3.05', '1980 mL', '660 mL'], // just above 3 must not read as 3
  ['f', '150', '30', '', '', '', '–', '–', '1299 mL', '433 mL'],
  ['', '170', '60', '', '', '', '–', '–', '–', '–'], // no sex
  ['m', '', '60', '', '90', '', '–', '–', '–', '–'],
  ['m', '17', '60', '', '', '', '–', '–', 'N/A', 'N/A'],
  ['f', '160', '600', '0', '60', '90', 'N/A', 'N/A', 'N/A', 'N/A'], // diastolic above systolic
  ['f', 'abc', '-5', '1e3', '999', '50', 'N/A', 'N/A', 'N/A', 'N/A']
];
const PUMP = [ // weight, dose, mg in 250 mL, expected rate
  ['60', '0.05', 4, '11.3 mL/h'], ['60', '0.05', 8, '5.6 mL/h'], ['70', '0,25', 4, '65.6 mL/h'], ['30', '0.01', 8, '0.6 mL/h'],
  ['300', '3', 4, '3375 mL/h'], ['60', '30', 4, 'N/A'], ['60', '0', 4, 'N/A'], ['', '0.05', 4, '–']
];
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('file://' + path.join(__dirname, '../apps/sepsis.html'));
  let failed = 0;
  const fail = (m) => { failed++; console.log('FAIL ' + m); };
  const boxes = () => page.$$eval('#out .tile b', (a) => a.map((b) => b.textContent));
  const clean = async (m) => { if (/NaN|Infinity|undefined/.test(await page.textContent('.wrap'))) fail(m + ': NaN, Infinity or undefined shown'); };
  for (const [sex, ht, wt, hr, sbp, dbp, ...want] of CASES) {
    await page.reload();
    if (sex) await page.click(`[data-sex=${sex}]`);
    for (const [id, v] of Object.entries({ ht, wt, hr, sbp, dbp })) await page.fill('#' + id, v);
    const got = await boxes(), name = [sex, ht, wt, hr, sbp, dbp].join('/');
    if (got.join('|') !== want.join('|')) fail(`${name}: ${got.join('|')}`);
    await clean(name);
  }
  for (const [wt, dose, mg, want] of PUMP) {
    await page.reload();
    await page.fill('#wt', wt);
    await page.click(`[data-mg="${mg}"]`);
    await page.fill('#dose', dose);
    const got = await page.textContent('#rate');
    if (got !== want) fail(`pump ${wt} kg ${dose} ${mg} mg: ${got}`);
    await clean('pump ' + wt + ' ' + dose);
  }
  // every antibiotic source opens, in both languages
  await page.reload();
  for (const lang of [0, 1]) {
    for (const set of ['com', 'hosp']) {
      await page.click(`[data-set=${set}]`);
      for (const s of await page.$$eval('[data-src]', (a) => a.map((b) => b.dataset.src))) {
        await page.click(`[data-src=${s}]`);
        if (!(await page.$$('#abx .ab li')).length) fail(`antibiotics ${set} ${s} is empty`);
        await clean(`antibiotics ${set} ${s}`);
      }
    }
    if (!lang) await page.click('#langBtn');
  }
  // the clock: antibiotics turn late after 1 hour (3 hours for possible sepsis), and New patient clears the case
  const late = (id) => page.$eval(`[data-step=${id}]`, (e) => e.classList.contains('late'));
  const start = async (minutes) => { await page.evaluate((m) => localStorage.setItem('sep-case', JSON.stringify({ t0: Date.now() - m * 6e4, due: 60, done: {} })), minutes); await page.reload(); };
  await start(59); if (await late('abx')) fail('antibiotics late at 59 min');
  await start(61); if (!(await late('abx'))) fail('antibiotics not late at 61 min');
  if (await late('fluid')) fail('fluids late at 61 min');
  await page.click('[data-due="180"]'); if (await late('abx')) fail('possible sepsis late at 61 min');
  await start(181); if (!(await late('fluid'))) fail('fluids not late at 181 min');
  await page.click('[data-tick=abx]'); if (!(await late('abx'))) fail('antibiotics given after the limit must stay marked late');
  await page.click('#reset'); await page.click('#reset');
  if ((await page.textContent('#clock')) !== '00:00' || (await page.$('[data-tick][aria-pressed=true]'))) fail('New patient did not clear the case');
  await start(25 * 60); if ((await page.textContent('#clock')) !== '00:00') fail('a case a day old is still running');
  console.log((failed ? failed + ' failed' : 'Sepsis dose test passes') + (errors.length ? ', page errors: ' + errors : ''));
  await browser.close();
  process.exitCode = failed || errors.length ? 1 : 0;
})();
