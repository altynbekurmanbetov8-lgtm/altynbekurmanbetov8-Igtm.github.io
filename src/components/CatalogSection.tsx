import {
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { DEPARTMENTS, formatPrice, HYPERMARKETS } from '../data/catalog';
import type {
  CartItem,
  DepartmentId,
  Product,
  SortOption,
} from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  products: Product[];
  activeDepartment: DepartmentId;
  onChangeDepartment: (dept: DepartmentId) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
  cart: CartItem[];
  onAddToCart: (productId: string, variantId: string, qty?: number) => void;
  onUpdateCartQuantity: (productId: string, variantId: string, delta: number) => void;
  onSelectProduct: (product: Product) => void;
  selectedCollectionProductIds: string[] | null;
  selectedCollectionTitle: string | null;
  onClearCollectionFilter: () => void;
}

type PriceRangeId = 'all' | 'under_3000' | '3000_15000' | 'over_15000';

export function CatalogSection({
  products,
  activeDepartment,
  onChangeDepartment,
  searchQuery,
  onChangeSearch,
  favorites,
  onToggleFavorite,
  cart,
  onAddToCart,
  onUpdateCartQuantity,
  onSelectProduct,
  selectedCollectionProductIds,
  selectedCollectionTitle,
  onClearCollectionFilter,
}: CatalogSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedStoreId, setSelectedStoreId] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => set.add(p.brand));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'ru'));
  }, [products]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  const resetAllFilters = () => {
    onChangeDepartment('all');
    onChangeSearch('');
    setInStockOnly(false);
    setFavoritesOnly(false);
    setSelectedBrands([]);
    setSelectedStoreId('all');
    setPriceRange('all');
    setSortBy('popular');
    onClearCollectionFilter();
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedCollectionProductIds && !selectedCollectionProductIds.includes(product.id)) {
        return false;
      }
      if (activeDepartment !== 'all' && product.department !== activeDepartment) {
        return false;
      }
      if (inStockOnly && !product.inStock) {
        return false;
      }
      if (favoritesOnly && !favorites.includes(product.id)) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }
      if (selectedStoreId !== 'all') {
        const storeStock = product.stockByStore.find((s) => s.storeId === selectedStoreId);
        if (!storeStock || storeStock.quantity <= 0) {
          return false;
        }
      }
      if (priceRange === 'under_3000' && product.price >= 3000) return false;
      if (priceRange === '3000_15000' && (product.price < 3000 || product.price > 15000)) {
        return false;
      }
      if (priceRange === 'over_15000' && product.price <= 15000) return false;

      if (query) {
        const hay = `${product.name} ${product.brand} ${product.sku} ${product.departmentLabel} ${product.shortSpec}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating || b.reviewCount - a.reviewCount;
      // popular
      return Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)) || b.reviewCount - a.reviewCount;
    });
  }, [
    products,
    selectedCollectionProductIds,
    activeDepartment,
    inStockOnly,
    favoritesOnly,
    favorites,
    selectedBrands,
    selectedStoreId,
    priceRange,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    activeDepartment !== 'all' ||
    searchQuery.trim() !== '' ||
    inStockOnly ||
    favoritesOnly ||
    selectedBrands.length > 0 ||
    selectedStoreId !== 'all' ||
    priceRange !== 'all' ||
    Boolean(selectedCollectionProductIds);

  const getDefaultCartItem = (product: Product) => {
    const defaultVariantId = product.variants[0]?.id ?? 'default';
    return cart.find(
      (item) => item.productId === product.id && item.variantId === defaultVariantId,
    );
  };

  return (
    <section id="catalog" className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E7EB]">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#161A1D] tracking-tight">
              Каталог строительных материалов
            </h2>
            <p className="text-sm text-[#6B7280] mt-1.5">
              Актуальные цены в сомах, технические характеристики и остатки в гипермаркетах Кыргызстана
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-80 lg:w-96">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.8}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Поиск по названию, бренду или артикулу..."
                aria-label="Поиск по каталогу"
                className="w-full h-11 pl-10 pr-9 text-sm bg-[#F6F7F6] border border-[#D1D5DB] rounded-lg text-[#161A1D] placeholder:text-[#6B7280] focus:bg-white focus:border-[#1B5E3F] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeSearch('')}
                  aria-label="Очистить поиск"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7280] hover:text-[#161A1D]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFavoritesOnly((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-2 px-4 h-11 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                favoritesOnly
                  ? 'bg-[#1B5E3F] text-white border-[#1B5E3F]'
                  : 'bg-white text-[#161A1D] border-[#D1D5DB] hover:border-[#1B5E3F]'
              }`}
            >
              <Heart
                className="w-4 h-4"
                fill={favoritesOnly ? 'currentColor' : 'none'}
                strokeWidth={1.8}
              />
              <span>Избранное</span>
              <span className="font-mono-num text-xs opacity-80">({favorites.length})</span>
            </button>
          </div>
        </div>

        {/* Department Tabs & Sort Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-5 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {DEPARTMENTS.map((dept) => {
              const active = activeDepartment === dept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => onChangeDepartment(dept.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-[#161A1D] text-white'
                      : 'bg-[#F6F7F6] text-[#4B5563] hover:text-[#161A1D] hover:bg-[#ECEEED]'
                  }`}
                >
                  {dept.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#D1D5DB] rounded-lg text-[#161A1D] min-h-[40px]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Фильтры</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-xs text-[#6B7280] whitespace-nowrap">
                Сортировка:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 text-xs sm:text-sm bg-white border border-[#D1D5DB] rounded-lg text-[#161A1D] font-medium"
              >
                <option value="popular">По популярности</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
                <option value="rating">По рейтингу</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Collection Filter Strip */}
        {selectedCollectionTitle && (
          <div className="mt-5 px-4 py-3 bg-[#F6F7F6] border border-[#E5E7EB] rounded-lg flex items-center justify-between gap-4">
            <p className="text-sm text-[#161A1D]">
              Показаны материалы из подборки{' '}
              <span className="font-semibold">«{selectedCollectionTitle}»</span>
            </p>
            <button
              type="button"
              onClick={onClearCollectionFilter}
              className="text-xs font-semibold text-[#1B5E3F] hover:underline whitespace-nowrap shrink-0"
            >
              Показать все товары
            </button>
          </div>
        )}

        {/* Main Sidebar + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          {/* Filters Sidebar */}
          <aside
            className={`lg:col-span-3 space-y-6 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="bg-[#F6F7F6] border border-[#E5E7EB] rounded-xl p-5 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[#161A1D]">
                  Параметры подбора
                </h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1B5E3F] hover:underline"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Сбросить</span>
                  </button>
                )}
              </div>

              {/* In Stock Switch */}
              <label className="flex items-center justify-between gap-3 cursor-pointer py-1">
                <span className="text-sm text-[#161A1D] font-medium">
                  Только в наличии сейчас
                </span>
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#1B5E3F] rounded"
                />
              </label>

              {/* Store Availability */}
              <div className="pt-4 border-t border-[#E5E7EB]">
                <label
                  htmlFor="store-filter"
                  className="block text-xs font-semibold text-[#4B5563] mb-2"
                >
                  Наличие в гипермаркете
                </label>
                <select
                  id="store-filter"
                  value={selectedStoreId}
                  onChange={(e) => setSelectedStoreId(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-lg text-[#161A1D]"
                >
                  <option value="all">Все комплексы Кыргызстана</option>
                  {HYPERMARKETS.map((store) => (
                    <option key={store.id} value={store.id}>
                      {store.name.replace('Твой СтройДом · ', '')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Presets */}
              <div className="pt-4 border-t border-[#E5E7EB]">
                <p className="text-xs font-semibold text-[#4B5563] mb-2.5">
                  Диапазон цены
                </p>
                <div className="space-y-2 text-sm">
                  {[
                    { id: 'all', label: 'Любая цена' },
                    { id: 'under_3000', label: 'До 3 000 сом' },
                    { id: '3000_15000', label: '3 000 – 15 000 сом' },
                    { id: 'over_15000', label: 'От 15 000 сом' },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center gap-2.5 cursor-pointer text-[#161A1D]"
                    >
                      <input
                        type="radio"
                        name="priceRange"
                        checked={priceRange === option.id}
                        onChange={() => setPriceRange(option.id as PriceRangeId)}
                        className="w-4 h-4 accent-[#1B5E3F]"
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Checkboxes */}
              <div className="pt-4 border-t border-[#E5E7EB]">
                <p className="text-xs font-semibold text-[#4B5563] mb-2.5">
                  Производитель
                </p>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {availableBrands.map((brand) => (
                    <label
                      key={brand}
                      className="flex items-center gap-2.5 cursor-pointer text-sm text-[#161A1D]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="w-4 h-4 accent-[#1B5E3F] rounded"
                      />
                      <span className="truncate">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-[#6B7280] font-mono-num">
                Найдено позиций: {filteredProducts.length}
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-[#F6F7F6] border border-[#E5E7EB] rounded-xl p-12 text-center">
                <h3 className="font-display text-lg font-semibold text-[#161A1D]">
                  По выбранным фильтрам товары не найдены
                </h3>
                <p className="text-sm text-[#6B7280] mt-2 max-w-md mx-auto">
                  Попробуйте изменить запрос, выбрать другой гипермаркет или сбросить установленные ограничения.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B5E3F] text-white text-sm font-medium rounded-lg hover:bg-[#144730] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Сбросить фильтры</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isFav = favorites.includes(product.id);
                  const cartEntry = getDefaultCartItem(product);
                  const discountPercent = product.oldPrice
                    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
                    : 0;

                  return (
                    <article
                      key={product.id}
                      className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      {/* 4:3 Image Container */}
                      <div className="relative aspect-[4/3] bg-[#F4F5F4] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="w-full h-full block text-left"
                          aria-label={`Открыть карточку товара ${product.name}`}
                        >
                          <ProductVisual product={product} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleFavorite(product.id)}
                          aria-label={
                            isFav
                              ? `Удалить ${product.name} из избранного`
                              : `Добавить ${product.name} в избранное`
                          }
                          className={`absolute top-3 right-3 w-9 h-9 rounded-lg flex items-center justify-center border transition-colors ${
                            isFav
                              ? 'bg-[#9B1C1C] text-white border-[#9B1C1C]'
                              : 'bg-white/90 text-[#4B5563] border-[#E5E7EB] hover:text-[#161A1D]'
                          }`}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={isFav ? 'currentColor' : 'none'}
                            strokeWidth={1.8}
                          />
                        </button>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          {/* Clean Unboxed Metadata */}
                          <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] mb-1.5">
                            <span className="truncate">
                              {product.brand} · арт.{' '}
                              <span className="font-mono-num">{product.sku}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#161A1D] font-mono-num shrink-0">
                              <Star className="w-3 h-3 text-[#B45309] fill-[#B45309]" />
                              {product.rating.toFixed(1)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left block w-full"
                          >
                            <h3 className="font-display text-base font-semibold text-[#161A1D] leading-snug line-clamp-2 group-hover:text-[#1B5E3F] transition-colors">
                              {product.name}
                            </h3>
                          </button>

                          <p className="text-xs text-[#6B7280] mt-2 line-clamp-1">
                            {product.shortSpec}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#F3F4F6] flex items-end justify-between gap-3">
                          <div>
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono-num text-lg font-bold text-[#161A1D]">
                                {formatPrice(product.price)}
                              </span>
                              {product.oldPrice && (
                                <span className="font-mono-num text-xs text-[#9CA3AF] line-through">
                                  {formatPrice(product.oldPrice)}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#6B7280] mt-0.5">
                              за {product.unitLabel}
                              {discountPercent > 0 && (
                                <span className="text-[#9B1C1C] font-semibold ml-2 font-mono-num">
                                  −{discountPercent}%
                                </span>
                              )}
                            </p>
                          </div>

                          {!product.inStock ? (
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="px-3.5 py-2 text-xs font-medium text-[#4B5563] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                            >
                              Под заказ
                            </button>
                          ) : cartEntry ? (
                            <div className="inline-flex items-center border border-[#1B5E3F] rounded-lg overflow-hidden h-10 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCartQuantity(product.id, cartEntry.variantId, -1)
                                }
                                aria-label="Уменьшить количество"
                                className="w-9 h-full flex items-center justify-center text-[#1B5E3F] hover:bg-[#1B5E3F]/10 transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-sm font-mono-num font-semibold text-[#161A1D]">
                                {cartEntry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCartQuantity(product.id, cartEntry.variantId, 1)
                                }
                                aria-label="Увеличить количество"
                                className="w-9 h-full flex items-center justify-center text-[#1B5E3F] hover:bg-[#1B5E3F]/10 transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                onAddToCart(product.id, product.variants[0]?.id ?? 'default', 1)
                              }
                              className="px-4 py-2 bg-[#1B5E3F] hover:bg-[#144730] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                            >
                              В корзину
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
