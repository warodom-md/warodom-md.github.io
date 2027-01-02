// Dose test for apps/anaphylaxis.html: usual and extreme weights, adult and child. node tools/test-anaphylaxis.js (needs Playwright)
const path = require('path'), { chromium } = require('playwright');
const CASES = [ // patient, weight typed, big answer, warning shown, a line that must be in the drug list
  ['adult', '', '0.3–0.5 mg = 0.3–0.5 mL', false, '10–20 mL/kg'],
  ['adult', '70', '0.3–0.5 mg = 0.3–0.5 mL', false, '700–1400 mL'],
  ['adult', '40', '0.3–0.4 mg = 0.3–0.4 mL', false, '400–800 mL'],
  ['adult', '250', '0.3–0.5 mg = 0.3–0.5 mL', false, '2500–5000 mL'],
  ['adult', '34', 'N/A', true, '10–20 mL/kg'],
  ['adult', '0', 'N/A', true, '10–20 mL/kg'],
  ['adult', '700', 'N/A', true, '10–20 mL/kg'],
  ['child', '', 'Enter weight', false, '0.25 mg/kg'],
  ['child', '1', '0.01 mg = 0.01 mL', false, '10–20 mL'],
  ['child', '12.5', '0.13 mg = 0.13 mL', false, '125–250 mL'],
  ['child', '12,5', '0.13 mg = 0.13 mL', false, '125–250 mL'],
  ['child', '20', '0.2 mg = 0.2 mL', false, '80–100 mg'],
  ['child', '30', '0.3 mg = 0.3 mL', false, '120–100 mg', true],
  ['child', '80', '0.3 mg = 0.3 mL', true, '800–1600 mL'],
  ['child', '81', 'N/A', true, '10–20 mL/kg'],
  ['child', '0', 'N/A', true, '10–20 mL/kg'],
  ['child', '-5', 'N/A', true, '10–20 mL/kg'],
  ['child', 'abc', 'N/A', true, '10–20 mL/kg'],
  ['child', '1e3', 'N/A', true, '10–20 mL/kg']
];
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('file://' + path.join(__dirname, '../apps/anaphylaxis.html'));
  let failed = 0;
  for (const [who, typed, big, warns, line, absent] of CASES) {
    await page.click(`[data-p=${who}]`);
    await page.fill('#wt', typed);
    const got = await page.textContent('#big'), warn = await page.$('#warn'), list = await page.textContent('#adj');
    const ok = got === big && !!warn === warns && list.includes(line) !== !!absent && !/NaN|Infinity|undefined/.test(await page.textContent('.wrap'));
    if (!ok) { failed++; console.log(`FAIL ${who} "${typed}": got "${got}", warning ${!!warn}`); }
  }
  console.log(`${CASES.length - failed} of ${CASES.length} dose cases pass` + (errors.length ? ', page errors: ' + errors : ''));
  await browser.close();
  process.exitCode = failed || errors.length ? 1 : 0;
})();
