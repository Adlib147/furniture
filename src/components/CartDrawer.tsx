import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, Product } from '../types/catalog';
import {
  buildCartWhatsAppMessage,
  buildCartWhatsAppUrl,
  formatRupiah,
} from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  products: Product[];
  onUpdateQuantity: (
    productId: string,
    finishing: string,
    delta: number,
  ) => void;
  onRemoveItem: (productId: string, finishing: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter(
      (entry): entry is { item: CartItem; product: Product } => entry !== null,
    );

  const totalItems = resolvedItems.reduce(
    (sum, entry) => sum + entry.item.quantity,
    0,
  );
  const grandTotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.item.quantity,
    0,
  );

  const whatsappUrl = buildCartWhatsAppUrl(
    items,
    products,
    customerName,
    customerAddress,
    customerNote,
  );

  const handleCopySummary = async () => {
    const text = buildCartWhatsAppMessage(
      items,
      products,
      customerName,
      customerAddress,
      customerNote,
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be restricted in some WebViews
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-stretch justify-end bg-[#1C130E]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-md bg-[#FAF9F6] rounded-t-3xl md:rounded-none h-[92dvh] md:h-full flex flex-col overflow-hidden shadow-2xl border-t md:border-t-0 md:border-l border-[#5C4033]/12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 bg-white border-b border-[#5C4033]/10 px-5 pt-2.5 pb-3.5 md:py-4">
          <div
            className="w-10 h-1 rounded-full bg-[#5C4033]/20 mx-auto mb-2.5 md:hidden"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2
                id="cart-drawer-title"
                className="font-serif text-lg sm:text-xl font-semibold text-[#5C4033]"
              >
                Daftar Pesanan
              </h2>
              <p className="text-xs text-[#6B7280] tabular-nums">
                {totalItems > 0
                  ? `${totalItems} unit dipilih`
                  : 'Belum ada produk dipilih'}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {resolvedItems.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCart}
                  className="min-h-[44px] px-3 rounded-xl text-xs font-medium text-[#6B7280] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  Kosongkan
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup daftar pesanan"
                className="min-h-[44px] min-w-[44px] rounded-xl border border-[#5C4033]/15 flex items-center justify-center text-[#1F2937] hover:bg-[#5C4033]/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-5">
          {resolvedItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#5C4033]/8 text-[#5C4033] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#1F2937]">
                Daftar Pesanan Masih Kosong
              </h3>
              <p className="text-sm text-[#6B7280] max-w-xs mx-auto leading-relaxed">
                Pilih koleksi furniture kayu jati favorit Anda untuk menghitung
                estimasi total dan mengirim pesanan ke WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#5C4033] text-white text-sm font-semibold mt-2 cursor-pointer"
              >
                Lihat Katalog Produk
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <ul className="space-y-3">
                {resolvedItems.map(({ item, product }) => {
                  const thumb = product.gallery[0];
                  return (
                    <li
                      key={`${item.productId}::${item.finishing}`}
                      className="bg-white rounded-xl border border-[#5C4033]/10 p-3 flex gap-3 shadow-[0_2px_8px_rgba(92,64,51,0.03)]"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#EFECE6] shrink-0">
                        <ResilientImage
                          src={thumb.url}
                          alt={product.name}
                          objectPosition={thumb.objectPosition}
                          scaleClass={thumb.scaleClass}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-sans text-sm font-semibold text-[#1F2937] line-clamp-2 leading-snug">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#8C6D59] mt-0.5">
                              Finishing: {item.finishing}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(item.productId, item.finishing)
                            }
                            aria-label={`Hapus ${product.name}`}
                            className="min-h-[36px] min-w-[36px] -mt-1 -mr-1 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-2.5">
                          <span className="text-sm font-bold text-[#5C4033] tabular-nums">
                            {formatRupiah(product.price * item.quantity)}
                          </span>

                          <div className="inline-flex items-center rounded-xl border border-[#5C4033]/18 bg-[#FAF9F6]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.productId,
                                  item.finishing,
                                  -1,
                                )
                              }
                              aria-label="Kurangi jumlah"
                              className="w-9 h-9 flex items-center justify-center text-[#5C4033] hover:bg-[#5C4033]/8 rounded-l-xl cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold text-[#1F2937] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.productId,
                                  item.finishing,
                                  1,
                                )
                              }
                              aria-label="Tambah jumlah"
                              className="w-9 h-9 flex items-center justify-center text-[#5C4033] hover:bg-[#5C4033]/8 rounded-r-xl cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Customer Info Form */}
              <div className="bg-white rounded-xl border border-[#5C4033]/10 p-4 space-y-3">
                <h3 className="font-sans text-xs font-semibold text-[#1F2937]">
                  Data Pemesan &amp; Pengiriman
                </h3>

                <div>
                  <label
                    htmlFor="buyer-name"
                    className="block text-xs text-[#6B7280] mb-1"
                  >
                    Nama Pemesan
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F6] border border-[#5C4033]/18 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5C4033] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="buyer-address"
                    className="block text-xs text-[#6B7280] mb-1"
                  >
                    Alamat Pengiriman / Kota
                  </label>
                  <input
                    id="buyer-address"
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Contoh: Jl. Kemang Raya No. 12, Jakarta Selatan"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F6] border border-[#5C4033]/18 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5C4033] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="buyer-note"
                    className="block text-xs text-[#6B7280] mb-1"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <input
                    id="buyer-note"
                    type="text"
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder="Permintaan ukuran custom atau jadwal kirim"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F6] border border-[#5C4033]/18 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5C4033] focus:bg-white"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer Summary & WhatsApp Checkout */}
        {resolvedItems.length > 0 && (
          <div className="shrink-0 bg-white border-t border-[#5C4033]/12 p-4 sm:p-5 pb-safe space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#6B7280]">Total Estimasi Harga</p>
                <p className="text-[11px] text-[#9CA3AF]">
                  Belum termasuk ongkos kirim ekspedisi mebel
                </p>
              </div>
              <p className="text-xl font-bold text-[#5C4033] tabular-nums">
                {formatRupiah(grandTotal)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                rel="noopener noreferrer"
                className="flex-1 min-h-[48px] px-4 rounded-xl bg-[#1E7E4C] hover:bg-[#17643C] active:scale-[0.99] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <MessageCircle className="w-[18px] h-[18px] shrink-0" />
                <span>Kirim Semua Pesanan ke WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                aria-label="Salin ringkasan pesanan"
                title="Salin ringkasan pesanan"
                className="min-h-[48px] min-w-[48px] rounded-xl border border-[#5C4033]/20 text-[#5C4033] hover:bg-[#5C4033]/6 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-emerald-700" />
                ) : (
                  <Copy className="w-[18px] h-[18px]" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
