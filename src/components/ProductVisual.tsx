import React, { useState } from 'react';
import type { ProductVisualKind } from '../data/catalog';

interface ProductVisualProps {
  kind: ProductVisualKind;
  brand: string;
  accentColor: string;
  isBulkSelected?: boolean;
  imageUrl?: string;
  alt?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  kind,
  brand,
  accentColor,
  isBulkSelected = false,
  imageUrl,
  alt,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const shortBrand = brand.toUpperCase().slice(0, 10);

  if (imageUrl && !imageFailed) {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-white px-6 py-4 border-b border-slate-100">
        <img
          src={imageUrl}
          alt={alt ?? brand}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-36 w-full object-contain transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-slate-50 px-6 py-4 transition-colors group-hover:bg-slate-100/80">
      {/* Subtle architectural shelf shadow line */}
      <div className="absolute inset-x-8 bottom-4 h-px bg-slate-200/90" aria-hidden="true" />

      <svg
        viewBox="0 0 180 140"
        className="relative z-10 h-32 w-40 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {kind === 'cooking-oil' && (
          <g>
            {/* Main 2L oil bottle */}
            <rect x="64" y="24" width="52" height="92" rx="12" fill="#FACC15" fillOpacity="0.28" stroke="#CA8A04" strokeWidth="2.5" />
            <path d="M77 24V15C77 12.8 78.8 11 81 11H99C101.2 11 103 12.8 103 15V24" fill={accentColor} />
            <rect x="70" y="52" width="40" height="40" rx="4" fill="#FFFFFF" stroke={accentColor} strokeWidth="1.8" />
            <rect x="74" y="58" width="32" height="10" rx="2" fill={accentColor} />
            <text x="90" y="82" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="700" fontFamily="Outfit, sans-serif">
              {shortBrand}
            </text>
            <circle cx="90" cy="40" r="5" fill="#FDE047" />
            {isBulkSelected && (
              <g opacity="0.85">
                <rect x="36" y="42" width="24" height="74" rx="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.8" />
                <rect x="120" y="42" width="24" height="74" rx="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.8" />
              </g>
            )}
          </g>
        )}

        {(kind === 'sugar' || kind === 'roller-meal' || kind === 'rice') && (
          <g>
            {/* Woven or paper pantry sack */}
            <path
              d="M52 30C52 24.5 56.5 20 62 20H118C123.5 20 128 24.5 128 30V108C128 113.5 123.5 118 118 118H62C56.5 118 52 113.5 52 108V30Z"
              fill="#FFFFFF"
              stroke={accentColor}
              strokeWidth="2.5"
            />
            <path d="M52 38H128" stroke={accentColor} strokeWidth="2" strokeDasharray="4 3" />
            <rect x="62" y="48" width="56" height="44" rx="4" fill={accentColor} fillOpacity="0.12" />
            <rect x="62" y="48" width="56" height="14" rx="2" fill={accentColor} />
            <text x="90" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="Outfit, sans-serif">
              {shortBrand}
            </text>
            <text x="90" y="78" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="Outfit, sans-serif">
              {kind === 'sugar' ? 'SUGAR' : kind === 'rice' ? 'RICE' : 'MEAL'}
            </text>
            {isBulkSelected && (
              <rect x="44" y="102" width="92" height="18" rx="4" fill={accentColor} fillOpacity="0.18" stroke={accentColor} strokeWidth="1.5" />
            )}
          </g>
        )}

        {(kind === 'cereal-box' || kind === 'tea-box' || kind === 'biscuits' || kind === 'chips') && (
          <g>
            <rect x="48" y="22" width="84" height="94" rx="6" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
            <rect x="48" y="22" width="84" height="24" rx="5" fill={accentColor} />
            <text x="90" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="Outfit, sans-serif">
              {shortBrand}
            </text>
            <circle cx="90" cy="76" r="22" fill={accentColor} fillOpacity="0.14" />
            <circle cx="90" cy="76" r="13" fill={accentColor} fillOpacity="0.28" />
            <path d="M74 104H106" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
            {isBulkSelected && (
              <rect x="122" y="34" width="16" height="82" rx="3" fill={accentColor} fillOpacity="0.2" stroke={accentColor} strokeWidth="1.5" />
            )}
          </g>
        )}

        {(kind === 'milk-powder' || kind === 'milk-sachet' || kind === 'juice-pack' || kind === 'maheu') && (
          <g>
            {/* Carton / Sachet pack */}
            <path d="M58 34L70 18H110L122 34V114C122 116.2 120.2 118 118 118H62C59.8 118 58 116.2 58 114V34Z" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
            <path d="M58 34H122" stroke={accentColor} strokeWidth="2" />
            <rect x="66" y="46" width="48" height="44" rx="4" fill={accentColor} fillOpacity="0.12" />
            <rect x="66" y="46" width="48" height="14" rx="2" fill={accentColor} />
            <text x="90" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="Outfit, sans-serif">
              {shortBrand}
            </text>
            <circle cx="90" cy="75" r="9" fill={accentColor} fillOpacity="0.35" />
            {isBulkSelected && (
              <g>
                <rect x="38" y="48" width="16" height="68" rx="3" fill="#FFFFFF" stroke={accentColor} strokeWidth="1.8" />
                <rect x="126" y="48" width="16" height="68" rx="3" fill="#FFFFFF" stroke={accentColor} strokeWidth="1.8" />
              </g>
            )}
          </g>
        )}

        {(kind === 'beans-can' || kind === 'jam-jar') && (
          <g>
            <rect x="60" y="28" width="60" height="86" rx="8" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
            <rect x="64" y="22" width="52" height="8" rx="3" fill="#94A3B8" />
            <rect x="60" y="46" width="60" height="46" fill={accentColor} />
            <text x="90" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="Outfit, sans-serif">
              {shortBrand}
            </text>
            <text x="90" y="81" textAnchor="middle" fill="#FEF3C7" fontSize="8" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              {kind === 'beans-can' ? '410g' : 'JAM'}
            </text>
          </g>
        )}

        {kind === 'noodles' && (
          <g>
            <rect x="44" y="34" width="92" height="76" rx="8" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
            <rect x="44" y="34" width="92" height="24" rx="6" fill={accentColor} />
            <text x="90" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="Outfit, sans-serif">
              {shortBrand}
            </text>
            <path d="M62 76C68 70 76 82 82 76C88 70 96 82 102 76C108 70 114 80 118 76" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
            <path d="M62 88C68 82 76 94 82 88C88 82 96 94 102 88C108 82 114 92 118 88" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {kind === 'soda-bottle' && (
          <g>
            <path d="M82 16H98V28L108 44V110C108 114.4 104.4 118 100 118H80C75.6 118 72 114.4 72 110V44L82 28V16Z" fill={accentColor} fillOpacity="0.18" stroke={accentColor} strokeWidth="2.5" />
            <rect x="80" y="12" width="20" height="7" rx="2" fill={accentColor} />
            <rect x="72" y="58" width="36" height="30" fill={accentColor} />
            <text x="90" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="Outfit, sans-serif">
              {shortBrand}
            </text>
            {isBulkSelected && (
              <g opacity="0.85">
                <rect x="44" y="48" width="22" height="68" rx="6" fill={accentColor} fillOpacity="0.15" stroke={accentColor} strokeWidth="1.8" />
                <rect x="114" y="48" width="22" height="68" rx="6" fill={accentColor} fillOpacity="0.15" stroke={accentColor} strokeWidth="1.8" />
              </g>
            )}
          </g>
        )}

        {(kind === 'washing-powder' || kind === 'soap' || kind === 'toothpaste') && (
          <g>
            {kind === 'toothpaste' ? (
              <g>
                <rect x="34" y="54" width="112" height="36" rx="5" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
                <rect x="34" y="54" width="44" height="36" rx="4" fill={accentColor} />
                <text x="108" y="76" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="Outfit, sans-serif">
                  {shortBrand}
                </text>
              </g>
            ) : (
              <g>
                <rect x="48" y="24" width="84" height="92" rx="7" fill="#FFFFFF" stroke={accentColor} strokeWidth="2.5" />
                <path d="M48 48H132V82H48V48Z" fill={accentColor} />
                <text x="90" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {shortBrand}
                </text>
                <circle cx="68" cy="36" r="4" fill={accentColor} fillOpacity="0.3" />
                <circle cx="114" cy="98" r="6" fill={accentColor} fillOpacity="0.2" />
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
