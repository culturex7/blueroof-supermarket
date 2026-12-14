import React, { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  PRODUCTS,
  type PackTypeFilter,
  type Product,
  type ProductCategory,
  type ProductVariant,
} from '../data/catalog';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  brand: string;
  variantLabel: string;
  unitPrice: number;
  isBulk: boolean;
  quantity: number;
}

interface CatalogSectionProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  packFilter: PackTypeFilter;
  onSelectPackFilter: (filter: PackTypeFilter) => void;
  cartItems: CartItem[];
  onAddToCart: (product: Product, variant: ProductVariant, qty?: number) => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  packFilter,
  onSelectPackFilter,
  cartItems,
  onAddToCart,
  onUpdateQty,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariantMap, setSelectedVariantMap] = useState<Record<string, string>>({});
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  const categories: ProductCategory[] = ['all', 'pantry', 'breakfast', 'beverages', 'household'];

  const getActiveVariant = (product: Product): ProductVariant => {
    const chosenId = selectedVariantMap[product.id];
    if (chosenId) {
      const found = product.variants.find((v) => v.id === chosenId);
      if (found) return found;
    }
    if (packFilter === 'single') {
      const single = product.variants.find((v) => !v.isBulk);
      if (single) return single;
    }
    if (packFilter === 'bulk') {
      const bulk = product.variants.find((v) => v.isBulk);
      if (bulk) return bulk;
    }
    return product.variants[0];
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (packFilter === 'single' && !product.variants.some((v) => !v.isBulk)) return false;
      if (packFilter === 'bulk' && !product.variants.some((v) => v.isBulk)) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        CATEGORY_LABELS[product.category].toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, packFilter, searchQuery]);

  const getCartQty = (productId: string, variantId: string): number => {
    return cartItems.find((i) => i.productId === productId && i.variantId === variantId)?.quantity ?? 0;
  };

  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setQuickViewQty(1);
  };

  return (
    <section id="shop" className="bg-white py-12 lg:py-16">
      <div id="bulk-deals" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Search */}
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">Online Supermarket Aisles</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Shop Shelf Prices &amp; Bulk Cases
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Choose single family packs or full wholesale cartons. Every item goes straight into your WhatsApp order basket.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search oil, sugar, Cerevita, MAQ..."
              aria-label="Search BlueRoof products"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Department aisles">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap">Pack size:</span>
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { id: 'all', label: 'All Packs' },
                  { id: 'single', label: 'Family / Single' },
                  { id: 'bulk', label: 'Bulk Cases' },
                ] as const
              ).map((opt) => {
                const active = packFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectPackFilter(opt.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
          <p className="tabular-nums">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
          {(selectedCategory !== 'all' || packFilter !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSelectPackFilter('all');
                setSearchQuery('');
              }}
              className="font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* 3-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">No matching groceries found</p>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search or switching to All Aisles to view all BlueRoof stock.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSelectPackFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredProducts.map((product) => {
              const activeVariant = getActiveVariant(product);
              const qtyInCart = getCartQty(product.id, activeVariant.id);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-blue-700 cursor-pointer"
                    aria-label={`View details for ${product.name}`}
                  >
                    <ProductVisual
                      kind={product.visualKind}
                      brand={product.brand}
                      accentColor={product.accentColor}
                      isBulkSelected={activeVariant.isBulk}
                      imageUrl={product.imageUrl}
                      alt={product.name}
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    {/* Clean unboxed metadata */}
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <span>{product.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[product.category]}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="mt-1.5 text-left font-display text-base font-semibold leading-snug text-slate-900 group-hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>

                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {product.description}
                    </p>

                    {/* Variant Selector */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.variants.map((variant) => {
                        const isSelected = variant.id === activeVariant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() =>
                              setSelectedVariantMap((prev) => ({
                                ...prev,
                                [product.id]: variant.id,
                              }))
                            }
                            className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'border-blue-700 bg-blue-50 text-blue-800'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                            }`}
                          >
                            {variant.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Price + Add / Stepper */}
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <div>
                        <span className="font-display text-xl font-bold text-slate-900 tabular-nums">
                          ${activeVariant.price.toFixed(2)}
                        </span>
                        <span className="ml-1.5 text-xs text-slate-500">USD</span>
                      </div>

                      {qtyInCart === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddToCart(product, activeVariant, 1)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Basket</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center rounded-lg border border-blue-700 bg-blue-50">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, activeVariant.id, -1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-blue-800 hover:bg-blue-100 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center text-xs font-bold text-blue-900 tabular-nums">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, activeVariant.id, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-blue-800 hover:bg-blue-100 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <ProductVisual
                kind={quickViewProduct.visualKind}
                brand={quickViewProduct.brand}
                accentColor={quickViewProduct.accentColor}
                isBulkSelected={getActiveVariant(quickViewProduct).isBulk}
                imageUrl={quickViewProduct.imageUrl}
                alt={quickViewProduct.name}
              />
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close product details"
                className="absolute right-3 top-3 rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-xs font-medium text-slate-500">
                {quickViewProduct.brand} · {CATEGORY_LABELS[quickViewProduct.category]} · In Stock
              </p>
              <h3 id="quick-view-title" className="mt-1 font-display text-xl font-bold text-slate-900">
                {quickViewProduct.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {quickViewProduct.description}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold text-slate-700">Select Pack Option</p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {quickViewProduct.variants.map((variant) => {
                    const active = variant.id === getActiveVariant(quickViewProduct).id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() =>
                          setSelectedVariantMap((prev) => ({
                            ...prev,
                            [quickViewProduct.id]: variant.id,
                          }))
                        }
                        className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-700 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="font-semibold">{variant.label}</span>
                        <span className="font-bold tabular-nums">${variant.price.toFixed(2)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
                <div className="inline-flex items-center rounded-lg border border-slate-300">
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-10 text-center text-sm font-bold text-slate-900 tabular-nums">
                    {quickViewQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const v = getActiveVariant(quickViewProduct);
                    onAddToCart(quickViewProduct, v, quickViewQty);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
                >
                  Add {quickViewQty} · $
                  {(getActiveVariant(quickViewProduct).price * quickViewQty).toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
