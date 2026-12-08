import { ArrowUpRight, Check, MapPin, Truck } from 'lucide-react';
import {
  formatPrice,
  FREE_DELIVERY_THRESHOLD,
  HYPERMARKETS,
  INTERIOR_COLLECTIONS,
  STANDARD_DELIVERY_FEE,
} from '../data/catalog';
import type { InteriorCollection, Product } from '../types/store';

interface CollectionsAndStoresProps {
  products: Product[];
  onFilterByCollection: (collection: InteriorCollection) => void;
  onAddCollectionBundle: (productIds: string[]) => void;
}

export function CollectionsAndStores({
  products,
  onFilterByCollection,
  onAddCollectionBundle,
}: CollectionsAndStoresProps) {
  return (
    <>
      {/* Curated Renovation Material Collections */}
      <section id="collections" className="py-12 lg:py-16 bg-[#F6F7F6] border-t border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#161A1D] tracking-tight text-balance">
              Готовые сочетания материалов для ремонта
            </h2>
            <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">
              Архитектурные комплекты из ассортимента Твой СтройДом: подобранные по фактуре и износостойкости покрытия, сантехника и черновые материалы.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {INTERIOR_COLLECTIONS.map((col, idx) => {
              const colProducts = col.productIds
                .map((id) => products.find((p) => p.id === id))
                .filter((p): p is Product => Boolean(p));

              const bundleTotal = colProducts.reduce((sum, p) => sum + p.price, 0);

              return (
                <article
                  key={col.id}
                  className="bg-white border border-[#E5E7EB] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#6B7280] mb-3">
                      <span className="font-mono-num">
                        0{idx + 1}. {col.styleTag}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#161A1D] mb-2.5">
                      {col.title}
                    </h3>

                    <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
                      {col.summary}
                    </p>

                    <div className="border-t border-[#F3F4F6] pt-4 space-y-2.5">
                      {colProducts.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-baseline justify-between gap-3 text-xs"
                        >
                          <span className="text-[#161A1D] font-medium truncate">
                            {item.brand} · {item.name}
                          </span>
                          <span className="font-mono-num text-[#4B5563] shrink-0">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-[#6B7280]">{col.areaEstimate}</span>
                      <span className="font-mono-num text-base font-bold text-[#161A1D]">
                        {formatPrice(bundleTotal)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onFilterByCollection(col)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#161A1D] border border-[#D1D5DB] hover:border-[#1B5E3F] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <span>Показать в каталоге</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddCollectionBundle(col.productIds)}
                        className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-white bg-[#1B5E3F] hover:bg-[#144730] rounded-lg transition-colors whitespace-nowrap"
                      >
                        Добавить набор
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hypermarkets & Delivery Terms */}
      <section id="stores" className="py-12 lg:py-16 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="mb-6">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#161A1D] tracking-tight">
                  Гипермаркеты и пункты самовывоза
                </h2>
                <p className="text-sm text-[#6B7280] mt-1.5">
                  Собственные склады, выставочные залы сантехники и цехи распила и колеровки
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {HYPERMARKETS.map((store) => (
                  <div
                    key={store.id}
                    className="border border-[#E5E7EB] rounded-xl p-5 bg-white flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-base font-bold text-[#161A1D]">
                          {store.name}
                        </h3>
                        <MapPin className="w-4 h-4 text-[#1B5E3F] shrink-0 mt-0.5" />
                      </div>
                      <p className="text-sm text-[#4B5563] mt-1.5">{store.address}</p>
                      <p className="text-xs text-[#6B7280] mt-2 font-mono-num">
                        {store.hours} · {store.phone}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F3F4F6] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#1B5E3F] font-medium">
                      <span>{store.pickupWindow}</span>
                      {store.hasTintingStudio && (
                        <span className="inline-flex items-center gap-1 text-[#4B5563]">
                          <Check className="w-3.5 h-3.5 text-[#1B5E3F]" />
                          Колеровка
                        </span>
                      )}
                      {store.hasTimberCutting && (
                        <span className="inline-flex items-center gap-1 text-[#4B5563]">
                          <Check className="w-3.5 h-3.5 text-[#1B5E3F]" />
                          Распил
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Terms Card */}
            <div
              id="delivery"
              className="lg:col-span-4 bg-[#F6F7F6] border border-[#E5E7EB] rounded-xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1B5E3F] text-white flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#161A1D]">
                    Доставка и оплата
                  </h3>
                  <p className="text-xs text-[#6B7280]">По Бишкеку, Чуйской области и г. Ош</p>
                </div>
              </div>

              <dl className="space-y-3.5 text-sm border-t border-[#E5E7EB] pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#4B5563]">Заказ от {formatPrice(FREE_DELIVERY_THRESHOLD)}</dt>
                  <dd className="font-mono-num font-semibold text-[#1B5E3F]">Бесплатно</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#4B5563]">Стандартная доставка (до 1.5 т)</dt>
                  <dd className="font-mono-num font-semibold text-[#161A1D]">
                    {formatPrice(STANDARD_DELIVERY_FEE)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#4B5563]">Самовывоз из гипермаркета</dt>
                  <dd className="font-mono-num font-semibold text-[#1B5E3F]">0 сом · за 2 ч</dd>
                </div>
              </dl>

              <p className="text-xs text-[#6B7280] leading-relaxed border-t border-[#E5E7EB] pt-4">
                Принимаем карты Элкарт, Visa / Mastercard, переводы через MBank и О!Деньги, а также оплату наличными или по QR при получении на объекте.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
