import React, { useEffect, useState } from 'react';
import { Header, type PageRoute } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BookingModal, type BookingTab } from './components/BookingModal';
import { DepartmentDetailModal } from './components/DepartmentDetailModal';
import { DEPARTMENTS } from './data/departments';
import { HOSPITAL_CONFIG } from './data/hospitalConfig';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = ['/', '/about', '/departments', '/gallery', '/contact'];

function resolveInitialRoute(): PageRoute {
  const path = window.location.pathname as PageRoute;
  return VALID_ROUTES.includes(path) ? path : '/';
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': `${HOSPITAL_CONFIG.brandDisplay} | Hospital in Tamale, Northern Region, Ghana`,
  '/about': `About Us | ${HOSPITAL_CONFIG.brandDisplay} — Tamale`,
  '/departments': `Departments & Medical Services | ${HOSPITAL_CONFIG.brandDisplay}`,
  '/gallery': `Hospital Gallery | ${HOSPITAL_CONFIG.brandDisplay} — Tamale`,
  '/contact': `Contact Us & Directions | ${HOSPITAL_CONFIG.brandDisplay} — Tamale`,
};

export function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(resolveInitialRoute);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTab, setBookingTab] = useState<BookingTab>('appointment');
  const [bookingDept, setBookingDept] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(resolveInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (route: PageRoute) => {
    if (route !== currentRoute) {
      window.history.pushState({}, '', route);
      setCurrentRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (defaultTab: BookingTab = 'appointment', defaultDept = '') => {
    setBookingTab(defaultTab);
    setBookingDept(defaultDept);
    setBookingOpen(true);
  };

  const selectedDepartment =
    selectedDeptId ? DEPARTMENTS.find((d) => d.id === selectedDeptId) ?? null : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333]">
      <Header
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        onSelectDepartment={(deptId) => setSelectedDeptId(deptId)}
        onOpenBooking={handleOpenBooking}
      />

      <main key={currentRoute} className="flex-1 anim-page-enter">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenBooking={handleOpenBooking}
            onSelectDepartment={(deptId) => setSelectedDeptId(deptId)}
          />
        )}
        {currentRoute === '/about' && (
          <AboutPage onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />
        )}
        {currentRoute === '/departments' && (
          <DepartmentsPage
            onSelectDepartment={(deptId) => setSelectedDeptId(deptId)}
            onOpenBooking={handleOpenBooking}
          />
        )}
        {currentRoute === '/gallery' && <GalleryPage />}
        {currentRoute === '/contact' && <ContactPage />}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectDepartment={(deptId) => setSelectedDeptId(deptId)}
      />

      <FloatingWhatsApp />

      <BookingModal
        isOpen={bookingOpen}
        initialTab={bookingTab}
        initialDepartment={bookingDept}
        onClose={() => setBookingOpen(false)}
      />

      <DepartmentDetailModal
        department={selectedDepartment}
        onClose={() => setSelectedDeptId(null)}
        onSelectDepartment={(deptId) => setSelectedDeptId(deptId)}
      />
    </div>
  );
}

export default App;
