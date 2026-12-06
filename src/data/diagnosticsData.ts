import heroLabImg from '../assets/images/hero_diagnostic_lab_1795420910017.jpg';
import bloodLabImg from '../assets/images/blood_lab_science_1795420910601.jpg';
import ultrasoundImg from '../assets/images/ultrasound_imaging_1795420909177.jpg';
import xrayImg from '../assets/images/xray_radiology_1795420908407.jpg';
import cardiacImg from '../assets/images/cardiac_testing_suite_1795420933558.jpg';
import clinicianImg from '../assets/images/clinician_editorial_portrait_1795420908721.jpg';
import receptionImg from '../assets/images/facility_reception_lounge_1795420909365.jpg';

export const MEDIA = {
  heroLab: heroLabImg,
  bloodLab: bloodLabImg,
  ultrasound: ultrasoundImg,
  xray: xrayImg,
  cardiac: cardiacImg,
  clinician: clinicianImg,
  reception: receptionImg,
} as const;

export const CENTRE_INFO = {
  brandName: 'Klara Diagnostics',
  tagline: 'Multi-Speciality Diagnostics Centre',
  phoneDisplay: '+91 80 4120 8900',
  phoneHref: 'tel:+918041208900',
  email: 'care@klaradiagnostics.example',
  addressLine1: '42 Residency Cross, 100 Feet Road',
  addressLine2: 'Indiranagar, Bengaluru 560038',
  hoursShort: 'Mon–Sat: 7:00 AM – 8:00 PM · Sun: 7:30 AM – 2:00 PM',
  hoursDetailed: [
    { days: 'Monday – Saturday', time: '7:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '7:30 AM – 2:00 PM' },
    { days: 'Fasting Blood Collection', time: '7:00 AM – 11:30 AM daily' },
  ],
  mapsUrl: 'https://maps.google.com/?q=Indiranagar+100+Feet+Road+Bengaluru',
  coordinates: '12.9784° N, 77.6408° E',
};

export interface DiagnosticServiceItem {
  id: string;
  number: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  summary: string;
  detailIntro: string;
  image: string;
  imageAlt: string;
  categoryTag: string;
  appointmentRequired: string;
  typicalDuration: string;
  preparationSummary: string;
  keyOfferings: { name: string; note: string }[];
  preparationSteps: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export const DIAGNOSTIC_SERVICES: DiagnosticServiceItem[] = [
  {
    id: 'blood-laboratory',
    number: '01',
    slug: 'blood-laboratory',
    path: '/diagnostics/blood-laboratory',
    title: 'Blood Laboratory Services',
    shortTitle: 'Blood Laboratory',
    summary:
      'Routine blood investigations, biochemistry panels, haematology counts, and preventive health screenings handled with disciplined sample tracking.',
    detailIntro:
      'Our clinical laboratory supports everyday health monitoring as well as physician-requested investigations across haematology, clinical biochemistry, thyroid and metabolic profiling, and preventive wellness panels.',
    image: MEDIA.bloodLab,
    imageAlt: 'Clinical biochemistry and blood testing bench with specimen tubes and laboratory analyser',
    categoryTag: 'Clinical Pathology',
    appointmentRequired: 'Walk-ins welcome; morning appointments advised for fasting samples',
    typicalDuration: '10–15 minutes for sample collection',
    preparationSummary: 'Some lipid and blood glucose panels require 8–12 hours of overnight fasting.',
    keyOfferings: [
      { name: 'Complete Blood Count (CBC)', note: 'Evaluates red blood cells, white blood cells, haemoglobin, and platelets.' },
      { name: 'Fasting & Post-Prandial Blood Glucose / HbA1c', note: 'Assesses short-term and 3-month average blood sugar levels.' },
      { name: 'Lipid Profile', note: 'Measures total cholesterol, HDL, LDL, and triglycerides.' },
      { name: 'Liver Function Test (LFT)', note: 'Assesses hepatic enzymes, bilirubin, and protein markers.' },
      { name: 'Kidney Function Test (KFT / Renal Panel)', note: 'Evaluates creatinine, urea, uric acid, and electrolytes.' },
      { name: 'Thyroid Function Panel (TSH, Free T3, Free T4)', note: 'Screens and monitors thyroid hormone balance.' },
      { name: 'Vitamin D & Vitamin B12', note: 'Evaluates nutritional and metabolic micronutrient status.' },
      { name: 'Iron Studies & Ferritin', note: 'Investigates iron reserves and anaemia work-up markers.' },
    ],
    preparationSteps: [
      'Confirm with your prescribing doctor or our reception desk whether your specific panel requires fasting.',
      'For fasting tests, avoid food and caloric beverages for 8–12 hours prior to collection; plain water is permitted.',
      'Continue regular prescribed medication unless your physician advises otherwise.',
      'Carry your doctor’s requisition slip and a valid photo ID when visiting the centre.',
    ],
    faqs: [
      {
        q: 'Do I need to fast for all blood tests?',
        a: 'No. Tests such as Complete Blood Count (CBC) or Thyroid (TSH) generally do not require fasting, whereas Fasting Blood Glucose and certain Lipid Panels typically require 8–12 hours of overnight fasting. Our desk confirms preparation requirements when you book.',
      },
      {
        q: 'Can I drink water before a fasting blood test?',
        a: 'Yes, drinking plain water is encouraged so you remain hydrated and sample collection is comfortable. Avoid tea, coffee, milk, juices, and flavoured drinks.',
      },
      {
        q: 'How will I receive my blood test reports?',
        a: 'Printed reports can be collected from our front desk during working hours, and digital report delivery is coordinated through our patient desk upon verification.',
      },
    ],
    relatedSlugs: ['health-packages', 'ecg', 'ultrasound'],
  },
  {
    id: 'ultrasound',
    number: '02',
    slug: 'ultrasound',
    path: '/diagnostics/ultrasound',
    title: 'Ultrasound',
    shortTitle: 'Ultrasound',
    summary:
      'Non-invasive acoustic imaging for abdominal, pelvic, thyroid, musculoskeletal, and obstetric evaluations in a calm, private suite.',
    detailIntro:
      'Ultrasound imaging uses high-frequency sound waves—without ionising radiation—to visualise internal organs, soft tissues, and vascular blood flow. Scans are performed by qualified radiology specialists in quiet, comfortable examination rooms.',
    image: MEDIA.ultrasound,
    imageAlt: 'Calm modern ultrasound scanning room with diagnostic console and examination couch',
    categoryTag: 'Sonography & Imaging',
    appointmentRequired: 'Prior appointment recommended to minimise waiting time',
    typicalDuration: '15–30 minutes depending on study region',
    preparationSummary: 'Abdominal scans often require fasting; pelvic scans typically require a comfortably full bladder.',
    keyOfferings: [
      { name: 'Abdomen & Pelvis Ultrasound', note: 'Assesses liver, gallbladder, kidneys, spleen, pancreas, and pelvic organs.' },
      { name: 'KUB (Kidney, Ureter, Bladder) Scan', note: 'Focused urinary tract imaging for structural assessment.' },
      { name: 'Thyroid & Neck Sonography', note: 'High-resolution soft-tissue imaging of the thyroid and cervical nodes.' },
      { name: 'Obstetric & Antenatal Ultrasound', note: 'Routine pregnancy imaging performed strictly in accordance with statutory regulations.' },
      { name: 'Doppler Vascular Studies', note: 'Evaluates arterial and venous circulation in limbs, neck, or renal vessels.' },
      { name: 'Small Parts & Soft Tissue Ultrasound', note: 'Targeted evaluation of superficial swellings and musculoskeletal structures.' },
    ],
    preparationSteps: [
      'For upper abdominal scans, fast for 6–8 hours prior to the scan to reduce bowel gas and allow clear gallbladder visualisation.',
      'For pelvic or KUB scans, drink 3–4 glasses of water about 45–60 minutes before your appointment and avoid emptying your bladder.',
      'Wear comfortable two-piece clothing so the area being examined can be accessed easily.',
      'Bring prior ultrasound reports or physician notes for clinical comparison.',
    ],
    faqs: [
      {
        q: 'Does an ultrasound scan use radiation?',
        a: 'No. Ultrasound relies on high-frequency sound waves rather than X-ray radiation.',
      },
      {
        q: 'Is a doctor’s prescription required for an ultrasound?',
        a: 'Yes, we request a clinician’s referral slip so the radiologist focuses on the exact clinical question and complies with healthcare regulations.',
      },
      {
        q: 'How should I prepare for an Abdomen and Pelvis scan together?',
        a: 'Typically you will fast for 6 hours before the scan while drinking plain water 45 minutes beforehand to fill the bladder. Our team confirms exact instructions upon scheduling.',
      },
    ],
    relatedSlugs: ['x-ray', 'blood-laboratory', 'departments'],
  },
  {
    id: 'x-ray',
    number: '03',
    slug: 'x-ray',
    path: '/diagnostics/x-ray',
    title: 'X-Ray',
    shortTitle: 'X-Ray',
    summary:
      'Digital radiographic imaging for chest, orthopaedic, spine, and dental-adjacent assessments with attentive patient positioning.',
    detailIntro:
      'Digital X-ray imaging provides rapid structural views of bones, joints, and the thoracic cavity. Our radiology suite is structured around clear positioning guidance, careful shielding practices, and prompt reporting for your referring physician.',
    image: MEDIA.xray,
    imageAlt: 'High-contrast contemporary digital X-ray radiology imaging suite',
    categoryTag: 'Digital Radiography',
    appointmentRequired: 'Walk-ins accepted; scheduled slots available',
    typicalDuration: '10–15 minutes',
    preparationSummary: 'No fasting required for routine chest or orthopaedic X-rays; remove metallic jewellery near the scan region.',
    keyOfferings: [
      { name: 'Chest X-Ray (PA / Lateral Views)', note: 'Assesses lung fields, cardiac silhouette, and thoracic cage.' },
      { name: 'Spine Radiography (Cervical, Thoracic, Lumbar)', note: 'Evaluates vertebral alignment and disc space structure.' },
      { name: 'Joint & Extremity X-Rays', note: 'Imaging for knees, shoulders, wrists, ankles, hands, and feet.' },
      { name: 'Abdominal & KUB X-Ray', note: 'Plain radiographic evaluation requested by physicians.' },
      { name: 'Paranasal Sinus (PNS) Views', note: 'Targeted assessment of facial sinus cavities.' },
    ],
    preparationSteps: [
      'Remove necklaces, watches, pins, or metallic accessories around the region being imaged.',
      'Inform the radiographer immediately if you are pregnant or suspect you may be pregnant.',
      'Wear loose clothing without metallic zips or buttons where possible; clinical gowns are provided when needed.',
      'Bring your physician’s referral note specifying the exact anatomical views required.',
    ],
    faqs: [
      {
        q: 'Do I need to fast before a chest or limb X-ray?',
        a: 'No fasting is needed for routine chest, spine, or orthopaedic X-rays.',
      },
      {
        q: 'What if I am pregnant and need an X-ray?',
        a: 'Always inform our radiographer and your prescribing physician before any X-ray examination. Alternative non-ionising imaging such as ultrasound may be considered by your doctor where clinically appropriate.',
      },
      {
        q: 'Will I receive both films and a written radiology report?',
        a: 'Yes, images and the radiologist’s written interpretation are prepared as per centre reporting schedules.',
      },
    ],
    relatedSlugs: ['ultrasound', 'ecg', 'departments'],
  },
  {
    id: 'ecg',
    number: '04',
    slug: 'ecg',
    path: '/diagnostics/ecg',
    title: 'ECG',
    shortTitle: 'ECG',
    summary:
      'Resting 12-lead electrocardiogram recording the electrical rhythm and conduction pathways of the heart in minutes.',
    detailIntro:
      'An Electrocardiogram (ECG) is a quick, painless, non-invasive test that records the electrical signals produced with every heartbeat. It assists physicians in evaluating heart rate, rhythm regularity, and baseline cardiac electrical patterns.',
    image: MEDIA.cardiac,
    imageAlt: 'Cardiac diagnostic monitoring console and resting ECG examination room',
    categoryTag: 'Cardiac Diagnostics',
    appointmentRequired: 'Walk-ins and scheduled appointments available',
    typicalDuration: '10 minutes',
    preparationSummary: 'Avoid applying lotions or oils to the chest skin on the day of the test so electrodes adhere cleanly.',
    keyOfferings: [
      { name: 'Resting 12-Lead ECG', note: 'Standard multi-angle electrical assessment of atrial and ventricular conduction.' },
      { name: 'Pre-Operative & Preventive Baseline ECG', note: 'Included in executive and cardiac wellness check-ups.' },
      { name: 'Follow-Up Rhythm Tracing', note: 'Serial tracings requested by your treating physician.' },
    ],
    preparationSteps: [
      'Avoid skin creams, lotions, or oils on your chest, wrists, and ankles prior to testing.',
      'Wear a comfortable two-piece outfit to allow straightforward placement of chest and limb electrodes.',
      'Rest quietly for 5 minutes before the recording begins; avoid strenuous exercise right before your visit.',
      'Note any current cardiac medications to share with the attending clinician.',
    ],
    faqs: [
      {
        q: 'Is an ECG painful or invasive?',
        a: 'No. Small adhesive electrodes rest gently on the surface of the skin and simply read natural electrical signals from your heart. No electricity is sent into your body.',
      },
      {
        q: 'How long does an ECG test take?',
        a: 'The actual recording takes only a few minutes; allowing for check-in and electrode placement, plan for about 10 minutes.',
      },
    ],
    relatedSlugs: ['tmt', 'health-packages', 'blood-laboratory'],
  },
  {
    id: 'tmt',
    number: '05',
    slug: 'tmt',
    path: '/diagnostics/tmt',
    title: 'TMT',
    shortTitle: 'TMT',
    summary:
      'Supervised Treadmill Test observing heart rhythm, blood pressure response, and exercise tolerance during graduated physical exertion.',
    detailIntro:
      'A Treadmill Test (TMT), also known as an exercise stress ECG, assesses how your heart performs during progressively increasing walking effort under direct clinical supervision. Continuous ECG and periodic blood pressure monitoring are maintained throughout exercise and recovery.',
    image: MEDIA.cardiac,
    imageAlt: 'Supervised treadmill exercise cardiac stress test suite with continuous ECG monitor',
    categoryTag: 'Cardiac Stress Assessment',
    appointmentRequired: 'Prior appointment required',
    typicalDuration: '30–45 minutes including preparation and recovery observation',
    preparationSummary: 'Avoid heavy meals, caffeine, and smoking for 3–4 hours before the test; wear athletic walking shoes.',
    keyOfferings: [
      { name: 'Supervised Exercise Stress ECG (TMT)', note: 'Graduated treadmill protocol with continuous multi-lead rhythm observation.' },
      { name: 'Pre-Test Resting Baseline ECG & BP Check', note: 'Clinical screening conducted before beginning treadmill exercise.' },
      { name: 'Post-Exercise Recovery Monitoring', note: 'Structured observation until heart rate and blood pressure return toward baseline.' },
    ],
    preparationSteps: [
      'Avoid heavy meals, coffee, tea, energy drinks, and tobacco for at least 3–4 hours prior to testing.',
      'Wear comfortable athletic clothing and supportive rubber-soled walking shoes.',
      'Consult your prescribing physician before stopping or adjusting any regular heart or blood pressure medications.',
      'Bring your physician’s referral note and any recent resting ECG or echocardiogram reports.',
    ],
    faqs: [
      {
        q: 'Will a medical professional stay with me during the TMT?',
        a: 'Yes. Treadmill testing is conducted strictly under medical supervision with continuous ECG and blood pressure observation throughout the exercise and recovery stages.',
      },
      {
        q: 'Can I stop the treadmill if I feel fatigued or uncomfortable?',
        a: 'Yes. Patient safety comes first—you should immediately inform the supervising team if you feel breathless, dizzy, or experience chest discomfort so the test can be safely concluded.',
      },
    ],
    relatedSlugs: ['ecg', 'health-packages', 'departments'],
  },
  {
    id: 'health-packages',
    number: '06',
    slug: 'health-packages',
    path: '/health-packages',
    title: 'Health Packages',
    shortTitle: 'Health Packages',
    summary:
      'Structured preventive screening programmes designed for adults, women, men, and senior citizens in one coordinated visit.',
    detailIntro:
      'Preventive health packages bring together curated laboratory panels, cardiac baselines, and optional imaging in a streamlined single-morning visit.',
    image: MEDIA.reception,
    imageAlt: 'Calm diagnostics centre reception lounge for preventive health check-up visitors',
    categoryTag: 'Preventive Care',
    appointmentRequired: 'Prior appointment recommended for morning fasting slots',
    typicalDuration: '60–120 minutes depending on included imaging',
    preparationSummary: 'Overnight fasting of 10–12 hours is generally required for preventive check-ups.',
    keyOfferings: [
      { name: 'Basic Health Check-up', note: 'Essential blood, metabolic, kidney, liver, and baseline screening.' },
      { name: 'Comprehensive Health Check-up', note: 'Extended laboratory profiling paired with resting ECG and abdominal ultrasound.' },
      { name: 'Women’s Health Package', note: 'Tailored hormonal, thyroid, iron, bone-health, and preventive profiling.' },
      { name: 'Men’s Health Package', note: 'Cardiometabolic, hepatic, renal, and preventive adult screening.' },
      { name: 'Senior Citizen Health Package', note: 'Comprehensive age-appropriate metabolic, cardiac, and organ function assessment.' },
    ],
    preparationSteps: [
      'Fast for 10–12 hours prior to your morning appointment (plain water is permitted).',
      'Avoid alcohol and unusually heavy physical exertion for 24 hours before testing.',
      'Carry a list of ongoing medications and previous medical records.',
    ],
    faqs: [
      {
        q: 'Can I customise tests within a health package?',
        a: 'Additional physician-recommended investigations can be added alongside any package during appointment scheduling.',
      },
    ],
    relatedSlugs: ['blood-laboratory', 'ecg', 'departments'],
  },
  {
    id: 'departments',
    number: '07',
    slug: 'departments',
    path: '/departments',
    title: 'Departments & Doctor Consultation',
    shortTitle: 'Departments & Doctors',
    summary:
      'Coordinated medical departments connecting diagnostic findings with clear, patient-first clinical guidance.',
    detailIntro:
      'Diagnostic results are most meaningful when interpreted in the context of your health history. Our consultation departments coordinate review appointments across internal medicine, cardiology diagnostics, radiology, and preventive health.',
    image: MEDIA.clinician,
    imageAlt: 'Medical clinician in sunlit architectural diagnostics centre corridor',
    categoryTag: 'Clinical Guidance',
    appointmentRequired: 'Scheduled consultation slots',
    typicalDuration: '20–30 minutes per consultation',
    preparationSummary: 'Bring your diagnostic reports, medication list, and key health questions.',
    keyOfferings: [
      { name: 'Internal Medicine & Preventive Care', note: 'Report interpretation, routine health planning, and adult primary assessment.' },
      { name: 'Cardiology Diagnostics & Review', note: 'ECG and TMT supervision, cardiac risk review, and preventive heart consultations.' },
      { name: 'Radiology & Diagnostic Imaging', note: 'Ultrasound and digital X-ray reporting and clinical correlation.' },
      { name: 'Clinical Pathology & Laboratory Medicine', note: 'Oversight of haematology, biochemistry, and quality workflows.' },
      { name: 'Women’s Preventive Health', note: 'Coordinated diagnostic planning and preventive consultations for women.' },
    ],
    preparationSteps: [
      'Carry printed or digital copies of recent blood work, imaging, and discharge summaries.',
      'Prepare a brief list of current symptoms, prescriptions, and allergies.',
    ],
    faqs: [
      {
        q: 'Can I book a doctor consultation to review reports done at the centre?',
        a: 'Yes. You may schedule a follow-up consultation once your diagnostic reports are ready so a qualified physician can discuss the findings with you.',
      },
    ],
    relatedSlugs: ['health-packages', 'blood-laboratory', 'tmt'],
  },
];

export interface BodyHotspot {
  id: string;
  label: string;
  system: string;
  coords: { x: number; y: number };
  category: string;
  description: string;
  tests: string[];
  department: string;
  servicePath: string;
}

export const BODY_HOTSPOTS: BodyHotspot[] = [
  {
    id: 'cardiac',
    label: 'Cardiac Testing',
    system: 'Cardiovascular System',
    coords: { x: 215, y: 185 },
    category: 'Heart & Rhythm Assessment',
    description:
      'Non-invasive evaluations that observe the electrical rhythm of the heart at rest and during supervised physical activity.',
    tests: ['Resting 12-Lead ECG', 'Treadmill Stress Test (TMT)', 'Lipid & Cardiometabolic Blood Panel'],
    department: 'Cardiology Diagnostics',
    servicePath: '/diagnostics/ecg',
  },
  {
    id: 'imaging',
    label: 'Imaging & Ultrasound',
    system: 'Thoracic & Abdominal Visualisation',
    coords: { x: 182, y: 258 },
    category: 'Radiology & Sonography',
    description:
      'Targeted internal visualisation using radiation-free ultrasound waves or digital X-ray radiography as advised by your physician.',
    tests: ['Abdomen & Pelvis Ultrasound', 'Chest & Spine Digital X-Ray', 'KUB & Doppler Studies'],
    department: 'Radiology & Diagnostic Imaging',
    servicePath: '/diagnostics/ultrasound',
  },
  {
    id: 'blood',
    label: 'Blood & Laboratory Testing',
    system: 'Haematology & Biochemistry',
    coords: { x: 274, y: 242 },
    category: 'Clinical Laboratory Investigations',
    description:
      'Quantitative analysis of cellular counts, metabolic indicators, organ enzymes, thyroid hormones, and essential micronutrients from a small blood sample.',
    tests: ['Complete Blood Count (CBC)', 'HbA1c & Blood Glucose', 'Liver, Kidney & Thyroid Panels', 'Vitamin D & B12'],
    department: 'Clinical Pathology & Laboratory Medicine',
    servicePath: '/diagnostics/blood-laboratory',
  },
  {
    id: 'preventive',
    label: 'General Health Screening',
    system: 'Whole-Body Preventive Care',
    coords: { x: 200, y: 94 },
    category: 'Preventive Health Check-up Packages',
    description:
      'Coordinated annual check-ups combining key blood profiles, baseline cardiac ECG, and physician guidance for long-term health awareness.',
    tests: ['Basic & Comprehensive Health Check-ups', 'Women’s & Men’s Preventive Packages', 'Senior Citizen Screening'],
    department: 'Internal Medicine & Preventive Care',
    servicePath: '/health-packages',
  },
];

export interface BloodTestCategory {
  id: string;
  label: string;
  description: string;
  fastingNote: string;
  tests: { name: string; focus: string; fasting: 'Required (8–12 hrs)' | 'Not required' | 'As advised' }[];
}

export const BLOOD_LAB_CATEGORIES: BloodTestCategory[] = [
  {
    id: 'routine',
    label: 'Routine Blood Tests',
    description: 'Foundational baseline assessments commonly requested during general health reviews.',
    fastingNote: 'Varies by individual test; check fasting status below.',
    tests: [
      { name: 'Complete Blood Count (CBC) with ESR', focus: 'Haemoglobin, RBC, WBC differential, platelets', fasting: 'Not required' },
      { name: 'Fasting Blood Glucose (FBS)', focus: 'Baseline blood sugar level', fasting: 'Required (8–12 hrs)' },
      { name: 'HbA1c (Glycated Haemoglobin)', focus: 'Average blood glucose over 8–12 weeks', fasting: 'Not required' },
      { name: 'Urine Routine & Microscopy', focus: 'Urinary tract and metabolic screening', fasting: 'Not required' },
    ],
  },
  {
    id: 'preventive',
    label: 'Preventive Health Testing',
    description: 'Curated marker panels supporting annual wellness check-ups and lifestyle tracking.',
    fastingNote: 'Morning fasting collection (8–12 hrs) recommended.',
    tests: [
      { name: 'Lipid Profile (Complete)', focus: 'Total cholesterol, HDL, LDL, VLDL, triglycerides', fasting: 'Required (8–12 hrs)' },
      { name: 'Vitamin D (25-Hydroxy)', focus: 'Bone metabolism and vitamin D status', fasting: 'Not required' },
      { name: 'Vitamin B12', focus: 'Neurological and red cell nutritional status', fasting: 'As advised' },
      { name: 'Iron Studies & Serum Ferritin', focus: 'Circulating iron and body iron stores', fasting: 'Required (8–12 hrs)' },
    ],
  },
  {
    id: 'biochemistry',
    label: 'Biochemistry Investigations',
    description: 'Enzymatic, renal, hepatic, and electrolyte assays measuring internal organ balance.',
    fastingNote: 'Confirm overnight fasting for combined metabolic requests.',
    tests: [
      { name: 'Liver Function Test (LFT)', focus: 'SGOT, SGPT, ALP, Bilirubin, Albumin, Total Protein', fasting: 'As advised' },
      { name: 'Kidney Function Test (KFT)', focus: 'Serum Creatinine, Blood Urea, Uric Acid, eGFR', fasting: 'Not required' },
      { name: 'Serum Electrolytes', focus: 'Sodium, Potassium, Chloride balance', fasting: 'Not required' },
      { name: 'Serum Calcium & Phosphorus', focus: 'Mineral homeostasis markers', fasting: 'Not required' },
    ],
  },
  {
    id: 'haematology',
    label: 'Haematology Investigations',
    description: 'Cellular morphology, coagulation indices, and red/white cell diagnostic evaluation.',
    fastingNote: 'No fasting required for routine haematology panels.',
    tests: [
      { name: 'Peripheral Blood Smear', focus: 'Microscopic blood cell morphology review', fasting: 'Not required' },
      { name: 'Reticulocyte Count', focus: 'Bone marrow red blood cell production index', fasting: 'Not required' },
      { name: 'Coagulation Profile (PT / INR, APTT)', focus: 'Clotting pathway evaluation', fasting: 'Not required' },
      { name: 'Blood Grouping & Rh Typing', focus: 'ABO and Rh antigen identification', fasting: 'Not required' },
    ],
  },
  {
    id: 'specialised',
    label: 'Endocrine & Available Lab Tests',
    description: 'Hormonal and targeted physician-requested laboratory assessments available at the centre.',
    fastingNote: 'Early morning sample collection is often preferred for hormonal assays.',
    tests: [
      { name: 'Thyroid Profile (TSH, Free T3, Free T4)', focus: 'Thyroid regulatory and active hormones', fasting: 'Not required' },
      { name: 'Fasting Insulin & HOMA-IR', focus: 'Insulin sensitivity evaluation', fasting: 'Required (8–12 hrs)' },
      { name: 'High-Sensitivity CRP (hs-CRP)', focus: 'Systemic inflammatory marker', fasting: 'Not required' },
      { name: 'Rheumatoid Factor & Anti-CCP', focus: 'Autoimmune joint work-up markers', fasting: 'Not required' },
    ],
  },
];

export interface HealthPackage {
  slug: string;
  name: string;
  audience: string;
  subtitle: string;
  testCountLabel: string;
  feeNote: string;
  fastingRequired: string;
  visitDuration: string;
  featured?: boolean;
  includedTests: string[];
  imagingAndCardiac: string[];
  consultationIncluded: string;
  preparation: string[];
  comparisonFlags: {
    cbcAndGlucose: boolean;
    lipidAndLiver: boolean;
    kidneyAndThyroid: boolean;
    vitaminsAndIron: boolean;
    restingEcg: boolean;
    ultrasoundAbdomen: boolean;
    doctorReview: boolean;
  };
}

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    slug: 'comprehensive-health-checkup',
    name: 'Comprehensive Health Check-up',
    audience: 'Adults seeking an annual whole-body preventive review',
    subtitle: 'Laboratory profiling paired with cardiac ECG, abdominal ultrasound, and clinician report review.',
    testCountLabel: '65+ Parameters · Lab + Imaging + ECG',
    feeNote: 'Fee schedule confirmed on enquiry / booking',
    fastingRequired: '10–12 hours overnight fasting',
    visitDuration: 'Approx. 90–120 minutes',
    featured: true,
    includedTests: [
      'Complete Blood Count (CBC) with ESR',
      'Fasting Blood Glucose & HbA1c',
      'Complete Lipid Profile',
      'Liver Function Test (LFT) & Kidney Function Test (KFT)',
      'Thyroid Profile (TSH, Free T3, Free T4)',
      'Vitamin D (25-OH) & Vitamin B12',
      'Urine Routine & Microscopy',
    ],
    imagingAndCardiac: ['Resting 12-Lead ECG', 'Ultrasound Abdomen & Pelvis', 'Chest X-Ray (if clinically indicated)'],
    consultationIncluded: 'Post-report Internal Medicine consultation included',
    preparation: [
      'Fast for 10–12 hours prior to sample collection; plain water is permitted.',
      'Drink 3 glasses of water 45 minutes prior to the pelvic ultrasound component.',
      'Wear comfortable two-piece clothing for ECG and ultrasound ease.',
    ],
    comparisonFlags: {
      cbcAndGlucose: true,
      lipidAndLiver: true,
      kidneyAndThyroid: true,
      vitaminsAndIron: true,
      restingEcg: true,
      ultrasoundAbdomen: true,
      doctorReview: true,
    },
  },
  {
    slug: 'basic-health-checkup',
    name: 'Basic Health Check-up',
    audience: 'Young adults and routine annual baseline screening',
    subtitle: 'Essential blood markers and baseline metabolic screening in a streamlined morning visit.',
    testCountLabel: '35+ Parameters · Core Laboratory',
    feeNote: 'Fee schedule confirmed on enquiry / booking',
    fastingRequired: '8–12 hours overnight fasting',
    visitDuration: 'Approx. 30 minutes',
    includedTests: [
      'Complete Blood Count (CBC)',
      'Fasting Blood Glucose',
      'Complete Lipid Profile',
      'Liver Function Test (Basic)',
      'Kidney Function Test (Creatinine, Urea, Uric Acid)',
      'Thyroid Stimulating Hormone (TSH)',
      'Urine Routine Examination',
    ],
    imagingAndCardiac: ['Optional Resting ECG add-on'],
    consultationIncluded: 'Optional physician review available',
    preparation: [
      'Fast for 8–12 hours before morning blood sample collection.',
      'Stay hydrated with plain water.',
    ],
    comparisonFlags: {
      cbcAndGlucose: true,
      lipidAndLiver: true,
      kidneyAndThyroid: true,
      vitaminsAndIron: false,
      restingEcg: false,
      ultrasoundAbdomen: false,
      doctorReview: false,
    },
  },
  {
    slug: 'womens-health-package',
    name: 'Women’s Health Package',
    audience: 'Women across adult life stages seeking preventive clarity',
    subtitle: 'Focused on thyroid balance, iron reserves, bone health markers, metabolic wellness, and pelvic sonography.',
    testCountLabel: '55+ Parameters · Tailored Women’s Panel',
    feeNote: 'Fee schedule confirmed on enquiry / booking',
    fastingRequired: '10–12 hours overnight fasting',
    visitDuration: 'Approx. 90 minutes',
    includedTests: [
      'Complete Blood Count (CBC) & Iron Studies / Ferritin',
      'Fasting Blood Glucose & HbA1c',
      'Thyroid Profile (TSH, Free T3, Free T4)',
      'Lipid Profile, Liver & Kidney Function Panels',
      'Vitamin D, Vitamin B12 & Serum Calcium',
      'Urine Routine Examination',
    ],
    imagingAndCardiac: ['Ultrasound Pelvis & Abdomen', 'Resting 12-Lead ECG'],
    consultationIncluded: 'Preventive consultation with Women’s Health / Internal Medicine desk',
    preparation: [
      'Fast for 10–12 hours prior to blood collection.',
      'Maintain a comfortably full bladder for pelvic ultrasound assessment.',
    ],
    comparisonFlags: {
      cbcAndGlucose: true,
      lipidAndLiver: true,
      kidneyAndThyroid: true,
      vitaminsAndIron: true,
      restingEcg: true,
      ultrasoundAbdomen: true,
      doctorReview: true,
    },
  },
  {
    slug: 'mens-health-package',
    name: 'Men’s Health Package',
    audience: 'Adult men prioritising cardiometabolic and preventive screening',
    subtitle: 'Combines metabolic, hepatic, renal, and cardiac baseline diagnostics for proactive health planning.',
    testCountLabel: '58+ Parameters · Cardiometabolic Focus',
    feeNote: 'Fee schedule confirmed on enquiry / booking',
    fastingRequired: '10–12 hours overnight fasting',
    visitDuration: 'Approx. 90 minutes',
    includedTests: [
      'Complete Blood Count (CBC) with ESR',
      'Fasting Blood Glucose & HbA1c',
      'Complete Lipid Profile & hs-CRP',
      'Liver Function Test & Kidney Function Test',
      'Thyroid Profile (TSH)',
      'Vitamin D & Vitamin B12',
      'PSA Screening (optional for men 45+ as physician-advised)',
    ],
    imagingAndCardiac: ['Resting 12-Lead ECG', 'Ultrasound Abdomen'],
    consultationIncluded: 'Post-report physician review included',
    preparation: [
      'Fast for 10–12 hours prior to testing.',
      'Avoid alcohol for 24 hours before liver and lipid assessment.',
    ],
    comparisonFlags: {
      cbcAndGlucose: true,
      lipidAndLiver: true,
      kidneyAndThyroid: true,
      vitaminsAndIron: true,
      restingEcg: true,
      ultrasoundAbdomen: true,
      doctorReview: true,
    },
  },
  {
    slug: 'senior-citizen-health-package',
    name: 'Senior Citizen Health Package',
    audience: 'Adults aged 60+ with attentive, unhurried diagnostic coordination',
    subtitle: 'Comprehensive organ function, nutritional, electrolyte, and cardiac review with priority seating and assistance.',
    testCountLabel: '62+ Parameters · Senior Care Priority',
    feeNote: 'Fee schedule confirmed on enquiry / booking',
    fastingRequired: '10 hours overnight fasting (guided for diabetic patients)',
    visitDuration: 'Approx. 90–120 minutes with assisted coordination',
    includedTests: [
      'Complete Blood Count (CBC) & ESR',
      'Fasting & Post-Prandial Blood Glucose, HbA1c',
      'Lipid Profile, Liver Function & Kidney Function with Electrolytes',
      'Thyroid Profile (TSH)',
      'Vitamin D, Vitamin B12 & Serum Calcium',
      'Urine Routine & Microscopy',
    ],
    imagingAndCardiac: ['Resting 12-Lead ECG', 'Ultrasound Abdomen & Pelvis'],
    consultationIncluded: 'Detailed report discussion with Internal Medicine physician',
    preparation: [
      'If taking insulin or oral diabetes medications, confirm fasting guidance with your physician before skipping breakfast.',
      'Bring a current list of all daily prescriptions and recent reports.',
    ],
    comparisonFlags: {
      cbcAndGlucose: true,
      lipidAndLiver: true,
      kidneyAndThyroid: true,
      vitaminsAndIron: true,
      restingEcg: true,
      ultrasoundAbdomen: true,
      doctorReview: true,
    },
  },
];

export interface DepartmentItem {
  slug: string;
  name: string;
  code: string;
  intro: string;
  scope: string;
  consultations: string[];
  linkedServices: string[];
  availability: string;
  clinicianDirectoryNote: string;
  leadRoleTitle: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    slug: 'internal-medicine',
    name: 'Internal Medicine & Preventive Care',
    code: 'DEPT 01',
    intro: 'Thoughtful clinical guidance for preventive health planning, chronic condition monitoring, and diagnostic report interpretation.',
    scope: 'Supports adults navigating routine check-ups, metabolic health, thyroid balance, blood pressure monitoring, and multi-system diagnostic follow-up.',
    consultations: [
      'Preventive Health Package Report Review',
      'General Adult Medical Consultation',
      'Metabolic & Lifestyle Follow-up Guidance',
      'Pre-Testing Investigation Planning',
    ],
    linkedServices: ['Blood Laboratory Services', 'Health Packages', 'ECG'],
    availability: 'Monday – Saturday · Morning & Afternoon Sessions (By Appointment)',
    clinicianDirectoryNote:
      'Verified physician profiles, qualifications, and medical council registration numbers are published exclusively after direct centre verification.',
    leadRoleTitle: 'Consultant — Internal Medicine',
  },
  {
    slug: 'cardiology-diagnostics',
    name: 'Cardiology Diagnostics',
    code: 'DEPT 02',
    intro: 'Non-invasive cardiac rhythm assessment, supervised exercise treadmill testing, and heart-health consultation.',
    scope: 'Dedicated to careful evaluation of resting cardiac electrical activity (ECG), exercise tolerance (TMT), and physician-guided preventive cardiac assessment.',
    consultations: [
      'Resting 12-Lead ECG Evaluation',
      'Supervised Treadmill Test (TMT) Assessment',
      'Cardiac Risk Factor & Report Review',
    ],
    linkedServices: ['ECG', 'TMT', 'Blood Laboratory Services'],
    availability: 'Monday – Saturday · Scheduled Sessions',
    clinicianDirectoryNote:
      'Named specialist profiles and verified registration credentials will appear here once formally authorised by the centre medical board.',
    leadRoleTitle: 'Specialist — Non-Invasive Cardiology',
  },
  {
    slug: 'radiology-imaging',
    name: 'Radiology & Diagnostic Imaging',
    code: 'DEPT 03',
    intro: 'High-clarity ultrasound sonography and digital X-ray reporting performed with patient comfort and precision.',
    scope: 'Provides structured imaging studies across abdominal, pelvic, vascular Doppler, thyroid, and skeletal digital radiography.',
    consultations: [
      'Diagnostic Ultrasound & Doppler Studies',
      'Digital X-Ray Radiographic Reporting',
      'Comparative Serial Imaging Review',
    ],
    linkedServices: ['Ultrasound', 'X-Ray'],
    availability: 'Monday – Saturday · 8:00 AM – 7:00 PM · Sunday Morning Slots',
    clinicianDirectoryNote:
      'Consultant radiologist qualifications and statutory registration details are displayed upon official verification by centre administration.',
    leadRoleTitle: 'Consultant — Clinical Radiology',
  },
  {
    slug: 'clinical-pathology',
    name: 'Clinical Pathology & Laboratory Medicine',
    code: 'DEPT 04',
    intro: 'Structured laboratory workflows spanning sample collection, biochemistry, haematology, and clinical reporting.',
    scope: 'Focuses on accurate sample identification, documented pre-analytical handling, and timely reporting across routine and specialised blood tests.',
    consultations: [
      'Laboratory Report Clarification for Physicians & Patients',
      'Pre-Analytical Sample & Fasting Guidance',
      'Preventive Panel Structuring',
    ],
    linkedServices: ['Blood Laboratory Services', 'Health Packages'],
    availability: 'Daily Sample Collection · Mon–Sat 7:00 AM – 8:00 PM',
    clinicianDirectoryNote:
      'Pathologist credentials and verified directory profiles are published only upon centre sign-off.',
    leadRoleTitle: 'Lead Pathologist — Laboratory Medicine',
  },
  {
    slug: 'womens-preventive-health',
    name: 'Women’s Preventive Diagnostics',
    code: 'DEPT 05',
    intro: 'Private, attentive diagnostic planning and preventive consultations tailored to women’s health milestones.',
    scope: 'Coordinates hormonal, thyroid, iron, bone-health blood testing alongside pelvic and antenatal ultrasound care in a comfortable setting.',
    consultations: [
      'Women’s Preventive Check-up Review',
      'Thyroid, Anaemia & Nutritional Diagnostic Guidance',
      'Coordinated Pelvic & Obstetric Ultrasound Scheduling',
    ],
    linkedServices: ['Health Packages', 'Ultrasound', 'Blood Laboratory Services'],
    availability: 'Tuesday – Saturday · By Appointment',
    clinicianDirectoryNote:
      'Attending specialist biographies and verified registration numbers are listed once confirmed by the medical director.',
    leadRoleTitle: 'Consultant — Women’s Preventive Health',
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Patient Spaces' | 'Laboratory' | 'Imaging' | 'Cardiac & Consult';
  caption: string;
  image?: string;
  imageAlt: string;
  isVisualConcept: boolean;
  aspectClass: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'reception',
    title: 'Reception & Check-In Desk',
    category: 'Patient Spaces',
    caption: 'Calm architectural welcome with quiet registration and private appointment coordination.',
    image: MEDIA.reception,
    imageAlt: 'Architectural concept view of minimalist diagnostics centre reception and patient waiting lounge',
    isVisualConcept: true,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'laboratory',
    title: 'Clinical Laboratory',
    category: 'Laboratory',
    caption: 'Dedicated haematology and biochemistry workflow with organised specimen tracking.',
    image: MEDIA.bloodLab,
    imageAlt: 'Architectural concept view of modern clinical blood laboratory bench and specimen racks',
    isVisualConcept: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'ultrasound-room',
    title: 'Ultrasound Suite',
    category: 'Imaging',
    caption: 'Quiet, private sonography room with warm lighting and ergonomic patient seating.',
    image: MEDIA.ultrasound,
    imageAlt: 'Architectural concept view of serene modern ultrasound examination suite',
    isVisualConcept: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'xray-room',
    title: 'Digital X-Ray Room',
    category: 'Imaging',
    caption: 'Dedicated radiography suite with clear patient positioning and shielding protocols.',
    image: MEDIA.xray,
    imageAlt: 'Architectural concept view of modern digital X-ray radiology room',
    isVisualConcept: true,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'cardiac-area',
    title: 'ECG & TMT Testing Area',
    category: 'Cardiac & Consult',
    caption: 'Dedicated resting ECG bay and supervised treadmill suite with continuous rhythm monitoring.',
    image: MEDIA.cardiac,
    imageAlt: 'Architectural concept view of sunlit cardiac treadmill and ECG testing room',
    isVisualConcept: true,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'waiting-area',
    title: 'Patient Waiting Lounge',
    category: 'Patient Spaces',
    caption: 'Unhurried seating zones with natural daylight, acoustic calm, and hydration access.',
    imageAlt: 'Patient waiting area architectural placeholder pending centre facility photography',
    isVisualConcept: false,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'blood-collection',
    title: 'Blood Collection Bays',
    category: 'Laboratory',
    caption: 'Private phlebotomy chairs designed for comfort, privacy, and gentle sample collection.',
    imageAlt: 'Blood collection bay placeholder pending actual centre photography',
    isVisualConcept: false,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'consultation-rooms',
    title: 'Consultation Suites',
    category: 'Cardiac & Consult',
    caption: 'Quiet private rooms for discussing diagnostic reports and follow-up plans with clinicians.',
    imageAlt: 'Doctor consultation room placeholder pending actual centre photography',
    isVisualConcept: false,
    aspectClass: 'aspect-[16/10]',
  },
];

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Choose Your Service',
    description:
      'Explore blood laboratory panels, ultrasound, digital X-ray, ECG, TMT, preventive health packages, or doctor consultations based on your needs or physician’s referral.',
  },
  {
    step: '02',
    title: 'Book Your Appointment',
    description:
      'Submit your preferred service and visit window online or call our patient coordination desk so we can guide you on any fasting or preparation steps.',
  },
  {
    step: '03',
    title: 'Visit the Centre',
    description:
      'Arrive at our calm, thoughtfully organised reception desk with your referral slip and ID. Morning fasting visitors are prioritised for swift blood collection.',
  },
  {
    step: '04',
    title: 'Complete Your Test',
    description:
      'Receive attentive, clear step-by-step assistance from our laboratory, imaging, or cardiac diagnostics teams in private clinical suites.',
  },
  {
    step: '05',
    title: 'Report and Follow-up',
    description:
      'Collect verified reports as scheduled and consult your referring doctor—or schedule an in-centre physician review—to discuss next steps with clarity.',
  },
];

export interface PatientGuide {
  slug: string;
  number: string;
  title: string;
  summary: string;
  readTime: string;
  sections: { heading: string; points: string[] }[];
  medicalNote: string;
}

export const PATIENT_GUIDES: PatientGuide[] = [
  {
    slug: 'test-preparation-guidelines',
    number: '01',
    title: 'Test Preparation Guidelines',
    summary: 'General preparation principles for blood tests, ultrasound scans, digital X-rays, ECG, and treadmill tests.',
    readTime: '3 min guide',
    sections: [
      {
        heading: 'Before You Leave Home',
        points: [
          'Carry your doctor’s requisition slip, valid government photo identification, and any relevant previous reports.',
          'Wear comfortable two-piece clothing that allows easy sleeve access for blood collection or unobstructed positioning for ECG and ultrasound.',
          'Review whether your scheduled test requires overnight fasting or a full bladder.',
        ],
      },
      {
        heading: 'Medications & Ongoing Care',
        points: [
          'Never stop prescribed blood pressure, cardiac, thyroid, or diabetes medicines without first checking with your treating physician.',
          'Inform our phlebotomist or technician if you take blood thinners, have needle anxiety, or have known allergies.',
        ],
      },
    ],
    medicalNote:
      'General guidance only. Always follow the specific preparation instructions approved by your referring physician and confirmed by our centre’s clinical desk.',
  },
  {
    slug: 'fasting-instructions',
    number: '02',
    title: 'Fasting Instructions',
    summary: 'How long to fast, what liquids are permitted, and how to schedule morning sample collection comfortably.',
    readTime: '2 min guide',
    sections: [
      {
        heading: 'Standard Fasting Window',
        points: [
          'Most fasting blood glucose and lipid profiles require 8 to 12 hours without food or caloric beverages.',
          'Schedule fasting visits early in the morning (7:00 AM – 10:30 AM) so you can have breakfast soon after sample collection.',
        ],
      },
      {
        heading: 'What Is Permitted During Fasting',
        points: [
          'Plain drinking water is permitted and encouraged to maintain hydration.',
          'Avoid tea, black coffee, milk, fruit juices, chewing gum, mints, and smoking until collection is complete.',
        ],
      },
    ],
    medicalNote:
      'Patients managing diabetes should confirm fasting timing and morning medication schedules with their treating doctor prior to arrival.',
  },
  {
    slug: 'appointment-information',
    number: '03',
    title: 'Appointment Information',
    summary: 'Walk-in availability, scheduled imaging slots, rescheduling policy, and what to expect upon arrival.',
    readTime: '2 min guide',
    sections: [
      {
        heading: 'Scheduling & Confirmation',
        points: [
          'Routine blood tests and resting ECGs accommodate both walk-in visitors and scheduled appointments.',
          'Ultrasound scans, Treadmill Tests (TMT), Health Packages, and Doctor Consultations are best scheduled in advance to minimise wait times.',
          'Online appointment requests are reviewed and confirmed by our coordination desk via phone or email.',
        ],
      },
      {
        heading: 'Rescheduling & Arrival',
        points: [
          'Please arrive 10–15 minutes ahead of scheduled imaging or cardiac appointments for registration.',
          'If you need to reschedule, contact our reception desk at least 2 hours beforehand so we can assist you promptly.',
        ],
      },
    ],
    medicalNote:
      'Emergency symptoms such as acute chest pain or severe breathlessness require immediate emergency hospital care rather than routine outpatient diagnostics.',
  },
  {
    slug: 'report-collection-process',
    number: '04',
    title: 'Report Collection Process',
    summary: 'How diagnostic reports are verified, shared securely, and prepared for physician follow-up.',
    readTime: '2 min guide',
    sections: [
      {
        heading: 'Verification & Collection',
        points: [
          'Every laboratory and imaging report undergoes clinical sign-off before release.',
          'Expected report turnaround times are communicated clearly on your receipt at check-in, as specialised tests may take longer than routine panels.',
          'Printed reports can be collected from reception upon presenting your receipt or authorised verification.',
        ],
      },
      {
        heading: 'Interpreting Your Results',
        points: [
          'Reference intervals vary by age, sex, and clinical context. Always review your reports with a qualified doctor rather than self-interpreting isolated values.',
        ],
      },
    ],
    medicalNote:
      'Patient confidentiality is strictly maintained; reports are released only to the patient or an explicitly authorised representative.',
  },
  {
    slug: 'health-package-information',
    number: '05',
    title: 'Health Package Information',
    summary: 'How to choose a preventive screening package and plan a smooth single-morning visit.',
    readTime: '3 min guide',
    sections: [
      {
        heading: 'Planning Your Preventive Visit',
        points: [
          'Begin with fasting blood collection early in the morning, followed by resting ECG and scheduled ultrasound where included.',
          'Light refreshment timing is guided by our coordinators once all fasting components are completed.',
          'Bring prior annual check-up reports so your physician can observe trends over time.',
        ],
      },
    ],
    medicalNote:
      'Preventive packages are designed for general health awareness and do not replace targeted clinical evaluation when active symptoms are present.',
  },
  {
    slug: 'frequently-asked-questions-guide',
    number: '06',
    title: 'Frequently Asked Questions',
    summary: 'Clear answers on test bookings, preparation, prescriptions, cardiac testing, and report delivery.',
    readTime: '4 min guide',
    sections: [
      {
        heading: 'Common Patient Questions',
        points: [
          'Visit our dedicated FAQs page for detailed answers across blood laboratory services, ultrasound, X-ray, ECG, TMT, health packages, and consultations.',
          'For test-specific queries not covered online, speak directly with our reception team during working hours.',
        ],
      },
    ],
    medicalNote:
      'All patient preparation notes are reviewed to align with standard clinical practice and centre operating policies.',
  },
];

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  publishedDate: string;
  readTime: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'understanding-fasting-before-blood-tests',
    category: 'Laboratory Insights',
    title: 'Why Fasting Matters for Certain Blood Tests—and When It Does Not',
    excerpt:
      'A clear look at how recent meals affect glucose and triglyceride measurements, and how to plan a comfortable morning lab visit.',
    publishedDate: 'November 2026',
    readTime: '4 min read',
    image: MEDIA.bloodLab,
    imageAlt: 'Modern blood testing specimen bench in clinical laboratory',
    sections: [
      {
        heading: 'How Food Influences Blood Markers',
        body: 'After a meal, nutrients such as glucose and dietary lipids enter the bloodstream temporarily. For tests designed to establish a baseline—such as Fasting Blood Glucose or a Lipid Profile—eating beforehand can shift measurements away from your resting physiological baseline.',
      },
      {
        heading: 'Tests That Typically Do Not Require Fasting',
        body: 'Many routine investigations, including Complete Blood Count (CBC), HbA1c, Kidney Function markers, and routine Thyroid Stimulating Hormone (TSH) assays, generally do not require overnight fasting. Confirming your exact test list ahead of time prevents unnecessary discomfort.',
      },
      {
        heading: 'Hydration Helps Sample Collection',
        body: 'Drinking plain water during a fasting window does not interfere with routine blood chemistry and helps keep veins well-hydrated, making blood collection smoother and more comfortable.',
      },
    ],
    keyTakeaways: [
      'Standard fasting windows run 8–12 hours, ideally overnight before an early morning visit.',
      'Plain water is allowed; avoid tea, coffee, milk, and juices.',
      'Always verify medication timing with your prescribing physician.',
    ],
  },
  {
    slug: 'difference-between-ecg-and-tmt',
    category: 'Cardiac Education',
    title: 'ECG vs. Treadmill Test (TMT): Understanding Resting and Exercise Heart Assessments',
    excerpt:
      'Both tests observe the heart’s electrical activity, yet each provides distinct clinical context. Learn how physicians decide between them.',
    publishedDate: 'October 2026',
    readTime: '5 min read',
    image: MEDIA.cardiac,
    imageAlt: 'Cardiac diagnostic suite with treadmill and ECG monitor',
    sections: [
      {
        heading: 'The Resting Electrocardiogram (ECG)',
        body: 'A resting 12-lead ECG captures a brief snapshot of the heart’s electrical rhythm while you lie calmly on an examination table. It is quick, non-invasive, and frequently used as a baseline tool in preventive check-ups and routine clinical assessments.',
      },
      {
        heading: 'Adding Controlled Physical Effort with TMT',
        body: 'Some cardiac changes only become noticeable when the heart works harder to supply oxygenated blood during physical exertion. During a Treadmill Test, speed and incline increase gradually while clinicians observe continuous ECG traces and blood pressure.',
      },
      {
        heading: 'Medical Supervision and Preparation',
        body: 'Because TMT involves physical exercise, it is always performed under medical supervision following a baseline check. Wearing supportive walking shoes and avoiding heavy meals or caffeine for 3–4 hours beforehand helps ensure a comfortable assessment.',
      },
    ],
    keyTakeaways: [
      'ECG evaluates electrical heart activity at rest in under 10 minutes.',
      'TMT observes rhythm and blood pressure response during supervised walking.',
      'Your physician determines which test fits your clinical history.',
    ],
  },
  {
    slug: 'preparing-for-an-abdominal-or-pelvic-ultrasound',
    category: 'Medical Imaging',
    title: 'Preparing Calmly for an Abdominal or Pelvic Ultrasound Scan',
    excerpt:
      'Simple preparation habits—from fasting timing to bladder hydration—help sonographers capture clearer, radiation-free diagnostic images.',
    publishedDate: 'October 2026',
    readTime: '3 min read',
    image: MEDIA.ultrasound,
    imageAlt: 'Serene ultrasound diagnostic room with acoustic transducer probes',
    sections: [
      {
        heading: 'How Sound Waves Form Diagnostic Images',
        body: 'Ultrasound imaging transmits gentle high-frequency sound waves through a small handheld probe. Because sound travels cleanly through fluid and solid tissues—but scatters across air or bowel gas—thoughtful preparation directly improves acoustic clarity.',
      },
      {
        heading: 'Why Upper Abdominal Scans Request Fasting',
        body: 'Fasting for 6–8 hours reduces air in the stomach and allows the gallbladder to remain distended, making its walls and surrounding biliary structures easier to evaluate clearly.',
      },
      {
        heading: 'Why Pelvic & KUB Scans Use a Full Bladder',
        body: 'A comfortably full bladder acts as a clear acoustic window that lets sound waves reach pelvic organs cleanly while gently displacing overlying bowel loops.',
      },
    ],
    keyTakeaways: [
      'Ultrasound uses sound waves with zero ionising radiation.',
      'Follow specific fasting or water-intake guidance provided when booking.',
      'Bring earlier imaging reports so clinicians can review changes accurately.',
    ],
  },
  {
    slug: 'planning-an-annual-preventive-health-checkup',
    category: 'Preventive Care',
    title: 'How to Plan a Meaningful Preventive Health Check-up',
    excerpt:
      'Choosing age-appropriate tests, keeping longitudinal records, and pairing lab results with a thoughtful doctor consultation.',
    publishedDate: 'September 2026',
    readTime: '4 min read',
    image: MEDIA.reception,
    imageAlt: 'Minimalist diagnostics centre waiting lounge with natural daylight',
    sections: [
      {
        heading: 'Moving Beyond One-Off Numbers',
        body: 'Single test numbers tell only part of the story. Tracking baseline markers such as HbA1c, lipid ratios, thyroid levels, and kidney function across annual visits gives your physician far clearer context about gradual trends.',
      },
      {
        heading: 'Matching Packages to Life Stage',
        body: 'Preventive needs evolve with age, family history, and lifestyle. Basic blood panels may suffice for healthy young adults, whereas comprehensive packages adding resting ECG, abdominal ultrasound, and bone or nutritional profiles become more informative later in adulthood.',
      },
      {
        heading: 'Closing the Loop with Clinical Guidance',
        body: 'Diagnostic reports are most helpful when reviewed with a qualified physician who can translate laboratory values into practical nutrition, activity, or follow-up decisions.',
      },
    ],
    keyTakeaways: [
      'Keep past reports organised so your doctor can compare year-on-year shifts.',
      'Coordinate fasting blood tests and imaging in a single morning visit.',
      'Always discuss findings with a qualified healthcare professional.',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What diagnostic services are available at the centre?',
    a: 'Klara Diagnostics offers Blood Laboratory Services (haematology, biochemistry, preventive panels), Ultrasound scanning, Digital X-Ray imaging, Resting 12-Lead ECG, Supervised Treadmill Tests (TMT), Preventive Health Check-up Packages, and Specialist Doctor Consultations.',
  },
  {
    q: 'What blood tests can I book?',
    a: 'You can book routine blood tests (CBC, blood glucose, HbA1c), biochemistry investigations (Liver Function, Kidney Function, Electrolytes), lipid and thyroid profiles, Vitamin D & B12, iron studies, coagulation panels, and physician-requested investigations offered by our laboratory.',
  },
  {
    q: 'Do I need an appointment for blood tests?',
    a: 'Walk-in visitors are welcome for routine blood tests throughout working hours. However, scheduling a morning appointment is recommended for fasting samples so you experience minimal waiting time.',
  },
  {
    q: 'How can I book an ultrasound scan?',
    a: 'You can submit an ultrasound booking request using our online Appointment Booking form or call our reception desk directly. Please have your physician’s referral slip ready so we can share exact preparation instructions.',
  },
  {
    q: 'Is fasting required before a blood test?',
    a: 'Fasting (typically 8–12 hours with plain water allowed) is required for specific tests such as Fasting Blood Glucose and Lipid Profile. Many other blood tests, such as CBC or TSH, do not require fasting. Our team confirms exact requirements when booking.',
  },
  {
    q: 'How can I book an X-ray?',
    a: 'Digital X-rays can be scheduled online or by phone, and walk-in requests with a valid physician referral are also accommodated during centre hours.',
  },
  {
    q: 'What is an ECG test?',
    a: 'An Electrocardiogram (ECG) is a quick, painless, non-invasive test that records the electrical activity and rhythm of your heart at rest using gentle surface electrodes.',
  },
  {
    q: 'What is a TMT test?',
    a: 'A Treadmill Test (TMT) is a supervised exercise stress ECG that monitors your heart’s electrical activity and blood pressure response while you walk on a treadmill at gradually increasing speed and incline.',
  },
  {
    q: 'What health packages are available?',
    a: 'We offer structured preventive options including Basic Health Check-up, Comprehensive Health Check-up, Women’s Health Package, Men’s Health Package, and Senior Citizen Health Package. Confirmed package availability and pricing are shared upon enquiry.',
  },
  {
    q: 'How can I book a doctor consultation?',
    a: 'Use our multi-step Appointment Booking tool to choose "Doctor Consultation", select the relevant department, and request a preferred date and time window. Our coordination desk will verify availability and confirm your slot.',
  },
  {
    q: 'How can I collect my diagnostic reports?',
    a: 'Reports are released after clinical verification. Printed reports can be collected in person at our reception desk with your visit receipt, and digital report coordination is available upon identity verification.',
  },
];
