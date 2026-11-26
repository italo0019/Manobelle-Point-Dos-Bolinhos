import { motion } from 'motion/react';
import { CoastalDivider, TwinPalmsCoastal } from './PalmDecoration';

const CRAFT_PILLARS = [
  {
    value: 'Frutos do Mar',
    label: 'Camarão, siri, aratu e polvo',
    detail: 'Recheios fartos e tempero fresco com identidade baiana.',
  },
  {
    value: 'Na Hora',
    label: 'Fritura leve e sequinha',
    detail: 'Bolinhos e pastéis preparados somente após o seu pedido.',
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="relative pt-24 lg:pt-32 bg-palm-weave overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 -right-8 w-60 sm:w-72 text-earth/18 select-none"
      >
        <TwinPalmsCoastal className="w-full h-auto" />
      </div>

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 pb-24 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-12 lg:gap-14"
        >
          <div className="space-y-6 max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-earth">
              Point dos Bolinhos <span aria-hidden="true" className="mx-1 text-leaf">·</span> Cacha Pregos
            </p>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ice leading-[1.0]">
              Consumo no local e retirada no balcão.
            </h2>

            <p className="text-base sm:text-lg text-ice-secondary leading-relaxed max-w-2xl">
              Não realizamos delivery. Aproveite nossas porções direto à beira-mar ou adiante seu
              pedido pelo WhatsApp para retirar quentinho na hora.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-hairline pt-8 gap-8 lg:gap-12">
            {CRAFT_PILLARS.map((pillar) => (
              <div key={pillar.label} className="space-y-2">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-leaf">
                  {pillar.value}
                </p>
                <h3 className="font-sans text-sm font-semibold text-ice tracking-normal">
                  {pillar.label}
                </h3>
                <p className="text-xs sm:text-sm text-ice-muted leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}

            <div>
              <dl className="space-y-2.5">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-earth">
                    LOCALIZAÇÃO
                  </dt>
                  <dd className="text-xs sm:text-sm text-ice-secondary leading-relaxed">
                    Cacha Pregos – Vera Cruz, Bahia.
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-earth">
                    PONTO DE REFERÊNCIA
                  </dt>
                  <dd className="text-xs sm:text-sm text-ice-secondary leading-relaxed">
                    Orla e Praça de Cacha Pregos, Vera Cruz – BA.
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-earth">
                    DESCRIÇÃO
                  </dt>
                  <dd className="text-xs sm:text-sm text-ice-muted leading-relaxed">
                    Um ambiente à beira-mar, marcado pela tranquilidade e pela beleza natural, ideal
                    para aproveitar bons momentos e apreciar a paisagem.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>

      <CoastalDivider className="w-full" />
    </section>
  );
}
