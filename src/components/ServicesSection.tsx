import { ArrowRight, Clock } from 'lucide-react';
import type { BarbershopService } from '../config/barbershopConfig';

interface ServicesSectionProps {
  services: BarbershopService[];
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({
  services,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      className="py-20 lg:py-28 bg-[#0D0D0D] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A04A]">
              SERVIÇOS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] [text-wrap:balance]">
              CUIDADO DE PRECISÃO PARA CADA ESTILO.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A5A5A5] max-w-md leading-relaxed">
            Seleciona o serviço pretendido para preencher automaticamente o teu
            pedido de marcação pelo WhatsApp.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            const displayPrice = service.price.trim() || 'Consultar preço';
            const displayDuration = service.duration.trim();

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between bg-[#151515] border border-white/10 hover:border-[#C9A04A]/55 transition-colors duration-200 p-7 rounded-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <span className="font-serif text-lg font-semibold text-[#C9A04A] tabular-nums">
                      {indexLabel}.
                    </span>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#E7C77E] tabular-nums">
                      <span>{displayPrice}</span>
                      {displayDuration && (
                        <>
                          <span aria-hidden="true" className="text-[#A5A5A5]">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#A5A5A5]">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{displayDuration}</span>
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-white group-hover:text-[#E7C77E] transition-colors">
                    {service.name}
                  </h3>

                  <p className="text-sm text-[#A5A5A5] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-7 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="w-full inline-flex items-center justify-between gap-3 px-4 py-3 text-xs font-semibold tracking-[0.14em] text-white bg-[#080808] border border-white/15 group-hover:border-[#C9A04A] group-hover:text-[#E7C77E] transition-colors duration-150 rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A]"
                  >
                    <span className="whitespace-nowrap">AGENDAR ESTE SERVIÇO</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
