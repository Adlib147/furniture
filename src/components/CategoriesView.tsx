import { ArrowRight } from 'lucide-react';
import { CATEGORY_META } from '../data/products';
import { Product, ProductCategory } from '../types/catalog';
import { ResilientImage } from './ResilientImage';

interface CategoriesViewProps {
  products: Product[];
  onSelectCategory: (category: ProductCategory) => void;
}

export function CategoriesView({
  products,
  onSelectCategory,
}: CategoriesViewProps) {
  return (
    <section className="space-y-6">
      <div className="max-w-xl">
        <p className="text-xs font-medium text-[#8C6D59] mb-1">
          Eksplorasi Ruang
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2937] [text-wrap:balance]">
          Kategori Furniture &amp; Mebel
        </h1>
        <p className="text-sm text-[#6B7280] mt-1.5 leading-relaxed">
          Pilih kategori ruangan untuk menemukan rancangan kayu jati, mahoni,
          dan trembesi yang serasi dengan interior rumah Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {CATEGORY_META.map((cat) => {
          const count = products.filter((p) => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group text-left bg-white rounded-2xl border border-[#5C4033]/10 overflow-hidden shadow-[0_2px_12px_rgba(92,64,51,0.04)] hover:shadow-[0_12px_28px_rgba(92,64,51,0.1)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-[#EFECE6] overflow-hidden">
                <ResilientImage
                  src={cat.imageUrl}
                  alt={cat.id}
                  objectPosition={cat.objectPosition}
                  scaleClass="group-hover:scale-[1.04] transition-transform duration-300"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1C130E]/75 via-[#1C130E]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <h2 className="font-serif text-xl font-semibold leading-tight">
                      {cat.id}
                    </h2>
                    <p className="text-xs text-white/80 tabular-nums mt-0.5">
                      {count} produk pilihan
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-xl bg-white/18 backdrop-blur-xs flex items-center justify-center group-hover:bg-[#C88A55] transition-colors shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
