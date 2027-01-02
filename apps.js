// The whole site map: menu, home page and app addresses all come from this file.
// Each group: [slug, icon, name, [apps]]. Each app: [slug, icon, name, address, options].
//   address: "/Repo_Name/file.html" for an app in its own repository, "apps/file.html" for one kept in this folder.
//   options: en, th: one line on what the app does; beta: shows (BETA) on the home page; home: a different name on the home page;
//            also: further files to save for offline use.
//            at: the group in the app's address, when it was moved to another group later. The address stays, so shared links and installed icons keep working.
// Page addresses are the same as on the Google Site: #/cardio/warfarin, #/chest/bronchodilator, ...
// For the same reason PREVENTION keeps the slug ncd, and RHEUM the slug air.
// There is no emoji of a stomach or of kidneys: these two are from Health Icons (https://healthicons.org, MIT License), coloured here.
var STOMACH = '<svg class="emo" viewBox="4 4 40 40" aria-hidden="true"><path fill="#f0808c" fill-rule="evenodd" d="M16.076 6h6.833c.006 1.136-.303 2.7.494 3.643c1.748 2.07 4.656-.515 7.065-.515c4.33 0 7.006 3.353 8.929 6.774c2.195 3.903 2.102 8.784-.235 12.604c-1.6 2.616-3.577 4.768-6.514 5.907c-4.353 1.688-9.213 1.052-13.271-.946c-1.549-.762-3.55.318-3.55 2.087V42H9v-6.178a9.2 9.2 0 0 1 .687-3.484c2.143-5.24 5.636-4.814 10.511-6.205c3.178-.906 5.069-4.763 2.047-7.2c-1.74-1.403-3.554-2.693-4.718-4.649c-1.544-2.593-1.451-5.387-1.451-8.284"/></svg>',
  KIDNEYS = '<svg class="emo" viewBox="4 4 40 40" aria-hidden="true"><path fill="#c8553d" d="M12.548 30.753c-10.864-4.582-6.577-20.049.965-22.604c3.129-1.06 6.58 2.457 6.559 4.64c-.01.944-.497 1.865-1.005 2.824c-.666 1.26-1.368 2.585-1.07 4.118c.525 2.7 1.113 7.256-.402 9.418c-1.515 2.163-3.038 2.451-5.047 1.604M34.347 8.149c7.542 2.555 11.83 18.022.965 22.604c-2.009.848-3.532.559-5.047-1.604c-1.515-2.162-.927-6.718-.402-9.418c.298-1.533-.404-2.859-1.07-4.118c-.508-.959-.995-1.88-1.004-2.824c-.022-2.183 3.43-5.7 6.558-4.64"/><path fill="#e9a93c" d="M28.618 22.78l.07.997h.013l.003-.001l-.025.003a1.55 1.55 0 0 0-.616.258c-.29.207-.716.665-.716 1.821v14.466h-2V25.858c0-1.766.71-2.847 1.555-3.45a3.55 3.55 0 0 1 1.46-.603a3 3 0 0 1 .16-.02l.016-.002h.01c0-.001.002-.001.07.997m-9.376 0c-.068.997-.069.997-.07.997h-.012l-.003-.001l.024.003a1.55 1.55 0 0 1 .617.258c.29.207.716.665.716 1.821v14.466h2V25.858c0-1.766-.71-2.847-1.556-3.45a3.55 3.55 0 0 0-1.46-.603a3 3 0 0 0-.16-.02l-.015-.002h-.011c0-.001-.001-.001-.07.997"/></svg>';
window.MED = {
  top: [], // apps shown above the groups
  groups: [
    ['cardio', '💚', 'CARDIO', [
      ['cvs-exam', '❤️', 'CVS Exam', '/CVS_Exam_Guide/cvs-exam-guide.html', { en: 'Heart exam and auscultation', th: 'การตรวจและฟังเสียงหัวใจ' }],
      ['ekg-simulator', '❤️', 'EKG Simulator', '/EKG_SIMULATOR/ekg-simulator.html', { en: '60 live rhythms and patterns', th: 'จำลอง EKG 60 รูปแบบแบบเคลื่อนไหว', beta: true }],
      ['cardio-helper', '❤️', 'Cardio Helper', '/CARDIO-SUITE/af-care-suite.html#warf', { en: 'AF, HF, HTN, DOAC, warfarin, peri-op', th: 'AF, HF, HTN, DOAC, warfarin, ก่อนผ่าตัด' }],
      ['warfarin', '💊', 'Warfarin', '/Warfarin_Guide/warfarin-planner.html', { en: 'Warfarin dosing by INR', th: 'ปรับขนาดยา warfarin ตามค่า INR' }],
      ['diuretics', '💊', 'Diuretics', '/Diuretics_Guide/diuretic-guide.html', { en: '24 diuretics at the bedside', th: 'ข้อมูลยาขับปัสสาวะ 24 ชนิด' }],
      ['anti-arrhythmics', '💊', 'Anti-Arrhythmics', '/Antiarrhythmic_Guide/antiarrhythmic-guide.html', { en: '27 antiarrhythmic and related drugs', th: 'ยาหัวใจเต้นผิดจังหวะ 27 ชนิด' }],
      ['qt-drug-checker', '💊', 'QT Drug Checker', 'apps/qt-drug-checker.html', { en: 'QT-prolonging drugs, QTc and risk score', th: 'ยาที่ทำให้ QT ยาว QTc และคะแนนความเสี่ยง', beta: true }],
      ['ht-guide', '💚', 'HT Guide', '/HT_Guide/ht-guide.html', { en: 'Hypertension, Thai guideline 2024', th: 'ความดันโลหิตสูง แนวทางไทย 2567', at: 'ncd' }]
    ]],
    ['chest', '🫁', 'CHEST', [
      ['bronchodilator', '🫁', 'Bronchodilator', '/Adult-Bronchodilator-Guide-App/bronchodilator-guide.html', { en: 'Inhaled drugs, asthma and COPD', th: 'ยาสูดพ่นสำหรับโรคหืดและ COPD' }],
      ['rr-counter', '🫁', 'RR Counter', '/RR_Counter/respiratory-rate-counter.html', { en: 'Tap each breath to count the rate', th: 'แตะตามการหายใจเพื่อนับอัตราการหายใจ' }],
      ['o2-venturi-magic-box', '🫁', 'O2 Venturi Magic Box', 'apps/venturi-magic-box.html', { en: 'Air-to-oxygen ratio and total flow', th: 'สัดส่วนอากาศต่อ O2 และ total flow' }],
      ['icd-simulator', '🫁', 'ICD Simulator', '/ICD_Simulator/', { en: 'Chest drains, bottle and digital', th: 'ระบบระบายทรวงอก แบบขวดและดิจิทัล', beta: true }],
      ['osa-guide', '💤', 'OSA Guide', '/OSA_Guide/osa-guide.html', { en: 'Symptoms, STOP-Bang, Epworth', th: 'อาการ, STOP-Bang และ Epworth score', at: 'ncd' }]
    ]],
    ['ncd', '🩵', 'PREVENTION', [
      ['adult-dz-screening', '👨‍🦳', 'Adult Dz Screening', '/Adult_Screening_Guide/adult-screening.html', { en: 'Disease screening for Thai adults', th: 'การตรวจคัดกรองโรคในผู้ใหญ่ไทย' }],
      ['adult-vaccine', '💉', 'Adult Vaccine', '/Adult_Vaccine_Guide/vaccine-guide.html', { en: 'Adult vaccines, IDAT 2026', th: 'วัคซีนผู้ใหญ่และผู้สูงอายุ พ.ศ. 2569', at: 'id' }]
    ]],
    ['endocrine', '🟡', 'ENDOCRINE', [
      ['dm-guide', '🟡', 'DM Guide', '/DM_Guide/dm-guide.html', { en: 'Diabetes medicines and clinical tools', th: 'ยาเบาหวานและเครื่องมือทางคลินิก' }],
      ['dld-guide', '🟡', 'DLD Guide', '/DLD_Guide/dld-guide.html', { en: 'Lipids and CV risk, RCPT 2024', th: 'ไขมันในเลือด แนวทางไทย 2567' }],
      ['thyroid-guide', '🟡', 'Thyroid Guide', '/Thyroid_Guide/thyroid-guide.html', { en: 'Read tests, adjust thyroid drugs', th: 'แปลผลตรวจไทรอยด์และปรับยา' }]
    ]],
    ['gi', STOMACH, 'GI', [
      ['dili-timeline', '💊', 'DILI Checker', '/DILI_Timeline/dili-timeline.html', { en: 'Drug-induced liver injury work-up', th: 'ประเมินภาวะตับบาดเจ็บจากยา' }]
    ]],
    ['icu', '📈', 'ICU', [
      ['blood-gas', '🩸', 'Blood Gas', 'apps/blood-gas.html', { en: 'Acid-base disorder and anion gap', th: 'แปลผลกรด-ด่างและ anion gap', beta: true }],
      ['iv-fluids', '💧', 'IV Fluids', '/Adult-IV-Guide-App/iv-fluid-guide.html', { en: 'Crystalloid IV fluids compared', th: 'เปรียบเทียบสารน้ำ crystalloid' }],
      ['procedures', '💉', 'Procedures', 'apps/bedside-consent-advisor.html', { en: 'Indications, risks and consent', th: 'ข้อบ่งชี้ ความเสี่ยง และความยินยอม', home: 'Procedures Advice' }]
    ]],
    ['neuro', '🧠', 'NEURO', [
      ['gait-simulator', '🧠', 'GAIT Simulator', 'apps/gait-simulator.html', { en: '26 gait patterns, animated', th: 'จำลองท่าเดินผิดปกติ 26 แบบ' }]
    ]],
    ['id', '🦠', 'ID', [
      ['pathogen-map', '🦠', 'Pathogen Map', '/Pathogen_Map/pathogen-map.html', { en: 'Pathogens, with pictures', th: 'แผนที่เชื้อก่อโรคพร้อมภาพประกอบ', beta: true }],
      ['tb-guide', '🦠', 'TB Guide', '/TB_Regimen_Guide/tb-regimen-guide.html', { en: 'Adult TB treatment, NTP 2021', th: 'การรักษาวัณโรคในผู้ใหญ่ ตาม NTP 2021' }],
      ['hiv-guide', '🦠', 'HIV Guide', '/HIV_Guide/hiv-guide.html', { en: 'HIV treatment and prevention', th: 'การรักษาและป้องกันเอชไอวีในประเทศไทย' }],
      ['travel-med-guide', '✈️', 'Travel Med Guide', '/Travel_Med_Guide/travel-medicine.html', { en: 'Travel medicine at the bedside', th: 'เวชศาสตร์การเดินทาง' }]
    ]],
    ['nutrition', '🍎', 'NUTRITION', [
      ['ons-guide', '🥛', 'ONS Guide', '/ONS_Guide/enteral-formula-guide.html', { en: 'Oral and enteral formulas', th: 'อาหารทางการแพทย์และทางสายยาง' }]
    ]],
    ['hemato', '🩸', 'HEMATO', [
      ['blood-products', '🩸', 'Blood Products', '/Blood_Product_Guide/blood-products-guide.html', { en: 'Components, transfusion safety, MTP', th: 'ส่วนประกอบของเลือดและ MTP' }]
    ]],
    ['air', '🦴', 'RHEUM', [
      ['rheuma-guide', '🦴', 'RHEUMA Guide', '/Rheum_Care_Planner/rheum-care-planner.html#sle', { en: 'Care planners for rheumatic diseases', th: 'ตัวช่วยวางแผนดูแลโรคข้อและรูมาติก', also: ['/Rheum_Care_Planner/steroid-guide.html'] }]
    ]],
    ['nephro', KIDNEYS, 'NEPHRO', [
      ['kidney-dose-helper', '💧', 'Kidney Dose Helper', 'apps/kidney-dose-helper.html', { en: 'Drug doses by CrCl, eGFR and dialysis', th: 'ขนาดยาตาม CrCl, eGFR และการฟอกเลือด', beta: true }],
      ['kidney-toxicity-checker', '🧪', 'Kidney Toxicity Checker', 'apps/kidney-toxicity-checker.html', { en: 'Is a drug behind the rising creatinine?', th: 'ยาเป็นสาเหตุที่ creatinine สูงขึ้นหรือไม่', beta: true }]
    ]],
    ['genetics', '🧬', 'GENETICS', [
      ['genogram-maker', '🧬', 'Genogram Maker', '/pedigree-drawing-tool/', { en: 'Draw a genogram or pedigree', th: 'วาดแผนผังครอบครัวและพงศาวลี' }],
      ['genes-finder', '🧬', 'Genes Finder', '/Genes_Finder/genes-finder.html', { en: 'Genes, genetic diseases and drug genes', th: 'ค้นหายีน โรคทางพันธุกรรม และยีนกับการใช้ยา' }]
    ]],
    ['palliative', '🩶', 'PALLIATIVE', [
      ['opiod-dose', '💊', 'Opioid Dose', '/Palliative_Care_Guide/opioid-calculator.html', { en: 'Equianalgesic dose conversion', th: 'คำนวณขนาดยา opioid ที่เทียบเท่ากัน', beta: true }]
    ]],
    ['forensics', '💀', 'FORENSICS', [
      ['time-of-death', '💀', 'Time of Death', '/Time_of_Death_Guide/time-of-death-guide.html', { en: 'Teaching estimate of time since death', th: 'ประมาณเวลาเสียชีวิต เพื่อการสอน', beta: true }]
    ]],
    ['emergency', '🚨', 'EMERGENCY', [
      ['anaphylaxis', '🚨', 'Anaphylaxis', 'apps/anaphylaxis.html', { en: 'Adrenaline dose and first steps', th: 'ขนาด adrenaline และการรักษาเบื้องต้น', beta: true }],
      ['sepsis', '⏱️', 'Sepsis First Hour', 'apps/sepsis.html', { en: 'First-hour checklist, fluids and antibiotics', th: 'สิ่งที่ต้องทำในชั่วโมงแรก สารน้ำและยาปฏิชีวนะ', beta: true }]
    ]],
    ['toxico', '🧪', 'TOXICO', [
      ['bac-calculator', '🍺', 'BAC Calculator', 'apps/bac-calculator.html', { en: 'Alcohol intake, g/day and blood level', th: 'ปริมาณแอลกอฮอล์ที่ดื่มและระดับในเลือด', at: 'gi' }],
      ['toxicology-guide', '☠️', 'Toxicology Guide', 'apps/toxicology-guide.html', { en: 'Poisonings: antidotes and diagrams', th: 'ภาวะพิษ: ยาต้านพิษและแผนผัง', beta: true }]
    ]],
    ['geriatrics', '🧓', 'GERIATRICS', [
      ['delirium-helper', '🧠', 'Delirium Helper', 'apps/delirium-helper.html', { en: '4AT screen, causes and drug check', th: 'คัดกรอง 4AT หาสาเหตุ และตรวจยา', beta: true }]
    ]],
    ['onco', '🎗️', 'ONCO', []],
    ['psych', '💭', 'PSYCH', []],
    ['derm', '🧴', 'DERM', []]
  ],
  // One colour per group, used in the chips, cards and menu (names from hub.css). '' is for the apps above the groups.
  tints: { '': 'teal', genetics: 'teal', cardio: 'emerald', chest: 'rose', ncd: 'sky', endocrine: 'yellow', gi: 'amber', icu: 'blue', neuro: 'fuchsia', id: 'lime', nutrition: 'orange', hemato: 'red', air: 'stone', nephro: 'cyan', palliative: 'slate', forensics: 'violet', emergency: 'orange', toxico: 'amber', geriatrics: 'stone', onco: 'indigo', psych: 'sky', derm: 'rose' },
  // Apps being made, by group: [slug for its icon, name]. The home page shows them, with a dotted line, when In construction is ticked in the filter. They do not open.
  // When one is published, move it to its group above. A group with no published app says "Pending apps".
  building: {
    cardio: [['syncope-guide', 'Syncope Guide'], ['pacemaker-simulator', 'Pacemaker Simulator']],
    chest: [['pulmonary-hypertension', 'Pulmonary Hypertension']],
    id: [['parasites-guide', 'PARASITES GUIDE'], ['uti-guide', 'UTI Guide']],
    gi: [['cirrhosis-guide', 'Cirrhosis Guide']],
    icu: [['ventilator-simulator', 'Ventilator Simulator'], ['ards-guide', 'ARDS GUIDE'], ['had-drugs', 'HAD Drugs']],
    hemato: [['anemia-guide', 'ANEMIA GUIDE']],
    nutrition: [['parenteral-guide', 'Parenteral Guide']],
    neuro: [['neuro-localizer', 'Neuro Localizer']],
    palliative: [['palliative-guide', 'PALLIATIVE GUIDE']],
    nephro: [['electrolytes-guide', 'Electrolytes Guide']],
    emergency: [['cpr-guide', 'CPR Guide']],
    geriatrics: [['geriatrics-guide', 'GERIATRICS GUIDE']]
  }
};

// Apps that can be installed by themselves, from the Install button shown when they are open.
// After a change here run: node tools/install-pages.js
MED.installable = [
  'cardio/cvs-exam', 'cardio/ekg-simulator', 'cardio/cardio-helper', 'cardio/warfarin', 'cardio/diuretics', 'cardio/anti-arrhythmics', 'cardio/qt-drug-checker',
  'chest/bronchodilator', 'chest/rr-counter', 'chest/o2-venturi-magic-box', 'chest/icd-simulator',
  'ncd/adult-dz-screening', 'ncd/osa-guide', 'ncd/ht-guide',
  'endocrine/dm-guide', 'endocrine/dld-guide', 'endocrine/thyroid-guide',
  'gi/dili-timeline', 'gi/bac-calculator',
  'emergency/anaphylaxis', 'emergency/sepsis',
  'icu/blood-gas', 'icu/iv-fluids', 'icu/procedures',
  'neuro/gait-simulator',
  'id/adult-vaccine', 'id/pathogen-map', 'id/tb-guide', 'id/hiv-guide', 'id/travel-med-guide',
  'nephro/kidney-dose-helper', 'nephro/kidney-toxicity-checker', 'geriatrics/delirium-helper',
  'toxico/toxicology-guide',
  'nutrition/ons-guide',
  'hemato/blood-products',
  'air/rheuma-guide',
  'genetics/genogram-maker', 'genetics/genes-finder',
  'palliative/opiod-dose',
  'forensics/time-of-death'
];

// Where each app keeps its own theme and language, by the app's slug: [theme key, language key].
// The hub writes its choice there when an app opens. No language key: the app has one language or does not save the choice.
MED.prefs = {
  'cvs-exam': ['cvs-theme', 'cvs-lang'],
  'ekg-simulator': ['ekg-theme', 'ekg-lang'],
  'cardio-helper': ['afsuite-theme', 'warfarin-lang'],
  'warfarin': ['warfarin-theme', 'warfarin-lang'],
  'diuretics': ['dg-theme', 'dg-lang'],
  'anti-arrhythmics': ['aag-theme'],
  'bronchodilator': ['bdg-theme'],
  'rr-counter': ['rrc-theme', 'rrc-lang'],
  'o2-venturi-magic-box': ['mbox-theme', 'mbox-lang'],
  'icd-simulator': ['icd-theme', 'icd-lang'],
  'adult-dz-screening': ['ads-theme-v2'],
  'osa-guide': ['osa-theme', 'osa-lang'],
  'ht-guide': ['htg-theme', 'htg-lang'],
  'dm-guide': ['dmg-theme'],
  'dld-guide': ['dld-theme', 'dld-lang'],
  'thyroid-guide': ['endo-theme', 'endo-lang'],
  'dili-timeline': ['dili-theme', 'dili-lang'],
  'bac-calculator': ['bac.theme', 'bac.lang'],
  'blood-gas': ['abg-theme', 'abg-lang'],
  'anaphylaxis': ['ana-theme', 'ana-lang'],
  'sepsis': ['sep-theme', 'sep-lang'],
  'toxicology-guide': ['tox-theme', 'tox-lang'],
  'iv-fluids': ['ivf-theme', 'ivf-lang'],
  'procedures': ['bca.theme', 'bca.lang'],
  'gait-simulator': ['gait-theme', 'gait-lang'],
  'adult-vaccine': ['tavg-theme', 'tavg-lang'],
  'pathogen-map': ['pmap-theme', 'pmap-lang'],
  'tb-guide': ['tb-guide-theme', 'tb-guide-lang'],
  'hiv-guide': ['hiv-theme', 'hiv-lang2'],
  'travel-med-guide': ['travel-medicine-theme'],
  'kidney-dose-helper': ['kd-theme', 'kd-lang'],
  'kidney-toxicity-checker': ['kt-theme', 'kt-lang'],
  'delirium-helper': ['dh-theme', 'dh-lang'],
  'qt-drug-checker': ['qt-theme', 'qt-lang'],
  'ons-guide': ['enteral-theme'],
  'blood-products': ['bpg-theme', 'bpg-lang'],
  'rheuma-guide': ['rheum-theme', 'rheum-lang'],
  'genogram-maker': ['bdg-theme', 'ped-lang'],
  'genes-finder': ['gf-theme', 'gf-lang'],
  'opiod-dose': ['palcare_theme', 'palcare_lang'],
  'time-of-death': ['tod-theme', 'tod-lang']
};

// The version of the library itself, shown at the bottom of the home page, and its update log, newest first.
// Each app keeps its own. Raise the version with each change people can see; one entry a day.
// The library finds out by itself that a newer version is online (hub.js), so this is only for reading.
MED.log = [
  { v: '1.1.6', date: '2027-01-02',
    en: ['New app in GERIATRICS: Delirium Helper. The 4AT screen, a cause checklist and a check of the drugs linked to delirium (beta).',
      'Thyroid Guide, GAIT Simulator and EKG Simulator can now be used in Thai too, and follow the language chosen in the top bar. Drug names, diagnosis, gait pattern and rhythm names stay in English.',
      'Blood Products now opens in English, and shows its original Thai wording when Thai is chosen in the top bar.',
      'RHEUMA Guide now has Thai buttons and forms, and follows the language chosen in the top bar. Its advice stays in English.',
      'New app in EMERGENCY: Sepsis First Hour, a time zero clock and first-hour checklist with fluid volume, norepinephrine pump rate and empirical antibiotics (beta).',
      'On the home page, tap a topic heading to close or open it. This device remembers your choice.',
      'Drug search now says what each app gives for the drug, such as its kidney dose or a liver injury check, and apps with its dose come first.'],
    th: ['แอปใหม่ในหมวด GERIATRICS: Delirium Helper คัดกรองด้วย 4AT รายการสาเหตุ และตรวจยาที่สัมพันธ์กับ delirium (เบต้า)',
      'Thyroid Guide, GAIT Simulator และ EKG Simulator ใช้ภาษาไทยได้แล้ว และเปลี่ยนภาษาตามที่เลือกไว้ที่แถบด้านบน ชื่อยา ชื่อการวินิจฉัย ชื่อรูปแบบการเดิน และชื่อจังหวะหัวใจยังเป็นภาษาอังกฤษ',
      'Blood Products เปิดเป็นภาษาอังกฤษแล้ว และแสดงข้อความภาษาไทยเดิมเมื่อเลือกภาษาไทยที่แถบด้านบน',
      'RHEUMA Guide มีปุ่มและแบบฟอร์มภาษาไทยแล้ว และเปลี่ยนภาษาตามที่เลือกไว้ที่แถบด้านบน คำแนะนำยังเป็นภาษาอังกฤษ',
      'แอปใหม่ในหมวด EMERGENCY: Sepsis First Hour นาฬิกา time zero และรายการสิ่งที่ต้องทำในชั่วโมงแรก พร้อมปริมาณสารน้ำ อัตราหยด norepinephrine และยาปฏิชีวนะเบื้องต้น (เบต้า)',
      'แตะชื่อหมวดในหน้าแรกเพื่อปิดหรือเปิดรายการแอป อุปกรณ์นี้จะจำค่าที่เลือกไว้',
      'การค้นหายาบอกแล้วว่าแต่ละแอปมีข้อมูลอะไรของยานั้น เช่น ขนาดยาตามไต หรือการตรวจพิษต่อตับ และแสดงแอปที่มีขนาดยาก่อน'] },
  { v: '1.1.5', date: '2027-01-01',
    en: ['New app in CARDIO: QT Drug Checker. It checks a drug list against a published QT-risk table and the wording of US drug labels, corrects the QT by four formulas, and gives the Tisdale risk score and next steps (beta).',
      'Warfarin has the language and dark mode buttons in the top bar again, and follows the language chosen there.',
      'DILI Checker can now be used in Thai, and follows the language chosen in the top bar. Drug names and LiverTox text stay in English.',"Each app’s title header now has a soft colour for its topic."],
    th: ['แอปใหม่ในหมวด CARDIO: QT Drug Checker ตรวจรายการยากับตารางความเสี่ยง QT ที่ตีพิมพ์และถ้อยคำในฉลากยาสหรัฐฯ คำนวณ QTc สี่สูตร และให้ Tisdale risk score พร้อมขั้นต่อไป (เบต้า)',
      'Warfarin กลับมามีปุ่มภาษาและโหมดมืดที่แถบด้านบน และเปลี่ยนภาษาตามที่เลือกไว้',
      'DILI Checker ใช้ภาษาไทยได้แล้ว และเปลี่ยนภาษาตามที่เลือกไว้ที่แถบด้านบน ชื่อยาและข้อความจาก LiverTox ยังเป็นภาษาอังกฤษ',"หัวข้อของแต่ละแอปมีพื้นสีอ่อนตามหมวดแล้ว"] },
  { v: '1.1.4', date: '2026-12-31',
    en: ['The dark mode and language buttons inside an app are hidden again, as the top bar has them. The top bar also changes the open app again.',
      'Single apps are no longer offered for install. Install on the home page adds MED Library, and goes once it is installed.',
      'New Share button on the home page: it copies the link to MED Library.',
      'New app in EMERGENCY: Anaphylaxis, a quick card with the adrenaline dose and first steps (beta).',
      'If you allow visit counting, it now also notes whether you use the installed app or the browser.',
      'New app in NEPHRO: Kidney Toxicity Checker, which checks a drug list against the FDA kidney-injury list (DIRIL), stages the injury with KDIGO and puts drug dates against the creatinine (beta).'],
    th: ['ซ่อนปุ่มโหมดมืดและปุ่มภาษาภายในแอปอีกครั้ง เพราะมีอยู่ที่แถบด้านบนแล้ว และปุ่มบนแถบด้านบนเปลี่ยนแอปที่เปิดอยู่ได้ตามเดิม',
      'เลิกให้ติดตั้งแยกทีละแอป ปุ่มติดตั้งที่หน้าแรกใช้ติดตั้ง MED Library และจะหายไปเมื่อติดตั้งแล้ว',
      'ปุ่มแชร์ใหม่ที่หน้าแรก: คัดลอกลิงก์ของ MED Library',
      'แอปใหม่ในหมวด EMERGENCY: Anaphylaxis การ์ดด่วนขนาด adrenaline และการรักษาเบื้องต้น (เบต้า)',
      'หากคุณอนุญาตให้นับการเข้าชม ระบบจะบันทึกด้วยว่าคุณใช้แอปที่ติดตั้งไว้หรือใช้ผ่านเบราว์เซอร์',
      'แอปใหม่ในหมวด NEPHRO: Kidney Toxicity Checker ตรวจรายการยากับรายชื่อยาที่ทำให้ไตบาดเจ็บของ FDA (DIRIL) กำหนดระยะตาม KDIGO และแสดงวันที่ได้ยาเทียบกับ creatinine (เบต้า)'] },
  { v: '1.1.3', date: '2026-12-27',
    en: ['New share button in the top bar of every app: it copies the link to that app, ready to send.',
      'Toxicology Guide opened from its own address now shows the top bar too.',
      'New app in ICU: Blood Gas, which reads an arterial or venous blood gas into the acid-base disorder and anion gap (beta).',
      'Install separate app is now in the ⋯ menu of each app, also inside the installed library. It is hidden once that app is installed.'],
    th: ['ปุ่มแชร์ใหม่ที่แถบด้านบนของทุกแอป: คัดลอกลิงก์ของแอปนั้น พร้อมส่งต่อ',
      'Toxicology Guide ที่เปิดจากที่อยู่ของแอปโดยตรง แสดงแถบด้านบนแล้ว',
      'แอปใหม่ในหมวด ICU: Blood Gas แปลผลก๊าซในเลือดแดงหรือเลือดดำเป็นความผิดปกติของกรด-ด่างและ anion gap (เบต้า)',
      'ปุ่มติดตั้งเป็นแอปแยกอยู่ในเมนู ⋯ ของแต่ละแอป รวมถึงในแอปคลังที่ติดตั้งแล้ว และจะซ่อนเมื่อติดตั้งแอปนั้นแล้ว'] },
  { v: '1.1.2', date: '2026-12-26',
    en: ['Search finds poisons: type a name, such as paraquat, cobra or ยาบ้า, and tap Toxicology Guide. It opens at that poisoning.',
      'Toxicology Guide: 84 more poisonings, 101 in all, from Ramathibodi Poison Center, and 3 from other sources. 54 pages compare Rama with ATSDR, UKHSA, Micromedex and other sources. Structure, CAS No., UN No., uses, organ effects and prevention on 103 pages. Filter, sort and an icon on every card.',
      'Kidney Dose Helper: 34 common ward drugs, 293 in all: amlodipine, aspirin, omeprazole, phenytoin, diuretics, blood pressure drugs, statins, heparin, warfarin, paracetamol and others.',
      'Bronchodilator has a new icon: an inhaler.',
      'New Privacy page: what is counted, what stays on your device and who to contact. The link is at the bottom of the home page and of the menu.',
      'Visits are counted only if you tap Allow. You can change your answer on the Privacy page.'],
    th: ['ค้นหาชื่อสารพิษได้ เช่น พิมพ์ paraquat, cobra หรือ ยาบ้า แล้วแตะ Toxicology Guide แอปจะเปิดที่ภาวะพิษนั้นทันที',
      'Toxicology Guide: เพิ่มภาวะพิษ 84 หัวข้อ รวมเป็น 101 หัวข้อ จากศูนย์พิษวิทยารามาธิบดี และอีก 3 หัวข้อจากแหล่งอื่น 54 หน้าเทียบรามากับ ATSDR, UKHSA, Micromedex และแหล่งอื่น 103 หน้ามีโครงสร้างเคมี CAS No. UN No. การใช้งาน ผลต่ออวัยวะ และการป้องกัน มีตัวกรอง การเรียงลำดับ และไอคอนบนทุกการ์ด',
      'Kidney Dose Helper: เพิ่มยาที่ใช้บ่อยในหอผู้ป่วย 34 ชนิด รวมเป็น 293 ชนิด: amlodipine, aspirin, omeprazole, phenytoin, ยาขับปัสสาวะ ยาลดความดันโลหิต statin, heparin, warfarin, paracetamol และอื่น ๆ',
      'Bronchodilator มีไอคอนใหม่ รูปยาสูดพ่น',
      'หน้าใหม่ "ความเป็นส่วนตัว": มีการนับอะไรบ้าง ข้อมูลใดอยู่ในเครื่องของคุณ และติดต่อใคร ลิงก์อยู่ด้านล่างของหน้าแรกและของเมนู',
      'นับการเข้าชมเฉพาะเมื่อคุณกด "อนุญาต" และเปลี่ยนคำตอบได้ที่หน้า "ความเป็นส่วนตัว"'] },
  { v: '1.1.1', date: '2026-12-25',
    en: ['Under its version number, each app shows the month its sources were last checked. N/A means no check is on record.',
      'Search for a drug and tap DM Guide, DLD Guide or Anti-Arrhythmics: the app opens at that drug.',
      'Home page: "Updated" now also marks DM Guide, HT Guide, Genogram Maker, Cardio Helper, EKG Simulator and RHEUMA Guide. The mark is now a small dot, shown for 7 days.',
      'Home page on phones: apps start higher up. "Save for offline" is in the side menu, and "Install app" is beside the title.',
      'Tap the empty search box to see your recent searches and examples. Recent searches stay on this device.',
      'Names tidied: Cardio Helper, HIV Guide and Procedures Advice.',
      'Kidney Dose Helper: 48 more drugs, 259 in all: antibacterial and tuberculosis drugs, opioids, NSAIDs, methotrexate, platinum drugs, baclofen, iron chelators and others. More Thai-registered labels. New "My drugs" list: all of a patient\'s drugs and doses together.',
      'New app in TOXICO (BETA): Toxicology Guide, 17 poisonings and 8 treatments from Ramathibodi Poison Center, with antidote doses and diagrams.'],
    th: ['แต่ละแอปแสดงเดือนที่ตรวจสอบแหล่งอ้างอิงล่าสุด ใต้เลขเวอร์ชัน N/A คือไม่มีบันทึกการตรวจสอบ',
      'ค้นหาชื่อยาแล้วแตะ DM Guide, DLD Guide หรือ Anti-Arrhythmics แอปจะเปิดที่ยานั้นทันที',
      'หน้าแรก: ป้าย "เพิ่งอัปเดต" แสดงที่ DM Guide, HT Guide, Genogram Maker, Cardio Helper, EKG Simulator และ RHEUMA Guide ด้วย ป้ายนี้เปลี่ยนเป็นจุดเล็ก แสดง 7 วัน',
      'หน้าแรกบนโทรศัพท์: รายการแอปอยู่สูงขึ้น ปุ่ม "บันทึกไว้ใช้ออฟไลน์" ย้ายไปอยู่ในเมนูด้านข้าง และปุ่ม "ติดตั้งแอป" อยู่ข้างชื่อ',
      'แตะช่องค้นหาที่ว่างเพื่อดูคำที่ค้นหาล่าสุดและตัวอย่าง คำที่ค้นหาเก็บไว้ในเครื่องนี้เท่านั้น',
      'ปรับชื่อแอป: Cardio Helper, HIV Guide และ Procedures Advice',
      'Kidney Dose Helper: เพิ่มยาอีก 48 ชนิด รวมเป็น 259 ชนิด: ยาต้านแบคทีเรีย ยาวัณโรค opioid, NSAIDs, methotrexate, ยากลุ่ม platinum, baclofen, ยาขับเหล็ก และอื่น ๆ และเพิ่มฉลากยาที่ขึ้นทะเบียนในไทย มี "ยาของผู้ป่วย" ใหม่ ดูขนาดยาทุกตัวของผู้ป่วยพร้อมกัน',
      'แอปใหม่ในหมวด TOXICO (BETA): Toxicology Guide ภาวะพิษ 17 หัวข้อและการรักษา 8 หัวข้อจากศูนย์พิษวิทยารามาธิบดี พร้อมขนาดยาต้านพิษและแผนผัง'] },
  { v: '1.1.0', date: '2026-12-24',
    en: ['Search finds drugs: type a name, such as losartan, to see the apps that include it.',
      'Opioid Dose is now marked BETA.',
      'Topics regrouped: HT Guide is in CARDIO, OSA Guide in CHEST, BAC Calculator in TOXICO, and Adult Vaccine in PREVENTION (was NCD). AIR is now RHEUM. The menu headings are now Acute care, Internal Medicine and Other specialties (PSYCH, PALLIATIVE, FORENSICS). Old links still work.',
      'Home page: apps with new content show "Updated" for 14 days.',
      'Save for offline no longer fetches four files the HIV Guide stopped using.',
      'Every app now shows its version number at the bottom of its page, like this home page. CVS Exam and TB Guide have larger text and buttons on phones.',
      'New app in GENETICS: Genes Finder, with genes, genetic diseases and drug genes.',
      'New app in NEPHRO, marked BETA: Kidney Dose Helper, with doses of 211 drugs for the patient\'s kidney function, and HD, CRRT and SLED doses of 19 antimicrobials. Filter by Thai, US or EU/UK doses.',
      'Search for a drug and tap Kidney Dose Helper or Bronchodilator: the app opens at that drug.',
      'Tap the name of the open app in the top bar to switch to a favourite or recent app.'],
    th: ['ค้นหาด้วยชื่อยาได้ เช่น พิมพ์ losartan เพื่อดูแอปที่มียานี้',
      'Opioid Dose แสดงป้าย BETA แล้ว',
      'จัดหมวดใหม่: HT Guide อยู่ใน CARDIO, OSA Guide อยู่ใน CHEST, BAC Calculator อยู่ใน TOXICO และ Adult Vaccine อยู่ใน PREVENTION (เดิมคือ NCD) ส่วน AIR เปลี่ยนชื่อเป็น RHEUM หัวข้อในเมนูคือ ภาวะฉุกเฉินและวิกฤต อายุรศาสตร์ และสาขาอื่น (PSYCH, PALLIATIVE, FORENSICS) ลิงก์เดิมยังใช้ได้',
      'หน้าแรก: แอปที่มีเนื้อหาใหม่แสดงป้าย "เพิ่งอัปเดต" 14 วัน',
      'การบันทึกไว้ใช้ออฟไลน์ไม่ดาวน์โหลด 4 ไฟล์ที่ HIV Guide เลิกใช้แล้ว',
      'ทุกแอปแสดงเลขเวอร์ชันที่ด้านล่างของหน้า เหมือนหน้าแรกนี้ CVS Exam และ TB Guide มีตัวอักษรและปุ่มใหญ่ขึ้นบนโทรศัพท์',
      'แอปใหม่ในหมวด GENETICS: Genes Finder ค้นหายีน โรคทางพันธุกรรม และยีนกับการใช้ยา',
      'แอปใหม่ในหมวด NEPHRO (BETA): Kidney Dose Helper ขนาดยา 211 ชนิดตามการทำงานของไตของผู้ป่วย และขนาดยาต้านจุลชีพ 19 ชนิดเมื่อทำ HD, CRRT และ SLED กรองดูขนาดยาจากแหล่งไทย สหรัฐฯ หรือ EU/UK ได้',
      'ค้นหาชื่อยาแล้วแตะ Kidney Dose Helper หรือ Bronchodilator แอปจะเปิดที่ยานั้นทันที',
      'แตะชื่อแอปที่แถบด้านบนเพื่อสลับไปยังแอปโปรดหรือแอปที่เปิดล่าสุด'] },
  { v: '1.0.0', date: '2026-12-23',
    en: ['Each app can be installed by itself, or the whole library as one app.',
      'Donate, feedback, language and dark mode are in the top bar for every app.',
      'Home page: favourites, recent apps, sort, filter, list or icon view, and better search.',
      'The installed app looks for a new version each time you come back to it.',
      'Version number and update log added.'],
    th: ['ติดตั้งแยกทีละแอปได้ หรือติดตั้งทั้งคลังเป็นแอปเดียว',
      'ปุ่มสนับสนุน ข้อเสนอแนะ ภาษา และโหมดมืด อยู่ที่แถบด้านบนสำหรับทุกแอป',
      'หน้าแรก: รายการโปรด แอปล่าสุด เรียงลำดับ ตัวกรอง มุมมองรายการหรือไอคอน และการค้นหาที่ดีขึ้น',
      'แอปที่ติดตั้งไว้ตรวจหาเวอร์ชันใหม่ทุกครั้งที่กลับมาเปิด',
      'เพิ่มเลขเวอร์ชันและประวัติการอัปเดต'] }
];

// Filled by details.js, which tools/collect.js writes from the apps themselves. Empty here, so that the page also works without that file.
MED.updated = {}; MED.checked = {}; MED.sizes = {};

// Apps that can open at a drug: the home search adds #find=meropenem to their address, and the app shows that drug.
// An app belongs here when its own code reads #find=.
MED.finds = ['kidney-dose-helper', 'bronchodilator', 'dm-guide', 'dld-guide', 'anti-arrhythmics', 'toxicology-guide'];

// Poisons the search finds by their first letters or a close spelling, like the drugs in drugs.js. Other words for them are in MED.words.
// Each name here must open something in the Toxicology Guide
MED.poisons = ['paraquat', 'gramoxone', 'organophosphate', 'carbamate', 'chlorpyrifos', 'glyphosate', 'roundup', 'glufosinate', '2,4-d', 'propanil', 'pyrethroid', 'cypermethrin',
  'abamectin', 'ethephon', 'strychnine', 'phosphide', 'zinc phosphide', 'aluminium phosphide', 'superwarfarin', 'rat poison', 'methanol', 'ethylene glycol', 'diethylene glycol',
  'cyanide', 'carbon monoxide', 'hydrogen sulfide', 'hydrofluoric acid', 'corrosive', 'bleach', 'detergent', 'petrol', 'gasoline', 'kerosene', 'toluene', 'thinner', 'butanol',
  'white phosphorus', 'lead', 'arsenic', 'mercury', 'iron', 'methemoglobinemia', 'radiation', 'amphetamine', 'methamphetamine', 'cocaine', 'salicylate', 'tricyclic antidepressant',
  'ergotism', 'serotonin syndrome', 'neuroleptic malignant syndrome', 'malignant hyperthermia', 'cannabinoid hyperemesis', 'opioid withdrawal', 'snakebite', 'cobra', 'krait',
  'russell viper', 'malayan pit viper', 'green pit viper', 'antivenom', 'mushroom', 'box jellyfish', 'jellyfish', 'puffer fish', 'tetrodotoxin', 'botulism', 'djenkol',
  'organochlorine', 'endosulfan', 'ddt', 'lindane', 'chlorine', 'ammonia', 'phosgene', 'nitrogen dioxide', 'sulfur dioxide', 'tear gas', 'pepper spray', 'lpg', 'butadiene',
  'formaldehyde', 'formalin', 'hydrogen peroxide', 'phenol', 'turpentine', 'benzene', 'cadmium', 'chromium', 'arsine', 'carbon disulfide', 'ethylene oxide', 'propylene oxide',
  'acrylonitrile', 'vinyl chloride', 'dichloroethane', 'carbon black', 'crude oil', 'barbiturate', 'cannabis', 'antipsychotic', 'anticholinergic', 'datura', 'bee sting', 'wasp',
  'hornet', 'scorpion', 'centipede', 'widow spider', 'stingray', 'stonefish', 'lionfish', 'sea urchin', 'sea snake', 'blue-ringed octopus', 'physic nut', 'euphorbia',
  'rosary pea'];

// Examples shown under the empty search box. Most are drugs, so people see that the search finds those too
MED.tries = ['amiodarone', 'meropenem', 'metformin', 'paraquat', 'gout', 'chest tube'];

// Extra words the search finds an app by, besides its name, its group and its one-line descriptions
MED.words = {
  'delirium-helper': 'delirium confusion acute confusional state 4at altered mental status agitation elderly geriatric beers sundowning เพ้อ สับสนเฉียบพลัน ผู้สูงอายุ',
  'cvs-exam': 'murmur heart sound valve jvp เสียงหัวใจ ลิ้นหัวใจ',
  'ekg-simulator': 'ecg electrocardiogram arrhythmia stemi atrial fibrillation heart block tachycardia bradycardia คลื่นไฟฟ้าหัวใจ',
  'cardio-helper': 'atrial fibrillation stroke anticoagulant cha2ds2 has-bled heart failure hypertension blood pressure apixaban rivaroxaban dabigatran edoxaban bridging โรคหลอดเลือดสมอง ยาต้านการแข็งตัวของเลือด หัวใจล้มเหลว',
  'warfarin': 'anticoagulant vitamin k bleeding atrial fibrillation mechanical valve vte ยาต้านการแข็งตัวของเลือด',
  'diuretics': 'furosemide spironolactone thiazide edema oedema heart failure cirrhosis บวม หัวใจล้มเหลว',
  'anti-arrhythmics': 'amiodarone digoxin adenosine beta-blocker arrhythmia atrial fibrillation',
  'bronchodilator': 'salbutamol laba lama ics nebulizer nebuliser mdi หอบหืด พ่นยา',
  'rr-counter': 'respiratory rate breathing tachypnea tachypnoea',
  'o2-venturi-magic-box': 'fio2 oxygen mask ออกซิเจน',
  'icd-simulator': 'pneumothorax pleural effusion chest tube intercostal drainage air leak suction สายระบายทรวงอก',
  'adult-dz-screening': 'ncd cancer mammogram colonoscopy hpv hepatitis check-up มะเร็ง ตรวจสุขภาพ',
  'osa-guide': 'sleep apnea apnoea snoring cpap นอนกรน หยุดหายใจ',
  'ht-guide': 'ncd blood pressure amlodipine acei arb stroke โรคหลอดเลือดสมอง',
  'dm-guide': 'insulin metformin hba1c a1c sglt2 glp-1 hypoglycemia dka อินซูลิน น้ำตาล',
  'dld-guide': 'dyslipidemia statin cholesterol ldl triglyceride atorvastatin stroke คอเลสเตอรอล โรคหลอดเลือดสมอง',
  'thyroid-guide': 'tsh levothyroxine methimazole hyperthyroid hypothyroid graves',
  'dili-timeline': 'dili timeline liver injury hepatitis alt rucam jaundice ตับอักเสบ',
  'anaphylaxis': 'adrenaline epinephrine allergy allergic reaction anaphylactic shock urticaria antivenom แพ้รุนแรง แพ้ยา ลมพิษ',
  'sepsis': 'septic shock infection bacteremia qsofa sirs news mews sos lactate fluid bolus norepinephrine empirical antibiotic ติดเชื้อในกระแสเลือด ช็อกจากการติดเชื้อ',
  'blood-gas': 'abg vbg arterial venous blood gas acid base acidosis alkalosis winter delta ph pco2 bicarbonate กรดด่าง ก๊าซในเลือด',
  'bac-calculator': 'ethanol blood alcohol standard drink beer driving เหล้า เบียร์ สุรา เมา',
  'toxicology-guide': 'poison poisoning benzodiazepine flumazenil aspirin salicylate carbon monoxide puffer fish tetrodotoxin acid alkali corrosive toilet cleaner bleach detergent shampoo ผงซักฟอก thinner toluene ปลาปักเป้า น้ำยาล้างห้องน้ำ ไฮเตอร์ ทินเนอร์ iron lithium cannabis hyperemesis opioid withdrawal cows glufosinate strychnine phosphorus diethylene glycol butanol djenkol ลูกเนียง กัญชา overdose antidote hydroxocobalamin antivenom snake bite mushroom organophosphate paraquat methanol cyanide tca paracetamol nac colchicine phosphide opioid digoxin rodenticide superwarfarin ergotism serotonin syndrome nms malignant hyperthermia glyphosate 2,4-d propanil pyrethroid ethylene glycol hydrofluoric acid hydrogen sulfide methemoglobinemia lead arsenic mercury jellyfish botulism 1367 beta blocker calcium channel sulfonylurea alcohol withdrawal intoxication yaba cocaine amphetamine cobra krait viper petrol gasoline kerosene radiation xylene phosphine cannabinoid ยาบ้า ยาไอซ์ โคเคน ยาฆ่าหญ้า ยาเบื่อหนู ยานอนหลับ ไซยาไนด์ เมทานอล เหล้าเถื่อน ไกลโฟเซต ตะกั่ว สารหนู ปรอท คาร์บอนมอนอกไซด์ โซดาไฟ น้ำมันก๊าด เบนซิน กาว รังสี งูเห่า งูจงอาง งูสามเหลี่ยม งูทับสมิงคลา งูแมวเซา งูกะปะ งูเขียวหางไหม้ แมงกะพรุน หน่อไม้ปี๊บ มันสำปะหลัง ลงแดง งูกัด เห็ดพิษ ยาฆ่าแมลง พาราควอต กินยาเกินขนาด ยาต้านพิษ เซรุ่ม สารพิษ valproate valproic acid carbamazepine phenytoin barbiturate phenobarbital tramadol dextromethorphan methotrexate leucovorin quinine chloroquine hydroxychloroquine disulfiram clozapine clonidine orphenadrine heparin protamine isoniazid pyridoxine bee wasp hornet sting scorpion centipede spider stingray sea snake ยากันชัก ยาแก้ไอ ยาเลิกเหล้า ลำโพง สบู่ดำ สลัดได มะกล่ำตาหนู ผึ้ง ต่อ แตน แมงป่อง ตะขาบ แมงมุม กระเบน งูทะเล เม่นทะเล แก๊สน้ำตา แก๊สหุงต้ม แอมโมเนีย คลอรีน ฟอร์มาลิน น้ำมันสน แคดเมียม',
  'iv-fluids': 'saline nss ringer acetar dextrose sodium resuscitation น้ำเกลือ',
  'procedures': 'ecmo intubation central line central venous arterial line lumbar puncture thoracentesis paracentesis colonoscopy gastroscopy bronchoscopy cpr defibrillation pci angiography nasogastric arthrocentesis pleural biopsy ใส่ท่อ เจาะ ส่องกล้อง',
  'gait-simulator': 'walking parkinson ataxia stroke trendelenburg neuropathic เดิน โรคหลอดเลือดสมอง',
  'adult-vaccine': 'influenza pneumococcal hpv hepatitis b zoster tetanus covid rabies dengue immunization immunisation ไข้หวัดใหญ่ พิษสุนัขบ้า',
  'pathogen-map': 'bacteria virus fungi parasite antibiotic pneumonia infection แบคทีเรีย ไวรัส เชื้อรา ปรสิต ยาปฏิชีวนะ',
  'tb-guide': 'tuberculosis rifampicin isoniazid pyrazinamide ethambutol mdr',
  'hiv-guide': 'antiretroviral arv art prep pep aids cd4 opportunistic dolutegravir เอดส์ ยาต้านไวรัส',
  'travel-med-guide': 'malaria yellow fever altitude rabies typhoid diarrhea diarrhoea dengue มาลาเรีย ท้องเสีย',
  'qt-drug-checker': 'qt interval prolongation qtc torsades torsade de pointes long qt syndrome ecg ekg drug induced haloperidol ondansetron amiodarone sotalol methadone azithromycin citalopram tisdale bazett fridericia ยา คิวทียาว หัวใจเต้นผิดจังหวะ',
  'kidney-toxicity-checker': 'nephrotoxic nephrotoxicity drug induced kidney injury aki creatinine rising diril kdigo triple whammy nsaid ace inhibitor arb diuretic vancomycin gentamicin contrast ยา พิษต่อไต ไตบาดเจ็บเฉียบพลัน ครีเอตินีน',
  'kidney-dose-helper': 'renal dosing dose adjustment creatinine clearance cockcroft-gault egfr ckd ckd-epi hemodialysis haemodialysis dialysis crrt cvvh cvvhd cvvhdf sled antibiotic cefepime co-trimoxazole acyclovir vancomycin digoxin levofloxacin gentamicin nitrofurantoin penicillin sacubitril valsartan entresto lixisenatide glipizide glibenclamide glyburide pioglitazone acarbose gliclazide vildagliptin gemigliptin repaglinide mitiglinide miglitol diabetes tuberculosis tb rifampicin rifampin antifungal antiviral hiv bictegravir biktarvy atovaquone proguanil malarone durlobactam enmetazobactam roxithromycin rifaximin fidaxomicin lincomycin chloramphenicol tetracycline fusidic acid fucidin gemifloxacin ceftibuten cefradine cephradine cefoperazone sultamicillin unasyn temocillin pivmecillinam sulopenem gepotidacin methenamine lefamulin quinupristin dalfopristin rifapentine ethionamide opioid morphine codeine fentanyl oxycodone pethidine meperidine nsaid ibuprofen naproxen diclofenac ketorolac celecoxib etoricoxib methotrexate cyclophosphamide cisplatin carboplatin baclofen pyridostigmine magnesium potassium chloride kcl iron chelator deferasirox deferiprone deferoxamine desferrioxamine nitroprusside procainamide flecainide prothionamide aminosalicylic pas clofazimine amlodipine norvasc metoprolol carvedilol omeprazole losec phenytoin dilantin valproate valproic depakine clopidogrel plavix aspirin asa diuretic furosemide lasix hydrochlorothiazide hctz chlorthalidone chlortalidone indapamide amiloride acetazolamide losartan captopril perindopril hydralazine methyldopa statin simvastatin atorvastatin pravastatin pitavastatin gemfibrozil cetirizine heparin warfarin azathioprine mycophenolate benzbromarone phenobarbital midazolam rocuronium paracetamol acetaminophen วัณโรค เบาหวาน ปรับขนาดยา ไต ไตวาย ไตเรื้อรัง ฟอกเลือด',
  'ons-guide': 'tube feeding malnutrition protein calorie kcal โปรตีน พลังงาน',
  'blood-products': 'transfusion prc lprc ffp platelet cryoprecipitate massive anemia ให้เลือด เกล็ดเลือด',
  'rheuma-guide': 'lupus sle rheumatoid arthritis gout vasculitis methotrexate myositis scleroderma steroid prednisolone spondyloarthritis เก๊าท์ สเตียรอยด์',
  'genogram-maker': 'family tree inheritance กรรมพันธุ์',
  'genes-finder': 'genetic testing dna mutation inheritance chromosome omim acmg pharmacogenomics hla-b cyp2c19 thalassemia g6pd brca hereditary cancer กรรมพันธุ์ ตรวจยีน โครโมโซม เภสัชพันธุศาสตร์ ธาลัสซีเมีย',
  'opiod-dose': 'morphine fentanyl tramadol oxycodone pain cancer มอร์ฟีน ปวด',
  'time-of-death': 'rigor livor algor mortis postmortem autopsy ชันสูตร'
};

// The three headings that topics stand under, and their order, in the side menu, the Filter panel and the home page.
// Add a new topic here too. MED.kinds says what kind of app each one is; an app in neither list is a guide.
MED.filters = {
  acute: ['emergency', 'toxico', 'icu'],
  medicine: ['neuro', 'endocrine', 'cardio', 'chest', 'gi', 'nephro', 'hemato', 'air', 'derm', // from head to toe, then the whole body
    'ncd', 'id', 'onco', 'geriatrics', 'nutrition', 'genetics'],
  special: ['psych', 'palliative', 'forensics'] // not internal medicine
};
MED.homeOrder = MED.filters.acute.concat(MED.filters.medicine, MED.filters.special); // order of the topic cards on the home page
MED.kinds = {
  tool: ['qt-drug-checker', 'anaphylaxis', 'sepsis', 'cardio-helper', 'warfarin', 'rr-counter', 'o2-venturi-magic-box', 'dili-timeline', 'bac-calculator', 'genogram-maker', 'opiod-dose', 'kidney-dose-helper', 'kidney-toxicity-checker', 'delirium-helper', 'time-of-death', 'neuro-localizer', 'blood-gas'],
  sim: ['ekg-simulator', 'icd-simulator', 'gait-simulator', 'pacemaker-simulator', 'ventilator-simulator']
};
