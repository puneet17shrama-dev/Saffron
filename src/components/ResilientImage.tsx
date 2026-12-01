import {useState} from 'react';
import {CakeSlice} from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  illustrationType?: 'atelier-box' | 'dessert-tower';
  title?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  illustrationType,
  title,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (illustrationType === 'atelier-box') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-zinc-100 border-b border-zinc-200 p-8 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 240 160"
          className="w-48 h-32 text-zinc-800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="36" y="42" width="168" height="92" rx="4" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <rect x="48" y="54" width="144" height="68" rx="2" fill="#F4F4F5" stroke="#E4E4E7" strokeWidth="1" />
          {/* Grid of artisanal pieces */}
          <rect x="58" y="64" width="22" height="20" rx="2" fill="#EAB308" fillOpacity="0.28" stroke="#CA8A04" strokeWidth="1" />
          <rect x="86" y="64" width="22" height="20" rx="2" fill="#EAB308" fillOpacity="0.28" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="127" cy="74" r="10" fill="#3F3F46" />
          <circle cx="155" cy="74" r="10" fill="#3F3F46" />
          <rect x="58" y="92" width="22" height="20" rx="2" fill="#7A1C3A" fillOpacity="0.18" stroke="#7A1C3A" strokeWidth="1" />
          <rect x="86" y="92" width="22" height="20" rx="2" fill="#7A1C3A" fillOpacity="0.18" stroke="#7A1C3A" strokeWidth="1" />
          <rect x="116" y="92" width="22" height="20" rx="2" fill="#15803D" fillOpacity="0.18" stroke="#15803D" strokeWidth="1" />
          <rect x="144" y="92" width="22" height="20" rx="2" fill="#15803D" fillOpacity="0.18" stroke="#15803D" strokeWidth="1" />
          {/* Ribbon accent */}
          <path d="M120 42V134" stroke="#7A1C3A" strokeWidth="2.5" strokeDasharray="3 3" />
          <path d="M120 42C112 28 96 28 100 38C104 44 120 42 120 42Z" stroke="#7A1C3A" strokeWidth="1.5" fill="#7A1C3A" fillOpacity="0.12" />
          <path d="M120 42C128 28 144 28 140 38C136 44 120 42 120 42Z" stroke="#7A1C3A" strokeWidth="1.5" fill="#7A1C3A" fillOpacity="0.12" />
        </svg>
        <span className="mt-3 text-xs font-medium tracking-wide text-zinc-500">
          24-Piece Linen Presentation Box
        </span>
      </div>
    );
  }

  if (illustrationType === 'dessert-tower') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-zinc-100 border-b border-zinc-200 p-8 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 240 160"
          className="w-48 h-32 text-zinc-800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Stand stem & base */}
          <path d="M120 34V136" stroke="#A1A1AA" strokeWidth="2" />
          <ellipse cx="120" cy="138" rx="34" ry="6" fill="#E4E4E7" stroke="#A1A1AA" strokeWidth="1.5" />
          {/* Bottom tier */}
          <rect x="44" y="108" width="152" height="8" rx="4" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <circle cx="66" cy="100" r="7" fill="#3F3F46" />
          <circle cx="88" cy="100" r="7" fill="#3F3F46" />
          <rect x="142" y="94" width="14" height="13" rx="2" fill="#EAB308" fillOpacity="0.35" stroke="#CA8A04" strokeWidth="1" />
          <rect x="164" y="94" width="14" height="13" rx="2" fill="#EAB308" fillOpacity="0.35" stroke="#CA8A04" strokeWidth="1" />
          {/* Middle tier */}
          <rect x="64" y="74" width="112" height="7" rx="3.5" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <path d="M78 73C78 65 92 65 92 73H78Z" fill="#7A1C3A" fillOpacity="0.2" stroke="#7A1C3A" strokeWidth="1" />
          <path d="M98 73C98 65 112 65 112 73H98Z" fill="#15803D" fillOpacity="0.22" stroke="#15803D" strokeWidth="1" />
          <path d="M128 73C128 65 142 65 142 73H128Z" fill="#15803D" fillOpacity="0.22" stroke="#15803D" strokeWidth="1" />
          <path d="M148 73C148 65 162 65 162 73H148Z" fill="#7A1C3A" fillOpacity="0.2" stroke="#7A1C3A" strokeWidth="1" />
          {/* Top tier */}
          <rect x="86" y="42" width="68" height="6" rx="3" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <circle cx="106" cy="35" r="5.5" fill="#7A1C3A" fillOpacity="0.85" />
          <circle cx="134" cy="35" r="5.5" fill="#7A1C3A" fillOpacity="0.85" />
          <circle cx="120" cy="28" r="3" fill="#CA8A04" />
        </svg>
        <span className="mt-3 text-xs font-medium tracking-wide text-zinc-500">
          44-Piece Three-Tier Event Display
        </span>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200/70 text-zinc-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CakeSlice className="w-8 h-8 mb-2 text-zinc-400" strokeWidth={1.5} />
        <span className="text-sm font-medium text-zinc-700">{title || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
