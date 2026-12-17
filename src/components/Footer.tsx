import { ExternalLink, Settings } from 'lucide-react';
import type { BarbershopConfig } from '../config/barbershopConfig';
import { sanitizeWhatsappNumber } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface FooterProps {
  config: BarbershopConfig;
  onOpenAdminConfig: () => void;
}

export function Footer({ config, onOpenAdminConfig }: FooterProps) {
  const { contact, socials } = config;
  const cleanWa = sanitizeWhatsappNumber(contact.whatsappNumber);
  const currentYear = new Date().getFullYear();

  const configuredSocials = [
    { label: 'Instagram', url: socials.instagram.trim() },
    { label: 'Facebook', url: socials.facebook.trim() },
    { label: 'TikTok', url: socials.tiktok.trim() },
  ].filter((item) => item.url.length > 0);

  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SafeImage
                src={config.logoUrl}
                alt={config.brandName}
                className="w-11 h-11 rounded-full object-cover border border-[#C9A04A]/45 shrink-0"
              />
              <span className="font-serif text-lg font-semibold text-white">
                {config.brandName}
              </span>
            </div>
            <p className="text-xs text-[#A5A5A5] leading-relaxed max-w-xs">
              Cuidado masculino, precisão nos detalhes e um ambiente pensado
              para quem valoriza o próprio estilo.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#C9A04A] uppercase">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A5A5A5]">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-white transition-colors">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#agendamento" className="hover:text-white transition-colors">
                  Agendamento
                </a>
              </li>
              <li>
                <a href="#contactos" className="hover:text-white transition-colors">
                  Contactos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#C9A04A] uppercase">
              Contactos & Localização
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A5A5A5]">
              <li>
                {contact.address.trim() || 'Morada por configurar'}
              </li>
              <li className="tabular-nums">
                Tel: {contact.phone.trim() || 'Por configurar'}
              </li>
              <li className="tabular-nums">
                WhatsApp: {cleanWa ? `+${cleanWa}` : 'Por configurar'}
              </li>
              <li>
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C9A04A] hover:text-[#E7C77E] transition-colors"
                >
                  <span>Ver no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Socials & Admin */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#C9A04A] uppercase">
              Redes Sociais
            </h3>
            {configuredSocials.length > 0 ? (
              <ul className="space-y-2.5 text-sm text-[#A5A5A5]">
                {configuredSocials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#A5A5A5]">
                Links de redes sociais configuráveis pelo proprietário.
              </p>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAdminConfig}
                className="inline-flex items-center gap-2 text-xs text-[#A5A5A5] hover:text-[#E7C77E] transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Configurar dados da barbearia</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#777777]">
          <p>
            © {currentYear} {config.brandName}. Todos os direitos reservados.
          </p>
          <p>Agendamento sujeito a confirmação de disponibilidade.</p>
        </div>
      </div>
    </footer>
  );
}
