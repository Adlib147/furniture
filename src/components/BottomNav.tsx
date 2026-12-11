import { Heart, Home, LayoutGrid, Phone } from 'lucide-react';
import { AppTab } from '../types/catalog';

interface BottomNavProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  wishlistCount: number;
}

const TABS: {
  id: AppTab;
  label: string;
  Icon: typeof Home;
}[] = [
  { id: 'beranda', label: 'Beranda', Icon: Home },
  { id: 'kategori', label: 'Kategori', Icon: LayoutGrid },
  { id: 'favorit', label: 'Favorit', Icon: Heart },
  { id: 'kontak', label: 'Kontak', Icon: Phone },
];

export function BottomNav({
  activeTab,
  onTabChange,
  wishlistCount,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi bawah aplikasi"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#5C4033]/12 pb-safe shadow-[0_-4px_16px_rgba(92,64,51,0.06)]"
    >
      <div className="grid grid-cols-4 h-16">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors ${
                isActive ? 'text-[#5C4033]' : 'text-[#8C847C]'
              }`}
            >
              {isActive && (
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-[#5C4033]"
                  aria-hidden="true"
                />
              )}
              <span className="relative">
                <Icon
                  className={`w-[22px] h-[22px] ${
                    isActive && id === 'favorit' ? 'fill-[#C88A55] text-[#C88A55]' : ''
                  }`}
                  strokeWidth={isActive ? 2.2 : 1.75}
                />
                {id === 'favorit' && wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#C88A55] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </span>
              <span
                className={`text-[11px] leading-none tracking-tight ${
                  isActive ? 'font-semibold text-[#5C4033]' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
