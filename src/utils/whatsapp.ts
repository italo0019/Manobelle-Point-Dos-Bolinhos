export const WHATSAPP_NUMBER = '5571991139155';
export const PHONE_DISPLAY = '(71) 99113-9155';
export const ADDRESS_PRIMARY = 'Rua Joseir Martins – Cacha Pregos, Vera Cruz – BA, 44470-000';
export const ADDRESS_CONTEXT = 'Região da orla / praça';

export function buildWhatsAppUrl(message: string): string {
  const sanitized = WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá, Manobelle Point dos Bolinhos! Vim pelo cardápio digital e gostaria de fazer um pedido.'
);

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}
