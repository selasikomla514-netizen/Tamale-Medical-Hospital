/**
 * SAVANACARE MEDICAL CENTRE — MEDICAL TEAM DIRECTORY
 */

export interface DoctorProfile {
  id: string;
  fullName: string;
  title: string;
  specialty: string;
  qualifications: string;
  shortBio: string;
  availability: string;
  image: string;
  published: boolean;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'doc-general-medicine',
    fullName: 'Dr. Abdulai Mahama',
    title: 'Senior Medical Officer · General Medicine',
    specialty: 'General Medicine & Primary Care',
    qualifications: 'MBChB (UDS), MWACP (Family Medicine)',
    shortBio:
      'Leads SavanaCare’s primary care consultations, adult preventive check-ups, hypertension and diabetes follow-up, and coordinated family medicine in Tamale.',
    availability: 'Monday – Friday · 8:00 AM – 4:00 PM',
    image: '/src/assets/images/doctor_specialist_portrait_1794559460851.jpg',
    published: true,
  },
  {
    id: 'doc-maternity-obgyn',
    fullName: 'Dr. Amina Sulemana',
    title: 'Consultant · Obstetrics & Gynaecology',
    specialty: 'Maternity, Antenatal & Women’s Health',
    qualifications: 'MBChB (KNUST), FGCS (Obs & Gynae)',
    shortBio:
      'Oversees antenatal clinics, safe maternal care planning, postnatal reviews, and comprehensive women’s reproductive wellness consultations.',
    availability: 'Tuesday, Thursday & Saturday · 8:30 AM – 3:00 PM',
    image: '/src/assets/images/female_doctor_portrait_1794559462689.jpg',
    published: true,
  },
  {
    id: 'doc-paediatrics',
    fullName: 'Dr. Yakubu Alhassan',
    title: 'Specialist Medical Officer · Paediatrics',
    specialty: 'Paediatrics & Child Wellness',
    qualifications: 'MBChB (UG), MWACP (Paediatrics)',
    shortBio:
      'Dedicated to newborn assessments, childhood immunisation guidance, growth monitoring, and acute paediatric care for families across Northern Ghana.',
    availability: 'Monday, Wednesday & Friday · 8:00 AM – 3:30 PM',
    image: '/src/assets/images/male_paediatrician_portrait_1795509671983.jpg',
    published: true,
  },
  {
    id: 'doc-diagnostics-internal',
    fullName: 'Dr. Mariama Fuseini',
    title: 'Specialist Physician · Internal Medicine',
    specialty: 'Internal Medicine & Executive Screening',
    qualifications: 'MBChB (UDS), MSc Internal Medicine',
    shortBio:
      'Focuses on chronic disease management, cardiovascular risk screening, diagnostic test interpretation, and corporate executive health assessments.',
    availability: 'Monday – Thursday · By Appointment',
    image: '/src/assets/images/female_physician_portrait_1795509672417.jpg',
    published: true,
  },
];
