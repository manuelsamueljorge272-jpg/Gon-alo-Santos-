import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  brandName: string;
  shortName: string;
  logoUrl: string;
  onBookClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contactos', href: '#contactos' },
];

export function Header({
  brandName,
  shortName,
  logoUrl,
  onBookClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#080808]/90 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand lockup (single line, no subtitle badges) */}
        <a
          href="#inicio"
          aria-label={brandName}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A] rounded-sm"
        >
          <SafeImage
            src={logoUrl}
            alt={brandName}
            loading="eager"
            className="w-9 h-9 rounded-full object-cover border border-[#C9A04A]/50 shrink-0"
          />
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-white whitespace-nowrap shrink-0">
            {shortName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#A5A5A5]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C9A04A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C77E]"
          >
            AGENDAR HORÁRIO
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#C9A04A] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A]"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#080808] border-t border-white/10 px-4 py-6">
          <nav
            aria-label="Navegação móvel"
            className="flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="py-3 px-3 text-base font-medium text-white/90 hover:text-[#C9A04A] hover:bg-[#151515] rounded-sm transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 pt-5 border-t border-white/10">
            <button
              type="button"
              onClick={handleMobileBook}
              className="w-full py-3.5 px-5 text-xs font-semibold tracking-[0.14em] text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] transition-colors rounded-sm cursor-pointer"
            >
              AGENDAR HORÁRIO
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
