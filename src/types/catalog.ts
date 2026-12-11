export type ProductCategory =
  | 'Ruang Tamu'
  | 'Kamar Tidur'
  | 'Ruang Makan'
  | 'Meja Kerja'
  | 'Lemari & Rak'
  | 'Outdoor';

export type CategoryFilter = 'Semua' | ProductCategory;

export type SortOption =
  | 'terbaru'
  | 'harga-terendah'
  | 'harga-tertinggi'
  | 'terlaris';

export type AppTab = 'beranda' | 'kategori' | 'favorit' | 'kontak';

export type ProductBadge = 'Best Seller' | 'Pre-Order' | 'Promo' | 'Kayu Jati';

export interface FinishingOption {
  name: string;
  hex: string;
  note: string;
}

export interface GalleryView {
  url: string;
  label: string;
  objectPosition?: string;
  scaleClass?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  badge: ProductBadge;
  shortSpec: string;
  price: number;
  originalPrice?: number;
  stockStatus: 'Ready Stock' | 'Pre-Order 7–14 Hari';
  rating: number;
  reviewCount: number;
  soldCount: number;
  newestRank: number;
  material: string;
  dimensions: string;
  weight: string;
  warranty: string;
  finishingOptions: FinishingOption[];
  description: string;
  highlights: string[];
  gallery: GalleryView[];
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetCategory: CategoryFilter;
  imageUrl: string;
  imagePosition?: string;
}

export interface CategoryMeta {
  id: ProductCategory;
  description: string;
  imageUrl: string;
  objectPosition?: string;
  scaleClass?: string;
}

export interface CartItem {
  productId: string;
  finishing: string;
  quantity: number;
}
