// Which apps include each drug, for drugs.js, used by the search in hub.js. tools/collect.js runs this with the text of every app.
// A drug counts for an app when its name is there at least MIN times. Most mentions first, with less weight in a long app; LAST apps after the rest.
// Add a name to NAMES to make it searchable.
const MIN = 3;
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
  const count = {}, slugs = Object.keys(texts);
  for (const s of slugs) {
    const n = count[s] = { all: 0 };
    for (const x of texts[s].replace(/base64,[A-Za-z0-9+/=]+/g, ' ').replace(/\\[nrt]/g, ' ').toLowerCase().match(/[a-z]{5,}/g) || []) { n[x] = (n[x] || 0) + 1; n.all++; }
  }
  const weight = (s, d) => count[s][d] / Math.sqrt(count[s].all);
  const lines = [], none = [];
  [...new Set(NAMES)].sort().forEach((d) => {
    const at = slugs.filter((s) => (count[s][d] || 0) >= MIN).sort((a, b) => LAST.includes(a) - LAST.includes(b) || weight(b, d) - weight(a, d));
    if (at.length) lines.push(`  ${d}: '${at.join(' ')}'`); else none.push(d);
  });
  return { lines, none };
};

if (require.main === module) require('./collect.js'); // the command that writes the files
