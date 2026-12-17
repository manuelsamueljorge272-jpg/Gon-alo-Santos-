import { useState, useEffect, type FormEvent } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import type { BarbershopConfig } from '../config/barbershopConfig';

interface OwnerConfigModalProps {
  isOpen: boolean;
  config: BarbershopConfig;
  onSave: (nextConfig: BarbershopConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function OwnerConfigModal({
  isOpen,
  config,
  onSave,
  onReset,
  onClose,
}: OwnerConfigModalProps) {
  const [draft, setDraft] = useState<BarbershopConfig>(config);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
    }
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Configuração central da barbearia"
      className="fixed inset-0 z-50 bg-[#080808]/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] bg-[#151515] border border-white/15 rounded-sm flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#080808] border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A04A] uppercase">
              Painel de Administração
            </p>
            <h2 className="font-serif text-2xl font-semibold text-white">
              Configuração da Barbearia
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="w-10 h-10 flex items-center justify-center text-[#A5A5A5] hover:text-white border border-white/10 rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-8">
          {/* Contactos */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase border-b border-white/10 pb-2">
              Contactos & Localização
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs text-[#A5A5A5]">
                  Número WhatsApp (indicativo + número, só dígitos)
                </label>
                <input
                  type="text"
                  placeholder="Ex: 351912345678"
                  value={draft.contact.whatsappNumber}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: {
                        ...draft.contact,
                        whatsappNumber: e.target.value,
                      },
                    })
                  }
                  className="w-full h-10 px-3 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-sm rounded-sm focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-[#A5A5A5]">
                  Telefone para chamada
                </label>
                <input
                  type="text"
                  placeholder="Ex: +351 912 345 678"
                  value={draft.contact.phone}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, phone: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-sm rounded-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs text-[#A5A5A5]">
                Morada completa
              </label>
              <input
                type="text"
                placeholder="Ex: Rua Exemplo, Nº 10, Cidade"
                value={draft.contact.address}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, address: e.target.value },
                  })
                }
                className="w-full h-10 px-3 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-sm rounded-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Horários */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase border-b border-white/10 pb-2">
              Horário de Funcionamento
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {draft.hours.map((row, idx) => (
                <div key={row.days} className="space-y-1.5">
                  <label className="block text-xs text-[#A5A5A5]">
                    {row.days}
                  </label>
                  <input
                    type="text"
                    value={row.hours}
                    onChange={(e) => {
                      const next = [...draft.hours];
                      next[idx] = { ...row, hours: e.target.value };
                      setDraft({ ...draft, hours: next });
                    }}
                    className="w-full h-10 px-3 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-sm rounded-sm focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Serviços */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase border-b border-white/10 pb-2">
              Preços e Durações dos Serviços
            </h3>
            <div className="space-y-3">
              {draft.services.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-[#080808] border border-white/10 p-3 rounded-sm"
                >
                  <span className="sm:col-span-5 text-sm font-medium text-white">
                    {srv.name}
                  </span>
                  <input
                    type="text"
                    aria-label={`Preço de ${srv.name}`}
                    placeholder="Consultar preço"
                    value={srv.price}
                    onChange={(e) => {
                      const next = [...draft.services];
                      next[idx] = { ...srv, price: e.target.value };
                      setDraft({ ...draft, services: next });
                    }}
                    className="sm:col-span-4 h-9 px-3 bg-[#151515] border border-white/15 focus:border-[#C9A04A] text-white text-xs rounded-sm focus:outline-none"
                  />
                  <input
                    type="text"
                    aria-label={`Duração de ${srv.name}`}
                    placeholder="Duração (opcional, ex: 30 min)"
                    value={srv.duration}
                    onChange={(e) => {
                      const next = [...draft.services];
                      next[idx] = { ...srv, duration: e.target.value };
                      setDraft({ ...draft, services: next });
                    }}
                    className="sm:col-span-3 h-9 px-3 bg-[#151515] border border-white/15 focus:border-[#C9A04A] text-white text-xs rounded-sm focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E7C77E] uppercase border-b border-white/10 pb-2">
              Redes Sociais (URLs completos)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs text-[#A5A5A5]">Instagram</label>
                <input
                  type="url"
                  placeholder="https://instagram.com/..."
                  value={draft.socials.instagram}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      socials: { ...draft.socials, instagram: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-xs rounded-sm focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-[#A5A5A5]">Facebook</label>
                <input
                  type="url"
                  placeholder="https://facebook.com/..."
                  value={draft.socials.facebook}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      socials: { ...draft.socials, facebook: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-xs rounded-sm focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-[#A5A5A5]">TikTok</label>
                <input
                  type="url"
                  placeholder="https://tiktok.com/@..."
                  value={draft.socials.tiktok}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      socials: { ...draft.socials, tiktok: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 bg-[#080808] border border-white/15 focus:border-[#C9A04A] text-white text-xs rounded-sm focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#A5A5A5] hover:text-white border border-white/15 rounded-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Repor valores iniciais</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-medium text-white border border-white/15 rounded-sm hover:border-white/30 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#080808] bg-[#C9A04A] hover:bg-[#E7C77E] rounded-sm transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Guardar alterações</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
