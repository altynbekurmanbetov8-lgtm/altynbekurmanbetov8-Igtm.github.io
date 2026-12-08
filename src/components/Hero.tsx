import { ArrowRight } from 'lucide-react';
import { HERO_SHOWROOM_IMAGE } from '../data/catalog';

interface HeroProps {
  onBrowseCatalog: () => void;
  onBrowseCollections: () => void;
}

const SERVICE_STRIP = [
  {
    metric: '120 000+',
    label: 'Строительных и отделочных позиций в сети',
  },
  {
    metric: 'За 2 часа',
    label: 'Экспресс-выдача заказов со склада гипермаркета',
  },
  {
    metric: 'Колеровка',
    label: 'Точный подбор оттенков краски и распил плит в зале',
  },
  {
    metric: '100 дней',
    label: 'Возврат неиспользованных материалов в заводской упаковке',
  },
];

export function Hero({ onBrowseCatalog, onBrowseCollections }: HeroProps) {
  return (
    <section id="top" className="bg-[#F6F7F6] border-b border-[#E5E7EB]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E5E7EB] rounded-xl p-7 sm:p-9">
            <div>
              <p className="text-xs font-medium text-[#1B5E3F] tracking-wide mb-4">
                Гипермаркет ремонта и отделки · Бишкек, Ош и регионы КР
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-[#161A1D] text-balance mb-5">
                Строительные материалы для дома, который строится надолго
              </h1>
              <p className="text-base text-[#4B5563] leading-relaxed max-w-md mb-8">
                Крупноформатный керамогранит, инженерный дуб, профессиональные сухие смеси и сантехника ведущих производителей с прямым наличием в гипермаркетах.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1B5E3F] hover:bg-[#144730] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Перейти в каталог</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onBrowseCollections}
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#161A1D] hover:text-[#1B5E3F] border border-[#D1D5DB] hover:border-[#1B5E3F] bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Готовые интерьеры
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-[#E5E7EB] min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
            <img
              src={HERO_SHOWROOM_IMAGE}
              alt="Экспозиция отделочных материалов, керамогранита и сантехники в шоуруме Твой СтройДом"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div>
                <p className="text-xs text-white/80 mb-1">
                  Шоурум материалов · Бишкек, пр. Ч. Айтматова и ул. Анкара
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-balance">
                  Натуральные образцы камня, дерева и латуни в одном пространстве
                </p>
              </div>
              <span className="font-mono-num text-xs text-white/90 whitespace-nowrap shrink-0">
                4 комплекса в КР
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {SERVICE_STRIP.map((item) => (
            <div
              key={item.metric}
              className="bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 flex flex-col justify-between"
            >
              <span className="font-display text-xl font-bold text-[#161A1D] tabular-nums">
                {item.metric}
              </span>
              <span className="text-xs text-[#6B7280] mt-1 leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
