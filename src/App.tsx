/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import type { CartItem } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { PackTypeFilter, Product, ProductCategory, ProductVariant } from './data/catalog';
import { AboutPage } from './pages/AboutPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage, type AppPage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';

const CART_STORAGE_KEY = 'blueroof_basket_v1';

function getPageFromPath(pathname: string): AppPage {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  if (clean === '/shop') return 'shop';
  if (clean === '/about') return 'about';
  if (clean === '/checkout') return 'checkout';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() =>
    getPageFromPath(window.location.pathname)
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [packFilter, setPackFilter] = useState<PackTypeFilter>('all');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const navigateTo = useCallback((page: AppPage) => {
    setCurrentPage(page);
    const targetPath = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product: Product, variant: ProductVariant, qty = 1) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.variantId === variant.id
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          brand: product.brand,
          variantLabel: variant.label,
          unitPrice: variant.price,
          isBulk: variant.isBulk,
          quantity: qty,
        },
      ];
    });
  };

  const handleUpdateQty = (productId: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handleBrowseBulk = () => {
    setSelectedCategory('all');
    setPackFilter('bulk');
    navigateTo('shop');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onBrowseBulk={handleBrowseBulk}
          />
        )}

        {currentPage === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            packFilter={packFilter}
            onSelectPackFilter={setPackFilter}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

        {currentPage === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCartItems([])}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onJumpCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Mobile Bottom Basket Bar */}
      {cartCount > 0 && !isCartOpen && currentPage !== 'checkout' && (
        <div className="fixed inset-x-0 bottom-3 z-30 flex justify-center px-4 md:hidden">
          <button
            type="button"
            onClick={() => navigateTo('checkout')}
            className="flex w-full max-w-sm items-center justify-between rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-800 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{cartCount} items in basket</span>
            </span>
            <span className="font-display font-bold tabular-nums">${cartSubtotal.toFixed(2)} · Checkout</span>
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onGoToCheckout={() => navigateTo('checkout')}
      />
    </div>
  );
}
