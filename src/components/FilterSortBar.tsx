import { ArrowUpDown, Search, X } from 'lucide-react';
import { CATEGORY_FILTERS } from '../data/products';
import { CategoryFilter, SortOption } from '../types/catalog';

interface FilterSortBarProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalResults: number;
}

export function FilterSortBar({
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  totalResults,
}: FilterSortBarProps) {
  return (
    <div className="space-y-3.5">
      {/* Mobile Quick Real-Time Search Bar (always visible in flow on mobile) */}
      <div className="md:hidden relative">
        <Search
          className="w-4 h-4 text-[#5C4033]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari produk atau bahan (jati, mahoni, trembesi)..."
          aria-label="Cari produk atau bahan"
          className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#5C4033]/15 text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5C4033] focus:ring-2 focus:ring-[#5C4033]/12"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Bersihkan pencarian"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-[#6B7280]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Horizontal Scrollable Category Filter Pills */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
        role="tablist"
        aria-label="Filter kategori produk"
      >
        {CATEGORY_FILTERS.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
              className={`min-h-[44px] px-4 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer active:scale-[0.98] ${
                isActive
                  ? 'bg-[#5C4033] text-white shadow-[0_4px_12px_rgba(92,64,51,0.22)]'
                  : 'bg-white text-[#4B5563] border border-[#5C4033]/15 hover:border-[#5C4033]/40 hover:text-[#5C4033]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Count & Sort Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#6B7280]">
          <span className="font-semibold text-[#1F2937] tabular-nums">
            {totalResults} produk
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {selectedCategory === 'Semua'
              ? 'Seluruh Koleksi'
              : selectedCategory}
          </span>
          {searchQuery.trim() && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#5C4033] truncate max-w-[140px] sm:max-w-[240px]">
                “{searchQuery.trim()}”
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="catalog-sort"
            className="text-xs sm:text-sm text-[#6B7280] flex items-center gap-1.5 whitespace-nowrap"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#5C4033]" aria-hidden="true" />
            <span className="hidden sm:inline">Urutkan:</span>
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="min-h-[44px] pl-3 pr-8 rounded-xl bg-white border border-[#5C4033]/15 text-xs sm:text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#5C4033] focus:ring-2 focus:ring-[#5C4033]/12 cursor-pointer"
          >
            <option value="terbaru">Terbaru</option>
            <option value="terlaris">Terlaris</option>
            <option value="harga-terendah">Harga Terendah</option>
            <option value="harga-tertinggi">Harga Tertinggi</option>
          </select>
        </div>
      </div>
    </div>
  );
}
