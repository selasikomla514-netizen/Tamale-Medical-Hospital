import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export interface TestimonialItem {
  id: string;
  quote: string;
  patientName: string;
  context: string;
}

interface TestimonialCarouselProps {
  items: TestimonialItem[];
}

export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (items.length === 0) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) goNext();
    if (diff < -45) goPrev();
    touchStartX.current = null;
  };

  return (
    <div
      className="relative"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Patient Testimonials"
    >
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#F4F7FA]">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {items.map((item) => (
            <div key={item.id} className="w-full shrink-0 p-6 sm:p-10">
              <div className="max-w-3xl mx-auto space-y-5">
                <Quote className="w-8 h-8 text-[#159A9C]/60" aria-hidden="true" />
                <blockquote className="text-base sm:text-lg text-[#092B4C] leading-relaxed font-medium">
                  “{item.quote}”
                </blockquote>
                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-bold text-[#092B4C] text-sm">{item.patientName}</p>
                    <p className="text-slate-600">{item.context}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls & Pagination */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-7 bg-[#1261A0]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded border border-slate-300 bg-white hover:bg-[#092B4C] hover:text-white hover:border-[#092B4C] text-[#092B4C] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded border border-slate-300 bg-white hover:bg-[#092B4C] hover:text-white hover:border-[#092B4C] text-[#092B4C] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
