import { ADDRESS_PRIMARY, DEFAULT_WHATSAPP_URL, PHONE_DISPLAY } from '../utils/whatsapp';
import { TwinPalmsCoastal } from './PalmDecoration';

export function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-palm-weave overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 right-2 w-44 text-earth/16 select-none hidden sm:block"
      >
        <TwinPalmsCoastal className="w-full h-auto" />
      </div>
      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-3">
          <a
            href="#inicio"
            aria-label="Manobelle Point dos Bolinhos — Voltar ao topo"
            className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf"
          >
            <img
              src="/assets/manobelle-logo.png"
              alt="Manobelle Point dos Bolinhos"
              className="h-16 sm:h-20 w-auto object-contain select-none"
            />
          </a>
          <p className="text-xs sm:text-sm text-ice-muted max-w-md">
            {ADDRESS_PRIMARY} · Não realizamos delivery
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center gap-6 text-sm text-ice-secondary"
        >
          <a href="#inicio" className="hover:text-ice transition-colors">
            Início
          </a>
          <a href="#cardapio" className="hover:text-ice transition-colors">
            Cardápio
          </a>
          <a href="#sobre" className="hover:text-ice transition-colors">
            Sobre
          </a>
          <a href="#contato" className="hover:text-ice transition-colors">
            Contato
          </a>
          <a
            href="https://instagram.com/manobelle"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ice transition-colors"
          >
            @manobelle
          </a>
          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-leaf hover:text-leaf-hover font-medium transition-colors tabular-nums"
          >
            WhatsApp {PHONE_DISPLAY}
          </a>
        </nav>

        <p className="text-xs text-ice-muted">© 2026 Manobelle Point dos Bolinhos</p>
      </div>
    </footer>
  );
}
