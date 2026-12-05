import React, { useEffect, useState } from 'react';
import { X, MessageCircle, AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { DEPARTMENTS, QUICK_DIAGNOSTIC_TESTS } from '../data/departments';
import {
  buildAppointmentWhatsAppUrl,
  buildCorporateWhatsAppUrl,
  buildHomeVisitWhatsAppUrl,
  buildLabTestWhatsAppUrl,
} from '../data/whatsapp';

export type BookingTab = 'appointment' | 'lab' | 'corporate' | 'home-visit';

interface BookingModalProps {
  isOpen: boolean;
  initialTab?: BookingTab;
  initialDepartment?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialTab = 'appointment',
  initialDepartment = '',
  onClose,
}) => {
  const publishedDepartments = DEPARTMENTS.filter((d) => d.published);

  const [activeTab, setActiveTab] = useState<BookingTab>(initialTab);
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  // Appointment state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(
    initialDepartment || publishedDepartments[0]?.name || 'General Medicine & Primary Care'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (8:00 AM – 12:00 PM)');
  const [notes, setNotes] = useState('');

  // Lab test state
  const [labPatientName, setLabPatientName] = useState('');
  const [labPhone, setLabPhone] = useState('');
  const [selectedTest, setSelectedTest] = useState(QUICK_DIAGNOSTIC_TESTS[0]);
  const [labDate, setLabDate] = useState('');

  // Corporate state
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [corpPhone, setCorpPhone] = useState('');
  const [employeeCount, setEmployeeCount] = useState('');
  const [corpService, setCorpService] = useState('Corporate Wellness Programmes');
  const [corpDate, setCorpDate] = useState('');
  const [corpNotes, setCorpNotes] = useState('');

  // Home visit state
  const [hvName, setHvName] = useState('');
  const [hvPhone, setHvPhone] = useState('');
  const [hvLocation, setHvLocation] = useState('');
  const [hvService, setHvService] = useState('General Consultation / Nursing Follow-Up');
  const [hvDate, setHvDate] = useState('');
  const [hvNotes, setHvNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      if (initialDepartment) setDepartment(initialDepartment);
      setErrorMsg('');
      setPreparedUrl(null);
    }
  }, [isOpen, initialTab, initialDepartment]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const launchWhatsApp = (url: string) => {
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (activeTab === 'appointment') {
      if (!fullName.trim() || !phone.trim() || !department.trim()) {
        setErrorMsg('Please enter your full name, phone number, and preferred department.');
        return;
      }
      const url = buildAppointmentWhatsAppUrl({
        fullName,
        phoneNumber: phone,
        department,
        preferredDate,
        preferredTime,
        message: notes,
      });
      launchWhatsApp(url);
    } else if (activeTab === 'lab') {
      if (!labPatientName.trim() || !selectedTest.trim()) {
        setErrorMsg('Please provide the patient name and select a laboratory or diagnostic test.');
        return;
      }
      const url = buildLabTestWhatsAppUrl({
        patientName: labPatientName,
        selectedTest,
        preferredDate: labDate,
        phoneNumber: labPhone,
      });
      launchWhatsApp(url);
    } else if (activeTab === 'corporate') {
      if (!companyName.trim() || !contactPerson.trim() || !corpPhone.trim() || !employeeCount.trim()) {
        setErrorMsg('Please complete company name, contact person, phone number, and staff count.');
        return;
      }
      const url = buildCorporateWhatsAppUrl({
        companyName,
        contactPerson,
        phoneNumber: corpPhone,
        numberOfEmployees: employeeCount,
        serviceRequired: corpService,
        preferredDate: corpDate,
        additionalInfo: corpNotes,
      });
      launchWhatsApp(url);
    } else if (activeTab === 'home-visit') {
      if (!hvName.trim() || !hvPhone.trim() || !hvLocation.trim() || !hvService.trim()) {
        setErrorMsg('Please complete your name, phone number, Tamale location, and requested service.');
        return;
      }
      const url = buildHomeVisitWhatsAppUrl({
        fullName: hvName,
        phoneNumber: hvPhone,
        location: hvLocation,
        requestedService: hvService,
        preferredDate: hvDate,
        additionalInfo: hvNotes,
      });
      launchWhatsApp(url);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#092B4C]/65 backdrop-blur-xs overflow-y-auto"
    >
      <div className="bg-white rounded-lg shadow-2xl border border-slate-200 w-full max-w-2xl my-8 overflow-hidden">
        {/* Header */}
        <div className="bg-[#092B4C] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 id="booking-modal-title" className="text-lg font-bold text-white">
              WhatsApp Appointment &amp; Service Enquiry
            </h2>
            <p className="text-xs text-white/80 mt-0.5">
              Requests open directly in WhatsApp ({HOSPITAL_CONFIG.phoneDisplay}) for you to review and send.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Category Switcher */}
        <div className="px-6 pt-4 pb-2 bg-[#F4F7FA] border-b border-slate-200 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('appointment');
              setErrorMsg('');
              setPreparedUrl(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
              activeTab === 'appointment'
                ? 'bg-[#1261A0] text-white'
                : 'bg-white text-[#092B4C] border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Appointment Request
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('lab');
              setErrorMsg('');
              setPreparedUrl(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
              activeTab === 'lab'
                ? 'bg-[#1261A0] text-white'
                : 'bg-white text-[#092B4C] border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Lab &amp; Diagnostic Test
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('corporate');
              setErrorMsg('');
              setPreparedUrl(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
              activeTab === 'corporate'
                ? 'bg-[#1261A0] text-white'
                : 'bg-white text-[#092B4C] border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Corporate Healthcare
          </button>
          {HOSPITAL_CONFIG.homeVisitServiceAvailable && (
            <button
              type="button"
              onClick={() => {
                setActiveTab('home-visit');
                setErrorMsg('');
                setPreparedUrl(null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                activeTab === 'home-visit'
                  ? 'bg-[#1261A0] text-white'
                  : 'bg-white text-[#092B4C] border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Home Visit Enquiry
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="flex items-start gap-2.5 p-3 rounded bg-[#C0392B]/10 border border-[#C0392B]/30 text-xs text-[#C0392B]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {preparedUrl && (
            <div className="p-3.5 rounded bg-[#159A9C]/10 border border-[#159A9C]/30 text-xs text-[#092B4C] space-y-2">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Your enquiry message is ready in WhatsApp.</p>
                  <p className="text-[#333333] mt-0.5">
                    Please review the pre-filled message in WhatsApp and press Send to submit it to our reception desk.
                  </p>
                </div>
              </div>
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1261A0] underline"
              >
                Open WhatsApp again if it did not launch automatically
              </a>
            </div>
          )}

          {activeTab === 'appointment' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+233 ..."
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Department or Service *
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded bg-white focus:border-[#1261A0] focus:outline-none"
                >
                  {publishedDepartments.map((dept) => (
                    <option key={dept.id} value={dept.name}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Preferred Time
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded bg-white focus:border-[#1261A0] focus:outline-none"
                >
                  <option>Morning (8:00 AM – 12:00 PM)</option>
                  <option>Afternoon (12:00 PM – 4:00 PM)</option>
                  <option>Evening (4:00 PM – 8:00 PM)</option>
                  <option>Flexible / First Available</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Optional Message (Avoid sharing sensitive medical records)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Briefly describe the appointment or enquiry..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'lab' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Patient Name *
                </label>
                <input
                  type="text"
                  required
                  value={labPatientName}
                  onChange={(e) => setLabPatientName(e.target.value)}
                  placeholder="Enter patient name"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={labPhone}
                  onChange={(e) => setLabPhone(e.target.value)}
                  placeholder="+233 ..."
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Select Laboratory Test or Diagnostic Scan *
                </label>
                <select
                  value={selectedTest}
                  onChange={(e) => setSelectedTest(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded bg-white focus:border-[#1261A0] focus:outline-none"
                >
                  {QUICK_DIAGNOSTIC_TESTS.map((test) => (
                    <option key={test} value={test}>
                      {test}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Preferred Test Date
                </label>
                <input
                  type="date"
                  value={labDate}
                  onChange={(e) => setLabDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'corporate' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Company / Organisation Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Organisation name"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Contact Person *
                </label>
                <input
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={corpPhone}
                  onChange={(e) => setCorpPhone(e.target.value)}
                  placeholder="+233 ..."
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Number of Employees *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={employeeCount}
                  onChange={(e) => setEmployeeCount(e.target.value)}
                  placeholder="e.g. 25"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Service Required *
                </label>
                <select
                  value={corpService}
                  onChange={(e) => setCorpService(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded bg-white focus:border-[#1261A0] focus:outline-none"
                >
                  <option>Corporate Wellness Programmes</option>
                  <option>Pre-Employment Medical Screening</option>
                  <option>Occupational Health Screening</option>
                  <option>Executive Health Check</option>
                  <option>School Medical Examinations</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={corpDate}
                  onChange={(e) => setCorpDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Additional Information
                </label>
                <textarea
                  rows={2}
                  value={corpNotes}
                  onChange={(e) => setCorpNotes(e.target.value)}
                  placeholder="Preferred screening location or package notes..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'home-visit' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={hvName}
                  onChange={(e) => setHvName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={hvPhone}
                  onChange={(e) => setHvPhone(e.target.value)}
                  placeholder="+233 ..."
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Location in Tamale *
                </label>
                <input
                  type="text"
                  required
                  value={hvLocation}
                  onChange={(e) => setHvLocation(e.target.value)}
                  placeholder="Neighbourhood / landmark in Tamale"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={hvDate}
                  onChange={(e) => setHvDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Requested Service *
                </label>
                <input
                  type="text"
                  required
                  value={hvService}
                  onChange={(e) => setHvService(e.target.value)}
                  placeholder="e.g. Home nursing care, sample collection, doctor review"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Additional Information
                </label>
                <textarea
                  rows={2}
                  value={hvNotes}
                  onChange={(e) => setHvNotes(e.target.value)}
                  placeholder="Any helpful location or scheduling details..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
            </div>
          )}

          <p className="text-[11px] text-slate-500 leading-relaxed">
            {HOSPITAL_CONFIG.whatsappPrivacyNote} For medical emergencies, please{' '}
            <a href={`tel:${HOSPITAL_CONFIG.emergencyPhoneTel}`} className="text-[#C0392B] font-semibold underline">
              call the hospital directly
            </a>
            .
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-200">
            <a
              href={`tel:${HOSPITAL_CONFIG.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-slate-300 text-xs font-semibold text-[#092B4C] hover:bg-[#F4F7FA] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1261A0]" aria-hidden="true" />
              <span>Call {HOSPITAL_CONFIG.phoneDisplay}</span>
            </a>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>CONTINUE TO WHATSAPP</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
