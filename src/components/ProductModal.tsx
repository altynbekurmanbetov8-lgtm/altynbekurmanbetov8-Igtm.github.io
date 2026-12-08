import { Calculator, Check, Heart, Minus, Plus, Star, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatPrice } from '../data/catalog';
import type { Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onClose: () => void;
  onAddToCart: (productId: string, variantId: string, quantity: number) => void;
}

export function ProductModal({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [areaInput, setAreaInput] = useState<string>('');
  const [reserveMargin, setReserveMargin] = useState<boolean>(true);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? 'default');
      setQuantity(1);
      setAreaInput('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.price + (activeVariant?.priceDelta ?? 0);
  const fullSku = `${product.sku}-${activeVariant?.skuSuffix ?? '01'}`;
  const totalStock = product.stockByStore.reduce((sum, s) => sum + s.quantity, 0);

  const parsedArea = Number(areaInput.replace(',', '.'));
  const calculatedUnits =
    product.coverageSqmPerUnit && parsedArea > 0
      ? Math.ceil((parsedArea * (reserveMargin ? 1.1 : 1)) / product.coverageSqmPerUnit)
      : null;

  const handleApplyCalculated = () => {
    if (calculatedUnits && calculatedUnits > 0) {
      setQuantity(calculatedUnits);
    }
  };

  const handleBuy = () => {
    onAddToCart(product.id, activeVariant?.id ?? 'default', quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5E7EB] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs text-[#6B7280] truncate">
            <span>{product.departmentLabel}</span>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span>{product.brand}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-num">арт. {fullSku}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть карточку товара"
            className="w-9 h-9 rounded-lg border border-[#E5E7EB] flex items-center justify-center text-[#4B5563] hover:text-[#161A1D] hover:bg-[#F6F7F6] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Two-Column Contiguous PDP */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 sm:p-8">
          {/* Left Column: Visual & Specs */}
          <div className="md:col-span-6 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F4F5F4] border border-[#E5E7EB]">
              <ProductVisual product={product} />
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-[#161A1D] mb-3">
                Технические характеристики
              </h4>
              <dl className="divide-y divide-[#F3F4F6] border-t border-b border-[#E5E7EB] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#6B7280]">Производитель / Страна</dt>
                  <dd className="font-medium text-[#161A1D] text-right">
                    {product.brand} · {product.country}
                  </dd>
                </div>
                {product.specs.map((spec) => (
                  <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B7280]">{spec.label}</dt>
                    <dd className="font-medium text-[#161A1D] text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="md:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#6B7280] mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[#161A1D] font-medium">
                    <Star className="w-3.5 h-3.5 text-[#B45309] fill-[#B45309]" />
                    <span className="font-mono-num">{product.rating.toFixed(1)}</span>
                    <span className="text-[#6B7280]">({product.reviewCount} отзывов)</span>
                  </span>
                  <span
                    className={`font-medium ${
                      product.inStock ? 'text-[#1B5E3F]' : 'text-[#6B7280]'
                    }`}
                  >
                    {product.inStock
                      ? `В наличии (${totalStock} шт.)`
                      : 'Поставка под заказ 5–7 дней'}
                  </span>
                </div>

                <h2
                  id="pdp-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#161A1D] leading-snug text-balance"
                >
                  {product.name}
                </h2>
              </div>

              <p className="text-sm text-[#4B5563] leading-relaxed">
                {product.description}
              </p>

              {/* Variant Selector */}
              <div>
                <p className="text-xs font-semibold text-[#4B5563] mb-2">
                  Вариант исполнения
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-3.5 py-2.5 rounded-lg border text-left text-sm flex items-center justify-between gap-3 transition-colors ${
                          selected
                            ? 'border-[#1B5E3F] bg-[#1B5E3F]/5 text-[#161A1D] font-semibold'
                            : 'border-[#D1D5DB] text-[#4B5563] hover:border-[#9CA3AF]'
                        }`}
                      >
                        <span>{variant.label}</span>
                        <span className="font-mono-num text-xs text-[#161A1D]">
                          {formatPrice(product.price + variant.priceDelta)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Coverage Area Calculator */}
              {product.coverageSqmPerUnit && (
                <div className="bg-[#F6F7F6] border border-[#E5E7EB] rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#161A1D]">
                    <Calculator className="w-4 h-4 text-[#1B5E3F]" />
                    <span>Калькулятор расхода по площади</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={areaInput}
                      onChange={(e) => setAreaInput(e.target.value)}
                      placeholder="Площадь, м²"
                      aria-label="Площадь помещения в квадратных метрах"
                      className="w-32 h-9 px-3 text-sm bg-white border border-[#D1D5DB] rounded-lg font-mono-num"
                    />
                    <label className="flex items-center gap-1.5 text-xs text-[#4B5563] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={reserveMargin}
                        onChange={(e) => setReserveMargin(e.target.checked)}
                        className="w-3.5 h-3.5 accent-[#1B5E3F]"
                      />
                      <span>+10% запас на подрезку</span>
                    </label>
                  </div>

                  {calculatedUnits !== null && (
                    <div className="flex items-center justify-between gap-3 pt-1 text-xs">
                      <span className="text-[#161A1D]">
                        Потребуется:{' '}
                        <strong className="font-mono-num">{calculatedUnits} уп.</strong> (
                        {(calculatedUnits * product.coverageSqmPerUnit).toFixed(1)} м²)
                      </span>
                      <button
                        type="button"
                        onClick={handleApplyCalculated}
                        className="font-semibold text-[#1B5E3F] hover:underline whitespace-nowrap"
                      >
                        Подставить в заказ
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Store Stock Breakdown */}
              <div>
                <p className="text-xs font-semibold text-[#4B5563] mb-2">
                  Наличие в гипермаркетах
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {product.stockByStore.map((s) => (
                    <div
                      key={s.storeId}
                      className="flex items-center justify-between px-3 py-2 bg-[#F6F7F6] rounded-lg"
                    >
                      <span className="text-[#4B5563] truncate">{s.storeName}</span>
                      <span
                        className={`font-mono-num font-semibold ${
                          s.quantity > 0 ? 'text-[#1B5E3F]' : 'text-[#9CA3AF]'
                        }`}
                      >
                        {s.quantity > 0 ? `${s.quantity} шт.` : 'Нет'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Purchase Box */}
            <div className="pt-5 border-t border-[#E5E7EB] space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-mono-num text-2xl font-bold text-[#161A1D]">
                    {formatPrice(unitPrice * quantity)}
                  </span>
                  <p className="text-xs text-[#6B7280] mt-0.5 font-mono-num">
                    {formatPrice(unitPrice)} за {product.unitLabel}
                  </p>
                </div>

                <div className="inline-flex items-center border border-[#D1D5DB] rounded-lg h-11">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Уменьшить количество"
                    className="w-10 h-full flex items-center justify-center text-[#4B5563] hover:text-[#161A1D]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-mono-num text-sm font-semibold text-[#161A1D]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Увеличить количество"
                    className="w-10 h-full flex items-center justify-center text-[#4B5563] hover:text-[#161A1D]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleBuy}
                  className="flex-1 h-12 px-6 bg-[#1B5E3F] hover:bg-[#144730] disabled:bg-[#D1D5DB] disabled:text-[#6B7280] text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {product.inStock ? 'Добавить в корзину' : 'Временно нет в наличии'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  aria-label="Добавить в избранное"
                  className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-colors shrink-0 ${
                    isFavorite
                      ? 'bg-[#9B1C1C] border-[#9B1C1C] text-white'
                      : 'border-[#D1D5DB] text-[#4B5563] hover:border-[#161A1D]'
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    fill={isFavorite ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
