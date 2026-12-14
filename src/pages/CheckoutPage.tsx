import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
} from 'lucide-react';
import type { CartItem } from '../components/CatalogSection';
import { DELIVERY_ZONES, PAYMENT_METHODS, STORE_CONFIG, type PaymentMethod } from '../data/storeConfig';
import type { AppPage } from './HomePage';

interface CheckoutPageProps {
  items: CartItem[];
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onNavigate: (page: AppPage) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNavigate,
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

  const activeOrderRef =
    confirmedOrderRef ??
    `BR-${String(1000 + (items.length * 137 + Math.round(subtotal * 10)) % 8999)}`;

  const orderMessage = useMemo(() => {
    const lines: string[] = [
      `*BLUEROOF SUPERMARKET ORDER*`,
      `Order Ref: ${activeOrderRef}`,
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
      fulfillment === 'delivery'
        ? `Address: ${deliveryAddress.trim()}`
        : `Pickup: BlueRoof Main Counter`,
      `Payment: ${paymentMethod}`,
    ];

    if (orderNotes.trim()) {
      lines.push(`Notes: ${orderNotes.trim()}`);
    }

    return lines.join('\n');
  }, [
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

  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(
    orderMessage
  )}`;

  const handleConfirmOrder = (e: React.FormEvent) => {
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleResetOrder = () => {
    setConfirmedOrderRef(null);
    onClearCart();
    onNavigate('shop');
  };

  return (
    <div className="bg-slate-50 py-10 lg:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Continue Shopping</span>
            </button>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
              Checkout &amp; WhatsApp Delivery
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            WhatsApp Desk: <span className="font-semibold text-slate-700">{STORE_CONFIG.whatsappDisplay}</span>
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
            <h2 className="mt-3 font-display text-xl font-bold text-slate-900">Your basket is currently empty</h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
              Add groceries or bulk cases from our online aisles before proceeding to WhatsApp delivery checkout.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="mt-6 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
            >
              Go to Shopping Page
            </button>
          </div>
        ) : confirmedOrderRef ? (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <p className="text-xs font-semibold text-emerald-800">Order Reference · {confirmedOrderRef}</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                Your WhatsApp order is ready to send
              </h2>
              <p className="mt-1.5 text-sm text-slate-700">
                Click the button below to open WhatsApp with your complete BlueRoof receipt pre-filled. Our dispatch team will reply shortly to confirm your delivery window.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-semibold text-slate-700">Order Message Summary</span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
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

            <div className="mt-6 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Order on WhatsApp ({STORE_CONFIG.whatsappDisplay})</span>
              </a>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setConfirmedOrderRef(null)}
                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Edit Order Details
                </button>
                <button
                  type="button"
                  onClick={handleResetOrder}
                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Start New Order &amp; Clear Basket
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Items & Delivery Form */}
            <div className="space-y-6 lg:col-span-7">
              {/* Basket Review */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-slate-900">1. Review Items</h2>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                  >
                    Clear basket
                  </button>
                </div>

                <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex flex-wrap items-center justify-between gap-3 py-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.variantLabel} ·{' '}
                          <span className="tabular-nums">${item.unitPrice.toFixed(2)}</span> each
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-md border border-slate-200 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.variantId, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center text-xs font-bold text-slate-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.variantId, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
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
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Delivery & Customer Form */}
              <form
                id="checkout-page-form"
                onSubmit={handleConfirmOrder}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-5"
              >
                <h2 className="font-display text-lg font-bold text-slate-900">2. Delivery &amp; Contact Details</h2>

                <div>
                  <span className="block text-xs font-semibold text-slate-700">Fulfillment Method</span>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-xs font-semibold transition-colors cursor-pointer ${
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
                      className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'border-blue-700 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Store className="h-4 w-4" aria-hidden="true" />
                      <span>Collect at Store Counter</span>
                    </button>
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div className="space-y-3">
                    <div className="rounded-lg bg-blue-50 px-4 py-3 text-xs text-blue-900">
                      {amountToFreeDelivery > 0 ? (
                        <p>
                          Add <span className="font-bold tabular-nums">${amountToFreeDelivery.toFixed(2)}</span> more for free delivery in{' '}
                          <span className="font-semibold">{selectedZone.name}</span>.
                        </p>
                      ) : (
                        <p className="font-semibold text-emerald-800">
                          Your order qualifies for FREE delivery in {selectedZone.name}.
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="checkout-zone" className="block text-xs font-semibold text-slate-700">
                        Delivery Area
                      </label>
                      <select
                        id="checkout-zone"
                        value={selectedZoneId}
                        onChange={(e) => setSelectedZoneId(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        {DELIVERY_ZONES.map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.name} — ${z.fee.toFixed(2)} (Free ${z.freeThreshold}+)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-semibold text-slate-700">
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Tatenda Moyo"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-semibold text-slate-700">
                      WhatsApp / Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="e.g. 077 123 4567"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="checkout-address" className="block text-xs font-semibold text-slate-700">
                      Delivery Street Address &amp; Suburb
                    </label>
                    <div className="relative mt-1.5">
                      <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
                      <input
                        id="checkout-address"
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="House number, street name, nearest landmark"
                        className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="checkout-payment" className="block text-xs font-semibold text-slate-700">
                      Payment Preference
                    </label>
                    <select
                      id="checkout-payment"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    >
                      {PAYMENT_METHODS.map((pm) => (
                        <option key={pm} value={pm}>
                          {pm}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="checkout-notes" className="block text-xs font-semibold text-slate-700">
                      Delivery Notes (Optional)
                    </label>
                    <input
                      id="checkout-notes"
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Gate instructions, time window..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>
                </div>

                {validationError && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    {validationError}
                  </p>
                )}
              </form>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="rounded-xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24 lg:col-span-5">
              <h2 className="font-display text-lg font-bold text-slate-900">Order Summary</h2>
              <p className="mt-1 text-xs text-slate-500">
                {items.reduce((sum, i) => sum + i.quantity, 0)} items selected
              </p>

              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Groceries Subtotal</span>
                  <span className="font-medium tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>{fulfillment === 'delivery' ? 'Delivery Fee' : 'Store Pickup'}</span>
                  <span className="font-medium tabular-nums">
                    {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold text-slate-900">
                  <span>Total (USD)</span>
                  <span className="font-display tabular-nums">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-page-form"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Confirm &amp; Order via WhatsApp</span>
              </button>

              <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
                No online card required now—review your itemized receipt and pay on delivery or pickup.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
