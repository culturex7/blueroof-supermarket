import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Hero } from '../components/Hero';
import { STORE_CONFIG, STORE_IMAGES } from '../data/storeConfig';

export type AppPage = 'home' | 'shop' | 'about' | 'checkout';

interface HomePageProps {
  onNavigate: (page: AppPage) => void;
  onBrowseBulk: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onBrowseBulk }) => {
  const directWhatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(
    `Hello BlueRoof Supermarket! I would like to inquire about groceries and delivery.`
  )}`;

  return (
    <>
      <Hero
        onBrowseShop={() => onNavigate('shop')}
        onBrowseBulk={onBrowseBulk}
      />

      {/* Simple Store & Delivery Section */}
      <section className="bg-slate-50 py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-6">
              <img
                src={STORE_IMAGES.interiorCounter}
                alt="Inside BlueRoof Supermarket at the main counter and stocked grocery shelves"
                referrerPolicy="no-referrer"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-blue-700">Same-Day Delivery &amp; Counter Pickup</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
                Built for neighborhood families and local tuckshops.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Shop directly from our shelves online, pick doorstep delivery or store counter pickup at checkout, and send your itemized order straight to our BlueRoof WhatsApp desk.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-blue-700 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>About BlueRoof</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Go to Checkout</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-emerald-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
