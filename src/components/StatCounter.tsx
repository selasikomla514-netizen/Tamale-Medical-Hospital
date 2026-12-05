import React, { useEffect, useRef, useState } from 'react';

interface StatCounterProps {
  target: number;
  suffix?: string;
  label: string;
  detail: string;
  icon: React.ReactNode;
  delayMs?: number;
}

export const StatCounter: React.FC<StatCounterProps> = ({
  target,
  suffix = '',
  label,
  detail,
  icon,
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(target);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            observer.disconnect();

            const duration = 1100;
            const startTime = performance.now() + delayMs;

            const step = (now: number) => {
              if (now < startTime) {
                requestAnimationFrame(step);
                return;
              }
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplayValue(Math.round(eased * target));
              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                setDisplayValue(target);
              }
            };

            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, delayMs, hasAnimated]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`p-6 rounded-lg bg-white border border-slate-200 shadow-xs transition-all duration-700 ${
        hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="w-10 h-10 rounded bg-[#F4F7FA] text-[#159A9C] flex items-center justify-center">
          {icon}
        </span>
      </div>
      <p
        className="text-3xl sm:text-4xl font-bold text-[#092B4C] tabular-nums tracking-tight"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {displayValue}
        {suffix}
      </p>
      <p className="text-sm font-bold text-[#092B4C] mt-1">{label}</p>
      <p className="text-xs text-slate-600 mt-0.5">{detail}</p>
    </div>
  );
};
