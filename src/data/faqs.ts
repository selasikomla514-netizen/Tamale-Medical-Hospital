import { HOSPITAL_CONFIG } from './hospitalConfig';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How can I book an appointment at SavanaCare Medical Centre?',
    answer: `Click any "Book Appointment" button on this website, enter your name, phone number, preferred department, date, and time, and continue to WhatsApp (${HOSPITAL_CONFIG.phoneDisplay}). Review your pre-filled message and press Send so our reception desk can confirm availability.`,
  },
  {
    id: 'faq-2',
    question: 'Do I need an appointment before visiting?',
    answer:
      'Walk-in patients for general outpatient care are welcome during operating hours. However, sending a quick WhatsApp message ahead of time is recommended—especially for specialist clinics, antenatal appointments, and laboratory or ultrasound tests requiring preparation.',
  },
  {
    id: 'faq-3',
    question: 'Does the hospital offer 24-hour emergency services?',
    answer: `Yes. Our emergency and urgent care desk operates 24 hours a day. For urgent medical situations, please call ${HOSPITAL_CONFIG.phoneDisplay} directly or proceed immediately to the hospital. Please note that WhatsApp is not an emergency response channel.`,
  },
  {
    id: 'faq-4',
    question: 'What medical departments are available?',
    answer:
      'We offer General Medicine & Primary Care, Emergency & Critical Care, Specialist & Surgical Services, Maternity & Child Health, Specialist Clinics, Diagnostic Imaging, Laboratory Services, Pharmacy, Corporate Healthcare, and Public Health & Wellness.',
  },
  {
    id: 'faq-5',
    question: 'Does SavanaCare accept NHIS or private health insurance?',
    answer: `${HOSPITAL_CONFIG.insuranceInfo.nhisStatus}. We also work with major private health insurers including Acacia, Premier, Nationwide, Glico, and Apex Health Insurance. ${HOSPITAL_CONFIG.insuranceInfo.verificationNote}`,
  },
  {
    id: 'faq-6',
    question: 'How can I enquire about laboratory tests or diagnostic scans?',
    answer:
      'Use our Laboratory & Diagnostic Enquiry form on the Home or Departments page to select your test and preferred date. It opens directly in WhatsApp so our laboratory desk can confirm availability, applicable fees, and fasting requirements.',
  },
  {
    id: 'faq-7',
    question: 'How can I obtain information about consultation fees?',
    answer:
      'Current consultation and diagnostic service fees can be requested directly on WhatsApp using the "Enquire via WhatsApp" button on any department card or by calling our reception line.',
  },
  {
    id: 'faq-8',
    question: 'What should I bring when visiting the hospital?',
    answer:
      'Please bring a valid identification card (such as your Ghana Card), any active NHIS or private health insurance card, current medications or previous laboratory results, and any referral note if referred by another clinic.',
  },
  {
    id: 'faq-9',
    question: 'Where is SavanaCare Medical Centre located?',
    answer: `SavanaCare Medical Centre is located at ${HOSPITAL_CONFIG.physicalAddress}. Contact reception via phone or WhatsApp on ${HOSPITAL_CONFIG.phoneDisplay} for landmark directions.`,
  },
  {
    id: 'faq-10',
    question: 'How can companies arrange corporate health screening?',
    answer:
      'Organisations in Tamale and Northern Ghana can click "Corporate WhatsApp Enquiry" to share company size, required screening services, and preferred dates directly with our outreach coordinator.',
  },
];
