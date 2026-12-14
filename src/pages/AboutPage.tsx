import React from 'react';
import { ArrowRight, Clock, MapPin, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { DELIVERY_ZONES, STORE_CONFIG, STORE_IMAGES } from '../data/storeConfig';
import type { AppPage } from './HomePage';

interface AboutPageProps {
  onNavigate: (page: AppPage) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const directWhatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(
    `Hello BlueRoof Supermarket! I'd like to ask about bulk pricing or local delivery.`
  )}`;

  return (
    <div className="bg-white">
      {/* Editorial Story Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-blue-700">About BlueRoof Supermarket</p>
              <h1 className="mt-2 font-display text-[clamp(2rem,3.8vw,3rem)] font-bold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
                {STORE_CONFIG.tagline}.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Recognized by our bright royal-blue corrugated roof and welcoming service counter, BlueRoof Supermarket serves households, students, and neighborhood traders with honest retail and wholesale case prices every day of the week.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Now you can browse our full shelves online—from Pure Drop and Raha cooking oils to Silo roller meal, Nestlé Cerevita, Dendairy milk, and MAQ laundry care—and send your order directly to our WhatsApp desk for doorstep delivery or counter pickup.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Shop Online</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-700 bg-white px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message {STORE_CONFIG.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img
                  src={STORE_IMAGES.wholeStore}
                  alt="Full exterior view of BlueRoof Supermarket and parking forecourt"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_38%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Values & Practical Info */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <Clock className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900">Opening Hours</h2>
              <p className="mt-1.5 text-sm text-slate-600">{STORE_CONFIG.openingHours}</p>
              <p className="mt-1 text-xs text-slate-500">Same-day WhatsApp orders processed until 6:30 PM daily.</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <Truck className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900">Local Delivery Service</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Free neighborhood delivery on orders $50+ USD, or flat-rate drop-offs across town.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900">Clear Shelf Pricing</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Every product offers transparent single-unit, half-box, and full-case USD pricing.
              </p>
            </div>
          </div>

          {/* Original Store Gallery */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img
                src={STORE_IMAGES.interiorCounter}
                alt="BlueRoof checkout counter and stocked shelves inside the store"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-4">
                <p className="font-display text-sm font-bold text-slate-900">Service &amp; Pickup Counter</p>
                <p className="mt-1 text-xs text-slate-600">
                  Dedicated POS counter for walk-in customers and pre-packed WhatsApp order pickups.
                </p>
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img
                src={STORE_IMAGES.pantryShelves}
                alt="BlueRoof aisles stocked with Cerelac, EveryDay milk, Cerevita, Frimax, cooking oil, and washing powder"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-4">
                <p className="font-display text-sm font-bold text-slate-900">Stocked Retail &amp; Bulk Aisles</p>
                <p className="mt-1 text-xs text-slate-600">
                  Full boxes, half-boxes, and family sizes clearly tagged across every shelf.
                </p>
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img
                src={STORE_IMAGES.storeFront}
                alt="BlueRoof main storefront entrance with BR BlueRoof rooftop signboard"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-4">
                <p className="font-display text-sm font-bold text-slate-900">Main Entrance &amp; Pickup</p>
                <p className="mt-1 text-xs text-slate-600">
                  Easy roadside access with quick loading for household and bulk orders.
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Delivery Zones Table */}
          <div className="mt-12 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Delivery Coverage &amp; Rates</h2>
                <p className="text-xs text-slate-500">Dispatched from {STORE_CONFIG.locationSummary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <MapPin className="h-4 w-4 text-blue-700" aria-hidden="true" />
                Local Van Dispatch
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {DELIVERY_ZONES.map((zone) => (
                <div key={zone.id} className="flex items-center justify-between gap-4 px-6 py-4 text-sm">
                  <div>
                    <p className="font-semibold text-slate-900">{zone.name}</p>
                    <p className="text-xs text-slate-500">
                      Estimated arrival: {zone.eta} · Free delivery on orders ${zone.freeThreshold}+
                    </p>
                  </div>
                  <span className="font-display text-base font-bold text-slate-900 tabular-nums whitespace-nowrap">
                    ${zone.fee.toFixed(2)} USD
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
