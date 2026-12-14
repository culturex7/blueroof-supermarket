import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { BlueRoofLogo } from './BlueRoofLogo';
import type { ProductCategory } from '../data/catalog';
import type { AppPage } from '../pages/HomePage';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
  onJumpCategory: (cat: ProductCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onJumpCategory }) => {
  const directWhatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(
    `Hello BlueRoof Supermarket! I'd like to ask about available stock or delivery.`
  )}`;

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block"
            >
              <BlueRoofLogo variant="full" showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Your neighborhood supermarket and bulk depot for everyday groceries, cold drinks, breakfast staples, and household care—with fast WhatsApp ordering.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-display text-sm font-bold text-slate-900">Pages</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'shop', label: 'Shop Online' },
                  { id: 'about', label: 'About Us' },
                  { id: 'checkout', label: 'Checkout' },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '/' : `/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-blue-700 hover:underline underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-display text-sm font-bold text-slate-900">Aisles</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {(
                [
                  { id: 'pantry', label: 'Pantry & Cooking' },
                  { id: 'breakfast', label: 'Breakfast & Cereal' },
                  { id: 'beverages', label: 'Drinks & Snacks' },
                  { id: 'household', label: 'Household & Care' },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href="/shop"
                    onClick={(e) => {
                      e.preventDefault();
                      onJumpCategory(item.id);
                      onNavigate('shop');
                    }}
                    className="hover:text-blue-700 hover:underline underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-sm font-bold text-slate-900">WhatsApp &amp; Hours</p>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <p>{STORE_CONFIG.openingHours}</p>
              <p>{STORE_CONFIG.locationSummary}</p>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-emerald-700 px-4 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{STORE_CONFIG.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {STORE_CONFIG.fullName}. All rights reserved.</p>
          <p>{STORE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
