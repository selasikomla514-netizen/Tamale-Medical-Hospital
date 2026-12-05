/**
 * ============================================================================
 * DEPARTMENTS & MEDICAL SERVICES CATALOGUE (EDITABLE)
 * ============================================================================
 * Set `published: false` on any department or service item not currently
 * offered by the hospital so it stays hidden until confirmed.
 * ============================================================================
 */

export type DepartmentFilterCategory =
  | 'All Services'
  | 'General Medicine'
  | 'Emergency'
  | 'Surgery'
  | 'Maternity'
  | 'Paediatrics'
  | 'Specialist Clinics'
  | 'Diagnostics'
  | 'Laboratory'
  | 'Pharmacy'
  | 'Corporate Healthcare';

export const DEPARTMENT_FILTER_CATEGORIES: DepartmentFilterCategory[] = [
  'All Services',
  'General Medicine',
  'Emergency',
  'Surgery',
  'Maternity',
  'Paediatrics',
  'Specialist Clinics',
  'Diagnostics',
  'Laboratory',
  'Pharmacy',
  'Corporate Healthcare',
];

export interface ServiceItem {
  name: string;
  published: boolean;
}

export interface Department {
  id: string;
  name: string;
  catalogueGroup: string;
  filterCategories: Exclude<DepartmentFilterCategory, 'All Services'>[];
  featuredOnHome?: boolean;
  published: boolean;
  shortDescription: string;
  introduction: string;
  services: ServiceItem[];
  intendedFor: string;
  whatToExpect: string;
  operatingHours: string;
  consultationFee: string;
  relatedDepartmentIds: string[];
  doctorIds: string[];
  image: string;
  iconKey:
    | 'stethoscope'
    | 'siren'
    | 'scalpel'
    | 'baby'
    | 'heartPulse'
    | 'scan'
    | 'microscope'
    | 'pill'
    | 'briefcase'
    | 'users';
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'general-medicine',
    name: 'General Medicine & Primary Care',
    catalogueGroup: 'A. General Medicine & Primary Care',
    filterCategories: ['General Medicine'],
    featuredOnHome: true,
    published: true,
    shortDescription:
      'Outpatient consultations, routine medical check-ups, preventive care, immunisations, and lifestyle counselling for adults and families.',
    introduction:
      'Our General Medicine & Primary Care department serves as the primary point of medical contact for patients seeking routine consultations, preventive health guidance, and outpatient evaluation in Tamale.',
    services: [
      { name: 'General Consultations', published: true },
      { name: 'Routine Medical Check-ups', published: true },
      { name: 'Preventive Healthcare', published: true },
      { name: 'Immunisation Services', published: true },
      { name: 'Lifestyle and Health Counselling', published: true },
      { name: 'Medical Fitness Assessments', published: true },
      { name: 'Outpatient Department (OPD)', published: true },
    ],
    intendedFor:
      'Individuals and families seeking first-line medical assessment, general health reviews, medical fitness certificates, or referral guidance.',
    whatToExpect:
      'Following registration at reception, your vital signs are recorded by nursing staff before a private consultation with a medical officer who discusses your symptoms, general health history, and appropriate next steps.',
    operatingHours: 'Monday – Sunday · Confirm specific OPD clinic hours via WhatsApp',
    consultationFee: 'Confirm current OPD consultation fee via WhatsApp',
    relatedDepartmentIds: ['laboratory-services', 'pharmacy-services', 'specialist-clinics'],
    doctorIds: ['doc-general-medicine'],
    image: '/src/assets/images/regenerated_image_1795539263290.webp',
    iconKey: 'stethoscope',
  },
  {
    id: 'emergency-critical-care',
    name: 'Emergency & Critical Care',
    catalogueGroup: 'B. Emergency & Critical Care',
    filterCategories: ['Emergency'],
    featuredOnHome: true,
    published: true,
    shortDescription:
      'Immediate triage, acute stabilisation, inpatient observation, and ambulance enquiry support where available.',
    introduction:
      'Our Emergency & Critical Care unit is structured for rapid patient triage, acute clinical stabilisation, and coordinated observation. Please call the emergency telephone line directly for urgent medical situations.',
    services: [
      { name: 'Emergency Medical Services', published: true },
      { name: 'Ambulance & Patient Transport Services', published: true },
      { name: 'Inpatient Services', published: true },
      { name: 'Observation Unit', published: true },
      { name: 'Intensive Care Unit (ICU) — confirm bed availability', published: false },
      { name: 'High Dependency Unit (HDU) — confirm bed availability', published: false },
    ],
    intendedFor:
      'Patients experiencing acute illness, sudden injury, severe fever, breathing difficulty, or urgent medical symptoms requiring immediate clinical attention.',
    whatToExpect:
      'Patients are assessed rapidly upon arrival according to clinical urgency, stabilised by our medical and nursing teams, and guided toward observation, admission, or specialist referral as appropriate.',
    operatingHours: '24 Hours / 7 Days · Direct urgent dispatch by telephone',
    consultationFee: 'Emergency triage & observation fees confirmed at hospital reception',
    relatedDepartmentIds: ['general-medicine', 'diagnostic-imaging', 'surgical-services'],
    doctorIds: ['doc-general-medicine'],
    image: '/src/assets/images/dept_emergency_ambulance_1795509849690.jpg',
    iconKey: 'siren',
  },
  {
    id: 'surgical-services',
    name: 'Specialist & Surgical Services',
    catalogueGroup: 'C. Specialist & Surgical Services',
    filterCategories: ['Surgery'],
    featuredOnHome: true,
    published: true,
    shortDescription:
      'Scheduled surgical consultations, day procedures, and specialist surgical assessments coordinated with hospital specialists.',
    introduction:
      'Our Specialist & Surgical Services department provides pre-operative evaluations, general and day surgical consultations, and post-operative follow-up care where confirmed by our surgical team.',
    services: [
      { name: 'Specialist Physician Services', published: true },
      { name: 'General Surgery', published: true },
      { name: 'Orthopaedic Surgery', published: true },
      { name: 'Urological Surgery', published: true },
      { name: 'Day Surgery', published: true },
      { name: 'Laparoscopic Surgery (confirm availability)', published: false },
      { name: 'Vascular Surgery (confirm availability)', published: false },
      { name: 'Neurosurgery (confirm availability)', published: false },
      { name: 'Plastic and Reconstructive Surgery (confirm availability)', published: false },
      { name: 'Surgical Oncology (confirm availability)', published: false },
    ],
    intendedFor:
      'Patients referred for surgical opinion, elective surgical procedures, wound or orthopaedic review, and post-operative recovery checks.',
    whatToExpect:
      'Patients begin with a specialist surgical consultation to review clinical history and any diagnostic imaging or laboratory work required before discussing procedural scheduling and preparation.',
    operatingHours: 'By Appointment & Scheduled Theatre Days · Enquire via WhatsApp',
    consultationFee: 'Confirm specialist surgical consultation fee via WhatsApp',
    relatedDepartmentIds: ['diagnostic-imaging', 'laboratory-services', 'emergency-critical-care'],
    doctorIds: ['doc-diagnostics-internal'],
    image: '/src/assets/images/surgical_emergency_suite_1794559460478.jpg',
    iconKey: 'scalpel',
  },
  {
    id: 'maternity-child-health',
    name: 'Maternity & Child Health',
    catalogueGroup: 'D. Maternity & Child Health',
    filterCategories: ['Maternity', 'Paediatrics'],
    featuredOnHome: true,
    published: true,
    shortDescription:
      'Antenatal care, delivery support, postnatal reviews, obstetrics and gynaecology, paediatrics, and child immunisation clinics.',
    introduction:
      'Supporting mothers, newborns, and growing children across Tamale with attentive antenatal clinics, safe maternal care, postnatal follow-up, and dedicated paediatric consultations.',
    services: [
      { name: 'Maternity Services', published: true },
      { name: 'Obstetrics and Gynaecology', published: true },
      { name: 'Antenatal Care', published: true },
      { name: 'Postnatal Care', published: true },
      { name: 'Delivery Services', published: true },
      { name: 'Paediatrics', published: true },
      { name: 'Neonatal Care', published: true },
      { name: 'Immunisation Clinic', published: true },
      { name: 'Paediatric Surgery (confirm specialist schedule)', published: false },
      { name: 'Fertility Services (confirm availability)', published: false },
    ],
    intendedFor:
      'Expectant mothers, women seeking gynaecological consultations, newborns, infants, and children requiring developmental check-ups or vaccinations.',
    whatToExpect:
      'Warm, private maternal and paediatric care suites where mothers and children receive gentle examinations, growth monitoring, antenatal ultrasound coordination, and clear family guidance.',
    operatingHours: 'Monday – Saturday Clinics + 24/7 Maternity Care',
    consultationFee: 'Confirm antenatal, maternity, or paediatric fees via WhatsApp',
    relatedDepartmentIds: ['diagnostic-imaging', 'laboratory-services', 'pharmacy-services'],
    doctorIds: ['doc-maternity-obgyn', 'doc-paediatrics'],
    image: '/src/assets/images/maternity_pediatrics_care_1794559459761.jpg',
    iconKey: 'baby',
  },
  {
    id: 'specialist-clinics',
    name: 'Specialist Clinics',
    catalogueGroup: 'E. Specialist Clinics',
    filterCategories: ['Specialist Clinics'],
    featuredOnHome: false,
    published: true,
    shortDescription:
      'Dedicated outpatient clinics covering diabetes, cardiology, ENT, ophthalmology, dental, physiotherapy, nutrition, and internal medicine.',
    introduction:
      'Our Specialist Clinics bring focused outpatient care for chronic conditions and targeted medical specialties to patients in Tamale. Contact us on WhatsApp to confirm visiting specialist clinic days.',
    services: [
      { name: 'Cardiology', published: true },
      { name: 'Diabetes Clinic', published: true },
      { name: 'Urology', published: true },
      { name: 'Respiratory Medicine', published: true },
      { name: 'Dermatology', published: true },
      { name: 'ENT (Ear, Nose & Throat)', published: true },
      { name: 'Ophthalmology (Eye Clinic)', published: true },
      { name: 'Dental Clinic', published: true },
      { name: 'Physiotherapy & Rehabilitation Medicine', published: true },
      { name: 'Dietetics, Nutrition & Weight Management', published: true },
      { name: 'Gastroenterology (confirm schedule)', published: false },
      { name: 'Neurology (confirm schedule)', published: false },
      { name: 'Nephrology (confirm schedule)', published: false },
      { name: 'Haematology & Rheumatology (confirm schedule)', published: false },
      { name: 'Mental Health Services (confirm schedule)', published: false },
      { name: 'Speech Therapy (confirm schedule)', published: false },
    ],
    intendedFor:
      'Patients managing ongoing conditions such as hypertension or diabetes, or individuals requiring targeted eye, dental, ENT, skin, or physiotherapy evaluations.',
    whatToExpect:
      'Scheduled specialist appointments minimise waiting time. Please bring any previous test results or current medications so the specialist can review your care smoothly.',
    operatingHours: 'Scheduled Specialist Clinic Days · Confirm via WhatsApp',
    consultationFee: 'Confirm specialist clinic fees via WhatsApp',
    relatedDepartmentIds: ['general-medicine', 'diagnostic-imaging', 'laboratory-services'],
    doctorIds: ['doc-diagnostics-internal'],
    image: '/src/assets/images/dept_specialist_clinics_1795509728699.jpg',
    iconKey: 'heartPulse',
  },
  {
    id: 'diagnostic-imaging',
    name: 'Diagnostic Imaging',
    catalogueGroup: 'F. Diagnostic Imaging',
    filterCategories: ['Diagnostics'],
    featuredOnHome: true,
    published: true,
    shortDescription:
      'Ultrasound scans (pregnancy, abdominal, pelvic, Doppler), digital X-ray, ECG, and echocardiography enquiries.',
    introduction:
      'Our Diagnostic Imaging unit supports clinicians and referring physicians with ultrasound, cardiac tracing, and radiological imaging services. Enquire on WhatsApp for preparation requirements and scan availability.',
    services: [
      { name: 'Digital X-Ray', published: true },
      { name: 'Ultrasound Scan', published: true },
      { name: 'Pregnancy Ultrasound', published: true },
      { name: 'Abdominal Ultrasound', published: true },
      { name: 'Pelvic Ultrasound', published: true },
      { name: 'Prostate Ultrasound', published: true },
      { name: 'Breast Ultrasound', published: true },
      { name: 'Thyroid Ultrasound', published: true },
      { name: 'ECG (Electrocardiogram)', published: true },
      { name: 'Echocardiography', published: true },
      { name: 'Doppler Scan', published: true },
      { name: 'CT Scan (confirm availability)', published: false },
      { name: 'MRI Scan (confirm availability)', published: false },
      { name: 'Digital Mammography (confirm availability)', published: false },
      { name: 'Dental Panoramic X-Ray (confirm availability)', published: false },
    ],
    intendedFor:
      'Patients with a clinician’s imaging request form or expectant mothers and general patients enquiring about scheduled ultrasound and ECG services.',
    whatToExpect:
      'Imaging staff explain any simple preparation needed beforehand (such as drinking water for pelvic ultrasound) and ensure you are comfortable throughout the brief, non-invasive scan.',
    operatingHours: 'Monday – Saturday · Urgent imaging enquiries via reception',
    consultationFee: 'Enquire via WhatsApp for scan pricing & preparation',
    relatedDepartmentIds: ['laboratory-services', 'maternity-child-health', 'specialist-clinics'],
    doctorIds: ['doc-diagnostics-internal'],
    image: '/src/assets/images/dept_diagnostic_imaging_1795509728552.jpg',
    iconKey: 'scan',
  },
  {
    id: 'laboratory-services',
    name: 'Laboratory Services',
    catalogueGroup: 'G. Laboratory Services',
    filterCategories: ['Laboratory'],
    featuredOnHome: true,
    published: true,
    shortDescription:
      'Full blood count, malaria, typhoid, blood sugar, HbA1c, liver and kidney function, lipid profile, hepatitis, and genotype testing.',
    introduction:
      'Our Clinical Laboratory supports outpatient and inpatient care with routine haematology, clinical biochemistry, infectious disease screening, and pre-employment blood panels.',
    services: [
      { name: 'Full Blood Count (FBC)', published: true },
      { name: 'Malaria Test', published: true },
      { name: 'Typhoid Test', published: true },
      { name: 'Blood Sugar Test', published: true },
      { name: 'HbA1c', published: true },
      { name: 'Liver Function Test (LFT)', published: true },
      { name: 'Kidney Function Test (KFT)', published: true },
      { name: 'Lipid Profile', published: true },
      { name: 'Hepatitis B and C Screening', published: true },
      { name: 'HIV Screening', published: true },
      { name: 'Pregnancy Test', published: true },
      { name: 'Urinalysis', published: true },
      { name: 'Stool Test', published: true },
      { name: 'Sputum Test & TB Screening', published: true },
      { name: 'Hormonal Profile', published: true },
      { name: 'PSA Test', published: true },
      { name: 'Blood Grouping & Genotype Testing', published: true },
      { name: 'Haematology, Biochemistry, Immunoassay & Microbiology', published: true },
      { name: 'Pathology (confirm referral arrangements)', published: false },
    ],
    intendedFor:
      'Outpatients, antenatal clients, corporate health screening participants, and individuals referred for laboratory blood, urine, or stool investigations.',
    whatToExpect:
      'Qualified laboratory staff verify your request, advise whether fasting is required (for example, for fasting blood glucose or lipid tests), collect samples safely, and guide you on result turnaround times in person.',
    operatingHours: 'Monday – Sunday · Confirm early-morning fasting sample hours via WhatsApp',
    consultationFee: 'Enquire via WhatsApp for individual test pricing',
    relatedDepartmentIds: ['diagnostic-imaging', 'general-medicine', 'corporate-healthcare'],
    doctorIds: ['doc-general-medicine'],
    image: '/src/assets/images/dept_clinical_laboratory_1795509729265.jpg',
    iconKey: 'microscope',
  },
  {
    id: 'pharmacy-services',
    name: 'Pharmacy Services',
    catalogueGroup: 'H. Pharmacy Services',
    filterCategories: ['Pharmacy'],
    featuredOnHome: false,
    published: true,
    shortDescription:
      'Prescription fulfilment, essential over-the-counter medicines, health products, and qualified pharmacist medication counselling.',
    introduction:
      'Our hospital pharmacy works alongside clinical departments to dispense verified medications and offer clear, patient-friendly dosage and safety counselling.',
    services: [
      { name: 'Prescription Fulfilment', published: true },
      { name: 'Over-the-Counter Medicines', published: true },
      { name: 'Health Products', published: true },
      { name: 'Pharmacy Counselling', published: true },
    ],
    intendedFor:
      'Hospital outpatients, discharged inpatients, and community visitors presenting valid medical prescriptions or seeking pharmacist guidance on approved health products.',
    whatToExpect:
      'Pharmacy staff review your prescription carefully, check dosage instructions, explain how and when to take each medicine safely, and answer any questions about potential side effects.',
    operatingHours: 'Daily Operating Hours · Confirm stock availability via WhatsApp',
    consultationFee: 'Medication pricing confirmed upon prescription review',
    relatedDepartmentIds: ['general-medicine', 'maternity-child-health', 'specialist-clinics'],
    doctorIds: ['doc-general-medicine'],
    image: '/src/assets/images/pharmacy_reception_area_1794559461781.jpg',
    iconKey: 'pill',
  },
  {
    id: 'corporate-healthcare',
    name: 'Health Screening & Corporate Healthcare',
    catalogueGroup: 'I. Health Screening & Corporate Healthcare',
    filterCategories: ['Corporate Healthcare'],
    featuredOnHome: false,
    published: true,
    shortDescription:
      'Basic, executive, women’s and men’s wellness checks, pre-employment medicals, school medicals, and corporate wellness programmes.',
    introduction:
      'Designed for individuals, NGOs, businesses, and institutions in Tamale and Northern Ghana looking for structured preventive medical check-ups and workforce health screening.',
    services: [
      { name: 'Basic Health Check', published: true },
      { name: 'Executive Health Check', published: true },
      { name: 'Comprehensive Health Screening', published: true },
      { name: "Women's Wellness Screening", published: true },
      { name: "Men's Wellness Screening", published: true },
      { name: 'Pre-Employment Medical Screening', published: true },
      { name: 'Corporate Wellness Programmes', published: true },
      { name: 'Occupational Health Screening', published: true },
      { name: 'School Medical Examinations', published: true },
      { name: 'Immigration Medical Examinations (only if authorised)', published: false },
    ],
    intendedFor:
      'Adults seeking proactive annual wellness checks, new employees, students requiring school medical clearances, and HR teams organising staff health screening.',
    whatToExpect:
      'Screening packages combine vital measurements, physician consultation, and selected laboratory or imaging tests in an organised single-visit workflow.',
    operatingHours: 'Monday – Saturday · Group scheduling coordinated via WhatsApp',
    consultationFee: 'Request corporate screening package fee sheet via WhatsApp',
    relatedDepartmentIds: ['laboratory-services', 'diagnostic-imaging', 'general-medicine'],
    doctorIds: ['doc-diagnostics-internal'],
    image: '/src/assets/images/dept_corporate_screening_1795509728550.jpg',
    iconKey: 'briefcase',
  },
  {
    id: 'public-health-wellness',
    name: 'Public Health & Wellness',
    catalogueGroup: 'J. Public Health & Wellness',
    filterCategories: ['General Medicine', 'Corporate Healthcare'],
    featuredOnHome: false,
    published: true,
    shortDescription:
      'Community health outreach, preventive health education, and structured vaccination programmes across Tamale.',
    introduction:
      'Our Public Health & Wellness initiatives partner with families, schools, and local organisations in Tamale to support preventive awareness and community vaccination drives.',
    services: [
      { name: 'Public Health Services', published: true },
      { name: 'Health Education', published: true },
      { name: 'Vaccination Programmes', published: true },
      { name: 'Community Health Outreach', published: true },
    ],
    intendedFor:
      'Community groups, schools, workplaces, and families looking for preventive health talks, vaccination clinics, or outreach partnerships.',
    whatToExpect:
      'Coordinated outreach sessions led by qualified nursing and medical educators offering practical preventive guidance and referral support where needed.',
    operatingHours: 'Scheduled Outreach & Clinic Dates · Enquire via WhatsApp',
    consultationFee: 'Confirm programme & vaccination details via WhatsApp',
    relatedDepartmentIds: ['general-medicine', 'maternity-child-health', 'corporate-healthcare'],
    doctorIds: ['doc-paediatrics'],
    image: '/src/assets/images/dept_public_health_1795509794819.jpg',
    iconKey: 'users',
  },
];

// Flat list of published diagnostic & lab services for the interactive Test Enquiry Builder
export const QUICK_DIAGNOSTIC_TESTS: string[] = [
  'Full Blood Count (FBC)',
  'Malaria Test',
  'Typhoid Test',
  'Blood Sugar Test (Fasting / Random)',
  'HbA1c',
  'Liver Function Test (LFT)',
  'Kidney Function Test (KFT)',
  'Lipid Profile',
  'Hepatitis B & C Screening',
  'HIV Screening',
  'Pregnancy Test',
  'Urinalysis',
  'Stool Test',
  'Sputum / TB Screening',
  'Hormonal Profile',
  'PSA Test',
  'Blood Grouping & Genotype Testing',
  'Pregnancy Ultrasound Scan',
  'Abdominal / Pelvic Ultrasound Scan',
  'Digital X-Ray',
  'ECG / Echocardiography',
  'Doppler Scan',
];
