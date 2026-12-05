import React, { useEffect, useRef, useState } from 'react';
import { Phone, Mail, Clock, Menu, X, CalendarCheck, ChevronDown, ArrowRight } from 'lucide-react';
import { HOSPITAL_CONFIG } from '../data/hospitalConfig';
import { DEPARTMENTS } from '../data/departments';

export type PageRoute = '/' | '/about' | '/departments' | '/gallery' | '/contact';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onSelectDepartment: (deptId: string) => void;
  onOpenBooking: (defaultTab?: 'appointment' | 'lab' | 'corporate' | 'home-visit', defaultDept?: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; hasDropdown?: boolean }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Departments & Services', route: '/departments', hasDropdown: true },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Contact Us', route: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onSelectDepartment,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [navHeight, setNavHeight] = useState(74);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const topBarRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const wasStickyRef = useRef(false);

  const quickDropdownDepts = DEPARTMENTS.filter((d) => d.published).slice(0, 6);

  useEffect(() => {
    const topBarEl = topBarRef.current;
    const headerEl = headerRef.current;
    if (!topBarEl || !headerEl) return;

    const updateNavHeight = () => {
      if (!wasStickyRef.current && headerEl.offsetHeight > 0) {
        setNavHeight(headerEl.offsetHeight);
      }
    };
    updateNavHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateNavHeight();
    });
    resizeObserver.observe(headerEl);

    let restoreTimer: number | null = null;

    const applyStickyState = (nextSticky: boolean) => {
      if (nextSticky === wasStickyRef.current) return;
      if (restoreTimer) {
        window.clearTimeout(restoreTimer);
        restoreTimer = null;
      }

      if (nextSticky) {
        if (headerEl.offsetHeight > 0) {
          setNavHeight(headerEl.offsetHeight);
        }
        wasStickyRef.current = true;
        setIsRestoring(false);
        setIsSticky(true);
      } else {
        wasStickyRef.current = false;
        setIsSticky(false);
        setIsRestoring(true);
        restoreTimer = window.setTimeout(() => {
          setIsRestoring(false);
        }, 380);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!entry.isIntersecting && entry.boundingClientRect.bottom <= 0) {
          applyStickyState(true);
        } else if (entry.isIntersecting && entry.intersectionRatio >= 0.85) {
          applyStickyState(false);
        }
      },
      {
        threshold: [0, 0.85],
      }
    );

    observer.observe(topBarEl);

    const rect = topBarEl.getBoundingClientRect();
    if (rect.bottom <= 0) {
      applyStickyState(true);
    }

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      if (restoreTimer) window.clearTimeout(restoreTimer);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    onNavigate(route);
  };

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 140);
  };

  return (
    <>
      {/* Top Information Bar */}
      <div
        ref={topBarRef}
        className="bg-[#092B4C] text-white text-xs border-b border-white/10 anim-header-enter"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${HOSPITAL_CONFIG.phoneTel}`}
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-[#C9A45C] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#159A9C]" aria-hidden="true" />
              <span className="tabular-nums">{HOSPITAL_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${HOSPITAL_CONFIG.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-white/85 hover:text-[#C9A45C] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#159A9C]" aria-hidden="true" />
              <span>{HOSPITAL_CONFIG.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/85 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#159A9C]" aria-hidden="true" />
              <span>{HOSPITAL_CONFIG.workingHours}</span>
            </span>
          </div>

          <a
            href={`tel:${HOSPITAL_CONFIG.emergencyPhoneTel}`}
            className="inline-flex items-center gap-1.5 bg-[#C0392B] hover:bg-[#a83024] text-white font-semibold px-3 py-1 rounded text-xs transition-colors active:scale-95 whitespace-nowrap shrink-0"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>Emergency: {HOSPITAL_CONFIG.emergencyContactDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation — Layout-Preserving Slot + Smart Fixed Sticky Bar */}
      <div
        className="relative w-full"
        style={{ height: isSticky ? `${navHeight}px` : undefined }}
      >
        <header
          ref={headerRef}
          className={`site-navbar border-b border-slate-200 ${
            isSticky ? 'is-sticky' : isRestoring ? 'is-restoring' : ''
          }`}
        >
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8 transition-[height] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSticky ? 'h-16' : 'h-[74px]'
            }`}
          >
            {/* Zone 1: SavanaCare Medical Centre Logo */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/');
              }}
              className={`inline-flex items-center gap-2.5 text-[#092B4C] font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 origin-left transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isSticky ? 'scale-95' : 'scale-100'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
            <span
              className="w-9 h-9 rounded bg-[#1261A0] flex items-center justify-center shrink-0 shadow-xs"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
              </svg>
            </span>
            <span>{HOSPITAL_CONFIG.brandDisplay}</span>
          </a>

          {/* Zone 2: Desktop Navigation with Smooth Dropdown */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#333333]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.route}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.route)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                        isActive
                          ? 'text-[#1261A0] border-[#1261A0] font-semibold'
                          : 'border-transparent hover:text-[#1261A0]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180 text-[#1261A0]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Hover Dropdown Panel with Invisible Top Bridge to Prevent Flicker */}
                    <div
                      className={`absolute left-0 top-full pt-2 w-72 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        dropdownOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}
                    >
                      <div className="bg-white rounded-lg border border-slate-200 shadow-xl py-2 overflow-hidden">
                        {quickDropdownDepts.map((dept) => (
                          <button
                            key={dept.id}
                            type="button"
                            onClick={() => {
                              setDropdownOpen(false);
                              onSelectDepartment(dept.id);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#092B4C] hover:bg-[#F4F7FA] hover:text-[#1261A0] transition-colors cursor-pointer block"
                          >
                            {dept.name}
                          </button>
                        ))}
                        <div className="mt-1 pt-1 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => handleNavClick('/departments')}
                            className="w-full text-left px-4 py-2.5 text-xs font-bold text-[#1261A0] hover:bg-[#F4F7FA] inline-flex items-center justify-between cursor-pointer"
                          >
                            <span>View Full Service Catalogue</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#1261A0] border-[#1261A0] font-semibold'
                      : 'border-transparent hover:text-[#1261A0] hover:border-[#1261A0]/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking('appointment')}
              className="hidden sm:inline-flex items-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-semibold uppercase tracking-wide px-4 py-2.5 rounded shadow-xs hover:shadow-md transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>BOOK APPOINTMENT</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-slate-200 text-[#092B4C] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
            >
              <span className="transition-transform duration-200">
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
          </div>
        </header>
      </div>

      {/* Mobile Slide-In Drawer & Backdrop Overlay */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-[#092B4C]/60 backdrop-blur-[2px]"
        />

        {/* Slide-in Panel from Right */}
        <aside
          aria-label="Mobile Navigation Drawer"
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <span
                className="font-bold text-base text-[#092B4C]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {HOSPITAL_CONFIG.shortMark}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close mobile menu"
                className="p-2 rounded text-[#092B4C] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col space-y-1.5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.route);
                    }}
                    style={{
                      transitionDelay: mobileMenuOpen ? `${idx * 45}ms` : '0ms',
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3.5 py-3 rounded text-sm font-semibold transition-all duration-300 ${
                      mobileMenuOpen
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 translate-x-4'
                    } ${
                      isActive
                        ? 'bg-[#F4F7FA] text-[#1261A0]'
                        : 'text-[#092B4C] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking('appointment');
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1261A0] hover:bg-[#092B4C] text-white text-xs font-bold uppercase tracking-wide px-4 py-3.5 rounded transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>BOOK APPOINTMENT</span>
            </button>
            <a
              href={`tel:${HOSPITAL_CONFIG.emergencyPhoneTel}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C0392B] hover:bg-[#a83024] text-white text-xs font-bold uppercase tracking-wide px-4 py-3.5 rounded transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>CALL EMERGENCY</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};
