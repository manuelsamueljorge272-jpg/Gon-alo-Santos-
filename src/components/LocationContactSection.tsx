import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
} from 'lucide-react';
import type { BarbershopConfig } from '../config/barbershopConfig';
import { sanitizeWhatsappNumber } from '../utils/whatsapp';

interface LocationContactSectionProps {
  config: BarbershopConfig;
  onOpenAdminConfig: () => void;
}

export function LocationContactSection({
  config,
  onOpenAdminConfig,
}: LocationContactSectionProps) {
  const { contact, hours } = config;
  const cleanWa = sanitizeWhatsappNumber(contact.whatsappNumber);
  const waDirectUrl = cleanWa ? `https://wa.me/${cleanWa}` : null;
  const mapQuery = encodeURIComponent(
    contact.address.trim() || contact.googleMapsEmbedQuery || config.brandName
  );
  const embedSrc = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="contactos"
      className="py-20 lg:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A04A]">
            LOCALIZAÇÃO E CONTACTOS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] [text-wrap:balance]">
            VISITA A GONÇALO SANTOS BARBER SHOP.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Info Card */}
          <div className="lg:col-span-5 bg-[#151515] border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Morada */}
              <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                <MapPin
                  className="w-5 h-5 text-[#C9A04A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase">
                    Morada
                  </h3>
                  <p className="text-sm text-white leading-relaxed">
                    {contact.address.trim() ||
                      'Morada por configurar — consulta a localização exata no Google Maps.'}
                  </p>
                </div>
              </div>

              {/* Telefone & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-5 border-b border-white/10">
                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#C9A04A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase">
                      Telefone
                    </h3>
                    {contact.phone.trim() ? (
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                        className="text-sm text-white hover:text-[#E7C77E] transition-colors tabular-nums"
                      >
                        {contact.phone}
                      </a>
                    ) : (
                      <p className="text-sm text-[#A5A5A5]">Por configurar</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-4 h-4 text-[#C9A04A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase">
                      WhatsApp
                    </h3>
                    {waDirectUrl ? (
                      <a
                        href={waDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white hover:text-[#E7C77E] transition-colors tabular-nums"
                      >
                        +{cleanWa}
                      </a>
                    ) : (
                      <p className="text-sm text-[#A5A5A5]">Por configurar</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Horário de funcionamento */}
              <div className="flex items-start gap-4">
                <Clock
                  className="w-5 h-5 text-[#C9A04A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="w-full space-y-2.5">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase">
                    Horário de funcionamento
                  </h3>
                  <dl className="space-y-2 text-sm">
                    {hours.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex items-center justify-between gap-4 border-b border-white/5 pb-1.5 last:border-b-0"
                      >
                        <dt className="text-[#A5A5A5]">{entry.days}</dt>
                        <dd className="text-white font-medium tabular-nums">
                          {entry.hours || 'A confirmar'}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] transition-colors rounded-sm whitespace-nowrap"
              >
                <span>COMO CHEGAR</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenAdminConfig}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-medium text-[#A5A5A5] hover:text-white border border-white/15 hover:border-[#C9A04A] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Editar dados</span>
              </button>
            </div>
          </div>

          {/* Right Google Maps Embed */}
          <div className="lg:col-span-7 flex flex-col bg-[#151515] border border-white/10 rounded-sm overflow-hidden min-h-[360px]">
            <iframe
              title="Mapa de localização — Gonçalo Santos Barber Shop"
              src={embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[340px] border-0 grayscale contrast-125 opacity-90"
            />
            <div className="px-5 py-3.5 bg-[#080808] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#A5A5A5]">
                Perfil oficial no Google Maps preservado
              </span>
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A04A] hover:text-[#E7C77E] transition-colors"
              >
                <span>Abrir localização no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
