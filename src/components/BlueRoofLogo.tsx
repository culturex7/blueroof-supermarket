import React from 'react';

interface BlueRoofLogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: 'header' | 'full';
}

export const BlueRoofMark: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 64 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* BR + Shopping Cart inspired directly by BlueRoof store signboard */}
    <path
      d="M5 10H18.5C22.4 10 25 12.2 25 15.6C25 18.2 23.4 20.1 20.8 20.9C23.9 21.7 25.8 24 25.8 27.1C25.8 31.1 22.7 33.5 18 33.5H5V10ZM10.8 19H17.2C18.9 19 19.9 18.1 19.9 16.7C19.9 15.3 18.9 14.5 17.2 14.5H10.8V19ZM10.8 29H17.6C19.5 29 20.6 28.1 20.6 26.4C20.6 24.8 19.5 23.8 17.6 23.8H10.8V29Z"
      fill="currentColor"
    />
    <path
      d="M27.5 10H38.5C43.2 10 46.2 12.7 46.2 17.1C46.2 20.5 44.3 23 41.1 24L46.8 33.5H40.3L35.4 24.7H33.2V33.5H27.5V10ZM33.2 20.3H37.8C39.7 20.3 40.9 19.2 40.9 17.4C40.9 15.6 39.7 14.6 37.8 14.6H33.2V20.3Z"
      fill="currentColor"
    />
    {/* Intertwined shopping cart on right */}
    <path
      d="M44 13.5H47.6L50.4 25.5H59.5L62 17H49.4"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M51 21.2H60.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M54.5 17V25.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="51.6" cy="30.5" r="2.2" fill="currentColor" />
    <circle cx="58.2" cy="30.5" r="2.2" fill="currentColor" />
    {/* Roof ridge underline */}
    <path
      d="M4 42L32 36L60 42"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BlueRoofLogo: React.FC<BlueRoofLogoProps> = ({
  className = '',
  showTagline = false,
  variant = 'full',
}) => {
  if (variant === 'header') {
    return (
      <span className={`inline-flex items-center gap-2.5 text-blue-700 whitespace-nowrap shrink-0 ${className}`}>
        <BlueRoofMark className="h-7 w-8 shrink-0" />
        <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
          Blue<span className="text-blue-700">Roof</span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <div className="inline-flex items-center gap-3 text-blue-700">
        <BlueRoofMark className="h-10 w-12 shrink-0" />
        <span className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
          Blue<span className="text-blue-700">Roof</span>
        </span>
      </div>
      {showTagline && (
        <span className="mt-1 text-xs font-medium tracking-wide text-slate-600">
          We&apos;re Here To Feed The Nation
        </span>
      )}
    </div>
  );
};
