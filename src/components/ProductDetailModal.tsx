import { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { Product } from '../types/catalog';
import {
  buildSingleProductWhatsAppUrl,
  calculateDiscountPercent,
  formatRupiah,
} from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, finishing: string) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductDetailModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedFinishing, setSelectedFinishing] = useState('');
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!product) return;
    setActivePhotoIndex(0);
    setSelectedFinishing(product.finishingOptions[0]?.name ?? 'Natural Walnut');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activePhoto = product.gallery[activePhotoIndex] ?? product.gallery[0];
  const activeFinishObj =
    product.finishingOptions.find((f) => f.name === selectedFinishing) ??
    product.finishingOptions[0];
  const discountPercent = calculateDiscountPercent(
    product.price,
    product.originalPrice,
  );
  const whatsappUrl = buildSingleProductWhatsAppUrl(product, selectedFinishing);

  const handlePrevPhoto = () => {
    setActivePhotoIndex(
      (prev) => (prev - 1 + product.gallery.length) % product.gallery.length,
    );
  };

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % product.gallery.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handlePrevPhoto();
      else handleNextPhoto();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#1C130E]/55 backdrop-blur-[2px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-4xl bg-[#FAF9F6] rounded-t-3xl md:rounded-2xl max-h-[93dvh] md:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-[#5C4033]/12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Grab Handle + Modal Top Bar */}
        <div className="shrink-0 bg-[#FAF9F6] border-b border-[#5C4033]/10 px-4 sm:px-6 pt-2.5 pb-3 md:py-3.5">
          <div
            className="w-10 h-1 rounded-full bg-[#5C4033]/20 mx-auto mb-2.5 md:hidden"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#8C6D59] truncate">
                Detail Produk · {product.category}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? 'Hapus dari favorit' : 'Simpan ke favorit'
                }
                aria-pressed={isWishlisted}
                className="min-h-[44px] min-w-[44px] rounded-xl border border-[#5C4033]/15 bg-white flex items-center justify-center text-[#5C4033] hover:bg-[#5C4033]/5 active:scale-95 transition-all cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted ? 'fill-[#C88A55] text-[#C88A55]' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail produk"
                className="min-h-[44px] min-w-[44px] rounded-xl border border-[#5C4033]/15 bg-white flex items-center justify-center text-[#1F2937] hover:bg-[#5C4033]/5 active:scale-95 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Detail Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-4 sm:p-6">
            {/* Left: Interactive Photo Gallery */}
            <div className="md:col-span-6 space-y-3">
              <div
                className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFECE6] border border-[#5C4033]/10 select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <ResilientImage
                  src={activePhoto.url}
                  alt={`${product.name} - ${activePhoto.label}`}
                  objectPosition={activePhoto.objectPosition}
                  scaleClass={activePhoto.scaleClass}
                  priority
                  className="transition-all duration-300"
                />

                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#1C130E]/70 backdrop-blur-xs text-white text-xs font-medium">
                  {activePhoto.label}
                </span>

                <button
                  type="button"
                  onClick={handlePrevPhoto}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/88 hover:bg-white text-[#5C4033] shadow-sm flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextPhoto}
                  aria-label="Foto berikutnya"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/88 hover:bg-white text-[#5C4033] shadow-sm flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-2.5">
                {product.gallery.map((view, idx) => {
                  const active = idx === activePhotoIndex;
                  return (
                    <button
                      key={view.label}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`group relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        active
                          ? 'border-[#5C4033] shadow-sm'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={view.url}
                        alt={view.label}
                        objectPosition={view.objectPosition}
                        scaleClass={view.scaleClass}
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1 text-[10px] font-medium text-white truncate">
                        {view.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Core Info, Finishing Selector & Specs */}
            <div className="md:col-span-6 space-y-5">
              {/* Header & Stock + Rating */}
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mb-2">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      product.stockStatus === 'Ready Stock'
                        ? 'text-emerald-700'
                        : 'text-[#B0723F]'
                    }`}
                  >
                    {product.stockStatus === 'Ready Stock' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {product.stockStatus}
                  </span>
                  <span className="text-[#9CA3AF]" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#1F2937] tabular-nums">
                    <Star
                      className="w-3.5 h-3.5 fill-[#C88A55] text-[#C88A55]"
                      aria-hidden="true"
                    />
                    {product.rating.toFixed(1)} ({product.reviewCount} ulasan)
                  </span>
                  <span className="text-[#9CA3AF]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#6B7280] tabular-nums">
                    {product.soldCount} terjual
                  </span>
                </div>

                <h2
                  id="detail-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold text-[#1F2937] leading-snug"
                >
                  {product.name}
                </h2>

                <div className="mt-3 flex items-baseline flex-wrap gap-2.5">
                  <span className="text-2xl font-bold text-[#5C4033] tabular-nums">
                    {formatRupiah(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-sm text-[#9CA3AF] line-through tabular-nums">
                        {formatRupiah(product.originalPrice)}
                      </span>
                      {discountPercent && (
                        <span className="text-xs font-semibold text-[#B0723F]">
                          Hemat {discountPercent}%
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Finishing Variant Selector */}
              <div className="pt-4 border-t border-[#5C4033]/10">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-semibold text-[#1F2937]">
                    Pilihan Warna Finishing
                  </span>
                  <span className="text-xs font-semibold text-[#5C4033]">
                    {selectedFinishing}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.finishingOptions.map((option) => {
                    const isSelected = option.name === selectedFinishing;
                    return (
                      <button
                        key={option.name}
                        type="button"
                        onClick={() => setSelectedFinishing(option.name)}
                        aria-pressed={isSelected}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#5C4033] bg-[#5C4033]/8 text-[#5C4033] font-semibold'
                            : 'border-[#5C4033]/15 bg-white text-[#4B5563] hover:border-[#5C4033]/40'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/15 shrink-0 flex items-center justify-center"
                          style={{ backgroundColor: option.hex }}
                          aria-hidden="true"
                        >
                          {isSelected && (
                            <Check
                              className={`w-2.5 h-2.5 ${
                                option.name === 'Duco Putih'
                                  ? 'text-[#5C4033]'
                                  : 'text-white'
                              }`}
                              strokeWidth={3}
                            />
                          )}
                        </span>
                        <span className="whitespace-nowrap">{option.name}</span>
                      </button>
                    );
                  })}
                </div>
                {activeFinishObj && (
                  <p className="text-xs text-[#6B7280] mt-2">
                    {activeFinishObj.note}
                  </p>
                )}
              </div>

              {/* Complete Specifications Table */}
              <div className="pt-4 border-t border-[#5C4033]/10">
                <h3 className="font-sans text-xs font-semibold text-[#1F2937] mb-3">
                  Spesifikasi Lengkap
                </h3>
                <dl className="bg-white rounded-xl border border-[#5C4033]/10 divide-y divide-[#5C4033]/8 text-xs sm:text-[13px]">
                  <div className="grid grid-cols-12 gap-2 px-3.5 py-2.5">
                    <dt className="col-span-4 text-[#6B7280]">Material Utama</dt>
                    <dd className="col-span-8 font-medium text-[#1F2937]">
                      {product.material}
                    </dd>
                  </div>
                  <div className="grid grid-cols-12 gap-2 px-3.5 py-2.5">
                    <dt className="col-span-4 text-[#6B7280]">Dimensi (P×L×T)</dt>
                    <dd className="col-span-8 font-medium text-[#1F2937] tabular-nums">
                      {product.dimensions}
                    </dd>
                  </div>
                  <div className="grid grid-cols-12 gap-2 px-3.5 py-2.5">
                    <dt className="col-span-4 text-[#6B7280]">Berat Produk</dt>
                    <dd className="col-span-8 font-medium text-[#1F2937] tabular-nums">
                      {product.weight}
                    </dd>
                  </div>
                  <div className="grid grid-cols-12 gap-2 px-3.5 py-2.5">
                    <dt className="col-span-4 text-[#6B7280]">Garansi</dt>
                    <dd className="col-span-8 font-medium text-[#5C4033] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#C88A55]" />
                      <span>{product.warranty}</span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Description & Highlights */}
              <div className="pt-4 border-t border-[#5C4033]/10 space-y-3">
                <h3 className="font-sans text-xs font-semibold text-[#1F2937]">
                  Keunggulan Produk
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {product.description}
                </p>
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#374151]">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#C88A55] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom CTA Bar */}
        <div className="shrink-0 bg-white border-t border-[#5C4033]/12 px-4 sm:px-6 py-3 pb-safe">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onAddToCart(product, selectedFinishing)}
              className="min-h-[48px] px-4 rounded-xl bg-[#5C4033] hover:bg-[#462F25] active:scale-[0.99] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span>Tambah ke Daftar Pesanan</span>
            </button>
            <a
              href={whatsappUrl}
              rel="noopener noreferrer"
              className="min-h-[48px] px-4 rounded-xl bg-[#1E7E4C] hover:bg-[#17643C] active:scale-[0.99] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <MessageCircle className="w-[18px] h-[18px]" />
              <span>Pesan via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
