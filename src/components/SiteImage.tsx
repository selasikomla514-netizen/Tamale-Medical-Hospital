import React, { useEffect, useState } from 'react';
import { Hospital } from 'lucide-react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackLabel?: string;
}

export const SiteImage: React.FC<SiteImageProps> = ({
  src,
  alt,
  className = '',
  eager = false,
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F4F7FA] text-[#092B4C] p-6 text-center ${className}`}
      >
        <Hospital className="w-10 h-10 text-[#1261A0] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#092B4C]/80 max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
