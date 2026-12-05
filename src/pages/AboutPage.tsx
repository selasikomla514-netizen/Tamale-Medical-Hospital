import React from 'react';
import { ShieldCheck, MessageCircle, Phone, CheckCircle2, Award, Building2 } from 'lucide-react';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { DOCTORS } from '../data/doctors';
import { buildDoctorWhatsAppUrl } from '../data/whatsapp';
import { SiteImage } from '../components/SiteImage';
import { RevealSection } from '../components/RevealSection';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import type { PageRoute } from '../components/Header';
import type { BookingTab } from '../components/BookingModal';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (defaultTab?: BookingTab) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  const publishedFacilities = HOSPITAL_CONFIG.facilities.filter((f) => f.published);
  const publishedDoctors = DOCTORS.filter((d) => d.published);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#092B4C] text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 anim-hero-heading">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C9A45C]">
            Institutional Profile · Est. {HOSPITAL_CONFIG.establishedYear}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            About {HOSPITAL_CONFIG.brandDisplay}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            {HOSPITAL_CONFIG.ownership} serving individuals, families, and organisations in {HOSPITAL_CONFIG.location}.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <RevealSection variant="fade-right" className="lg:col-span-6 space-y-4 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Who We Are
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              {HOSPITAL_CONFIG.supportingTagline}
            </h2>
            {HOSPITAL_CONFIG.welcomeParagraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-[#333333] leading-relaxed">
                {p}
              </p>
            ))}
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#092B4C]">
              <span>Location: {HOSPITAL_CONFIG.location}</span>
              <span aria-hidden="true">·</span>
              <span>Ownership: {HOSPITAL_CONFIG.ownership}</span>
            </div>
          </RevealSection>

          <RevealSection variant="fade-left" className="lg:col-span-6">
            <div className="aspect-[16/10] lg:h-full rounded-lg overflow-hidden border border-slate-200 bg-[#F4F7FA] shadow-xs">
              <SiteImage
                src="/src/assets/images/about_hospital_team_1795509669741.jpg"
                alt="SavanaCare Medical Centre clinical and nursing team in Tamale"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Our Background */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection variant="fade-up" className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Our Background
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Serving Northern Ghana Since 2018
            </h2>
            <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
              {HOSPITAL_CONFIG.history.foundingBackground}
            </p>
            <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
              {HOSPITAL_CONFIG.history.developmentAndGrowth}
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOSPITAL_CONFIG.history.milestones.map((m, idx) => (
              <RevealSection key={m.title} variant="fade-up" delayMs={idx * 100}>
                <div className="h-full bg-white p-6 rounded-lg border border-slate-200 space-y-2 shadow-xs">
                  <span className="text-xs font-bold text-[#C9A45C] uppercase tracking-wider">
                    {m.year}
                  </span>
                  <h3 className="text-base font-bold text-[#092B4C]">{m.title}</h3>
                  <p className="text-sm text-[#333333] leading-relaxed">{m.detail}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision and 8 Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RevealSection variant="fade-right">
              <div className="h-full p-8 rounded-lg bg-[#092B4C] text-white space-y-3 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C9A45C]">
                  Our Mission
                </p>
                <h2 className="text-xl font-bold text-white">Purpose &amp; Care Mandate</h2>
                <p className="text-sm text-white/85 leading-relaxed">
                  {HOSPITAL_CONFIG.missionVisionValues.mission}
                </p>
              </div>
            </RevealSection>

            <RevealSection variant="fade-left">
              <div className="h-full p-8 rounded-lg bg-[#F4F7FA] border border-slate-200 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                  Our Vision
                </p>
                <h2 className="text-xl font-bold text-[#092B4C]">Future Direction</h2>
                <p className="text-sm text-[#333333] leading-relaxed">
                  {HOSPITAL_CONFIG.missionVisionValues.vision}
                </p>
              </div>
            </RevealSection>
          </div>

          <div className="space-y-4">
            <RevealSection variant="fade-up">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                Guiding Principles
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#092B4C] mt-1">
                Our Eight Core Values
              </h3>
            </RevealSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOSPITAL_CONFIG.missionVisionValues.coreValues.map((val, idx) => (
                <RevealSection key={val.name} variant="fade-up" delayMs={idx * 65}>
                  <div className="h-full p-5 rounded-lg border border-slate-200 bg-white space-y-2 hover:border-[#1261A0]/40 hover:shadow-sm transition-all duration-200">
                    <h4 className="text-base font-bold text-[#1261A0]">{val.name}</h4>
                    <p className="text-sm text-[#333333] leading-relaxed">{val.description}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment to Patient Care */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection variant="fade-up" className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Patient Care Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Our Commitment to Patient Care
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOSPITAL_CONFIG.patientCommitments.map((c, idx) => (
              <RevealSection key={c.title} variant="fade-up" delayMs={idx * 70}>
                <div className="h-full p-5 rounded-lg bg-white border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-[#092B4C]">
                    <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                    <h3 className="text-base font-bold">{c.title}</h3>
                  </div>
                  <p className="text-sm text-[#333333] leading-relaxed">{c.description}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Healthcare Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection variant="fade-up" className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Hospital Environment
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Our Healthcare Facilities
            </h2>
            <p className="text-sm text-[#333333]">
              Purpose-built outpatient, maternal, diagnostic, laboratory, and observation spaces designed for patient comfort and clinical safety.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedFacilities.map((facility, idx) => (
              <RevealSection key={facility.name} variant="fade-up" delayMs={idx * 80}>
                <div className="group h-full rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-md transition-all duration-300">
                  <div className="aspect-[4/3] bg-[#F4F7FA] overflow-hidden">
                    <SiteImage
                      src={facility.image}
                      alt={facility.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <h3 className="text-base font-bold text-[#092B4C]">{facility.name}</h3>
                    <p className="text-sm text-[#333333] leading-relaxed">{facility.description}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Medical Team */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection variant="fade-up" className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Medical Directory
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Our Medical Team
            </h2>
            <p className="text-sm text-[#333333]">
              Dedicated physicians and specialists providing attentive consultations and continuous follow-up care in Tamale.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {publishedDoctors.map((doc, idx) => (
              <RevealSection key={doc.id} variant="fade-up" delayMs={idx * 90}>
                <div className="group h-full bg-white rounded-lg border border-slate-200 p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-all duration-300">
                  <div className="w-full sm:w-36 aspect-[3/4] rounded overflow-hidden bg-[#F4F7FA] shrink-0">
                    <SiteImage
                      src={doc.image}
                      alt={doc.fullName}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-[#159A9C]">{doc.specialty}</p>
                      <h3 className="text-lg font-bold text-[#092B4C]">{doc.fullName}</h3>
                      <p className="text-xs font-semibold text-slate-600">
                        {doc.title} · {doc.qualifications}
                      </p>
                      <p className="text-sm text-[#333333] leading-relaxed">{doc.shortBio}</p>
                      <p className="text-xs text-slate-500 pt-1">Clinic Hours: {doc.availability}</p>
                    </div>
                    <div>
                      <a
                        href={buildDoctorWhatsAppUrl(doc.fullName, doc.specialty)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold uppercase tracking-wide px-4 py-2 rounded transition-colors active:scale-[0.98]"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>ENQUIRE VIA WHATSAPP</span>
                      </a>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Quality, Patient Safety & Insurance */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection variant="fade-up" className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Governance &amp; Coverage
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Quality, Patient Safety &amp; Insurance
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevealSection variant="fade-right">
              <div className="h-full p-6 rounded-lg border border-slate-200 bg-white space-y-4">
                <div className="flex items-center gap-2 text-[#092B4C]">
                  <Award className="w-5 h-5 text-[#C9A45C]" aria-hidden="true" />
                  <h3 className="text-lg font-bold">Quality, Registration &amp; Safety Standards</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-[#333333]">
                  {HOSPITAL_CONFIG.qualityAndAccreditation.licences.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {HOSPITAL_CONFIG.qualityAndAccreditation.affiliations.map((item, idx) => (
                    <li key={`aff-${idx}`} className="flex items-start gap-2">
                      <Building2 className="w-4 h-4 text-[#1261A0] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>

            <RevealSection variant="fade-left">
              <div className="h-full p-6 rounded-lg border border-slate-200 bg-[#F4F7FA] space-y-4">
                <h3 className="text-lg font-bold text-[#092B4C]">
                  NHIS &amp; Private Health Insurance
                </h3>
                <div className="space-y-2.5 text-sm text-[#333333]">
                  <p>
                    <strong className="text-[#092B4C]">NHIS Acceptance Status:</strong>{' '}
                    {HOSPITAL_CONFIG.insuranceInfo.nhisStatus}
                  </p>
                  <div>
                    <p className="font-semibold text-[#092B4C] mb-1">
                      Accepted Health Insurance Partners:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {HOSPITAL_CONFIG.insuranceInfo.privateProviders.map((prov, idx) => (
                        <li key={idx}>{prov}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-sm">{HOSPITAL_CONFIG.insuranceInfo.corporatePartnerships}</p>
                  <p className="text-xs font-semibold text-[#092B4C] pt-2 border-t border-slate-200">
                    {HOSPITAL_CONFIG.insuranceInfo.verificationNote}
                  </p>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Patient Voices on About Page */}
      <section className="py-14 bg-[#F4F7FA] border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <RevealSection variant="fade-up" className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Patient Trust
            </p>
            <h2 className="text-2xl font-bold text-[#092B4C]">
              Patient &amp; Family Testimonials
            </h2>
          </RevealSection>
          <TestimonialCarousel items={HOSPITAL_CONFIG.testimonials} />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-14 bg-[#1261A0] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">
              Connect with {HOSPITAL_CONFIG.brandDisplay}
            </h2>
            <p className="text-sm text-white/90">
              Speak directly with our team for appointment enquiries, corporate screening, or general assistance.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 bg-white text-[#092B4C] hover:bg-slate-100 font-bold text-xs sm:text-sm uppercase tracking-wide px-5 py-3 rounded transition-all duration-200 active:scale-[0.98] cursor-pointer"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>CONTACT US</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking('appointment')}
              className="inline-flex items-center gap-2 bg-[#092B4C] hover:bg-[#061e36] text-white font-bold text-xs sm:text-sm uppercase tracking-wide px-5 py-3 rounded transition-all duration-200 active:scale-[0.98] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>BOOK VIA WHATSAPP</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
