export interface BookingFormPayload {
  name: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

export function sanitizeWhatsappNumber(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function formatDatePortuguese(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function buildWhatsappBookingMessage(payload: BookingFormPayload): string {
  const formattedDate = formatDatePortuguese(payload.date) || '[Data escolhida]';
  const cleanNotes = payload.notes.trim() || 'Sem observações';

  return [
    'Olá, Gonçalo Santos Barber Shop!',
    '',
    'Gostaria de solicitar um agendamento.',
    '',
    `Nome: ${payload.name.trim() || '[Nome do cliente]'}`,
    `Serviço: ${payload.service || '[Serviço escolhido]'}`,
    `Data: ${formattedDate}`,
    `Horário pretendido: ${payload.time || '[Horário escolhido]'}`,
    `Observações: ${cleanNotes}`,
    '',
    'Aguardo a confirmação da disponibilidade. Obrigado!',
  ].join('\n');
}

export function buildWhatsappUrl(
  whatsappNumber: string,
  message: string
): string | null {
  const clean = sanitizeWhatsappNumber(whatsappNumber);
  if (!clean || clean.length < 7) {
    return null;
  }
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
