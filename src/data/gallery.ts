/**
 * SAVANACARE MEDICAL CENTRE — GALLERY CATALOGUE
 */

export type GalleryCategory =
  | 'All'
  | 'Exterior'
  | 'Reception'
  | 'Consultation Rooms'
  | 'General Wards'
  | 'Private Wards'
  | 'Maternity'
  | 'Laboratory'
  | 'Diagnostic Imaging'
  | 'Pharmacy'
  | 'Medical Personnel'
  | 'Emergency Facilities';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Exterior',
  'Reception',
  'Consultation Rooms',
  'General Wards',
  'Private Wards',
  'Maternity',
  'Laboratory',
  'Diagnostic Imaging',
  'Pharmacy',
  'Medical Personnel',
  'Emergency Facilities',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  published: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-exterior',
    title: 'SavanaCare Main Campus & Entrance',
    category: 'Exterior',
    caption:
      'Welcoming outpatient entrance and landscaped arrival forecourt along the Nyohini–Hospital Road Corridor in Tamale.',
    image: '/src/assets/images/gal_campus_exterior_1795509796428.jpg',
    published: true,
  },
  {
    id: 'gal-reception',
    title: 'Main Reception & Patient Waiting Lounge',
    category: 'Reception',
    caption:
      'Bright, organised reception desk where patients check in for scheduled WhatsApp appointments and outpatient visits.',
    image: '/src/assets/images/gal_main_reception_1795509795168.jpg',
    published: true,
  },
  {
    id: 'gal-consultation',
    title: 'Outpatient Consultation Suite',
    category: 'Consultation Rooms',
    caption:
      'Private, sunlit consultation room designed for calm and confidential doctor-patient discussions.',
    image: '/src/assets/images/gal_consultation_room_1795509727399.jpg',
    published: true,
  },
  {
    id: 'gal-general-wards',
    title: 'Inpatient & Acute Observation Bay',
    category: 'General Wards',
    caption:
      'Clean, continuously monitored inpatient recovery and acute observation beds.',
    image: '/src/assets/images/gal_general_ward_1795509795388.jpg',
    published: true,
  },
  {
    id: 'gal-private-wards',
    title: 'Private Recovery & Consultation Wing',
    category: 'Private Wards',
    caption:
      'Quiet, comfortable private care space prioritising patient dignity, rest, and family support.',
    image: '/src/assets/images/regenerated_image_1795540812785.webp',
    published: true,
  },
  {
    id: 'gal-maternity',
    title: 'Maternity & Child Health Clinic',
    category: 'Maternity',
    caption:
      'Dedicated antenatal, postnatal, and paediatric care suite supporting mothers and infants in Tamale.',
    image: '/src/assets/images/regenerated_image_1795540818243.webp',
    published: true,
  },
  {
    id: 'gal-laboratory',
    title: 'Clinical Medical Laboratory',
    category: 'Laboratory',
    caption:
      'Controlled diagnostic laboratory supporting haematology, malaria, biochemistry, and routine screening tests.',
    image: '/src/assets/images/regenerated_image_1795540813217.webp',
    published: true,
  },
  {
    id: 'gal-diagnostics',
    title: 'Diagnostic Imaging Suite',
    category: 'Diagnostic Imaging',
    caption:
      'Modern ultrasound, ECG, and digital diagnostic suite supporting timely clinical evaluations.',
    image: '/src/assets/images/gal_ultrasound_suite_1795509729124.jpg',
    published: true,
  },
  {
    id: 'gal-pharmacy',
    title: 'Outpatient Pharmacy Dispensary',
    category: 'Pharmacy',
    caption:
      'In-house hospital pharmacy providing verified prescription fulfilment and medication counselling.',
    image: '/src/assets/images/gal_pharmacy_dispensary_1795509796286.jpg',
    published: true,
  },
  {
    id: 'gal-personnel',
    title: 'Medical & Specialist Team',
    category: 'Medical Personnel',
    caption:
      'Experienced physicians, midwives, and nursing staff committed to patient-centred care.',
    image: '/src/assets/images/gal_medical_team_1795509848824.jpg',
    published: true,
  },
  {
    id: 'gal-emergency',
    title: 'Emergency & Observation Unit',
    category: 'Emergency Facilities',
    caption:
      'Prepared acute care bay and surgical support unit for urgent clinical triage and stabilisation.',
    image: '/src/assets/images/gal_emergency_unit_1795509729709.jpg',
    published: true,
  },
];
