import { useState } from 'react';
import { Heart, Search, ShoppingBag, X } from 'lucide-react';
import { AppTab } from '../types/catalog';
import { STORE_NAME, STORE_SUBTITLE } from '../utils/formatters';

interface HeaderProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
}

const DESKTOP_NAV: { id: AppTab; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'kategori', label: 'Kategori' },
  { id: 'favorit', label: 'Favorit' },
  { id: 'kontak', label: 'Kontak' },
];

export function Header({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (value.trim() && activeTab !== 'beranda') {
      onTabChange('beranda');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#5C4033]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-14 md:h-[72px] flex items-center justify-between gap-3 md:gap-6">
          {/* Mobile Search Mode Overlay Row */}
          {mobileSearchOpen ? (
            <div className="flex md:hidden items-center gap-2 w-full">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#5C4033]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Cari kursi jati, trembesi, lemari..."
                  aria-label="Cari produk furniture"
                  className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-[#5C4033]/20 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5C4033] focus:ring-2 focus:ring-[#5C4033]/15"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-[#6B7280] hover:text-[#1F2937]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setMobileSearchOpen(false)}
                className="min-h-[44px] px-3 text-sm font-medium text-[#5C4033] whitespace-nowrap shrink-0"
              >
                Tutup
              </button>
            </div>
          ) : (
            <>
              {/* Brand Zone */}
              <button
                type="button"
                onClick={() => onTabChange('beranda')}
                className="flex items-center gap-2.5 text-left min-h-[44px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C4033] rounded-lg"
              >
                <span className="w-9 h-9 rounded-lg bg-[#5C4033] text-[#FAF9F6] flex items-center justify-center shrink-0 shadow-xs">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 11V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4" />
                    <path d="M2 14a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3H2v-3Z" />
                    <path d="M5 17v3" />
                    <path d="M19 17v3" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-[17px] md:text-xl font-semibold tracking-tight text-[#5C4033] leading-tight whitespace-nowrap">
                    {STORE_NAME}
                  </span>
                  <span className="block text-[11px] text-[#6B7280] leading-tight truncate max-w-[180px] sm:max-w-none">
                    {STORE_SUBTITLE}
                  </span>
                </span>
              </button>

              {/* Desktop Navigation Links */}
              <nav
                aria-label="Navigasi utama"
                className="hidden lg:flex items-center gap-7 text-sm font-medium"
              >
                {DESKTOP_NAV.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onTabChange(item.id)}
                      className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#5C4033] font-semibold'
                          : 'text-[#6B7280] hover:text-[#5C4033]'
                      }`}
                    >
                      {item.label}
                      {item.id === 'favorit' && wishlistCount > 0 && (
                        <span className="ml-1.5 text-xs tabular-nums text-[#C88A55]">
                          ({wishlistCount})
                        </span>
                      )}
                      {isActive && (
                        <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#5C4033] rounded-full" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Desktop Inline Real-Time Search */}
              <div className="hidden md:flex flex-1 max-w-sm">
                <div className="relative w-full">
                  <Search
                    className="w-4 h-4 text-[#5C4033]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => handleSearchInput(e.target.value)}
                    placeholder="Cari nama produk atau bahan kayu..."
                    aria-label="Cari nama produk atau bahan kayu"
                    className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-[#5C4033]/15 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5C4033] focus:ring-2 focus:ring-[#5C4033]/12 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Hapus kata kunci pencarian"
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#1F2937] rounded-lg cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Right Utility Actions */}
              <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileSearchOpen(true)}
                  aria-label="Buka kolom pencarian"
                  className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#5C4033] hover:bg-[#5C4033]/8 active:scale-95 transition-transform"
                >
                  <Search className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => onTabChange('favorit')}
                  aria-label={`Daftar Favorit (${wishlistCount} produk)`}
                  className="hidden md:flex lg:hidden relative min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#5C4033] hover:bg-[#5C4033]/8 transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 ${activeTab === 'favorit' ? 'fill-[#C88A55] text-[#C88A55]' : ''}`}
                  />
                  {wishlistCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C88A55] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenCart}
                  aria-label={`Buka Keranjang Pesanan (${cartCount} item)`}
                  className="relative min-h-[44px] min-w-[44px] md:px-3.5 flex items-center justify-center gap-2 rounded-xl bg-[#5C4033] text-white hover:bg-[#462F25] active:scale-[0.98] transition-all cursor-pointer shadow-xs"
                >
                  <ShoppingBag className="w-[19px] h-[19px]" />
                  <span className="hidden md:inline text-sm font-medium whitespace-nowrap">
                    Pesanan
                  </span>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 md:static md:ml-0.5 min-w-[20px] h-5 px-1.5 rounded-full bg-[#C88A55] text-white text-[11px] font-bold tabular-nums flex items-center justify-center ring-2 ring-[#FAF9F6] md:ring-0">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
