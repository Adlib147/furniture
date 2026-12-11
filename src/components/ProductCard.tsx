import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types/catalog';
import { calculateDiscountPercent, formatRupiah } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product) => void;
  onQuickAddCart: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onQuickAddCart,
}: ProductCardProps) {
  const primaryImage = product.gallery[0];
  const discountPercent = calculateDiscountPercent(
    product.price,
    product.originalPrice,
  );

  const badgeTone =
    product.badge === 'Promo'
      ? 'bg-[#C88A55] text-white'
      : product.badge === 'Best Seller'
        ? 'bg-[#5C4033] text-white'
        : 'bg-white/92 text-[#5C4033] backdrop-blur-xs';

  return (
    <article className="group bg-white rounded-xl border border-[#5C4033]/10 overflow-hidden shadow-[0_2px_12px_rgba(92,64,51,0.04)] hover:shadow-[0_12px_28px_rgba(92,64,51,0.1)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      {/* Image Container (4:3) */}
      <div className="relative aspect-[4/3] bg-[#F2EFE9] overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`Lihat detail ${product.name}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5C4033]"
        >
          <ResilientImage
            src={primaryImage.url}
            alt={product.name}
            objectPosition={primaryImage.objectPosition}
            scaleClass={`${primaryImage.scaleClass || 'scale-100'} group-hover:scale-[1.04] transition-transform duration-300`}
          />
        </button>

        {/* Single Subtle Label Badge */}
        <span
          className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-tight shadow-xs pointer-events-none ${badgeTone}`}
        >
          {product.badge === 'Promo' && discountPercent
            ? `Hemat ${discountPercent}%`
            : product.badge}
        </span>

        {/* Wishlist Toggle (44x44 touch target) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={
            isWishlisted
              ? `Hapus ${product.name} dari favorit`
              : `Simpan ${product.name} ke favorit`
          }
          aria-pressed={isWishlisted}
          className="absolute top-1.5 right-1.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full cursor-pointer active:scale-90 transition-transform"
        >
          <span className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs shadow-xs flex items-center justify-center">
            <Heart
              className={`w-[18px] h-[18px] transition-colors ${
                isWishlisted
                  ? 'fill-[#C88A55] text-[#C88A55]'
                  : 'text-[#5C4033]/70 hover:text-[#5C4033]'
              }`}
            />
          </span>
        </button>
      </div>

      {/* Product Info */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#8C6D59] mb-1">
          <span className="truncate font-medium">{product.category}</span>
          <span className="inline-flex items-center gap-0.5 shrink-0 tabular-nums text-[#5C4033] font-medium">
            <Star className="w-3 h-3 fill-[#C88A55] text-[#C88A55]" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-sans text-[13.5px] sm:text-[15px] font-semibold text-[#1F2937] leading-snug line-clamp-2 min-h-[2.45rem] sm:min-h-[2.65rem] group-hover:text-[#5C4033] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="text-[11px] sm:text-xs text-[#6B7280] mt-1 line-clamp-1">
          {product.shortSpec}
        </p>

        {/* Price Block */}
        <div className="mt-3 pt-2.5 border-t border-[#5C4033]/8">
          <div className="min-h-[16px]">
            {product.originalPrice && (
              <p className="text-[11px] text-[#9CA3AF] line-through tabular-nums">
                {formatRupiah(product.originalPrice)}
              </p>
            )}
          </div>
          <p className="text-sm sm:text-base font-bold text-[#5C4033] tabular-nums">
            {formatRupiah(product.price)}
          </p>
        </div>

        {/* Action Row (>= 44px touch targets) */}
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            className="flex-1 min-h-[44px] px-3 rounded-xl border border-[#5C4033]/20 text-[#5C4033] hover:bg-[#5C4033]/6 active:scale-[0.98] text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            Detail
          </button>
          <button
            type="button"
            onClick={() => onQuickAddCart(product)}
            aria-label={`Tambah ${product.name} ke keranjang`}
            title="Tambah ke Keranjang"
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-[#5C4033] hover:bg-[#462F25] active:scale-[0.96] text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </article>
  );
}
