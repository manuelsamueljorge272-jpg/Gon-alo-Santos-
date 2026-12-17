import { useState, useMemo, type MouseEvent } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  MessageCircle,
  Settings,
  AlertCircle,
} from 'lucide-react';
import type { BarbershopService } from '../config/barbershopConfig';
import {
  buildWhatsappBookingMessage,
  buildWhatsappUrl,
} from '../utils/whatsapp';

interface BookingSectionProps {
  services: BarbershopService[];
  timeSlots: string[];
  whatsappNumber: string;
  selectedService: string;
  onChangeService: (serviceName: string) => void;
  onOpenAdminConfig: () => void;
}

interface FormErrors {
  service?: string;
  name?: string;
  date?: string;
  time?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  services,
  timeSlots,
  whatsappNumber,
  selectedService,
  onChangeService,
  onOpenAdminConfig,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [showErrors, setShowErrors] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sentFeedback, setSentFeedback] = useState(false);

  const todayIso = useMemo(() => getTodayIso(), []);

  const message = useMemo(
    () =>
      buildWhatsappBookingMessage({
        name,
        service: selectedService,
        date,
        time,
        notes,
      }),
    [name, selectedService, date, time, notes]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsappUrl(whatsappNumber, message),
    [whatsappNumber, message]
  );

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!selectedService.trim()) {
      nextErrors.service = 'Seleciona o serviço pretendido.';
    }
    if (name.trim().length < 2) {
      nextErrors.name = 'Introduz o teu nome.';
    }
    if (!date) {
      nextErrors.date = 'Escolhe a data pretendida.';
    } else if (date < todayIso) {
      nextErrors.date = 'Escolhe uma data atual ou futura.';
    }
    if (!time.trim()) {
      nextErrors.time = 'Seleciona o horário pretendido.';
    }
    return nextErrors;
  };

  const handleConfirmClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const validationErrors = validate();
    setErrors(validationErrors);
    setShowErrors(true);

    if (Object.keys(validationErrors).length > 0) {
      event.preventDefault();
      setSentFeedback(false);
      return;
    }

    if (!whatsappUrl) {
      event.preventDefault();
      setSentFeedback(false);
      return;
    }

    setSentFeedback(true);
  };

  const handleFallbackValidate = () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    setShowErrors(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="agendamento"
      className="py-20 lg:py-28 bg-[#0D0D0D] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl space-y-4 mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A04A]">
            AGENDAMENTO ONLINE
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] [text-wrap:balance]">
            MARCA O TEU HORÁRIO PELO WHATSAPP.
          </h2>
          <p className="text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
            Preenche os dados abaixo sem precisar de criar conta. O teu pedido
            será enviado diretamente para o WhatsApp da barbearia e fica sujeito
            à confirmação da disponibilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-[#151515] border border-white/10 rounded-sm p-6 sm:p-8 space-y-6">
            {/* 1. Service */}
            <div className="space-y-2">
              <label
                htmlFor="booking-service"
                className="block text-xs font-semibold tracking-[0.12em] text-[#E7C77E] uppercase"
              >
                1. Serviço pretendido *
              </label>
              <select
                id="booking-service"
                value={selectedService}
                onChange={(e) => {
                  onChangeService(e.target.value);
                  if (showErrors) {
                    setErrors((prev) => ({ ...prev, service: undefined }));
                  }
                }}
                className="w-full h-12 px-4 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-sm rounded-sm focus:outline-none focus:ring-1 focus:ring-[#C9A04A]"
              >
                <option value="">Seleciona um serviço...</option>
                {services.map((srv) => (
                  <option key={srv.id} value={srv.name}>
                    {srv.name} — {srv.price || 'Consultar preço'}
                  </option>
                ))}
              </select>
              {showErrors && errors.service && (
                <p role="alert" className="text-xs text-red-400">
                  {errors.service}
                </p>
              )}
            </div>

            {/* 2. Client Name + 3. Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold tracking-[0.12em] text-[#E7C77E] uppercase"
                >
                  2. O teu nome *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ex: João Silva"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (showErrors) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  className="w-full h-12 px-4 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white placeholder:text-[#666666] text-sm rounded-sm focus:outline-none focus:ring-1 focus:ring-[#C9A04A]"
                />
                {showErrors && errors.name && (
                  <p role="alert" className="text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold tracking-[0.12em] text-[#E7C77E] uppercase"
                >
                  3. Data pretendida *
                </label>
                <div className="relative">
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (showErrors) {
                        setErrors((prev) => ({ ...prev, date: undefined }));
                      }
                    }}
                    className="w-full h-12 px-4 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-sm rounded-sm focus:outline-none focus:ring-1 focus:ring-[#C9A04A] [color-scheme:dark]"
                  />
                </div>
                {showErrors && errors.date && (
                  <p role="alert" className="text-xs text-red-400">
                    {errors.date}
                  </p>
                )}
              </div>
            </div>

            {/* 4. Preferred Time */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="block text-xs font-semibold tracking-[0.12em] text-[#E7C77E] uppercase">
                  4. Horário pretendido *
                </span>
                <span className="text-[11px] text-[#A5A5A5]">
                  Sujeito a confirmação da barbearia
                </span>
              </div>

              <div
                role="group"
                aria-label="Horários pretendidos"
                className="grid grid-cols-4 sm:grid-cols-5 gap-2"
              >
                {timeSlots.map((slot) => {
                  const isSelected = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setTime(slot);
                        if (showErrors) {
                          setErrors((prev) => ({ ...prev, time: undefined }));
                        }
                      }}
                      className={`h-10 text-xs font-medium tabular-nums rounded-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A04A] ${
                        isSelected
                          ? 'bg-[#C9A04A] border-[#C9A04A] text-[#080808] font-semibold'
                          : 'bg-[#080808] border-white/15 text-white/85 hover:border-[#C9A04A]/60'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              {showErrors && errors.time && (
                <p role="alert" className="text-xs text-red-400">
                  {errors.time}
                </p>
              )}
            </div>

            {/* 5. Optional Notes */}
            <div className="space-y-2">
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold tracking-[0.12em] text-[#E7C77E] uppercase"
              >
                5. Observações (opcional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                placeholder="Ex: Preferência de barbeiro, estilo pretendido ou outra nota..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-4 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white placeholder:text-[#666666] text-sm rounded-sm focus:outline-none focus:ring-1 focus:ring-[#C9A04A] resize-y"
              />
            </div>

            {/* Submit / WhatsApp Notice */}
            {!whatsappUrl ? (
              <div className="space-y-4 pt-2">
                <div className="p-4 bg-[#080808] border border-[#C9A04A]/40 rounded-sm space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="w-5 h-5 text-[#C9A04A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-white">
                        Contacto de WhatsApp por configurar
                      </p>
                      <p className="text-xs text-[#A5A5A5] leading-relaxed">
                        Para ativar o envio direto pelo WhatsApp, o
                        administrador deve configurar o número oficial na
                        estrutura central (
                        <code className="text-[#E7C77E]">
                          src/config/barbershopConfig.ts
                        </code>
                        ) ou através do painel de configuração abaixo.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onOpenAdminConfig}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] rounded-sm transition-colors cursor-pointer"
                    >
                      <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Configurar contacto agora</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleFallbackValidate}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-white border border-white/20 hover:border-[#C9A04A] rounded-sm transition-colors cursor-pointer"
                    >
                      <span>Validar formulário</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleConfirmClick}
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] transition-colors duration-150 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C77E]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>CONFIRMAR PELO WHATSAPP</span>
                </a>

                {sentFeedback && (
                  <p
                    role="status"
                    className="text-xs text-[#E7C77E] flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Pedido preparado no WhatsApp. A marcação fica confirmada
                      apenas após resposta da barbearia.
                    </span>
                  </p>
                )}
              </div>
            )}

            <p className="text-xs text-[#A5A5A5] border-t border-white/10 pt-4">
              Nota: O envio deste formulário não confirma automaticamente a
              reserva. A marcação fica sujeita à confirmação de disponibilidade
              por parte da Gonçalo Santos Barber Shop.
            </p>
          </div>

          {/* Right: Live Message Preview */}
          <div className="lg:col-span-5 bg-[#151515] border border-white/10 rounded-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#C9A04A]">
                  PRÉ-VISUALIZAÇÃO DA MENSAGEM
                </p>
                <h3 className="font-serif text-xl font-semibold text-white mt-1">
                  Resumo do pedido
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#A5A5A5] hover:text-white border border-white/15 hover:border-[#C9A04A] rounded-sm transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C9A04A]" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-[#080808] border border-white/10 rounded-sm p-5">
              <pre className="font-sans text-xs sm:text-sm text-[#D8D8D8] whitespace-pre-wrap leading-relaxed">
                {message}
              </pre>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 text-xs text-[#A5A5A5]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#C9A04A] shrink-0" aria-hidden="true" />
                <span>Sem necessidade de conta</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C9A04A] shrink-0" aria-hidden="true" />
                <span>Resposta direta via WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
