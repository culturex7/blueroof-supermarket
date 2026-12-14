import React from 'react';
import { ArrowRight, MessageCircle, Truck } from 'lucide-react';
import { STORE_CONFIG, STORE_IMAGES } from '../data/storeConfig';

interface HeroProps {
  onBrowseShop: () => void;
  onBrowseBulk: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBrowseShop, onBrowseBulk }) => {
  const directWhatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(
    `Hello BlueRoof Supermarket! I would like to inquire about groceries and delivery.`
  )}`;

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Whole Store Image on Top */}
        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
          <img
            src={STORE_IMAGES.wholeStore}
            alt="Full exterior view of the entire BlueRoof Supermarket complex, rooftop signs, and customer parking forecourt"
            referrerPolicy="no-referrer"
            className="aspect-[16/9] max-h-[500px] w-full object-cover object-[50%_38%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-white">
              <div>
                <p className="text-sm font-semibold">{STORE_CONFIG.fullName}</p>
                <p className="text-xs text-slate-200">{STORE_CONFIG.openingHours}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-blue-100">
                <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">Local delivery &amp; store pickup</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shop Groceries CTA & Headline Below Store Image */}
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              {STORE_CONFIG.fullName} · {STORE_CONFIG.tagline}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,3.8vw,3rem)] font-bold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
              Everyday groceries &amp; wholesale cases, delivered to your door.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Browse real shelf prices across cooking oil, mealie meal, breakfast cereals, cold drinks, and household care—then send your order straight to our WhatsApp desk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBrowseShop}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Shop Groceries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-emerald-700 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onBrowseBulk}
              className="inline-flex items-center px-2 py-2 text-sm font-semibold text-blue-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Bulk Cases
            </button>
          </div>
        </div>

        {/* 4-Column Store Highlights Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-semibold text-blue-700">01 · Local Delivery</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">Free over $50</p>
            <p className="mt-0.5 text-xs text-slate-600">Neighborhood drop-offs or $2.50 flat rate</p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-semibold text-blue-700">02 · Wholesale &amp; Retail</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900">Single &amp; Full Cases</p>
            <p className="mt-0.5 text-xs text-slate-600">Buy a single pack or full carton at shelf price</p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-semibold text-blue-700">03 · Instant Ordering</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900">Direct WhatsApp</p>
            <p className="mt-0.5 text-xs text-slate-600">Confirm your itemized basket in one tap</p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-semibold text-blue-700">04 · Flexible Payment</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900">Cash or Mobile Pay</p>
            <p className="mt-0.5 text-xs text-slate-600">Pay USD cash on delivery, EcoCash, or at counter</p>
          </div>
        </div>
      </div>
    </section>
  );
};
