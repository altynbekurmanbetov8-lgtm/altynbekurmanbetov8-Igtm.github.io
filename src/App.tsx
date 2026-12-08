import { Check } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CollectionsAndStores } from './components/CollectionsAndStores';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS } from './data/catalog';
import type {
  CartItem,
  DepartmentId,
  InteriorCollection,
  OrderReceipt,
  Product,
} from './types/store';

const STORAGE_CART_KEY = 'tvoy_stroydom_cart_v1';
const STORAGE_FAVS_KEY = 'tvoy_stroydom_favs_v1';
const STORAGE_ORDER_KEY = 'tvoy_stroydom_last_order_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [lastOrder, setLastOrder] = useState<OrderReceipt | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDER_KEY);
      return saved ? (JSON.parse(saved) as OrderReceipt) : null;
    } catch {
      return null;
    }
  });

  const [activeDepartment, setActiveDepartment] = useState<DepartmentId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<InteriorCollection | null>(
    null,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (productId: string, variantId: string, qty = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !product.inStock) return;

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.variantId === variantId,
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + qty }
            : item,
        );
      }
      return [...prev, { productId, variantId, quantity: qty }];
    });

    setToastMessage(`Добавлено в корзину: ${product.brand}`);
  };

  const handleUpdateCartQuantity = (
    productId: string,
    variantId: string,
    delta: number,
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId),
      ),
    );
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const handleFilterByCollection = (collection: InteriorCollection) => {
    setSelectedCollection(collection);
    setActiveDepartment('all');
    setSearchQuery('');
    scrollToSection('catalog');
  };

  const handleAddCollectionBundle = (productIds: string[]) => {
    productIds.forEach((id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (product && product.inStock) {
        handleAddToCart(product.id, product.variants[0]?.id ?? 'default', 1);
      }
    });
    setToastMessage('Материалы из подборки добавлены в корзину');
    setIsCartOpen(true);
  };

  const handleOrderConfirmed = (receipt: OrderReceipt) => {
    setLastOrder(receipt);
    try {
      localStorage.setItem(STORAGE_ORDER_KEY, JSON.stringify(receipt));
    } catch {
      // ignore storage errors
    }
  };

  const { cartCount, cartTotal } = useMemo(() => {
    return cart.reduce(
      (acc, entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return acc;
        const variant =
          product.variants.find((v) => v.id === entry.variantId) ?? product.variants[0];
        const unitPrice = product.price + (variant?.priceDelta ?? 0);
        return {
          cartCount: acc.cartCount + entry.quantity,
          cartTotal: acc.cartTotal + unitPrice * entry.quantity,
        };
      },
      { cartCount: 0, cartTotal: 0 },
    );
  }, [cart]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#161A1D]">
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectSection={scrollToSection}
      />

      <main className="flex-1">
        <Hero
          onBrowseCatalog={() => scrollToSection('catalog')}
          onBrowseCollections={() => scrollToSection('collections')}
        />

        <CatalogSection
          products={PRODUCTS}
          activeDepartment={activeDepartment}
          onChangeDepartment={(dept) => {
            setSelectedCollection(null);
            setActiveDepartment(dept);
          }}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateCartQuantity={handleUpdateCartQuantity}
          onSelectProduct={setSelectedProduct}
          selectedCollectionProductIds={selectedCollection?.productIds ?? null}
          selectedCollectionTitle={selectedCollection?.title ?? null}
          onClearCollectionFilter={() => setSelectedCollection(null)}
        />

        <CollectionsAndStores
          products={PRODUCTS}
          onFilterByCollection={handleFilterByCollection}
          onAddCollectionBundle={handleAddCollectionBundle}
        />
      </main>

      <Footer
        onSelectDepartment={(dept) => {
          setSelectedCollection(null);
          setActiveDepartment(dept);
          scrollToSection('catalog');
        }}
        onScrollTo={scrollToSection}
      />

      <ProductModal
        product={selectedProduct}
        isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={PRODUCTS}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        lastOrder={lastOrder}
        onOrderConfirmed={handleOrderConfirmed}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#161A1D] text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-lg shadow-lg flex items-center gap-2.5"
        >
          <Check className="w-4 h-4 text-[#4ADE80] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
