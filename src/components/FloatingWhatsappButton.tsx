import { MessageCircle } from 'lucide-react';
import { buildWhatsappUrl } from '../utils/whatsapp';

interface FloatingWhatsappButtonProps {
  whatsappNumber: string;
  onBookClick: () => void;
}

export function FloatingWhatsappButton({
  whatsappNumber,
  onBookClick,
}: FloatingWhatsappButtonProps) {
  const quickUrl = buildWhatsappUrl(
    whatsappNumber,
    'Olá, Gonçalo Santos Barber Shop! Gostaria de solicitar informações sobre agendamento.'
  );

  if (quickUrl) {
    return (
      <a
        href={quickUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#C9A04A] hover:bg-[#E7C77E] text-[#080808] font-semibold text-xs tracking-[0.1em] shadow-xl border border-[#080808]/20 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WHATSAPP</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onBookClick}
      aria-label="Ir para agendamento pelo WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#C9A04A] hover:bg-[#E7C77E] text-[#080808] font-semibold text-xs tracking-[0.1em] shadow-xl border border-[#080808]/20 transition-transform duration-150 hover:scale-[1.03] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">AGENDAR</span>
    </button>
  );
}
