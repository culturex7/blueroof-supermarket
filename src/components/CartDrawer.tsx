import React, { useMemo, useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Minus, Plus, Store, Trash2, Truck, X } from 'lucide-react';
import { DELIVERY_ZONES, PAYMENT_METHODS, STORE_CONFIG, type PaymentMethod } from '../data/storeConfig';
import type { CartItem } from './CatalogSection';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onGoToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onGoToCheckout,
}) => {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedZoneId, setSelectedZoneId] = useState<string>(DELIVERY_ZONES[0].id);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PAYMENT_METHODS[0]);
  const [orderNotes, setOrderNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [confirmedOrderRef, setConfirmedOrderRef] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const selectedZone = useMemo(
    () => DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0],
    [selectedZoneId]
  );

  const deliveryFee = useMemo(() => {
    if (fulfillment === 'pickup' || items.length === 0) return 0;
    if (subtotal >= selectedZone.freeThreshold) return 0;
    return selectedZone.fee;
  }, [fulfillment, items.length, subtotal, selectedZone]);

  const grandTotal = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, selectedZone.freeThreshold - subtotal);

  const buildOrderMessage = (orderRef: string) => {
    const lines: string[] = [
      `*BLUEROOF SUPERMARKET ORDER*`,
      `Order Ref: ${orderRef}`,
      `Method: ${fulfillment === 'delivery' ? 'Doorstep Delivery' : 'Store Counter Pickup'}`,
      ``,
      `*Items:*`,
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.variantLabel}) x${item.quantity} — $${(
            item.unitPrice * item.quantity
          ).toFixed(2)}`
      ),
      ``,
      `Subtotal: $${subtotal.toFixed(2)}`,
      fulfillment === 'delivery'
        ? `Delivery (${selectedZone.name}): ${deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}`
        : `Pickup Fee: $0.00`,
      `*Total: $${grandTotal.toFixed(2)} USD*`,
      ``,
      `*Customer Details:*`,
      `Name: ${customerName.trim()}`,
      `Phone: ${customerPhone.trim()}`,
      fulfillment === 'delivery' ? `Address: ${deliveryAddress.trim()}` : `Pickup: BlueRoof Main Counter`,
      `Payment: ${paymentMethod}`,
    ];

    if (orderNotes.trim()) {
      lines.push(`Notes: ${orderNotes.trim()}`);
    }

    return lines.join('\n');
  };

  const activeOrderRef = confirmedOrderRef ?? `BR-${String(1000 + (items.length * 137 + Math.round(subtotal * 10)) % 8999)}`;
  const orderMessage = useMemo(() => buildOrderMessage(activeOrderRef), [
    activeOrderRef,
    items,
    fulfillment,
    selectedZone,
    subtotal,
    deliveryFee,
    grandTotal,
    customerName,
    customerPhone,
    deliveryAddress,
    paymentMethod,
    orderNotes,
  ]);

  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(orderMessage)}`;

  const handlePrepareOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (!customerPhone.trim()) {
      setValidationError('Please enter your phone or WhatsApp number.');
      return;
    }
    if (fulfillment === 'delivery' && !deliveryAddress.trim()) {
      setValidationError('Please enter your delivery street address or nearest landmark.');
      return;
    }
    setValidationError('');
    setConfirmedOrderRef(`BR-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      setCopiedText(false);
    }
  };

  const handleResetAfterOrder = () => {
    setConfirmedOrderRef(null);
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="basket-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="basket-drawer-title" className="font-display text-lg font-bold text-slate-900">
              Your BlueRoof Basket
            </h2>
            <p className="text-xs text-slate-500">
              {items.reduce((acc, i) => acc + i.quantity, 0)} items · Order via WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close basket drawer"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-lg font-bold text-slate-900">Your basket is empty</p>
              <p className="mt-1.5 max-w-xs text-sm text-slate-600">
                Browse cooking oil, sugar, Cerevita, cold drinks, and laundry packs to start your WhatsApp delivery order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                Browse Groceries
              </button>
            </div>
          ) : confirmedOrderRef ? (
            /* Step 2: Order Ready to Send on WhatsApp */
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-semibold text-emerald-800">
                  Order Reference · {confirmedOrderRef}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  Ready to send to BlueRoof WhatsApp
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Tap the green WhatsApp button below to open your chat with our dispatch desk. Your itemized list, delivery details, and total are already filled in.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-xs font-semibold text-slate-700">Message Preview</span>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    {copiedText ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy text</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
                  {orderMessage}
                </pre>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Order on WhatsApp ({STORE_CONFIG.whatsappDisplay})</span>
                </a>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setConfirmedOrderRef(null)}
                    className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAfterOrder}
                    className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Done &amp; Clear Basket
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Step 1: Basket Items + Delivery Form */
            <div className="space-y-6">
              {/* Free Delivery Progress Notice */}
              {fulfillment === 'delivery' && (
                <div className="rounded-lg bg-blue-50 px-4 py-3 text-xs text-blue-900">
                  {amountToFreeDelivery > 0 ? (
                    <p>
                      Add <span className="font-bold tabular-nums">${amountToFreeDelivery.toFixed(2)}</span> more for free delivery in{' '}
                      <span className="font-semibold">{selectedZone.name}</span>.
                    </p>
                  ) : (
                    <p className="font-semibold text-emerald-800">
                      Your order qualifies for FREE local delivery in {selectedZone.name}.
                    </p>
                  )}
                </div>
              )}

              {/* Itemized Basket List */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-slate-500">Selected Items</h3>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>

                <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                  {items.map((item) => (
                    <li key={`${item.productId}-${item.variantId}`} className="flex items-center justify-between gap-3 py-3.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.variantLabel} · <span className="tabular-nums">${item.unitPrice.toFixed(2)}</span> each
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center rounded-md border border-slate-200 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.variantId, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-bold text-slate-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.variantId, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="w-16 text-right text-sm font-bold text-slate-900 tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.variantId)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fulfillment Toggle */}
              <form id="whatsapp-checkout-form" onSubmit={handlePrepareOrder} className="space-y-4">
                <div>
                  <span className="block text-xs font-semibold text-slate-700">How would you like your order?</span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'border-blue-700 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Truck className="h-4 w-4" aria-hidden="true" />
                      <span>Doorstep Delivery</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'border-blue-700 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Store className="h-4 w-4" aria-hidden="true" />
                      <span>Collect at Store</span>
                    </button>
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="delivery-zone" className="block text-xs font-semibold text-slate-700">
                      Delivery Area
                    </label>
                    <select
                      id="delivery-zone"
                      value={selectedZoneId}
                      onChange={(e) => setSelectedZoneId(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    >
                      {DELIVERY_ZONES.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.name} — ${z.fee.toFixed(2)} (Free ${z.freeThreshold}+)
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="customer-name" className="block text-xs font-semibold text-slate-700">
                      Your Name
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Tatenda Moyo"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-phone" className="block text-xs font-semibold text-slate-700">
                      WhatsApp / Phone
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 077 123 4567"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="delivery-address" className="block text-xs font-semibold text-slate-700">
                      Delivery Street Address &amp; Suburb
                    </label>
                    <div className="relative mt-1">
                      <MapPin className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
                      <input
                        id="delivery-address"
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="House number, street name, nearest landmark"
                        className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="payment-method" className="block text-xs font-semibold text-slate-700">
                    Payment Preference
                  </label>
                  <select
                    id="payment-method"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                  >
                    {PAYMENT_METHODS.map((pm) => (
                      <option key={pm} value={pm}>
                        {pm}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-semibold text-slate-700">
                    Delivery Notes (Optional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Gate code, preferred drop-off time, etc."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                  />
                </div>

                {validationError && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {validationError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Drawer Footer Totals */}
        {items.length > 0 && !confirmedOrderRef && (
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>{fulfillment === 'delivery' ? 'Delivery Fee' : 'Store Pickup'}</span>
                <span className="font-medium tabular-nums">
                  {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <span>Total (USD)</span>
                <span className="font-display tabular-nums">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCheckout();
                }}
                className="flex w-full items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
              >
                Go to Full Checkout Page
              </button>
              <button
                type="submit"
                form="whatsapp-checkout-form"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Quick WhatsApp Checkout Here</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
