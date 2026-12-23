// The whole site map: menu, home page and app addresses all come from this file.
// Each group: [slug, icon, name, [apps]]. Each app: [slug, icon, name, address, options].
//   address: "/Repo_Name/file.html" for an app in its own repository, "apps/file.html" for one kept in this folder.
//   options: en, th: one line on what the app does; beta: shows (BETA) on the home page; home: a different name on the home page;
//            also: further files to save for offline use.
// Page addresses are the same as on the Google Site: #/cardio/warfarin, #/chest/bronchodilator, ...
window.MED = {
  top: [], // apps shown above the groups
  groups: [
    ['cardio', '💚', 'CARDIO', [
      ['cvs-exam', '❤️', 'CVS Exam', '/CVS_Exam_Guide/cvs-exam-guide.html', { en: 'Cardiovascular examination and auscultation', th: 'การตรวจร่างกายระบบหัวใจและการฟังเสียงหัวใจ' }],
      ['ekg-simulator', '❤️', 'EKG Simulator', '/EKG_SIMULATOR/ekg-simulator.html', { en: '60 rhythms and conduction patterns, live', th: 'จำลอง EKG 60 รูปแบบแบบเคลื่อนไหว', beta: true }],
      ['cardio-helper', '❤️', 'CARDIO HELPER', '/CARDIO-SUITE/af-care-suite.html#warf', { en: 'AF, HF, HTN, peri-op, DOAC and warfarin planners', th: 'ตัวช่วยวางแผน AF, HF, HTN, ก่อนผ่าตัด, DOAC และ warfarin' }],
      ['warfarin', '💊', 'Warfarin', '/Warfarin_Guide/warfarin-planner.html', { en: 'Warfarin dosing by INR', th: 'ปรับขนาดยา warfarin ตามค่า INR' }],
      ['diuretics', '💊', 'Diuretics', '/Diuretics_Guide/diuretic-guide.html', { en: '24 diuretics at the bedside', th: 'ข้อมูลยาขับปัสสาวะ 24 ชนิด' }],
      ['anti-arrhythmics', '💊', 'Anti-Arrhythmics', '/Antiarrhythmic_Guide/antiarrhythmic-guide.html', { en: '27 antiarrhythmic and related drugs', th: 'ยาต้านหัวใจเต้นผิดจังหวะและยาที่เกี่ยวข้อง 27 ชนิด' }]
    ]],
    ['chest', '🫁', 'CHEST', [
      ['bronchodilator', '🫁', 'Bronchodilator', '/Adult-Bronchodilator-Guide-App/bronchodilator-guide.html', { en: 'Inhalers and nebulised drugs for asthma and COPD', th: 'ยาสูดพ่นสำหรับโรคหืดและ COPD' }],
      ['rr-counter', '🫁', 'RR Counter', '/RR_Counter/respiratory-rate-counter.html', { en: 'Tap each breath to count the rate', th: 'แตะตามการหายใจเพื่อนับอัตราการหายใจ' }],
      ['o2-venturi-magic-box', '🫁', 'O2 Venturi Magic Box', 'apps/venturi-magic-box.html', { en: 'Air-to-oxygen ratio and total flow', th: 'คำนวณสัดส่วนอากาศต่อออกซิเจนและ total flow' }],
      ['icd-simulator', '🫁', 'ICD Simulator', '/ICD_Simulator/', { en: 'Chest drains: 1, 2, 3 bottles and digital', th: 'จำลองระบบระบายทรวงอกแบบ 1, 2, 3 ขวดและดิจิทัล', beta: true }]
    ]],
    ['ncd', '🩵', 'NCD', [
      ['adult-dz-screening', '👨‍🦳', 'Adult Dz Screening', '/Adult_Screening_Guide/adult-screening.html', { en: 'Disease screening for Thai adults', th: 'การตรวจคัดกรองโรคในผู้ใหญ่ไทย' }],
      ['osa-guide', '💤', 'OSA Guide', '/OSA_Guide/osa-guide.html', { en: 'Symptoms, STOP-Bang and Epworth score', th: 'อาการ, STOP-Bang และ Epworth score' }],
      ['ht-guide', '💚', 'HT Guide', '/HT_Guide/ht-guide.html', { en: 'Adult hypertension, Thai guideline 2024', th: 'ความดันโลหิตสูงในผู้ใหญ่ ตามแนวทางไทย 2567' }],
      ['dm-guide', '🟡', 'DM Guide', '/DM_Guide/dm-guide.html', { en: 'Diabetes medicines and clinical tools', th: 'ยาเบาหวานและเครื่องมือทางคลินิก' }],
      ['dld-guide', '🟡', 'DLD Guide', '/DLD_Guide/dld-guide.html', { en: 'Lipids and CV risk, RCPT guideline 2024', th: 'ไขมันในเลือดและความเสี่ยงโรคหัวใจ ตามแนวทางไทย 2567' }],
      ['thyroid-guide', '🟡', 'Thyroid Guide', '/Thyroid_Guide/thyroid-guide.html', { en: 'Read thyroid tests, adjust thyroid drugs', th: 'แปลผลตรวจไทรอยด์และปรับยา' }]
    ]],
    ['gi', '🍺', 'GI', [
      ['dili-timeline', '💊', 'DILI Timeline', '/DILI_Timeline/dili-timeline.html', { en: 'Work up suspected drug-induced liver injury', th: 'ประเมินภาวะตับบาดเจ็บที่สงสัยว่าเกิดจากยา' }],
      ['bac-calculator', '🍺', 'BAC Calculator', 'apps/bac-calculator.html', { en: 'Alcohol intake, g/day and blood level', th: 'ปริมาณแอลกอฮอล์ที่ดื่มและระดับในเลือด' }]
    ]],
    ['icu', '📈', 'ICU', [
      ['iv-fluids', '💧', 'IV Fluids', '/Adult-IV-Guide-App/iv-fluid-guide.html', { en: 'Crystalloid IV fluids compared', th: 'เปรียบเทียบสารน้ำ crystalloid ทางหลอดเลือดดำ' }],
      ['procedures', '💉', 'Procedures', 'apps/bedside-consent-advisor.html', { en: 'Indications, risks and consent for procedures', th: 'ข้อบ่งชี้ ความเสี่ยง และการขอความยินยอมทำหัตถการ', home: 'Procedures Advise' }]
    ]],
    ['neuro', '🧠', 'NEURO', [
      ['gait-simulator', '🧠', 'GAIT Simulator', 'apps/gait-simulator.html', { en: '26 gait patterns, animated', th: 'จำลองท่าเดินผิดปกติ 26 แบบ' }]
    ]],
    ['id', '🦠', 'ID', [
      ['adult-vaccine', '💉', 'Adult Vaccine', '/Adult_Vaccine_Guide/vaccine-guide.html', { en: 'Adult vaccines, IDAT 2026', th: 'วัคซีนผู้ใหญ่และผู้สูงอายุ พ.ศ. 2569' }],
      ['pathogen-map', '🦠', 'Pathogen Map', '/Pathogen_Map/pathogen-map.html', { en: 'Pathogens, with pictures', th: 'แผนที่เชื้อก่อโรคพร้อมภาพประกอบ', beta: true }],
      ['tb-guide', '🦠', 'TB Guide', '/TB_Regimen_Guide/tb-regimen-guide.html', { en: 'Adult TB treatment, NTP 2021', th: 'การรักษาวัณโรคในผู้ใหญ่ ตาม NTP 2021' }],
      ['hiv-guide', '🦠', 'HIV GUIDE', '/HIV_Guide/hiv-guide.html', { en: 'HIV treatment and prevention in Thailand', th: 'การรักษาและป้องกันเอชไอวีในประเทศไทย', also: [
        'https://unpkg.com/react@18.3.1/umd/react.production.min.js',
        'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js',
        'https://unpkg.com/@babel/standalone@7.26.4/babel.min.js',
        'https://cdn.tailwindcss.com/3.4.16'
      ] }],
      ['travel-med-guide', '✈️', 'Travel Med Guide', '/Travel_Med_Guide/travel-medicine.html', { en: 'Travel medicine at the bedside', th: 'เวชศาสตร์การเดินทาง' }]
    ]],
    ['nutrition', '🍎', 'NUTRITION', [
      ['ons-guide', '🥛', 'ONS Guide', '/ONS_Guide/enteral-formula-guide.html', { en: 'Oral supplements and enteral formulas', th: 'อาหารทางการแพทย์และสูตรอาหารทางสายยาง' }]
    ]],
    ['hemato', '🩸', 'HEMATO', [
      ['blood-products', '🩸', 'Blood Products', '/Blood_Product_Guide/blood-products-guide.html', { en: 'Components, transfusion safety, MTP', th: 'ส่วนประกอบของเลือด ความปลอดภัย และ MTP' }]
    ]],
    ['air', '🦴', 'AIR', [
      ['rheuma-guide', '🦴', 'RHEUMA Guide', '/Rheum_Care_Planner/rheum-care-planner.html#sle', { en: 'Care planners for rheumatic diseases', th: 'ตัวช่วยวางแผนดูแลโรคข้อและรูมาติก', also: ['/Rheum_Care_Planner/steroid-guide.html'] }]
    ]],
    ['nephro', '💧', 'NEPHRO', []],
    ['genetics', '🧬', 'GENETICS', [
      ['genogram-maker', '🧬', 'Genogram Maker', '/pedigree-drawing-tool/', { en: 'Draw a genogram or pedigree', th: 'วาดแผนผังครอบครัวและพงศาวลี' }]
    ]],
    ['palliative', '🩶', 'PALLIATIVE', [
      ['opiod-dose', '💊', 'Opioid Dose', '/Palliative_Care_Guide/opioid-calculator.html', { en: 'Equianalgesic dose conversion', th: 'คำนวณขนาดยา opioid ที่เทียบเท่ากัน' }]
    ]],
    ['forensics', '💀', 'FORENSICS', [
      ['time-of-death', '💀', 'Time of Death', '/Time_of_Death_Guide/time-of-death-guide.html', { en: 'Teaching estimate of time since death', th: 'ประมาณเวลาการเสียชีวิต เพื่อการเรียนการสอน', beta: true }]
    ]]
  ],
  // One colour per group, used in the chips, cards and menu (names from hub.css). '' is for the apps above the groups.
  tints: { '': 'teal', genetics: 'teal', cardio: 'emerald', chest: 'rose', ncd: 'sky', gi: 'amber', icu: 'blue', neuro: 'fuchsia', id: 'lime', nutrition: 'orange', hemato: 'red', air: 'stone', nephro: 'cyan', palliative: 'slate', forensics: 'violet' },
  // Order of the group cards on the home page (groups left out here appear only in the menu)
  homeOrder: ['cardio', 'ncd', 'id', 'chest', 'gi', 'air', 'icu', 'hemato', 'nutrition', 'neuro', 'genetics', 'palliative', 'forensics'],
  inProgress: ['Ventilator Simulator', 'HAD Drugs', 'GERIATRICS GUIDE', 'ARDS GUIDE', 'PALLIATIVE GUIDE', 'ANEMIA GUIDE', 'PARASITES GUIDE']
};

// Where each app keeps its own theme and language, by page address: [theme key, language key].
// The hub writes its choice there when an app opens. No language key: the app has one language or does not save the choice.
MED.prefs = {
  'cardio/cvs-exam': ['cvs-theme', 'cvs-lang'],
  'cardio/ekg-simulator': ['ekg-theme'],
  'cardio/cardio-helper': ['afsuite-theme', 'warfarin-lang'],
  'cardio/warfarin': ['warfarin-theme', 'warfarin-lang'],
  'cardio/diuretics': ['dg-theme', 'dg-lang'],
  'cardio/anti-arrhythmics': ['aag-theme'],
  'chest/bronchodilator': ['bdg-theme'],
  'chest/rr-counter': ['rrc-theme', 'rrc-lang'],
  'chest/o2-venturi-magic-box': ['mbox-theme', 'mbox-lang'],
  'chest/icd-simulator': ['icd-theme', 'icd-lang'],
  'ncd/adult-dz-screening': ['ads-theme-v2'],
  'ncd/osa-guide': ['osa-theme', 'osa-lang'],
  'ncd/ht-guide': ['htg-theme', 'htg-lang'],
  'ncd/dm-guide': ['dmg-theme'],
  'ncd/dld-guide': ['dld-theme', 'dld-lang'],
  'ncd/thyroid-guide': ['endo-theme'],
  'gi/dili-timeline': ['dili-theme'],
  'gi/bac-calculator': ['bac.theme', 'bac.lang'],
  'icu/iv-fluids': ['ivf-theme', 'ivf-lang'],
  'icu/procedures': ['bca.theme', 'bca.lang'],
  'neuro/gait-simulator': ['gait-theme'],
  'id/adult-vaccine': ['tavg-theme', 'tavg-lang'],
  'id/pathogen-map': ['pmap-theme', 'pmap-lang'],
  'id/tb-guide': ['tb-guide-theme', 'tb-guide-lang'],
  'id/hiv-guide': ['hiv-theme', 'hiv-lang2'],
  'id/travel-med-guide': ['travel-medicine-theme'],
  'nutrition/ons-guide': ['enteral-theme'],
  'hemato/blood-products': ['bpg-theme'],
  'air/rheuma-guide': ['rheum-theme'],
  'genetics/genogram-maker': ['bdg-theme', 'ped-lang'],
  'palliative/opiod-dose': ['palcare_theme', 'palcare_lang'],
  'forensics/time-of-death': ['tod-theme', 'tod-lang']
};

// Extra words the search finds an app by, besides its name, its group and its one-line descriptions
MED.words = {
  'cardio/cvs-exam': 'murmur heart sound valve jvp เสียงหัวใจ ลิ้นหัวใจ',
  'cardio/ekg-simulator': 'ecg electrocardiogram arrhythmia stemi atrial fibrillation heart block tachycardia bradycardia คลื่นไฟฟ้าหัวใจ',
  'cardio/cardio-helper': 'atrial fibrillation stroke anticoagulant cha2ds2 has-bled heart failure hypertension blood pressure apixaban rivaroxaban dabigatran edoxaban bridging โรคหลอดเลือดสมอง ยาต้านการแข็งตัวของเลือด หัวใจล้มเหลว',
  'cardio/warfarin': 'anticoagulant vitamin k bleeding atrial fibrillation mechanical valve vte ยาต้านการแข็งตัวของเลือด',
  'cardio/diuretics': 'furosemide spironolactone thiazide edema oedema heart failure cirrhosis บวม หัวใจล้มเหลว',
  'cardio/anti-arrhythmics': 'amiodarone digoxin adenosine beta-blocker arrhythmia atrial fibrillation',
  'chest/bronchodilator': 'salbutamol laba lama ics nebulizer nebuliser mdi หอบหืด พ่นยา',
  'chest/rr-counter': 'respiratory rate breathing tachypnea tachypnoea',
  'chest/o2-venturi-magic-box': 'fio2 oxygen mask ออกซิเจน',
  'chest/icd-simulator': 'pneumothorax pleural effusion chest tube intercostal drainage air leak suction สายระบายทรวงอก',
  'ncd/adult-dz-screening': 'cancer mammogram colonoscopy hpv hepatitis check-up มะเร็ง ตรวจสุขภาพ',
  'ncd/osa-guide': 'sleep apnea apnoea snoring cpap นอนกรน หยุดหายใจ',
  'ncd/ht-guide': 'blood pressure amlodipine acei arb stroke โรคหลอดเลือดสมอง',
  'ncd/dm-guide': 'insulin metformin hba1c a1c sglt2 glp-1 hypoglycemia dka อินซูลิน น้ำตาล',
  'ncd/dld-guide': 'dyslipidemia statin cholesterol ldl triglyceride atorvastatin stroke คอเลสเตอรอล โรคหลอดเลือดสมอง',
  'ncd/thyroid-guide': 'tsh levothyroxine methimazole hyperthyroid hypothyroid graves',
  'gi/dili-timeline': 'hepatitis alt rucam jaundice ตับอักเสบ',
  'gi/bac-calculator': 'ethanol blood alcohol standard drink beer driving เหล้า เบียร์ สุรา เมา',
  'icu/iv-fluids': 'saline nss ringer acetar dextrose sodium resuscitation น้ำเกลือ',
  'icu/procedures': 'ecmo intubation central line central venous arterial line lumbar puncture thoracentesis paracentesis colonoscopy gastroscopy bronchoscopy cpr defibrillation pci angiography nasogastric arthrocentesis pleural biopsy ใส่ท่อ เจาะ ส่องกล้อง',
  'neuro/gait-simulator': 'walking parkinson ataxia stroke trendelenburg neuropathic เดิน โรคหลอดเลือดสมอง',
  'id/adult-vaccine': 'influenza pneumococcal hpv hepatitis b zoster tetanus covid rabies dengue immunization immunisation ไข้หวัดใหญ่ พิษสุนัขบ้า',
  'id/pathogen-map': 'bacteria virus fungi parasite antibiotic pneumonia infection แบคทีเรีย ไวรัส เชื้อรา ปรสิต ยาปฏิชีวนะ',
  'id/tb-guide': 'tuberculosis rifampicin isoniazid pyrazinamide ethambutol mdr',
  'id/hiv-guide': 'antiretroviral arv art prep pep aids cd4 opportunistic dolutegravir เอดส์ ยาต้านไวรัส',
  'id/travel-med-guide': 'malaria yellow fever altitude rabies typhoid diarrhea diarrhoea dengue มาลาเรีย ท้องเสีย',
  'nutrition/ons-guide': 'tube feeding malnutrition protein calorie kcal โปรตีน พลังงาน',
  'hemato/blood-products': 'transfusion prc lprc ffp platelet cryoprecipitate massive anemia ให้เลือด เกล็ดเลือด',
  'air/rheuma-guide': 'lupus sle rheumatoid arthritis gout vasculitis methotrexate myositis scleroderma steroid prednisolone spondyloarthritis เก๊าท์ สเตียรอยด์',
  'genetics/genogram-maker': 'family tree inheritance กรรมพันธุ์',
  'palliative/opiod-dose': 'morphine fentanyl tramadol oxycodone pain cancer มอร์ฟีน ปวด',
  'forensics/time-of-death': 'rigor livor algor mortis postmortem autopsy ชันสูตร'
};
