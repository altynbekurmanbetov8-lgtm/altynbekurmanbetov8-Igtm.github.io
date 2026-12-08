import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  formatPrice,
  FREE_DELIVERY_THRESHOLD,
  HYPERMARKETS,
  STANDARD_DELIVERY_FEE,
} from '../data/catalog';
import type {
  CartItem,
  DeliveryMethod,
  OrderReceipt,
  PaymentMethod,
  Product,
} from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  lastOrder: OrderReceipt | null;
  onOrderConfirmed: (receipt: OrderReceipt) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  lastOrder,
  onOrderConfirmed,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'receipt'>('cart');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [selectedStoreId, setSelectedStoreId] = useState<string>(HYPERMARKETS[0].id);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (cart.length === 0 && lastOrder && step !== 'receipt') {
      setStep('cart');
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, cart.length, lastOrder, step, onClose]);

  if (!isOpen) return null;

  const detailedItems = cart
    .map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === entry.variantId) ?? product.variants[0];
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      return {
        entry,
        product,
        variant,
        unitPrice,
        lineTotal: unitPrice * entry.quantity,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const deliveryFee =
    deliveryMethod === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0
      ? 0
      : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const freeDeliveryRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Укажите имя и контактный телефон для подтверждения заказа.');
      return;
    }
    if (deliveryMethod === 'delivery' && !deliveryAddress.trim()) {
      setFormError('Укажите адрес доставки в Бишкеке, Чуйской области или Оше.');
      return;
    }

    setFormError(null);
    const chosenStore = HYPERMARKETS.find((s) => s.id === selectedStoreId) ?? HYPERMARKETS[0];
    const orderNum = `ТД-${Math.floor(1000 + Math.random() * 9000)}`;

    const receipt: OrderReceipt = {
      orderNumber: orderNum,
      createdAt: new Date().toLocaleString('ru-RU', {
        day: '2-digit',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryMethod,
      addressOrStore:
        deliveryMethod === 'delivery'
          ? deliveryAddress.trim()
          : `${chosenStore.name} (${chosenStore.address})`,
      paymentMethod,
      items: detailedItems.map((i) => ({
        name: i.product.name,
        variantLabel: i.variant?.label ?? i.product.unitLabel,
        sku: `${i.product.sku}-${i.variant?.skuSuffix ?? '01'}`,
        quantity: i.entry.quantity,
        unitPrice: i.unitPrice,
        lineTotal: i.lineTotal,
      })),
      subtotal,
      deliveryFee,
      total,
    };

    onOrderConfirmed(receipt);
    onClearCart();
    setStep('receipt');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Корзина и оформление заказа"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col shadow-2xl border-l border-[#E5E7EB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1B5E3F]" strokeWidth={1.8} />
            <h2 className="font-display text-lg font-bold text-[#161A1D]">
              {step === 'cart' && 'Корзина'}
              {step === 'checkout' && 'Оформление заказа'}
              {step === 'receipt' && 'Заказ подтверждён'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть корзину"
            className="w-9 h-9 rounded-lg border border-[#E5E7EB] flex items-center justify-center text-[#4B5563] hover:text-[#161A1D]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'receipt' && lastOrder ? (
            <div className="space-y-6">
              <div className="bg-[#F6F7F6] border border-[#E5E7EB] rounded-xl p-5 flex items-start gap-3.5">
                <CheckCircle2 className="w-6 h-6 text-[#1B5E3F] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#161A1D]">
                    Заказ №{lastOrder.orderNumber} принят в сборку
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Оформлен {lastOrder.createdAt} · Менеджер свяжется по телефону{' '}
                    <span className="font-mono-num text-[#161A1D]">
                      {lastOrder.customerPhone}
                    </span>
                  </p>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded-xl p-5 space-y-4 text-sm">
                <div className="space-y-1">
                  <p className="text-xs text-[#6B7280]">Получатель</p>
                  <p className="font-semibold text-[#161A1D]">{lastOrder.customerName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-[#6B7280]">
                    {lastOrder.deliveryMethod === 'delivery'
                      ? 'Адрес доставки'
                      : 'Пункт самовывоза'}
                  </p>
                  <p className="font-medium text-[#161A1D]">{lastOrder.addressOrStore}</p>
                </div>

                <div className="border-t border-[#E5E7EB] pt-3 space-y-2.5">
                  {lastOrder.items.map((item) => (
                    <div
                      key={`${item.sku}-${item.variantLabel}`}
                      className="flex justify-between gap-3 text-xs"
                    >
                      <span className="text-[#4B5563]">
                        {item.name} × <span className="font-mono-num">{item.quantity}</span>
                      </span>
                      <span className="font-mono-num font-semibold text-[#161A1D] shrink-0">
                        {formatPrice(item.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E5E7EB] pt-3 flex justify-between items-baseline">
                  <span className="font-semibold text-[#161A1D]">Итого к оплате</span>
                  <span className="font-mono-num text-lg font-bold text-[#1B5E3F]">
                    {formatPrice(lastOrder.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  onClose();
                }}
                className="w-full h-11 bg-[#1B5E3F] text-white text-sm font-semibold rounded-lg hover:bg-[#144730] transition-colors"
              >
                Вернуться к покупкам
              </button>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#9CA3AF] mb-3" strokeWidth={1.5} />
              <h3 className="font-display text-lg font-semibold text-[#161A1D]">
                В корзине пока нет материалов
              </h3>
              <p className="text-sm text-[#6B7280] mt-1.5 max-w-xs">
                Добавьте нужные позиции из каталога или воспользуйтесь готовыми подборками для ремонта.
              </p>
              {lastOrder && (
                <button
                  type="button"
                  onClick={() => setStep('receipt')}
                  className="mt-5 text-xs font-semibold text-[#1B5E3F] hover:underline"
                >
                  Посмотреть последний заказ №{lastOrder.orderNumber}
                </button>
              )}
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-5">
              {/* Free Delivery Threshold Progress */}
              <div className="bg-[#F6F7F6] border border-[#E5E7EB] rounded-xl p-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#4B5563] font-medium">
                    {freeDeliveryRemaining === 0
                      ? 'Доступна бесплатная доставка по Бишкеку'
                      : `До бесплатной доставки: ${formatPrice(freeDeliveryRemaining)}`}
                  </span>
                  <span className="font-mono-num text-[#1B5E3F] font-semibold">
                    {Math.round(freeDeliveryProgress)}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1B5E3F] transition-all duration-300"
                    style={{ width: `${freeDeliveryProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-[#E5E7EB]">
                {detailedItems.map(({ entry, product, variant, unitPrice, lineTotal }) => (
                  <div
                    key={`${entry.productId}-${entry.variantId}`}
                    className="py-4 flex gap-4"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#F4F5F4] border border-[#E5E7EB] shrink-0">
                      <ProductVisual product={product} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#161A1D] leading-snug line-clamp-2">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.productId, entry.variantId)}
                          aria-label={`Удалить ${product.name}`}
                          className="p-1 text-[#9CA3AF] hover:text-[#9B1C1C] transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#6B7280] mt-1">
                        {variant?.label ?? product.unitLabel} ·{' '}
                        <span className="font-mono-num">{formatPrice(unitPrice)}</span>
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#D1D5DB] rounded-lg h-8">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(entry.productId, entry.variantId, -1)
                            }
                            aria-label="Уменьшить количество"
                            className="w-8 h-full flex items-center justify-center text-[#4B5563] hover:text-[#161A1D]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono-num text-xs font-semibold">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(entry.productId, entry.variantId, 1)
                            }
                            aria-label="Увеличить количество"
                            className="w-8 h-full flex items-center justify-center text-[#4B5563] hover:text-[#161A1D]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono-num text-sm font-bold text-[#161A1D]">
                          {formatPrice(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
              {/* Delivery Method Toggle */}
              <div>
                <p className="text-xs font-semibold text-[#4B5563] mb-2">
                  Способ получения
                </p>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#F6F7F6] rounded-lg border border-[#E5E7EB]">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                      deliveryMethod === 'delivery'
                        ? 'bg-white text-[#161A1D] shadow-sm'
                        : 'text-[#6B7280]'
                    }`}
                  >
                    Доставка на объект
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                      deliveryMethod === 'pickup'
                        ? 'bg-white text-[#161A1D] shadow-sm'
                        : 'text-[#6B7280]'
                    }`}
                  >
                    Самовывоз (0 сом)
                  </button>
                </div>
              </div>

              {deliveryMethod === 'pickup' ? (
                <div>
                  <label
                    htmlFor="pickup-store"
                    className="block text-xs font-semibold text-[#4B5563] mb-1.5"
                  >
                    Выберите гипермаркет
                  </label>
                  <select
                    id="pickup-store"
                    value={selectedStoreId}
                    onChange={(e) => setSelectedStoreId(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#D1D5DB] rounded-lg"
                  >
                    {HYPERMARKETS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.pickupWindow}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="delivery-address"
                    className="block text-xs font-semibold text-[#4B5563] mb-1.5"
                  >
                    Адрес доставки
                  </label>
                  <input
                    id="delivery-address"
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="г. Бишкек, ул. Токтогула, д. 124, кв. 18"
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#D1D5DB] rounded-lg"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold text-[#4B5563] mb-1.5"
                  >
                    Имя и фамилия
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Азамат Токтосунов"
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#D1D5DB] rounded-lg"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-xs font-semibold text-[#4B5563] mb-1.5"
                  >
                    Телефон
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+996 (555) 123-456"
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#D1D5DB] rounded-lg font-mono-num"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <p className="text-xs font-semibold text-[#4B5563] mb-2">
                  Способ оплаты
                </p>
                <div className="space-y-2 text-sm">
                  {[
                    {
                      id: 'cod',
                      label: 'При получении (наличными или по QR)',
                    },
                    {
                      id: 'card_online',
                      label: 'Банковской картой (Элкарт / Visa / Mastercard)',
                    },
                    {
                      id: 'split',
                      label: 'Перевод через MBank, О!Деньги или Бакай24',
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className="flex items-center gap-2.5 p-3 border border-[#E5E7EB] rounded-lg cursor-pointer hover:border-[#1B5E3F]"
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === opt.id}
                        onChange={() => setPaymentMethod(opt.id as PaymentMethod)}
                        className="w-4 h-4 accent-[#1B5E3F]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formError && (
                <p className="text-xs text-[#9B1C1C] font-medium">{formError}</p>
              )}
            </form>
          )}
        </div>

        {/* Footer Summary */}
        {detailedItems.length > 0 && step !== 'receipt' && (
          <div className="p-6 border-t border-[#E5E7EB] bg-[#F6F7F6] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4B5563]">
                <span>Товары ({detailedItems.reduce((s, i) => s + i.entry.quantity, 0)} шт.)</span>
                <span className="font-mono-num">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#4B5563]">
                <span>{deliveryMethod === 'pickup' ? 'Самовывоз' : 'Доставка'}</span>
                <span className="font-mono-num">
                  {deliveryFee === 0 ? 'Бесплатно' : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#161A1D] pt-2 border-t border-[#E5E7EB]">
                <span>Итого</span>
                <span className="font-mono-num">{formatPrice(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 bg-[#1B5E3F] hover:bg-[#144730] text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Перейти к оформлению
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 h-12 border border-[#D1D5DB] bg-white text-sm font-semibold text-[#161A1D] rounded-lg"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 h-12 bg-[#1B5E3F] hover:bg-[#144730] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Подтвердить заказ · {formatPrice(total)}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
