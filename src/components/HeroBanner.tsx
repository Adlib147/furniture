import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';
import { CategoryFilter } from '../types/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroBannerProps {
  onSelectCollection: (category: CategoryFilter) => void;
}

export function HeroBanner({ onSelectCollection }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section aria-label="Koleksi unggulan" className="relative">
      <div className="relative overflow-hidden rounded-2xl bg-[#2B1E17] shadow-[0_12px_36px_rgba(92,64,51,0.12)] aspect-[16/11] sm:aspect-[16/8] lg:aspect-[21/8]">
        <ResilientImage
          key={currentSlide.id}
          src={currentSlide.imageUrl}
          alt={currentSlide.title}
          objectPosition={currentSlide.imagePosition}
          priority
          className="transition-opacity duration-500"
        />

        {/* Measured Contrast Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C130E]/90 via-[#1C130E]/45 to-[#1C130E]/15 sm:bg-gradient-to-r sm:from-[#1C130E]/88 sm:via-[#1C130E]/48 sm:to-transparent"
          aria-hidden="true"
        />

        {/* Slide Copy */}
        <div className="absolute inset-0 flex flex-col justify-end sm:justify-center p-5 sm:p-8 lg:p-12">
          <div className="max-w-lg">
            <p className="text-xs sm:text-[13px] font-medium text-[#E8C19A] tracking-wide mb-1.5 sm:mb-2">
              {currentSlide.eyebrow}
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-[1.18] [text-wrap:balance] mb-2 sm:mb-3">
              {currentSlide.title}
            </h1>
            <p className="text-xs sm:text-sm lg:text-[15px] text-white/85 leading-relaxed line-clamp-2 sm:line-clamp-3 mb-4 sm:mb-6 max-w-md">
              {currentSlide.subtitle}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectCollection(currentSlide.targetCategory)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 rounded-xl bg-[#C88A55] hover:bg-[#B0723F] active:scale-[0.98] text-white text-sm font-semibold transition-all cursor-pointer shadow-sm whitespace-nowrap"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Carousel Arrows */}
        <div className="hidden sm:flex items-center gap-2 absolute bottom-6 right-6 z-10">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Banner sebelumnya"
            className="w-11 h-11 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Banner berikutnya"
            className="w-11 h-11 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div
          className="absolute bottom-4 right-5 sm:bottom-6 sm:left-12 sm:right-auto flex items-center gap-1.5 z-10"
          role="tablist"
          aria-label="Pilih slide banner"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Tampilkan ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  active ? 'w-7 bg-[#C88A55]' : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
