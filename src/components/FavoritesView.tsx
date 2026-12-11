import { Heart } from 'lucide-react';
import { Product } from '../types/catalog';
import { ProductCard } from './ProductCard';

interface FavoritesViewProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product) => void;
  onQuickAddCart: (product: Product) => void;
  onExploreCatalog: () => void;
}

export function FavoritesView({
  products,
  wishlistIds,
  onToggleWishlist,
  onOpenDetail,
  onQuickAddCart,
  onExploreCatalog,
}: FavoritesViewProps) {
  const favoriteProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#8C6D59] mb-1">
            Tersimpan di Perangkat Anda
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2937]">
            Daftar Favorit
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#6B7280] tabular-nums">
          {favoriteProducts.length} produk tersimpan
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#5C4033]/10 p-8 sm:p-12 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#C88A55]/12 text-[#C88A55] flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" strokeWidth={1.75} />
          </div>
          <h2 className="font-serif text-xl font-semibold text-[#1F2937]">
            Belum Ada Produk Favorit
          </h2>
          <p className="text-sm text-[#6B7280] max-w-md mx-auto leading-relaxed">
            Ketuk ikon hati pada produk yang Anda sukai agar tersimpan otomatis
            dan mudah dibandingkan sebelum memesan.
          </p>
          <button
            type="button"
            onClick={onExploreCatalog}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-xl bg-[#5C4033] hover:bg-[#462F25] text-white text-sm font-semibold mt-2 cursor-pointer transition-colors"
          >
            Jelajahi Katalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted
              onToggleWishlist={onToggleWishlist}
              onOpenDetail={onOpenDetail}
              onQuickAddCart={onQuickAddCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
