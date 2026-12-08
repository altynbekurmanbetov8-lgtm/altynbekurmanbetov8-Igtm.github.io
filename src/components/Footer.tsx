import type { DepartmentId } from '../types/store';

interface FooterProps {
  onSelectDepartment: (dept: DepartmentId) => void;
  onScrollTo: (id: string) => void;
}

export function Footer({ onSelectDepartment, onScrollTo }: FooterProps) {
  return (
    <footer id="footer" className="bg-[#161A1D] text-white border-t border-[#262B30]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="font-display text-lg font-bold tracking-tight">
              Твой СтройДом
            </p>
            <p className="text-xs text-white/70 mt-3 leading-relaxed max-w-xs">
              Гипермаркет строительных материалов, отделки и сантехники в Бишкеке, Оше и с доставкой по Кыргызстану.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/90 mb-3">
              Отделы каталога
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectDepartment('tile')}
                  className="hover:text-white transition-colors"
                >
                  Плитка и керамогранит
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectDepartment('flooring')}
                  className="hover:text-white transition-colors"
                >
                  Напольные покрытия
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectDepartment('paint')}
                  className="hover:text-white transition-colors"
                >
                  Краски и двери
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectDepartment('plumbing')}
                  className="hover:text-white transition-colors"
                >
                  Сантехника
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/90 mb-3">
              Покупателям
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('collections')}
                  className="hover:text-white transition-colors"
                >
                  Готовые интерьеры
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('stores')}
                  className="hover:text-white transition-colors"
                >
                  Адреса гипермаркетов
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('delivery')}
                  className="hover:text-white transition-colors"
                >
                  Доставка и самовывоз
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/90 mb-3">
              Служба поддержки
            </h4>
            <p className="font-mono-num text-sm font-semibold text-white">
              +996 (312) 90-14-00
            </p>
            <p className="text-xs text-white/70 mt-1.5">
              Ежедневно, без выходных · order@tvoystroydom.kg
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Твой СтройДом · Кыргызстан. Все права защищены.</p>
          <p>Цены указаны в сомах (KGS) с учётом НДС. Наличие обновляется в реальном времени.</p>
        </div>
      </div>
    </footer>
  );
}
