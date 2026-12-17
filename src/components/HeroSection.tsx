import { ArrowDownRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  brandName: string;
  heroImageUrl: string;
  logoUrl: string;
  onBookClick: () => void;
}

export function HeroSection({
  brandName,
  heroImageUrl,
  logoUrl,
  onBookClick,
}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden bg-[#080808]"
    >
      {/* Full-bleed atmospheric background of the real barbershop */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={heroImageUrl}
          alt="Interior da Gonçalo Santos Barber Shop com cadeiras clássicas e espelhos iluminados"
          loading="eager"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60"
        />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 space-y-7">
            <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#C9A04A]">
              BARBER SHOP | ESTILO | PRECISÃO
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-white [text-wrap:balance] max-w-2xl">
              ESTILO NÃO SE IMPROVISA. CONSTRÓI-SE.
            </h1>

            <p className="text-base sm:text-lg text-[#D0D0D0] leading-relaxed max-w-xl">
              Mais do que um corte, uma experiência de cuidado, precisão e
              personalidade. Descobre a diferença Gonçalo Santos Barber Shop.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C77E]"
              >
                <span>AGENDAR AGORA</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.14em] text-white border border-white/25 hover:border-[#C9A04A] hover:text-[#E7C77E] bg-[#080808]/60 transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A]"
              >
                CONHECER OS SERVIÇOS
              </a>
            </div>
          </div>

          {/* Right Brand Emblem Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-full p-2 border border-[#C9A04A]/35 bg-[#080808]/75 shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden border border-[#C9A04A]/20">
                <SafeImage
                  src={logoUrl}
                  alt={`Logótipo oficial ${brandName}`}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
