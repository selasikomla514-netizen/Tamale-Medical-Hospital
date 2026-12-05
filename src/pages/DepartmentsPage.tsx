import React, { useMemo, useState } from 'react';
import { Search, MessageCircle, ArrowRight, Microscope, BriefcaseMedical, Home } from 'lucide-react';
import {
  DEPARTMENTS,
  DEPARTMENT_FILTER_CATEGORIES,
  QUICK_DIAGNOSTIC_TESTS,
  type DepartmentFilterCategory,
} from '../data/departments';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { buildDepartmentWhatsAppUrl, buildLabTestWhatsAppUrl } from '../data/whatsapp';
import { SiteImage } from '../components/SiteImage';
import { DepartmentIcon } from '../components/DepartmentIcon';
import { RevealSection } from '../components/RevealSection';
import type { BookingTab } from '../components/BookingModal';

interface DepartmentsPageProps {
  onSelectDepartment: (deptId: string) => void;
  onOpenBooking: (defaultTab?: BookingTab, defaultDept?: string) => void;
}

export const DepartmentsPage: React.FC<DepartmentsPageProps> = ({
  onSelectDepartment,
  onOpenBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<DepartmentFilterCategory>('All Services');

  const [quickTest, setQuickTest] = useState(QUICK_DIAGNOSTIC_TESTS[0]);
  const [quickName, setQuickName] = useState('');
  const [quickDate, setQuickDate] = useState('');
  const [quickError, setQuickError] = useState('');

  const publishedDepartments = useMemo(
    () => DEPARTMENTS.filter((dept) => dept.published),
    []
  );

  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedDepartments.filter((dept) => {
      const matchesCategory =
        selectedCategory === 'All Services' ||
        dept.filterCategories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      const inName = dept.name.toLowerCase().includes(q);
      const inDesc = dept.shortDescription.toLowerCase().includes(q);
      const inServices = dept.services.some(
        (s) => s.published && s.name.toLowerCase().includes(q)
      );
      return inName || inDesc || inServices;
    });
  }, [publishedDepartments, searchQuery, selectedCategory]);

  const handleQuickLabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim()) {
      setQuickError('Please enter the patient name before continuing to WhatsApp.');
      return;
    }
    setQuickError('');
    const url = buildLabTestWhatsAppUrl({
      patientName: quickName,
      selectedTest: quickTest,
      preferredDate: quickDate,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#092B4C] text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 anim-hero-heading">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C9A45C]">
            SavanaCare Medical Catalogue
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Departments &amp; Medical Services
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            Search clinical departments or specific diagnostic tests, review care pathways, and enquire directly through WhatsApp or telephone.
          </p>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search departments or medical services (e.g. Malaria, Maternity, Ultrasound, ECG)..."
                aria-label="Search medical departments and services"
                className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none transition-colors"
              />
            </div>

            <div className="text-xs font-semibold text-[#092B4C] tabular-nums">
              Showing {filteredDepartments.length} of {publishedDepartments.length} published departments
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter departments by category"
            className="flex flex-wrap gap-2"
          >
            {DEPARTMENT_FILTER_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1261A0] text-white shadow-xs'
                      : 'bg-white text-[#092B4C] border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Department Grid */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDepartments.length === 0 ? (
            <div className="p-10 rounded-lg border border-slate-200 bg-[#F4F7FA] text-center space-y-3">
              <h2 className="text-lg font-bold text-[#092B4C]">
                No matching departments or services found
              </h2>
              <p className="text-sm text-[#333333]">
                Try clearing your search term or selecting “All Services”, or message us on WhatsApp to ask about a specific service.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Services');
                  }}
                  className="px-4 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-[#092B4C] cursor-pointer"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBooking('appointment')}
                  className="px-4 py-2 rounded bg-[#1261A0] text-white text-xs font-bold cursor-pointer"
                >
                  Enquire via WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDepartments.map((dept, idx) => {
                const activeServices = dept.services.filter((s) => s.published);
                return (
                  <RevealSection key={dept.id} variant="fade-up" delayMs={(idx % 3) * 90}>
                    <article className="group h-full rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs hover:shadow-lg hover:-translate-y-1.5 hover:border-[#1261A0]/50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <div className="aspect-[16/9] bg-[#F4F7FA] overflow-hidden">
                        <SiteImage
                          src={dept.image}
                          alt={`${dept.name} at SavanaCare Medical Centre`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#159A9C] group-hover:text-[#1261A0] transition-colors">
                            <DepartmentIcon iconKey={dept.iconKey} className="w-4 h-4" />
                            <span>{dept.catalogueGroup}</span>
                          </div>
                          <h2 className="text-lg font-bold text-[#092B4C]">{dept.name}</h2>
                          <p className="text-sm text-[#333333] leading-relaxed">
                            {dept.shortDescription}
                          </p>

                          <div className="pt-2">
                            <p className="text-xs font-bold text-[#092B4C] mb-1.5">
                              Key Services:
                            </p>
                            <ul className="space-y-1 text-xs text-[#333333]">
                              {activeServices.slice(0, 5).map((service) => (
                                <li key={service.name} className="flex items-start gap-1.5">
                                  <span className="text-[#159A9C] font-bold" aria-hidden="true">
                                    ·
                                  </span>
                                  <span>{service.name}</span>
                                </li>
                              ))}
                              {activeServices.length > 5 && (
                                <li className="text-[#1261A0] font-semibold">
                                  + {activeServices.length - 5} more services inside details
                                </li>
                              )}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectDepartment(dept.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#092B4C] hover:text-[#1261A0] cursor-pointer"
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
                            className="inline-flex items-center gap-1.5 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold uppercase tracking-wide px-3.5 py-2 rounded transition-colors active:scale-[0.98]"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>ENQUIRE VIA WHATSAPP</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  </RevealSection>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Diagnostic & Laboratory Quick Enquiry Builder + Corporate & Home Visit Cards */}
      <section className="py-14 bg-[#F4F7FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <RevealSection variant="fade-right" className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                <Microscope className="w-4 h-4" aria-hidden="true" />
                <span>Diagnostic &amp; Laboratory Desk</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#092B4C]">
                Enquire About a Specific Lab Test or Scan
              </h2>
              <p className="text-sm text-[#333333]">
                Select a laboratory test or imaging scan to check availability, pricing, and preparation requirements directly on WhatsApp.
              </p>
            </div>

            <form onSubmit={handleQuickLabSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Select Test or Diagnostic Scan *
                </label>
                <select
                  value={quickTest}
                  onChange={(e) => setQuickTest(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded bg-white focus:border-[#1261A0] focus:outline-none"
                >
                  {QUICK_DIAGNOSTIC_TESTS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Patient Name *
                </label>
                <input
                  type="text"
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder="Enter patient name"
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#092B4C] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={quickDate}
                  onChange={(e) => setQuickDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded focus:border-[#1261A0] focus:outline-none"
                />
              </div>
              {quickError && (
                <p className="sm:col-span-2 text-xs font-semibold text-[#C0392B]">
                  {quickError}
                </p>
              )}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wide px-6 py-3 rounded transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>ENQUIRE TEST VIA WHATSAPP</span>
                </button>
              </div>
            </form>
          </RevealSection>

          <RevealSection variant="fade-left" className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-3 shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                <BriefcaseMedical className="w-4 h-4" aria-hidden="true" />
                <span>Organisations &amp; Employers</span>
              </div>
              <h3 className="text-lg font-bold text-[#092B4C]">
                Corporate Healthcare Enquiries
              </h3>
              <p className="text-sm text-[#333333] leading-relaxed">
                Arrange employee medical screenings, pre-employment assessments, or corporate wellness programmes in Tamale.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking('corporate')}
                className="inline-flex items-center gap-2 bg-[#092B4C] hover:bg-[#1261A0] text-white text-xs font-semibold uppercase tracking-wide px-4 py-2.5 rounded transition-colors active:scale-[0.98] cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>REQUEST CORPORATE ENQUIRY</span>
              </button>
            </div>

            {HOSPITAL_CONFIG.homeVisitServiceAvailable && (
              <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-3 shadow-xs">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#159A9C]">
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>Home Care Availability</span>
                </div>
                <h3 className="text-lg font-bold text-[#092B4C]">
                  Home Visit Enquiries
                </h3>
                <p className="text-sm text-[#333333] leading-relaxed">
                  Enquire whether home sample collection or home visit consultations are available in your Tamale neighbourhood.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenBooking('home-visit')}
                  className="inline-flex items-center gap-2 border border-[#1261A0] text-[#1261A0] hover:bg-[#1261A0] hover:text-white text-xs font-semibold uppercase tracking-wide px-4 py-2.5 rounded transition-colors active:scale-[0.98] cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ENQUIRE ABOUT HOME VISIT</span>
                </button>
              </div>
            )}
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
