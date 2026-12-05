import React, { useEffect } from 'react';
import { X, Phone, MessageCircle, Clock, Check, ArrowRight } from 'lucide-react';
import { DEPARTMENTS, type Department } from '../data/departments';
import { DOCTORS } from '../data/doctors';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { buildDepartmentWhatsAppUrl, buildDoctorWhatsAppUrl } from '../data/whatsapp';
import { SiteImage } from './SiteImage';
import { DepartmentIcon } from './DepartmentIcon';

interface DepartmentDetailModalProps {
  department: Department | null;
  onClose: () => void;
  onSelectDepartment: (deptId: string) => void;
}

export const DepartmentDetailModal: React.FC<DepartmentDetailModalProps> = ({
  department,
  onClose,
  onSelectDepartment,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && department) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [department, onClose]);

  if (!department) return null;

  const publishedServices = department.services.filter((s) => s.published);
  const relatedDepts = DEPARTMENTS.filter(
    (d) => d.published && department.relatedDepartmentIds.includes(d.id)
  );
  const deptDoctors = DOCTORS.filter(
    (doc) => doc.published && department.doctorIds.includes(doc.id)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dept-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#092B4C]/65 backdrop-blur-xs overflow-y-auto"
    >
      <div className="bg-white rounded-lg shadow-2xl border border-slate-200 w-full max-w-4xl my-8 overflow-hidden">
        {/* Top Bar */}
        <div className="bg-[#092B4C] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded bg-[#159A9C]/25 text-[#159A9C] flex items-center justify-center shrink-0">
              <DepartmentIcon iconKey={department.iconKey} className="w-5 h-5 text-white" />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#C9A45C] font-semibold">
                {department.catalogueGroup}
              </p>
              <h2 id="dept-detail-title" className="text-lg sm:text-xl font-bold text-white">
                {department.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close department details"
            className="p-2 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="max-h-[78vh] overflow-y-auto p-6 space-y-6">
          {/* Intro + Visual */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
            <div className="md:col-span-3 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[#092B4C] uppercase tracking-wider mb-1.5">
                  Department Overview
                </h3>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {department.introduction}
                </p>
              </div>

              <div className="p-4 rounded bg-[#F4F7FA] border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold text-[#092B4C] uppercase tracking-wider">
                  Who This Service Is Intended For
                </h4>
                <p className="text-sm text-[#333333] leading-relaxed">{department.intendedFor}</p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-[#092B4C] uppercase tracking-wider">
                  What Patients Can Generally Expect During a Visit
                </h4>
                <p className="text-sm text-[#333333] leading-relaxed">{department.whatToExpect}</p>
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <div className="aspect-[4/3] rounded overflow-hidden border border-slate-200 bg-[#F4F7FA]">
                <SiteImage
                  src={department.image}
                  alt={department.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 rounded border border-slate-200 space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-[#092B4C]">
                  <Clock className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Operating Days &amp; Hours</p>
                    <p className="text-[#333333] mt-0.5">{department.operatingHours}</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <p className="font-bold text-[#092B4C]">Consultation &amp; Service Fees</p>
                  <p className="text-[#333333] mt-0.5">{department.consultationFee}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services Offered */}
          <div className="pt-4 border-t border-slate-200">
            <h3 className="text-sm font-bold text-[#092B4C] uppercase tracking-wider mb-3">
              Services Available
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {publishedServices.map((service) => (
                <div
                  key={service.name}
                  className="flex items-start gap-2 p-2.5 rounded bg-[#F4F7FA] text-xs sm:text-sm text-[#092B4C]"
                >
                  <Check className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{service.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Available Doctors & Specialists */}
          {deptDoctors.length > 0 && (
            <div className="pt-4 border-t border-slate-200">
              <h3 className="text-sm font-bold text-[#092B4C] uppercase tracking-wider mb-3">
                Doctors &amp; Specialists
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {deptDoctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3.5 p-3 rounded border border-slate-200 bg-white"
                  >
                    <div className="w-14 h-14 rounded overflow-hidden shrink-0 bg-[#F4F7FA]">
                      <SiteImage
                        src={doc.image}
                        alt={doc.fullName}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#092B4C] truncate">{doc.fullName}</p>
                      <p className="text-xs text-[#159A9C] font-semibold truncate">{doc.specialty}</p>
                      <p className="text-[11px] text-slate-500 truncate">{doc.qualifications}</p>
                    </div>
                    <a
                      href={buildDoctorWhatsAppUrl(doc.fullName, doc.specialty)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1261A0] hover:underline whitespace-nowrap shrink-0"
                    >
                      Enquire
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Departments */}
          {relatedDepts.length > 0 && (
            <div className="pt-4 border-t border-slate-200">
              <h3 className="text-sm font-bold text-[#092B4C] uppercase tracking-wider mb-2.5">
                Related Departments
              </h3>
              <div className="flex flex-wrap gap-2">
                {relatedDepts.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectDepartment(rel.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 bg-[#F4F7FA] hover:bg-[#1261A0] hover:text-white text-xs font-semibold text-[#092B4C] transition-colors cursor-pointer"
                  >
                    <span>{rel.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions Footer */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <a
              href={`tel:${HOSPITAL_CONFIG.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-[#092B4C] text-[#092B4C] hover:bg-[#F4F7FA] text-xs sm:text-sm font-bold transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>CALL THE HOSPITAL ({HOSPITAL_CONFIG.phoneDisplay})</span>
            </a>

            <a
              href={buildDepartmentWhatsAppUrl(department.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>BOOK APPOINTMENT VIA WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
