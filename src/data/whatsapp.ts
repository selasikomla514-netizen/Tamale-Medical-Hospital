import { HOSPITAL_CONFIG } from './hospitalConfig';

const BASE_WA_URL = `https://wa.me/${HOSPITAL_CONFIG.whatsappNumber}?text=`;

export function createWhatsAppUrl(message: string): string {
  return `${BASE_WA_URL}${encodeURIComponent(message)}`;
}

export interface GeneralAppointmentPayload {
  fullName: string;
  phoneNumber: string;
  department: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

export function buildAppointmentWhatsAppUrl(payload: GeneralAppointmentPayload): string {
  const lines = [
    `Hello, I would like to enquire about booking an appointment at ${HOSPITAL_CONFIG.brandDisplay}.`,
    '',
    `Full Name: ${payload.fullName.trim()}`,
    `Phone Number: ${payload.phoneNumber.trim()}`,
    `Department: ${payload.department.trim()}`,
    `Preferred Date: ${payload.preferredDate || 'Flexible'}`,
    `Preferred Time: ${payload.preferredTime || 'Flexible'}`,
    `Additional Message: ${payload.message?.trim() || 'None provided'}`,
    '',
    'Kindly confirm availability and provide further instructions.',
    '',
    'Thank you.',
  ];
  return createWhatsAppUrl(lines.join('\n'));
}

export function buildDepartmentWhatsAppUrl(departmentName: string): string {
  const message = [
    `Hello ${HOSPITAL_CONFIG.brandDisplay}, I would like to enquire about your ${departmentName} Services.`,
    '',
    'Please provide information about availability, consultation arrangements and applicable fees.',
    '',
    'Thank you.',
  ].join('\n');
  return createWhatsAppUrl(message);
}

export interface LabTestEnquiryPayload {
  patientName: string;
  selectedTest: string;
  preferredDate: string;
  phoneNumber?: string;
}

export function buildLabTestWhatsAppUrl(payload: LabTestEnquiryPayload): string {
  const message = [
    `Hello ${HOSPITAL_CONFIG.brandDisplay}, I would like to enquire about the following diagnostic or laboratory test:`,
    '',
    `Test: ${payload.selectedTest.trim()}`,
    `Preferred Date: ${payload.preferredDate || 'Flexible'}`,
    `Patient Name: ${payload.patientName.trim()}`,
    ...(payload.phoneNumber?.trim() ? [`Phone Number: ${payload.phoneNumber.trim()}`] : []),
    '',
    'Kindly provide information about availability, pricing and preparation requirements.',
    '',
    'Thank you.',
  ].join('\n');
  return createWhatsAppUrl(message);
}

export interface CorporateEnquiryPayload {
  companyName: string;
  contactPerson: string;
  phoneNumber: string;
  numberOfEmployees: string;
  serviceRequired: string;
  preferredDate: string;
  additionalInfo?: string;
}

export function buildCorporateWhatsAppUrl(payload: CorporateEnquiryPayload): string {
  const message = [
    `Hello ${HOSPITAL_CONFIG.brandDisplay}, I would like to enquire about Corporate Healthcare Services.`,
    '',
    `Company Name: ${payload.companyName.trim()}`,
    `Contact Person: ${payload.contactPerson.trim()}`,
    `Phone Number: ${payload.phoneNumber.trim()}`,
    `Number of Employees: ${payload.numberOfEmployees.trim()}`,
    `Service Required: ${payload.serviceRequired.trim()}`,
    `Preferred Date: ${payload.preferredDate || 'To be discussed'}`,
    `Additional Information: ${payload.additionalInfo?.trim() || 'None provided'}`,
    '',
    'Kindly share corporate screening packages, scheduling options and applicable fees.',
    '',
    'Thank you.',
  ].join('\n');
  return createWhatsAppUrl(message);
}

export interface HomeVisitEnquiryPayload {
  fullName: string;
  phoneNumber: string;
  location: string;
  requestedService: string;
  preferredDate: string;
  additionalInfo?: string;
}

export function buildHomeVisitWhatsAppUrl(payload: HomeVisitEnquiryPayload): string {
  const message = [
    `Hello ${HOSPITAL_CONFIG.brandDisplay}, I would like to enquire about Home Healthcare / Home Visit Services.`,
    '',
    `Full Name: ${payload.fullName.trim()}`,
    `Phone Number: ${payload.phoneNumber.trim()}`,
    `Location in Tamale: ${payload.location.trim()}`,
    `Requested Service: ${payload.requestedService.trim()}`,
    `Preferred Date: ${payload.preferredDate || 'Flexible'}`,
    `Additional Information: ${payload.additionalInfo?.trim() || 'None provided'}`,
    '',
    'Please confirm whether home visit coverage is available for this location and service.',
    '',
    'Thank you.',
  ].join('\n');
  return createWhatsAppUrl(message);
}

export function buildDoctorWhatsAppUrl(doctorName: string, specialty: string): string {
  const message = [
    `Hello ${HOSPITAL_CONFIG.brandDisplay}, I would like to enquire about a consultation with ${doctorName} (${specialty}).`,
    '',
    'Please share clinic days, appointment availability and consultation fee information.',
    '',
    'Thank you.',
  ].join('\n');
  return createWhatsAppUrl(message);
}

export function buildGeneralWhatsAppUrl(): string {
  const message = [
    `Hello ${HOSPITAL_CONFIG.brandDisplay}, I would like to make an enquiry regarding your healthcare services in Tamale.`,
    '',
    'Thank you.',
  ].join('\n');
  return createWhatsAppUrl(message);
}

export function buildEmergencyWhatsAppUrl(): string {
  const message = [
    `Hello ${HOSPITAL_CONFIG.brandDisplay}, I am enquiring regarding urgent care / emergency unit directions and availability.`,
  ].join('\n');
  return createWhatsAppUrl(message);
}
