import { ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { formatPrice, FREE_DELIVERY_THRESHOLD } from '../data/catalog';

interface HeaderProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onSelectSection: (sectionId: string) => void;
}

export function Header({
  cartCount,
  cartTotal,
  onOpenCart,
  onSelectSection,
}: HeaderProps) {
  const [showPromo, setShowPromo] = useState(true);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onSelectSection(id);
  };

  return (
    <>
      {showPromo && (
        <div className="bg-[#1B5E3F] text-white h-9 px-4 flex items-center justify-center relative text-xs font-medium tracking-wide">
          <p className="truncate pr-8">
            Бесплатная доставка строительных материалов по Бишкеку при заказе от{' '}
            <span className="font-mono-num font-semibold">{formatPrice(FREE_DELIVERY_THRESHOLD)}</span>
          </p>
          <button
            type="button"
            onClick={() => setShowPromo(false)}
            aria-label="Скрыть уведомление о доставке"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'top')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#161A1D] whitespace-nowrap shrink-0"
          >
            Твой СтройДом
          </a>

          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
          >
            <a
              href="#catalog"
              onClick={(e) => handleNavClick(e, 'catalog')}
              className="hover:text-[#1B5E3F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Каталог
            </a>
            <a
              href="#collections"
              onClick={(e) => handleNavClick(e, 'collections')}
              className="hover:text-[#1B5E3F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Подборки
            </a>
            <a
              href="#stores"
              onClick={(e) => handleNavClick(e, 'stores')}
              className="hover:text-[#1B5E3F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Гипермаркеты
            </a>
            <a
              href="#delivery"
              onClick={(e) => handleNavClick(e, 'delivery')}
              className="hover:text-[#1B5E3F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Доставка
            </a>
            <a
              href="#footer"
              onClick={(e) => handleNavClick(e, 'footer')}
              className="hover:text-[#1B5E3F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Контакты
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#1B5E3F] hover:bg-[#144730] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span>Корзина</span>
              <span className="font-mono-num text-xs bg-white/15 px-1.5 py-0.5 rounded">
                {cartCount > 0 ? `${cartCount} · ${formatPrice(cartTotal)}` : '0'}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
