// Which apps include each drug: writes drugs.js, used by the search in hub.js.
//   node tools/drug-index.js          reads the apps on the live site
//   node tools/drug-index.js FOLDER   reads FOLDER/<app slug>.html instead
// A drug counts for an app when its name is there at least MIN times. Most mentions first, with less weight in a long app.
// Add a name to NAMES to make it searchable. Run this again after an app gains or loses drugs.
const fs = require('fs'), path = require('path');
const MED = new Function('var MED = {}, window = { set MED(v) { MED = v; } };' + fs.readFileSync(path.join(__dirname, '../apps.js'), 'utf8') + ';return MED;')();
const MIN = 3, SITE = 'https://warodom-md.github.io';

const NAMES = `
amlodipine nifedipine felodipine lercanidipine manidipine nicardipine diltiazem verapamil
enalapril lisinopril ramipril perindopril captopril losartan valsartan candesartan irbesartan olmesartan telmisartan azilsartan sacubitril
atenolol bisoprolol carvedilol metoprolol nebivolol propranolol labetalol esmolol
hydrochlorothiazide chlorthalidone indapamide metolazone furosemide bumetanide torsemide spironolactone eplerenone finerenone amiloride triamterene acetazolamide mannitol tolvaptan
hydralazine methyldopa clonidine doxazosin prazosin minoxidil nitroglycerin isosorbide nitroprusside ivabradine vericiguat ranolazine
amiodarone dronedarone digoxin adenosine atropine lidocaine procainamide quinidine disopyramide flecainide propafenone mexiletine sotalol ibutilide dofetilide vernakalant
warfarin heparin enoxaparin fondaparinux apixaban rivaroxaban dabigatran edoxaban idarucizumab andexanet aspirin clopidogrel ticagrelor prasugrel tranexamic
atorvastatin rosuvastatin simvastatin pravastatin pitavastatin fluvastatin lovastatin ezetimibe bempedoic fenofibrate gemfibrozil bezafibrate pemafibrate evolocumab alirocumab inclisiran cholestyramine colesevelam icosapent lomitapide
metformin gliclazide glipizide glimepiride glibenclamide pioglitazone sitagliptin linagliptin vildagliptin saxagliptin alogliptin gemigliptin empagliflozin dapagliflozin canagliflozin liraglutide dulaglutide semaglutide tirzepatide lixisenatide acarbose repaglinide mitiglinide insulin glargine degludec detemir aspart lispro glulisine
levothyroxine liothyronine methimazole propylthiouracil carbimazole
salbutamol terbutaline fenoterol formoterol salmeterol indacaterol olodaterol vilanterol ipratropium tiotropium umeclidinium glycopyrronium aclidinium budesonide beclomethasone fluticasone mometasone ciclesonide montelukast theophylline aminophylline roflumilast omalizumab mepolizumab benralizumab dupilumab tezepelumab azithromycin
rifampicin rifapentine rifabutin isoniazid pyrazinamide ethambutol levofloxacin moxifloxacin bedaquiline linezolid clofazimine delamanid pretomanid cycloserine ethionamide prothionamide amikacin streptomycin
dolutegravir bictegravir raltegravir cabotegravir efavirenz rilpivirine nevirapine doravirine etravirine tenofovir emtricitabine lamivudine abacavir zidovudine darunavir atazanavir lopinavir ritonavir lenacapavir fostemsavir
cefepime trimoxazole acyclovir amoxicillin ampicillin penicillin ceftriaxone cefazolin ceftazidime cefixime meropenem imipenem ertapenem piperacillin vancomycin colistin doxycycline clarithromycin erythromycin ciprofloxacin ofloxacin clindamycin metronidazole gentamicin nitrofurantoin fosfomycin cotrimoxazole trimethoprim fluconazole itraconazole voriconazole amphotericin flucytosine acyclovir valacyclovir ganciclovir valganciclovir oseltamivir sofosbuvir
atovaquone proguanil mefloquine primaquine tafenoquine artesunate artemether chloroquine praziquantel albendazole ivermectin rifaximin loperamide dexamethasone
morphine oxycodone fentanyl methadone tramadol codeine hydromorphone buprenorphine pethidine naloxone paracetamol ibuprofen naproxen diclofenac celecoxib etoricoxib gabapentin pregabalin amitriptyline duloxetine
prednisolone prednisone methylprednisolone hydrocortisone methotrexate leflunomide sulfasalazine hydroxychloroquine azathioprine mycophenolate cyclophosphamide cyclosporine tacrolimus rituximab belimumab anifrolumab tocilizumab adalimumab etanercept infliximab secukinumab tofacitinib baricitinib upadacitinib colchicine allopurinol febuxostat probenecid denosumab alendronate zoledronic
phenytoin valproate carbamazepine phenobarbital levetiracetam midazolam propofol ketamine etomidate rocuronium succinylcholine norepinephrine epinephrine dopamine dobutamine vasopressin milrinone
omeprazole famotidine metoclopramide acetylcysteine albumin octreotide
sulbactam cefoperazone ceftolozane avibactam ceftaroline doripenem teicoplanin daptomycin cephalexin entecavir
cefuroxime cefoxitin cefdinir cefotaxime aztreonam cefiderocol famciclovir nirmatrelvir bivalirudin tirofiban eptifibatide ertugliflozin exenatide miglitol topiramate lacosamide memantine amantadine pramipexole risperidone venlafaxine lithium levocetirizine risedronate ibandronate mirabegron solifenacin
tobramycin plazomicin cloxacillin dicloxacillin nafcillin oxacillin benzathine cefadroxil cefaclor cefprozil cefpodoxime cefditoren cefotetan ceftobiprole vaborbactam relebactam durlobactam enmetazobactam norfloxacin sitafloxacin delafloxacin minocycline tigecycline eravacycline omadacycline tinidazole tedizolid telavancin dalbavancin oritavancin polymyxin isavuconazole posaconazole caspofungin micafungin anidulafungin terbinafine ribavirin letermovir peramivir baloxavir remdesivir
roxithromycin fidaxomicin lincomycin chloramphenicol tetracycline fusidic gemifloxacin ceftibuten cefradine sultamicillin temocillin pivmecillinam sulopenem gepotidacin methenamine lefamulin quinupristin aminosalicylic
`.trim().split(/\s+/);

(async () => {
  const apps = MED.groups.flatMap((g) => g[3].map((a) => ({ slug: a[0], urls: [a[3].split('#')[0]].concat(((a[4] || {}).also || []).filter((u) => u[0] === '/')) })));
  const count = {};
  await Promise.all(apps.map(async (a) => {
    let text = '';
    for (const u of a.urls) {
      if (process.argv[2]) { if (u === a.urls[0]) text += fs.readFileSync(path.join(process.argv[2], a.slug + '.html'), 'utf8'); continue; }
      const r = await fetch(SITE + u.replace(/^(?!\/)/, '/'));
      if (!r.ok) throw new Error(u + ' ' + r.status); // never write a list with an app missing
      text += await r.text();
    }
    const n = count[a.slug] = { all: 0 };
    for (const x of text.replace(/base64,[A-Za-z0-9+/=]+/g, ' ').replace(/\\[nrt]/g, ' ').toLowerCase().match(/[a-z]{5,}/g) || []) { n[x] = (n[x] || 0) + 1; n.all++; }
  }));
  const weight = (s, d) => count[s][d] / Math.sqrt(count[s].all);
  const lines = [], none = [];
  [...new Set(NAMES)].sort().forEach((d) => {
    const at = apps.map((a) => a.slug).filter((s) => (count[s][d] || 0) >= MIN).sort((a, b) => weight(b, d) - weight(a, d));
    if (at.length) lines.push(`  ${d}: '${at.join(' ')}'`); else none.push(d);
  });
  fs.writeFileSync(path.join(__dirname, '../drugs.js'), '// Written by tools/drug-index.js: the apps that include each drug, where it matters most first. Do not edit by hand.\nMED.drugs = {\n' + lines.join(',\n') + '\n};\n');
  console.log(lines.length + ' drugs. In no app: ' + none.join(' '));
})();
