import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { DEPARTMENTS } from '../data/departments';
import {
  buildAppointmentWhatsAppUrl,
  buildEmergencyWhatsAppUrl,
  buildGeneralWhatsAppUrl,
} from '../data/whatsapp';
import { RevealSection } from '../components/RevealSection';

export const ContactPage: React.FC = () => {
  const publishedDepartments = DEPARTMENTS.filter((d) => d.published);

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [department, setDepartment] = useState(
    publishedDepartments[0]?.name || 'General Medicine & Primary Care'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (8:00 AM – 12:00 PM)');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phoneNumber.trim() || !department.trim()) {
      setFormError('Please fill in your full name, phone number, and department or service of interest.');
      return;
    }
    setFormError('');
    const url = buildAppointmentWhatsAppUrl({
      fullName,
      phoneNumber,
      department,
      preferredDate,
      preferredTime,
      message,
    });
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#092B4C] text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 anim-hero-heading">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C9A45C]">
            Connect With Us
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Contact {HOSPITAL_CONFIG.brandDisplay}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            Reach our Tamale care desk directly via WhatsApp or telephone for appointment enquiries, department information, and general assistance.
          </p>
        </div>
      </section>

      {/* WhatsApp Enquiry Banner */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-[#092B4C]">
              Need an Appointment or Have an Enquiry?
            </h2>
            <p className="text-sm text-[#333333]">
              WhatsApp is SavanaCare Medical Centre’s primary appointment and enquiry channel. Contact our team directly for prompt guidance.
            </p>
          </div>
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#159A9C] hover:bg-[#092B4C] text-white font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded transition-all duration-200 active:scale-[0.98] shrink-0 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>CHAT ON WHATSAPP ({HOSPITAL_CONFIG.phoneDisplay})</span>
          </a>
        </div>
      </section>

      {/* Contact Details + WhatsApp Form */}
      <section className="py-14 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Contact Information + Emergency */}
          <RevealSection variant="fade-right" className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-lg border border-slate-200 bg-white space-y-5 shadow-xs">
              <h2 className="text-xl font-bold text-[#092B4C]">
                Hospital Contact Information
              </h2>

              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Institution Name
                  </dt>
                  <dd className="font-semibold text-[#092B4C] mt-0.5">
                    {HOSPITAL_CONFIG.brandDisplay}
                  </dd>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Physical Address
                    </dt>
                    <dd className="text-[#333333] mt-0.5">
                      {HOSPITAL_CONFIG.physicalAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Telephone &amp; WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${HOSPITAL_CONFIG.phoneTel}`}
                        className="font-semibold text-[#1261A0] hover:underline tabular-nums"
                      >
                        {HOSPITAL_CONFIG.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email Address
                    </dt>
                    <dd className="text-[#333333] mt-0.5">
                      <a href={`mailto:${HOSPITAL_CONFIG.email}`} className="text-[#1261A0] hover:underline">
                        {HOSPITAL_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Operating Hours
                    </dt>
                    <dd className="text-[#333333] mt-0.5">{HOSPITAL_CONFIG.workingHours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Emergency Contact Box */}
            <div className="p-6 rounded-lg border border-[#C0392B]/30 bg-[#C0392B]/5 space-y-3">
              <h2 className="text-lg font-bold text-[#C0392B]">
                Emergency Contact Information
              </h2>
              <p className="text-sm text-[#092B4C] font-semibold">
                Direct Telephone: {HOSPITAL_CONFIG.emergencyContactDisplay}
              </p>
              <p className="text-xs text-[#333333] leading-relaxed">
                {HOSPITAL_CONFIG.emergencyChannelNotice}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`tel:${HOSPITAL_CONFIG.emergencyPhoneTel}`}
                  className="inline-flex items-center gap-2 bg-[#C0392B] hover:bg-[#a83024] text-white text-xs font-bold uppercase tracking-wide px-4 py-2.5 rounded transition-all duration-200 active:scale-[0.98]"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CALL EMERGENCY</span>
                </a>
                <a
                  href={buildEmergencyWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#092B4C] text-[#092B4C] hover:bg-white text-xs font-bold uppercase tracking-wide px-4 py-2.5 rounded transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WHATSAPP ENQUIRY</span>
                </a>
              </div>
            </div>
          </RevealSection>

          {/* Right: Appointment & Enquiry Form */}
          <RevealSection variant="fade-left" className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-lg border border-slate-200 bg-[#F4F7FA] space-y-6">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold text-[#092B4C]">
                  Appointment &amp; Enquiry Form
                </h2>
                <p className="text-sm text-[#333333]">
                  Fill in the details below to format your appointment request and send it via WhatsApp ({HOSPITAL_CONFIG.phoneDisplay}).
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div className="flex items-start gap-2 p-3 rounded bg-[#C0392B]/10 border border-[#C0392B]/30 text-xs text-[#C0392B]">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                {preparedUrl && (
                  <div className="p-3.5 rounded bg-[#159A9C]/10 border border-[#159A9C]/30 text-xs text-[#092B4C] space-y-1.5">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-bold">WhatsApp message prepared.</p>
                        <p className="text-[#333333]">
                          Please review your formatted message inside WhatsApp and press Send to submit your request.
                        </p>
                      </div>
                    </div>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-bold text-[#1261A0] underline"
                    >
                      Re-open WhatsApp message
                    </a>
                  </div>
                )}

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
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+233 ..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                      Department or Service of Interest *
                    </label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                    >
                      {publishedDepartments.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                      <option value="General Hospital Enquiry">General Hospital Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                      Preferred Appointment Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                      Preferred Appointment Time
                    </label>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                    >
                      <option>Morning (8:00 AM – 12:00 PM)</option>
                      <option>Afternoon (12:00 PM – 4:00 PM)</option>
                      <option>Evening (4:00 PM – 8:00 PM)</option>
                      <option>Flexible / First Available</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                      Additional Message
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your general enquiry here. Please do not enter sensitive medical records."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                    />
                  </div>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {HOSPITAL_CONFIG.whatsappPrivacyNote}
                </p>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded shadow-xs transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>SEND ENQUIRY VIA WHATSAPP</span>
                </button>
              </form>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Insurance & NHIS Note */}
      <section className="py-10 bg-[#F4F7FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-sm">
              <p className="font-bold text-[#092B4C]">
                NHIS &amp; Private Insurance: {HOSPITAL_CONFIG.insuranceInfo.nhisStatus}
              </p>
              <p className="text-xs text-[#333333]">
                {HOSPITAL_CONFIG.insuranceInfo.verificationNote}
              </p>
            </div>
          </div>
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#1261A0] hover:underline whitespace-nowrap shrink-0"
          >
            Confirm Insurance Eligibility via WhatsApp &rarr;
          </a>
        </div>
      </section>

      {/* Tamale Map */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <RevealSection variant="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                Location &amp; Directions
              </p>
              <h2 className="text-2xl font-bold text-[#092B4C]">
                {HOSPITAL_CONFIG.location}
              </h2>
              <p className="text-xs text-slate-600 max-w-2xl">
                {HOSPITAL_CONFIG.physicalAddress} · {HOSPITAL_CONFIG.googleMapsAddressNote}
              </p>
            </div>

            <a
              href={HOSPITAL_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wide px-5 py-3 rounded transition-all duration-200 active:scale-[0.98] shrink-0"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>GET DIRECTIONS</span>
            </a>
          </RevealSection>

          <RevealSection variant="scale-in" className="rounded-lg overflow-hidden border border-slate-200 bg-[#F4F7FA] h-[360px] sm:h-[420px]">
            <iframe
              title="SavanaCare Medical Centre — Tamale, Northern Region, Ghana"
              src={HOSPITAL_CONFIG.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
