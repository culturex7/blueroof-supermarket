import React from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import {
  CatalogSection,
  type CartItem,
} from '../components/CatalogSection';
import type { PackTypeFilter, Product, ProductCategory, ProductVariant } from '../data/catalog';
import type { AppPage } from './HomePage';

interface ShopPageProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  packFilter: PackTypeFilter;
  onSelectPackFilter: (filter: PackTypeFilter) => void;
  cartItems: CartItem[];
  onAddToCart: (product: Product, variant: ProductVariant, qty?: number) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onNavigate: (page: AppPage) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  selectedCategory,
  onSelectCategory,
  packFilter,
  onSelectPackFilter,
  cartItems,
  onAddToCart,
  onUpdateQty,
  onNavigate,
}) => {
  const totalQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  return (
    <div className="bg-white">
      {/* Compact Page Banner */}
      <section className="border-b border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-xs font-semibold text-blue-700">BlueRoof Supermarket · Online Shopping</p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
              Shop All Aisles &amp; Wholesale Cases
            </h1>
          </div>

          {totalQty > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                Checkout ({totalQty} · ${subtotal.toFixed(2)})
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      <CatalogSection
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        packFilter={packFilter}
        onSelectPackFilter={onSelectPackFilter}
        cartItems={cartItems}
        onAddToCart={onAddToCart}
        onUpdateQty={onUpdateQty}
      />
    </div>
  );
};
