import React from 'react';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  Stethoscope,
  Clock,
  MapPin,
  BriefcaseMedical,
  CheckCircle2,
  Building2,
  Layers,
  Microscope,
  HeartPulse,
  Quote,
} from 'lucide-react';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { DEPARTMENTS, QUICK_DIAGNOSTIC_TESTS } from '../data/departments';
import { DOCTORS } from '../data/doctors';
import { FAQS } from '../data/faqs';
import { buildDepartmentWhatsAppUrl, buildDoctorWhatsAppUrl } from '../data/whatsapp';
import { SiteImage } from '../components/SiteImage';
import { RevealSection } from '../components/RevealSection';
import { DepartmentIcon } from '../components/DepartmentIcon';
import { StatCounter } from '../components/StatCounter';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { FaqAccordion } from '../components/FaqAccordion';
import type { PageRoute } from '../components/Header';
import type { BookingTab } from '../components/BookingModal';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBooking: (defaultTab?: BookingTab, defaultDept?: string) => void;
  onSelectDepartment: (deptId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectDepartment,
}) => {
  const featuredDepartments = DEPARTMENTS.filter((d) => d.published && d.featuredOnHome);
  const visibleDoctors = DOCTORS.filter((d) => d.published).slice(0, 4);
  const homeFaqs = FAQS.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="anim-hero-heading space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                  {HOSPITAL_CONFIG.brandDisplay} · {HOSPITAL_CONFIG.location}
                </p>
                <h1
                  className="text-3xl sm:text-4xl lg:text-[3.1rem] font-bold text-[#092B4C] leading-[1.12] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {HOSPITAL_CONFIG.heroHeadline}
                </h1>
              </div>

              <p className="anim-hero-copy text-base sm:text-lg text-[#333333] leading-relaxed max-w-xl">
                {HOSPITAL_CONFIG.heroSupportingText}
              </p>

              <div className="anim-hero-ctas flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenBooking('appointment')}
                  className="group inline-flex items-center justify-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white font-semibold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded shadow-xs hover:shadow-md transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>BOOK APPOINTMENT</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/departments')}
                  className="group inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4F7FA] text-[#092B4C] border border-[#092B4C]/25 font-semibold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <span>EXPLORE SERVICES</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="anim-hero-ctas pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#333333]">
                <span className="font-semibold text-[#092B4C]">
                  {HOSPITAL_CONFIG.tagline}
                </span>
                <span aria-hidden="true" className="text-slate-300">|</span>
                <span>WhatsApp Desk: {HOSPITAL_CONFIG.phoneDisplay}</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col anim-hero-image-wrap">
              <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-[#F4F7FA] min-h-[290px] lg:h-full shadow-sm">
                <SiteImage
                  src="/src/assets/images/hero_hospital_care_1794559460495.jpg"
                  alt="Physician consulting warmly with a patient at SavanaCare Medical Centre in Tamale"
                  eager
                  className="w-full h-full object-cover anim-hero-kenburns"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact Strip */}
      <section aria-label="Emergency Information" className="bg-[#C0392B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold uppercase tracking-wider text-white/90">
              <span>24/7 Emergency &amp; Acute Care</span>
              <span aria-hidden="true">·</span>
              <span>Tamale, Northern Region, Ghana</span>
            </div>
            <p className="text-base sm:text-lg font-bold text-white">
              Need Immediate Telephone Assistance? Call {HOSPITAL_CONFIG.emergencyContactDisplay}
            </p>
            <p className="text-xs text-white/90">
              WhatsApp is not an emergency response channel. For urgent medical emergencies, please call directly or seek immediate care.
            </p>
          </div>

          <a
            href={`tel:${HOSPITAL_CONFIG.emergencyPhoneTel}`}
            className="inline-flex items-center justify-center gap-2 bg-white text-[#C0392B] hover:bg-slate-100 font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3 rounded shadow-xs transition-all duration-200 active:scale-[0.98] shrink-0 whitespace-nowrap"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>CALL EMERGENCY</span>
          </a>
        </div>
      </section>

      {/* Welcome to SavanaCare */}
      <section className="py-16 lg:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <RevealSection variant="fade-right" className="lg:col-span-5 flex flex-col">
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#F4F7FA] h-full min-h-[260px] shadow-xs">
                <SiteImage
                  src="/src/assets/images/hospital_exterior_building_1794559459720.jpg"
                  alt="SavanaCare Medical Centre campus exterior in Tamale, Ghana"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </RevealSection>

            <RevealSection variant="fade-left" className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                  {HOSPITAL_CONFIG.supportingTagline}
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-[#092B4C] leading-snug"
                  style={{ textWrap: 'balance' }}
                >
                  {HOSPITAL_CONFIG.welcomeHeading}
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#333333] leading-relaxed">
                {HOSPITAL_CONFIG.welcomeParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#092B4C]">
                  <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                  <span>Established 2018 in Tamale</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#092B4C]">
                  <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                  <span>Independently Owned Institution</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#092B4C]">
                  <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                  <span>Patient-Centred Clinical Approach</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#092B4C]">
                  <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                  <span>Direct WhatsApp Reception Support</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="group inline-flex items-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white font-semibold text-xs sm:text-sm uppercase tracking-wide px-6 py-3 rounded shadow-xs transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <span>ABOUT SAVANACARE</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Featured Departments */}
      <section className="py-16 lg:py-20 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealSection variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                Clinical Departments
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Comprehensive Healthcare Under One Roof
              </h2>
              <p className="text-sm sm:text-base text-[#333333]">
                Explore our medical departments and enquire directly through WhatsApp for clinic hours, preparation guidance, or consultation arrangements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/departments')}
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#1261A0] hover:text-[#092B4C] transition-colors cursor-pointer shrink-0"
            >
              <span>View Full Catalogue</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDepartments.map((dept, idx) => (
              <RevealSection key={dept.id} variant="fade-up" delayMs={idx * 90}>
                <article className="group h-full bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col shadow-xs hover:shadow-lg hover:-translate-y-1.5 hover:border-[#1261A0]/40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <div className="aspect-[16/10] bg-[#F4F7FA] overflow-hidden">
                    <SiteImage
                      src={dept.image}
                      alt={dept.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#159A9C] group-hover:text-[#1261A0] transition-colors">
                        <DepartmentIcon iconKey={dept.iconKey} className="w-4 h-4" />
                        <span>{dept.filterCategories[0]}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#092B4C] leading-snug">
                        {dept.name}
                      </h3>
                      <p className="text-sm text-[#333333] leading-relaxed">
                        {dept.shortDescription}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectDepartment(dept.id)}
                        className="text-xs font-bold uppercase tracking-wide text-[#092B4C] hover:text-[#1261A0] inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>LEARN MORE</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={buildDepartmentWhatsAppUrl(dept.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold uppercase tracking-wide px-3.5 py-2 rounded transition-colors active:scale-[0.98] whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>ENQUIRE VIA WHATSAPP</span>
                      </a>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SavanaCare */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealSection variant="fade-up" className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Quality Care, Compassionate Service
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Why Choose SavanaCare?
            </h2>
            <p className="text-sm sm:text-base text-[#333333]">
              A patient-first clinical model anchored in compassion, professional integrity, and accessible care pathways across Tamale.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOSPITAL_CONFIG.strengths.map((item, index) => {
              const icons = [
                HeartHandshake,
                Stethoscope,
                ShieldCheck,
                MessageCircle,
                MapPin,
                Clock,
              ];
              const Icon = icons[index % icons.length];
              return (
                <RevealSection key={item.title} variant="fade-up" delayMs={index * 80}>
                  <div className="h-full p-6 rounded-lg border border-slate-200 bg-white space-y-3 hover:border-[#159A9C]/60 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="w-10 h-10 rounded bg-[#F4F7FA] text-[#159A9C] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#092B4C]">{item.title}</h3>
                    <p className="text-sm text-[#333333] leading-relaxed">{item.description}</p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Healthcare Statistics */}
      <section className="py-14 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <RevealSection variant="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                Institution Overview
              </p>
              <h2 className="text-2xl font-bold text-[#092B4C]">
                SavanaCare At a Glance
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Serving Tamale and Northern Ghana since {HOSPITAL_CONFIG.establishedYear}.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOSPITAL_CONFIG.hospitalStats.map((stat, idx) => {
              const icons = [
                <Building2 key="b" className="w-5 h-5" aria-hidden="true" />,
                <Layers key="l" className="w-5 h-5" aria-hidden="true" />,
                <Clock key="c" className="w-5 h-5" aria-hidden="true" />,
                <HeartPulse key="h" className="w-5 h-5" aria-hidden="true" />,
              ];
              return (
                <StatCounter
                  key={stat.label}
                  target={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  detail={stat.detail}
                  icon={icons[idx % icons.length]}
                  delayMs={idx * 100}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Our Healthcare Professionals */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealSection variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                Medical Personnel
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Meet Our Healthcare Professionals
              </h2>
              <p className="text-sm sm:text-base text-[#333333]">
                Our medical officers and specialist consultants bring attentive, respectful clinical care to every patient visit in Tamale.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#1261A0] hover:text-[#092B4C] cursor-pointer shrink-0"
            >
              <span>About Our Team</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleDoctors.map((doc, idx) => (
              <RevealSection key={doc.id} variant="fade-up" delayMs={idx * 100}>
                <article className="group h-full rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="aspect-[3/4] bg-[#F4F7FA] overflow-hidden">
                    <SiteImage
                      src={doc.image}
                      alt={doc.fullName}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#159A9C]">{doc.specialty}</p>
                      <h3 className="text-base font-bold text-[#092B4C]">{doc.fullName}</h3>
                      <p className="text-xs text-slate-600">{doc.qualifications}</p>
                      <p className="text-xs text-[#333333] pt-1 leading-relaxed">
                        {doc.availability}
                      </p>
                    </div>

                    <a
                      href={buildDoctorWhatsAppUrl(doc.fullName, doc.specialty)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold uppercase tracking-wide px-3.5 py-2.5 rounded transition-colors active:scale-[0.98]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>ENQUIRE VIA WHATSAPP</span>
                    </a>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Diagnostics & Laboratory Services */}
      <section className="py-16 lg:py-20 bg-[#F4F7FA] border-y border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <RevealSection variant="fade-right" className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                <Microscope className="w-4 h-4" aria-hidden="true" />
                <span>Diagnostics &amp; Laboratory Care</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
                Advanced Diagnostics and Laboratory Services
              </h2>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                From routine malaria, full blood count, and metabolic panels to pregnancy, abdominal, and cardiac ultrasound enquiries, patients can check test availability and fasting instructions quickly via WhatsApp.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#092B4C] font-medium">
                {QUICK_DIAGNOSTIC_TESTS.slice(0, 6).map((test) => (
                  <div key={test} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                    <span>{test}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('lab')}
                  className="inline-flex items-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wide px-5 py-3 rounded transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>ENQUIRE LAB / SCAN TEST</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/departments')}
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 text-[#092B4C] text-xs sm:text-sm font-semibold uppercase tracking-wide px-5 py-3 rounded transition-colors cursor-pointer"
                >
                  <span>ALL DIAGNOSTICS</span>
                </button>
              </div>
            </RevealSection>

            <RevealSection variant="fade-left" className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full rounded-lg overflow-hidden border border-slate-200 bg-white shadow-xs">
                <SiteImage
                  src="/src/assets/images/regenerated_image_1795539845591.webp"
                  alt="SavanaCare clinical laboratory scientist conducting diagnostic sample testing"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* How to Access Our Services */}
      <section className="py-16 lg:py-20 bg-[#092B4C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealSection variant="fade-up" className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C9A45C]">
              Simple WhatsApp Coordination
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              How to Access Our Services
            </h2>
            <p className="text-sm sm:text-base text-white/80">
              Our reception desk coordinates appointment availability, consultation arrangements, and visit guidance directly through WhatsApp.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: 'STEP 01',
                title: 'Explore Our Services',
                body: 'Review our clinical departments, specialist clinics, laboratory tests, and diagnostic imaging services to choose the care you need.',
              },
              {
                step: 'STEP 02',
                title: 'Contact Us on WhatsApp',
                body: `Fill out a brief appointment or test enquiry form—your message opens inside WhatsApp (${HOSPITAL_CONFIG.phoneDisplay}) so you can review and send.`,
              },
              {
                step: 'STEP 03',
                title: 'Visit SavanaCare for Your Care',
                body: 'Our reception team confirms your appointment slot and preparation steps on WhatsApp prior to your visit in Tamale.',
              },
            ].map((item, idx) => (
              <RevealSection key={item.step} variant="fade-up" delayMs={idx * 110}>
                <div className="h-full p-6 rounded-lg bg-white/5 border border-white/15 space-y-3 hover:bg-white/10 transition-colors duration-300">
                  <span className="text-xs font-bold text-[#C9A45C] tabular-nums">{item.step}</span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{item.body}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Healthcare */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection variant="scale-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-lg border border-slate-200 bg-[#F4F7FA] p-6 sm:p-10">
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                  <BriefcaseMedical className="w-4 h-4" aria-hidden="true" />
                  <span>Corporate &amp; Occupational Health</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
                  Corporate Healthcare &amp; Staff Screening
                </h2>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  SavanaCare Medical Centre supports businesses, NGOs, educational institutions, and public organisations across Tamale and Northern Ghana with pre-employment screenings, executive wellness checks, and structured workplace health programmes.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenBooking('corporate')}
                    className="inline-flex items-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wide px-5 py-3 rounded transition-all duration-200 active:scale-[0.98] cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>CORPORATE WHATSAPP ENQUIRY</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] lg:h-full rounded overflow-hidden border border-slate-200 bg-white">
                  <SiteImage
                    src="/src/assets/images/corporate_health_screening_1795509669018.jpg"
                    alt="SavanaCare Medical Centre corporate health screening session"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Patient Testimonials Section (Featured Carousel + Patient Voices Grid) */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealSection variant="fade-up" className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Patient Stories &amp; Feedback
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              What Patients &amp; Families Say About SavanaCare
            </h2>
            <p className="text-sm sm:text-base text-[#333333]">
              Experiences shared by individuals, expectant mothers, and corporate partners across Tamale and Northern Ghana.
            </p>
          </RevealSection>

          <RevealSection variant="fade-up" delayMs={80}>
            <TestimonialCarousel items={HOSPITAL_CONFIG.testimonials} />
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {HOSPITAL_CONFIG.testimonials.map((t, idx) => (
              <RevealSection key={t.id} variant="fade-up" delayMs={idx * 70}>
                <article className="h-full p-5 rounded-lg border border-slate-200 bg-white flex flex-col justify-between space-y-4 hover:border-[#159A9C]/50 hover:shadow-sm transition-all duration-200">
                  <div className="space-y-3">
                    <Quote className="w-5 h-5 text-[#159A9C]/70" aria-hidden="true" />
                    <p className="text-sm text-[#333333] leading-relaxed">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-sm font-bold text-[#092B4C]">{t.patientName}</p>
                    <p className="text-xs text-slate-600">{t.context}</p>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 lg:py-20 bg-[#F4F7FA] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection variant="fade-up" className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
              Patient Guidance
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#092B4C]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#333333]">
              Clear answers about appointments, WhatsApp coordination, insurance verification, and hospital visits.
            </p>
          </RevealSection>

          <RevealSection variant="fade-up" delayMs={100}>
            <FaqAccordion items={homeFaqs} />
          </RevealSection>

          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="text-sm font-bold text-[#1261A0] hover:text-[#092B4C] transition-colors cursor-pointer"
            >
              Need more help? Contact SavanaCare reception &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Final Appointment CTA */}
      <section className="py-16 bg-[#1261A0] text-white">
        <RevealSection variant="fade-up" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Your Health Deserves Professional Care
          </h2>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto">
            Contact SavanaCare Medical Centre on WhatsApp or call our reception desk to arrange an appointment or enquire about our services in Tamale.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenBooking('appointment')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#092B4C] hover:bg-slate-100 font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded shadow-xs transition-all duration-200 active:scale-[0.98] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
              <span>BOOK APPOINTMENT VIA WHATSAPP</span>
            </button>

            <a
              href={`tel:${HOSPITAL_CONFIG.phoneTel}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#092B4C] hover:bg-[#061e36] text-white font-bold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 rounded shadow-xs transition-all duration-200 active:scale-[0.98]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>CALL {HOSPITAL_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </RevealSection>
      </section>
    </div>
  );
};
