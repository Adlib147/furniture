import { useState } from 'react';
import { Armchair } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  scaleClass?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  scaleClass = 'scale-100',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E6DFD3] to-[#DACDBE] text-[#5C4033] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Armchair className="w-8 h-8 opacity-65 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium opacity-80 line-clamp-2 max-w-[16ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${objectPosition} ${scaleClass} ${className}`}
    />
  );
}
