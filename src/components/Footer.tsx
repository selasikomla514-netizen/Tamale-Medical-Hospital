import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { DEPARTMENTS } from '../data/departments';
import { buildGeneralWhatsAppUrl } from '../data/whatsapp';
import { RevealSection } from './RevealSection';
import type { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectDepartment?: (deptId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectDepartment }) => {
  const featuredDepts = DEPARTMENTS.filter((d) => d.published).slice(0, 6);
  const currentYear = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#092B4C] text-white pt-14 pb-8 border-t border-white/10">
      <RevealSection variant="fade-up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Identity & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded bg-[#1261A0] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                  <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
                </svg>
              </span>
              <span
                className="font-bold text-base text-white tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {HOSPITAL_CONFIG.brandDisplay}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#C9A45C]">
              {HOSPITAL_CONFIG.tagline}
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              {HOSPITAL_CONFIG.heroSupportingText}
            </p>
            <div className="pt-1 flex flex-wrap gap-2 text-xs">
              <a
                href={HOSPITAL_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded border border-white/20 text-white/90 hover:bg-white/10 transition-colors"
              >
                Facebook
              </a>
              <a
                href={HOSPITAL_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded border border-white/20 text-white/90 hover:bg-white/10 transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-[#C9A45C] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-[#C9A45C] transition-colors">
                  About Our Hospital
                </a>
              </li>
              <li>
                <a href="/departments" onClick={(e) => handleLink(e, '/departments')} className="hover:text-[#C9A45C] transition-colors">
                  Departments &amp; Services
                </a>
              </li>
              <li>
                <a href="/gallery" onClick={(e) => handleLink(e, '/gallery')} className="hover:text-[#C9A45C] transition-colors">
                  Hospital Gallery
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-[#C9A45C] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Departments & Services */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Clinical Departments
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {featuredDepts.map((dept) => (
                <li key={dept.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectDepartment) {
                        onSelectDepartment(dept.id);
                      } else {
                        onNavigate('/departments');
                      }
                    }}
                    className="text-left hover:text-[#C9A45C] transition-colors cursor-pointer"
                  >
                    {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact, Hours & Emergency */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact &amp; Hours
            </h3>
            <div className="flex items-start gap-2.5 text-white/85">
              <MapPin className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{HOSPITAL_CONFIG.physicalAddress}</span>
            </div>
            <div className="flex items-center gap-2.5 text-white/85">
              <Phone className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
              <a href={`tel:${HOSPITAL_CONFIG.phoneTel}`} className="hover:text-[#C9A45C] tabular-nums">
                {HOSPITAL_CONFIG.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-white/85">
              <MessageCircle className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C9A45C]"
              >
                WhatsApp Desk: {HOSPITAL_CONFIG.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-white/85">
              <Mail className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
              <a href={`mailto:${HOSPITAL_CONFIG.email}`} className="hover:text-[#C9A45C]">
                {HOSPITAL_CONFIG.email}
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-white/85">
              <Clock className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{HOSPITAL_CONFIG.workingHours}</span>
            </div>

            <div className="pt-2">
              <a
                href={`tel:${HOSPITAL_CONFIG.emergencyPhoneTel}`}
                className="inline-flex items-center gap-2 bg-[#C0392B] hover:bg-[#a83024] text-white text-xs font-bold px-3.5 py-2 rounded transition-colors active:scale-95"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Emergency: {HOSPITAL_CONFIG.emergencyContactDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer & Privacy Notice */}
        <div className="pt-8 space-y-4 text-xs text-white/75 leading-relaxed">
          <div className="p-4 rounded bg-white/5 border border-white/10 space-y-2">
            <p className="font-semibold text-white/95">
              Medical Disclaimer &amp; Patient Privacy
            </p>
            <p>{HOSPITAL_CONFIG.medicalDisclaimer}</p>
            <p>{HOSPITAL_CONFIG.whatsappPrivacyNote}</p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 text-white/70">
            <p>
              &copy; {currentYear} {HOSPITAL_CONFIG.brandDisplay}. All rights reserved. ·{' '}
              {HOSPITAL_CONFIG.location}
            </p>
            <p>Appointments &amp; Enquiries coordinated via WhatsApp ({HOSPITAL_CONFIG.phoneDisplay})</p>
          </div>
        </div>
      </RevealSection>
    </footer>
  );
};
