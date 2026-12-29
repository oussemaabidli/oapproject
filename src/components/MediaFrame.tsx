import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  aspectClassName?: string;
  eager?: boolean;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  aspectClassName = 'aspect-[16/9]',
  eager = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0E1014] ${aspectClassName} ${className}`}
    >
      {failed ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#11151C] via-[#0B0D12] to-[#0E1525]">
          <Layers className="w-7 h-7 text-[#60A5FA]" aria-hidden="true" />
          <span className="font-display text-lg font-medium text-[#F4F5F7]">
            {fallbackTitle}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}
