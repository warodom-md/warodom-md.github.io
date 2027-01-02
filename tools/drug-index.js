// Which apps include each drug, for drugs.js, used by the search in hub.js. tools/collect.js runs this with the text of every app.
// A drug counts for an app when its name is there at least MIN times. Apps that give its dose first, then most mentions, with less weight in a long app; LAST apps after the rest.
// Add a name to NAMES to make it searchable.
const MIN = 3;
// What an app gives for a drug, shown under its name in the search (the words are in hub.js, WORDS, gives).
// Each pattern finds the app's own entries: a drug in one gets that text, and a drug the app only mentions shows "Includes".
// The first that fits counts. A list of names stands for itself. If an app is rebuilt in another form, tools/collect.js says that its pattern finds nothing.
const GIVES = {
  'kidney-dose-helper': [['kidney', /\bid:"[^"]+",name:"([^"]+)"/g]],
  'opiod-dose': [['opioid', /nameEn:`([^`]+)`/g]],
  'dm-guide': [['dose', /genericName:"([^"]+)"/g]],
  'dld-guide': [['dose', /genericName:"([^"]+)"/g]],
  'ht-guide': [['dose', /genericName:"([^"]+)"/g]],
  'anti-arrhythmics': [['dose', /genericName:"([^"]+)"/g]],
  'diuretics': [['dose', /\bD\("[^"]+","([^"]+)"/g]],
  'bronchodilator': [['dose', /substance:"([^"]+)"/g]],
  'tb-guide': [['dose', /code:"[^"]+",name:"([^"]+)"/g]],
  'hiv-guide': [['dose', /"id": "[^"]+",\s*"name": "([^"]+)"/g]],
  'travel-med-guide': [['dose', /name:"([^"]+)",dose:/g]],
  'sepsis': [['dose', /'([A-Z][^']{3,70}? \d[\d.]* ?m?g IV)/g]],
  'thyroid-guide': [['dose', /\{n:'([^']+)',s:/g], ['dose', ['levothyroxine']]],
  'warfarin': [['inr', ['warfarin']], ['warfarin', /\['(?:up|down)','(?!highly improbable)[a-z ]+','([^']+)'/g], ['warfarin', /name:'[^']+',re:\/([^/]+)\//g]],
  'cardio-helper': [['inr', ['warfarin']], ['dose', /\bn:'([^']+)',s:[\d.]/g], ['dose', ['apixaban', 'rivaroxaban', 'dabigatran', 'edoxaban']],
    ['warfarin', /\['(?:up|down)','(?!highly improbable)[a-z ]+','([^']+)'/g], ['warfarin', /name:'[^']+',re:\/([^/]+)\//g]],
  'pathogen-map': [['infection', /\b[fa]:\[((?:'[^']*',?\s*)+)\]/g]],
  'toxicology-guide': [['poison', /\b(?:name|alt):\[?"([^"]+)"/g]],
  'genes-finder': [['gene', /synonyms:\[([^\]]+)\]/g]],
  'dili-timeline': [['liver', /(?:^|[;"`'\n])([A-Z][^|;"]{2,60})\|[A-EX]/g], ['liver', /\bd\("[^"]+","([^"]+)"/g]],
  'kidney-toxicity-checker': [['aki', /"n":"([^"]+)"/g]],
  'qt-drug-checker': [['qt', /"n":"([^"]+)"/g]]
};
const DOSE = ['kidney', 'dose', 'opioid', 'inr']; // the apps that give a dose for the drug come first

// These list drugs for their side effects and give no dose, so the search shows them after every other app that has the drug.
const LAST = ['dili-timeline', 'kidney-toxicity-checker', 'qt-drug-checker', 'delirium-helper'];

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
morphine oxycodone fentanyl methadone tramadol codeine hydromorphone buprenorphine pethidine naloxone flumazenil paracetamol ibuprofen naproxen diclofenac celecoxib etoricoxib gabapentin pregabalin amitriptyline duloxetine
prednisolone prednisone methylprednisolone hydrocortisone methotrexate leflunomide sulfasalazine hydroxychloroquine azathioprine mycophenolate cyclophosphamide cyclosporine tacrolimus rituximab belimumab anifrolumab tocilizumab adalimumab etanercept infliximab secukinumab tofacitinib baricitinib upadacitinib colchicine allopurinol febuxostat probenecid denosumab alendronate zoledronic
phenytoin valproate carbamazepine phenobarbital levetiracetam midazolam propofol ketamine etomidate rocuronium succinylcholine norepinephrine epinephrine dopamine dobutamine vasopressin milrinone
omeprazole famotidine metoclopramide acetylcysteine albumin octreotide
fomepizole pralidoxime thiosulfate silymarin benztropine diphenhydramine chlorpheniramine thiopental pyridoxine
dimercaprol succimer dantrolene cyproheptadine bromocriptine ethanol phytomenadione glucagon deferoxamine capsaicin ondansetron haloperidol trazodone clonazepam lorazepam
sulbactam cefoperazone ceftolozane avibactam ceftaroline doripenem teicoplanin daptomycin cephalexin entecavir
cefuroxime cefoxitin cefdinir cefotaxime aztreonam cefiderocol famciclovir nirmatrelvir bivalirudin tirofiban eptifibatide ertugliflozin exenatide miglitol topiramate lacosamide memantine amantadine pramipexole risperidone venlafaxine lithium levocetirizine risedronate ibandronate mirabegron solifenacin
tobramycin plazomicin cloxacillin dicloxacillin nafcillin oxacillin benzathine cefadroxil cefaclor cefprozil cefpodoxime cefditoren cefotetan ceftobiprole vaborbactam relebactam durlobactam enmetazobactam norfloxacin sitafloxacin delafloxacin minocycline tigecycline eravacycline omadacycline tinidazole tedizolid telavancin dalbavancin oritavancin polymyxin isavuconazole posaconazole caspofungin micafungin anidulafungin terbinafine ribavirin letermovir peramivir baloxavir remdesivir
roxithromycin fidaxomicin lincomycin chloramphenicol tetracycline fusidic gemifloxacin ceftibuten cefradine sultamicillin temocillin pivmecillinam sulopenem gepotidacin methenamine lefamulin quinupristin aminosalicylic
ketorolac cisplatin carboplatin baclofen pyridostigmine deferasirox deferiprone deferoxamine
cetirizine benzbromarone
abiraterone ajmaline albuterol alfuzosin amifampridine amisulpride anagrelide apomorphine aprepitant arsenic asenapine atomoxetine azimilide bicalutamide boceprevir bosutinib brompendol buserelin cabozantinib ceritinib chlorpromazine cibenzoline citalopram clomipramine clozapine crizotinib dasatinib daunorubicin degarelix deutetrabenazine dexmedetomidine dolasetron domperidone doxepin doxorubicin droperidol encorafenib enzalutamide epirubicin eribulin escitalopram fingolimod fluoxetine flutamide fluvoxamine foscarnet fosphenytoin gatifloxacin gilteritinib goserelin halofantrine histrelin hydroquinidine hydroxyzine idarubicin iloperidone imipramine inotuzumab isoflurane ivosidenib ketanserin ketoconazole lapatinib lenvatinib leuprolide levomepromazine lofexidine mesoridazine mifepristone mirtazapine nilotinib nilutamide nortriptyline olanzapine osimertinib oxaliplatin oxytocin ozanimod paliperidone panobinostat paroxetine pasireotide pazopanib pentamidine pimavanserin pimozide piperaquine pitolisant ponatinib quetiapine quinine quizartinib ribociclib romidepsin saquinavir selpercatinib sertindole sertraline sevoflurane sildenafil siponimod sorafenib sparfloxacin spiramycin sulpiride sultopride sunitinib telaprevir telithromycin terlipressin tetrabenazine thioridazine tizanidine tolterodine toremifene triptorelin valbenazine vandetanib vardenafil vemurafenib vinflunine ziprasidone zotepine zuclopentixol
`.trim().split(/\s+/);

// texts: { app slug: the text of its files }
module.exports = (texts) => {
  const count = {}, kind = {}, gives = {}, lost = [], slugs = Object.keys(texts);
  for (const s of slugs) {
    const n = count[s] = { all: 0 };
    const text = texts[s].replace(/base64,[A-Za-z0-9+/=]+/g, ' '), k = kind[s] = {};
    for (const x of text.replace(/\\[nrt]/g, ' ').toLowerCase().match(/[a-z]{5,}/g) || []) { n[x] = (n[x] || 0) + 1; n.all++; }
    for (const [what, where] of GIVES[s] || []) {
      const names = Array.isArray(where) ? where : [...text.matchAll(where)].flatMap((m) => m[1].toLowerCase().match(/[a-z]{5,}/g) || []);
      if (!names.length) lost.push(s + ' (' + what + ')');
      for (const x of names) k[x] = k[x] || what;
    }
  }
  const weight = (s, d) => count[s][d] / Math.sqrt(count[s].all);
  const dose = (s, d) => DOSE.includes(kind[s][d]);
  const lines = [], none = [];
  [...new Set(NAMES)].sort().forEach((d) => {
    const at = slugs.filter((s) => (count[s][d] || 0) >= MIN).sort((a, b) => dose(b, d) - dose(a, d) || LAST.includes(a) - LAST.includes(b) || weight(b, d) - weight(a, d));
    for (const s of at) if (kind[s][d]) ((gives[s] = gives[s] || {})[kind[s][d]] = gives[s][kind[s][d]] || []).push(d);
    if (at.length) lines.push(`  ${d}: '${at.join(' ')}'`); else none.push(d);
  });
  const more = Object.keys(gives).sort().map((s) => `  '${s}': { ` + Object.keys(gives[s]).map((k) => `${k}: '${gives[s][k].join(' ')}'`).join(', ') + ' }');
  return { lines, none, more, lost };
};

if (require.main === module) require('./collect.js'); // the command that writes the files
