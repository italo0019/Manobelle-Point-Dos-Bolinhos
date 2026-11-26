import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  ADDRESS_CONTEXT,
  ADDRESS_PRIMARY,
  DEFAULT_WHATSAPP_URL,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { CoconutPalmTree } from './PalmDecoration';

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedUrl, setConfirmedUrl] = useState<string | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Informe seu nome para continuarmos.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phone.trim().length > 0 && phoneDigits.length < 10) {
      next.phone = 'Digite um telefone com DDD (mínimo 10 dígitos).';
    }
    if (message.trim().length < 4) {
      next.message = 'Escreva seu pedido ou dúvida.';
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setConfirmedUrl(null);
      return;
    }

    const lines = [
      `Olá, Manobelle Point dos Bolinhos! Meu nome é ${name.trim()}.`,
      phone.trim() ? `Meu contato: ${phone.trim()}` : null,
      `Mensagem: ${message.trim()}`,
    ].filter(Boolean);

    setConfirmedUrl(buildWhatsAppUrl(lines.join('\n')));
  }

  return (
    <section id="contato" className="relative py-24 lg:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 -left-8 w-48 sm:w-60 text-earth/18 select-none"
      >
        <CoconutPalmTree className="w-full h-auto" />
      </div>

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-10"
          >
            <div className="space-y-5">
              <p className="text-xs sm:text-sm font-medium text-earth">Peça agora</p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ice leading-[1.0]">
                Escolha seus sabores e chame no WhatsApp.
              </h2>
              <p className="text-base sm:text-lg text-ice-secondary max-w-[42ch] leading-relaxed">
                Atendimento direto da Manobelle Point dos Bolinhos em Cacha Pregos.
              </p>
            </div>

            <div>
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-leaf hover:bg-leaf-hover text-leaf-foreground font-semibold text-base px-7 py-4 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>

            <div className="border-t border-hairline pt-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-leaf shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-ice-muted">Endereço e Atendimento</p>
                  <p className="text-sm sm:text-base text-ice leading-snug">{ADDRESS_PRIMARY}</p>
                  <p className="text-xs text-ice-secondary">
                    {ADDRESS_CONTEXT} · Não realizamos delivery (somente local e retirada)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-leaf shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-ice-muted">Telefone e WhatsApp</p>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="inline-block text-sm sm:text-base text-ice hover:text-leaf transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="w-5 h-5 text-leaf shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-ice-muted">Instagram</p>
                  <a
                    href="https://instagram.com/manobelle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm sm:text-base text-ice hover:text-leaf transition-colors"
                  >
                    @manobelle
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-palm-weave border border-hairline rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_-16px_rgba(32,26,18,0.12)]"
          >
            <div className="space-y-2 mb-7">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ice">
                Enviar mensagem rápida
              </h3>
              <p className="text-sm text-ice-secondary">
                Preencha os campos para montar sua mensagem e abrir direto no nosso WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-medium text-ice-secondary">
                  Nome completo *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Como você prefere ser chamado?"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full bg-canvas border border-hairline-strong focus:border-leaf rounded-md px-4 py-3 text-sm text-ice placeholder:text-ice-muted outline-none transition-colors"
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-danger pt-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-phone" className="block text-xs font-medium text-ice-secondary">
                  Seu WhatsApp (opcional)
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="(71) 99999-9999"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  className="w-full bg-canvas border border-hairline-strong focus:border-leaf rounded-md px-4 py-3 text-sm text-ice placeholder:text-ice-muted outline-none transition-colors tabular-nums"
                />
                {errors.phone && (
                  <p
                    id="contact-phone-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-danger pt-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-ice-secondary"
                >
                  Seu pedido ou dúvida *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Ex.: 1 Bolinho Camarão e Siri (6 un.), 1 Pastel Grande Manobelle Especial e 1 Coca 1L para retirada."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full bg-canvas border border-hairline-strong focus:border-leaf rounded-md px-4 py-3 text-sm text-ice placeholder:text-ice-muted outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-danger pt-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-surface-elevated hover:bg-leaf text-ice hover:text-leaf-foreground border border-hairline-strong hover:border-leaf font-semibold text-sm py-3.5 px-6 rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
              >
                <span>Preparar mensagem para WhatsApp</span>
              </button>

              {confirmedUrl && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-leaf-soft border border-leaf/40 space-y-3"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-ice">
                    <CheckCircle2 className="w-4 h-4 text-leaf shrink-0" aria-hidden="true" />
                    <span>Mensagem pronta para envio</span>
                  </div>
                  <a
                    href={confirmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-leaf hover:bg-leaf-hover text-leaf-foreground font-semibold text-sm py-3 px-5 rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Abrir conversa no WhatsApp</span>
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
