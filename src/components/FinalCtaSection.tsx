import { MessageCircle } from 'lucide-react';

interface FinalCtaSectionProps {
  onBookClick: () => void;
}

export function FinalCtaSection({ onBookClick }: FinalCtaSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#080808] border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#151515] border border-[#C9A04A]/35 rounded-sm px-6 py-14 sm:px-12 sm:py-16 text-center space-y-6">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C9A04A]">
            GONÇALO SANTOS BARBER SHOP
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] [text-wrap:balance] max-w-2xl mx-auto">
            O TEU PRÓXIMO CORTE COMEÇA AQUI.
          </h2>

          <p className="text-base text-[#A5A5A5] max-w-xl mx-auto leading-relaxed">
            Reserva o teu horário e prepara-te para uma experiência de
            barbearia ao nível do teu estilo.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] transition-colors duration-150 rounded-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C77E]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>AGENDAR PELO WHATSAPP</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
