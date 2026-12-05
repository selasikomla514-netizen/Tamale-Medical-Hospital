import React from 'react';
import { buildGeneralWhatsAppUrl } from '../data/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40 group anim-floating-enter">
      <div className="hidden sm:block pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute bottom-full right-0 mb-2 bg-[#092B4C] text-white text-xs font-semibold px-3 py-1.5 rounded shadow-md whitespace-nowrap">
        Book or Enquire on WhatsApp
      </div>
      <a
        href={buildGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SavanaCare Medical Centre on WhatsApp"
        className="inline-flex items-center gap-2.5 bg-[#159A9C] hover:bg-[#092B4C] text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl border border-white/25 transition-all duration-200 hover:scale-[1.04] active:scale-[0.97]"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.12c-.24.67-1.38 1.29-1.91 1.37-.49.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.36z" />
        </svg>
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </a>
    </div>
  );
};
