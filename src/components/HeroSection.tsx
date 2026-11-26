import { motion } from 'motion/react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL } from '../utils/whatsapp';
import { CoastalDivider, CoconutPalmTree, TwinPalmsCoastal } from './PalmDecoration';
import { SmartImage } from './SmartImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative pt-14 sm:pt-16 min-h-[calc(100svh-2.5rem)] flex flex-col justify-between overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -right-6 w-56 sm:w-72 lg:w-[330px] text-earth/18 select-none"
      >
        <CoconutPalmTree className="w-full h-auto" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-8 w-52 sm:w-64 lg:w-72 text-leaf/16 select-none"
      >
        <TwinPalmsCoastal className="w-full h-auto" />
      </div>

      <div className="relative flex-1 max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-center gap-6"
        >
          <img
            src="/assets/manobelle-logo.png"
            alt="Logo Manobelle Point dos Bolinhos"
            className="w-44 sm:w-52 h-auto object-contain select-none"
          />

          <p className="text-xs sm:text-sm font-medium tracking-wide text-earth">
            Orla de Cacha Pregos <span aria-hidden="true" className="mx-1.5 text-leaf">·</span> Vera Cruz-BA
          </p>

          <h1 className="font-display font-semibold uppercase text-ice leading-[1.0] tracking-[0.01em] text-[clamp(2.35rem,4.5vw,4.2rem)]">
            MANOBELLE{' '}
            <span className="block mt-2 text-leaf italic font-medium text-[clamp(1.2rem,2.1vw,1.95rem)] tracking-[0.06em] leading-tight">
              POINT DOS BOLINHOS
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-leaf hover:bg-leaf-hover text-leaf-foreground font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg shadow-[0_10px_24px_-8px_hsla(144,68%,28%,0.45)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Conversar no WhatsApp</span>
            </a>

            <a
              href="#cardapio"
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-ice-secondary hover:text-ice py-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf"
            >
              <span>Explorar cardápio</span>
              <ArrowDownRight
                className="w-4 h-4 text-leaf transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[520px] rounded-2xl overflow-hidden bg-surface border border-hairline shadow-[0_24px_54px_-18px_rgba(32,26,18,0.22)]"
        >
          <SmartImage
            src="/assets/aistudio/IMG_1439_f14d7b0f.jpeg"
            alt="Pôr do sol dourado à beira-mar em Cacha Pregos visto do píer e da orla da Manobelle Point dos Bolinhos"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"
          />
        </motion.div>
      </div>

      <CoastalDivider className="w-full pb-2" />
    </section>
  );
}
