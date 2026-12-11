import { useCallback, useMemo, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw, Search } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { CartDrawer } from './components/CartDrawer';
import { CategoriesView } from './components/CategoriesView';
import { ContactView } from './components/ContactView';
import { FavoritesView } from './components/FavoritesView';
import { FilterSortBar } from './components/FilterSortBar';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS } from './data/products';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  AppTab,
  CartItem,
  CategoryFilter,
  Product,
  ProductCategory,
  SortOption,
} from './types/catalog';
import { STORE_NAME, STORE_SUBTITLE } from './utils/formatters';

interface ToastState {
  message: string;
  showCartAction?: boolean;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('beranda');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('Semua');
  const [sortBy, setSortBy] = useState<SortOption>('terbaru');
  const [searchQuery, setSearchQuery] = useState('');

  const [wishlistIds, setWishlistIds] = useLocalStorage<string[]>(
    'furniture_mebel_wishlist_v1',
    [],
  );
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>(
    'furniture_mebel_cart_v1',
    [],
  );

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const catalogSectionRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback((next: ToastState) => {
    setToast(next);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Semua' || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.material.toLowerCase().includes(query) ||
        product.shortSpec.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.badge.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'harga-terendah':
          return a.price - b.price;
        case 'harga-tertinggi':
          return b.price - a.price;
        case 'terlaris':
          return b.soldCount - a.soldCount;
        case 'terbaru':
        default:
          return b.newestRank - a.newestRank;
      }
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        showToast({
          message: exists
            ? 'Produk dihapus dari daftar favorit'
            : 'Produk disimpan ke daftar favorit',
        });
        return exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
      });
    },
    [setWishlistIds, showToast],
  );

  const handleAddToCart = useCallback(
    (product: Product, finishing?: string) => {
      const chosenFinishing =
        finishing || product.finishingOptions[0]?.name || 'Natural Walnut';

      setCartItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === product.id && item.finishing === chosenFinishing,
        );
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        }
        return [
          ...prev,
          { productId: product.id, finishing: chosenFinishing, quantity: 1 },
        ];
      });

      showToast({
        message: `${product.name} ditambahkan ke pesanan`,
        showCartAction: true,
      });
    },
    [setCartItems, showToast],
  );

  const handleUpdateCartQuantity = useCallback(
    (productId: string, finishing: string, delta: number) => {
      setCartItems((prev) =>
        prev
          .map((item) => {
            if (item.productId === productId && item.finishing === finishing) {
              return { ...item, quantity: item.quantity + delta };
            }
            return item;
          })
          .filter((item) => item.quantity > 0),
      );
    },
    [setCartItems],
  );

  const handleRemoveCartItem = useCallback(
    (productId: string, finishing: string) => {
      setCartItems((prev) =>
        prev.filter(
          (item) =>
            !(item.productId === productId && item.finishing === finishing),
        ),
      );
    },
    [setCartItems],
  );

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  const scrollToCatalog = useCallback(() => {
    window.requestAnimationFrame(() => {
      catalogSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, []);

  const handleHeroCollectionClick = useCallback(
    (category: CategoryFilter) => {
      setSelectedCategory(category);
      setActiveTab('beranda');
      scrollToCatalog();
    },
    [scrollToCatalog],
  );

  const handleCategoryTabPick = useCallback((category: ProductCategory) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setActiveTab('beranda');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleTabChange = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory('Semua');
    setSearchQuery('');
    setSortBy('terbaru');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF9F6] text-[#1F2937]">
      <Header
        activeTab={activeTab}
        onTabChange={handleTabChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-24 md:pb-14">
        {activeTab === 'beranda' && (
          <div className="space-y-6 sm:space-y-8">
            <HeroBanner onSelectCollection={handleHeroCollectionClick} />

            <section
              ref={catalogSectionRef}
              aria-label="Katalog produk furniture dan mebel"
              className="scroll-mt-20 space-y-5"
            >
              <FilterSortBar
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                totalResults={filteredProducts.length}
              />

              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#5C4033]/10 p-8 sm:p-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#5C4033]/8 text-[#5C4033] flex items-center justify-center mx-auto">
                    <Search className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#1F2937]">
                    Produk Tidak Ditemukan
                  </h2>
                  <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                    Tidak ada koleksi yang cocok dengan kata kunci atau kategori
                    yang dipilih. Coba kata kunci bahan seperti jati, mahoni,
                    atau trembesi.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#5C4033] text-white text-sm font-semibold mt-1 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset Filter</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onOpenDetail={setActiveProduct}
                      onQuickAddCart={(item) => handleAddToCart(item)}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'kategori' && (
          <CategoriesView
            products={PRODUCTS}
            onSelectCategory={handleCategoryTabPick}
          />
        )}

        {activeTab === 'favorit' && (
          <FavoritesView
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onOpenDetail={setActiveProduct}
            onQuickAddCart={(item) => handleAddToCart(item)}
            onExploreCatalog={() => handleTabChange('beranda')}
          />
        )}

        {activeTab === 'kontak' && <ContactView />}
      </main>

      {/* Quiet Editorial Footer (Desktop & Tablet) */}
      <footer className="hidden md:block border-t border-[#5C4033]/10 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div>
            <span className="font-serif text-base font-semibold text-[#5C4033]">
              {STORE_NAME}
            </span>
            <span className="mx-2 text-[#5C4033]/30" aria-hidden="true">
              ·
            </span>
            <span>{STORE_SUBTITLE}</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleTabChange('kategori')}
              className="hover:text-[#5C4033] transition-colors cursor-pointer"
            >
              Kategori
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('favorit')}
              className="hover:text-[#5C4033] transition-colors cursor-pointer"
            >
              Favorit
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('kontak')}
              className="hover:text-[#5C4033] transition-colors cursor-pointer"
            >
              Workshop &amp; Custom
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        wishlistCount={wishlistIds.length}
      />

      {/* Product Detail Slide-Up Drawer / Modal */}
      <ProductDetailModal
        product={activeProduct}
        isWishlisted={
          activeProduct ? wishlistIds.includes(activeProduct.id) : false
        }
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={(product, finishing) => {
          handleAddToCart(product, finishing);
        }}
      />

      {/* Cart / Order Summary Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        products={PRODUCTS}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-4 right-4 sm:left-auto sm:right-6 bottom-20 md:bottom-6 z-40 sm:max-w-sm bg-[#2B1E17] text-[#FAF9F6] px-4 py-3 rounded-xl shadow-xl flex items-center justify-between gap-3 border border-white/10"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <CheckCircle2
              className="w-4 h-4 text-[#E8C19A] shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-medium truncate">
              {toast.message}
            </span>
          </div>
          {toast.showCartAction && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setIsCartOpen(true);
              }}
              className="text-xs font-semibold text-[#E8C19A] hover:text-white whitespace-nowrap shrink-0 px-2 py-1 cursor-pointer"
            >
              Lihat
            </button>
          )}
        </div>
      )}
    </div>
  );
}
