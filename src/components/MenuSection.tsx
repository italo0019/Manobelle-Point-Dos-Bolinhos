import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Minus, Plus } from 'lucide-react';
import {
  MENU_TOPICS,
  MENU_TOPIC_TABS,
  PASTEL_ADDONS,
  type MenuProduct,
  type MenuTopic,
  type MenuTopicId,
} from '../data/menu';
import { formatBRL } from '../utils/whatsapp';
import { CoastalDivider, CoconutPalmTree, TwinPalmsCoastal } from './PalmDecoration';
import { SmartImage } from './SmartImage';

export interface CustomCombo {
  uid: string;
  topicTitle: string;
  flavors: [MenuProduct, MenuProduct];
  estimatedPrice: number;
}

interface MenuSectionProps {
  quantities: Record<string, number>;
  addonNotes: Record<string, string>;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onAddCombo: (combo: CustomCombo) => void;
  onAddonNoteChange: (groupTitle: string, value: string) => void;
}

interface TwoFlavorBuilderProps {
  topic: MenuTopic;
  onAddCombo: (combo: CustomCombo) => void;
}

function TwoFlavorBuilder({ topic, onAddCombo }: TwoFlavorBuilderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState(false);

  function toggleFlavor(id: string) {
    setJustAdded(false);
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 2) {
        return [prev[1], id];
      }
      return [...prev, id];
    });
  }

  function handleConfirmCombo() {
    if (selectedIds.length !== 2) return;
    const first = topic.items.find((item) => item.id === selectedIds[0]);
    const second = topic.items.find((item) => item.id === selectedIds[1]);
    if (!first || !second) return;

    const combinedPrice = first.price / 2 + second.price / 2;

    onAddCombo({
      uid: `${topic.id}-${first.id}-${second.id}-${Date.now()}`,
      topicTitle: topic.twoFlavorLabel ?? `${topic.title} — 2 sabores`,
      flavors: [first, second],
      estimatedPrice: combinedPrice,
    });

    setSelectedIds([]);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  const selectedFirst =
    selectedIds.length >= 1 ? topic.items.find((item) => item.id === selectedIds[0]) : undefined;
  const selectedSecond =
    selectedIds.length === 2 ? topic.items.find((item) => item.id === selectedIds[1]) : undefined;

  return (
    <div className="bg-palm-weave border border-hairline rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-ice">Combinar 2 sabores na mesma porção</p>
          <p className="text-xs text-ice-muted">
            {topic.highlightNote} — monte seu pedido meio a meio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="text-xs font-semibold px-3.5 py-2 rounded-md border border-leaf/50 text-leaf hover:bg-leaf hover:text-leaf-foreground transition-colors cursor-pointer whitespace-nowrap"
        >
          {isOpen ? 'Ocultar combinador' : 'Escolher 2 sabores'}
        </button>
      </div>

      {isOpen && (
        <div className="pt-3 border-t border-hairline space-y-4">
          <div className="flex flex-wrap gap-2">
            {topic.items.map((item) => {
              const selected = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleFlavor(item.id)}
                  className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-leaf text-leaf-foreground border-leaf font-semibold'
                      : 'bg-canvas text-ice-secondary border-hairline hover:border-hairline-strong hover:text-ice'
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>{item.name}</span>
                  <span className="tabular-nums opacity-80">{formatBRL(item.price)}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-ice-muted tabular-nums">
              {selectedIds.length === 0 && 'Selecione 2 sabores acima.'}
              {selectedIds.length === 1 && 'Selecione mais 1 sabor.'}
              {selectedFirst &&
                selectedSecond &&
                `Meia ${selectedFirst.name} (${formatBRL(selectedFirst.price / 2)}) + Meia ${selectedSecond.name} (${formatBRL(selectedSecond.price / 2)}) = ${formatBRL((selectedFirst.price + selectedSecond.price) / 2)}`}
            </p>

            <button
              type="button"
              disabled={selectedIds.length !== 2}
              onClick={handleConfirmCombo}
              className="inline-flex items-center gap-2 bg-leaf disabled:bg-surface-elevated disabled:text-ice-muted hover:bg-leaf-hover text-leaf-foreground text-xs font-semibold px-4 py-2 rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Combinado adicionado</span>
                </>
              ) : (
                <span>Adicionar porção 2 sabores</span>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface MenuItemRowProps {
  item: MenuProduct;
  qty: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

function MenuItemRow({ item, qty, onIncrement, onDecrement }: MenuItemRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-hairline">
      <div className="min-w-0 space-y-1">
        <h4 className="font-sans text-sm sm:text-base font-semibold text-ice leading-snug">
          {item.name}
        </h4>
        {item.description && (
          <p className="text-xs sm:text-sm text-ice-muted leading-relaxed">{item.description}</p>
        )}
      </div>

      <div className="flex items-center gap-3.5 shrink-0">
        <span className="font-display text-lg sm:text-xl font-semibold text-ice tabular-nums whitespace-nowrap">
          {formatBRL(item.price)}
        </span>

        {qty === 0 ? (
          <button
            type="button"
            onClick={onIncrement}
            aria-label={`Adicionar ${item.name} ao pedido`}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-surface-elevated hover:bg-leaf text-ice hover:text-leaf-foreground border border-hairline-strong hover:border-leaf transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        ) : (
          <div
            aria-label={`Quantidade de ${item.name}`}
            className="inline-flex items-center bg-surface-elevated border border-leaf/60 rounded-md overflow-hidden"
          >
            <button
              type="button"
              onClick={onDecrement}
              aria-label={`Remover um ${item.name}`}
              className="w-8 h-9 inline-flex items-center justify-center text-ice hover:bg-leaf hover:text-leaf-foreground transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 text-center text-xs sm:text-sm font-semibold tabular-nums text-ice">
              {qty}
            </span>
            <button
              type="button"
              onClick={onIncrement}
              aria-label={`Adicionar mais um ${item.name}`}
              className="w-8 h-9 inline-flex items-center justify-center text-ice hover:bg-leaf hover:text-leaf-foreground transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function MenuSection({
  quantities,
  addonNotes,
  onIncrement,
  onDecrement,
  onAddCombo,
  onAddonNoteChange,
}: MenuSectionProps) {
  const [activeTopic, setActiveTopic] = useState<MenuTopicId>('todos');

  const visibleTopics =
    activeTopic === 'todos'
      ? MENU_TOPICS
      : MENU_TOPICS.filter((topic) => topic.id === activeTopic);

  return (
    <section id="cardapio" className="relative pt-24 lg:pt-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -right-10 w-52 sm:w-64 text-earth/16 select-none"
      >
        <CoconutPalmTree className="w-full h-auto" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -left-10 w-60 sm:w-72 text-leaf/14 select-none"
      >
        <TwinPalmsCoastal className="w-full h-auto" />
      </div>

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div className="max-w-xl space-y-3">
            <p className="text-xs sm:text-sm font-medium text-earth">Cardápio oficial</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ice leading-[1.0]">
              MENU
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar cardápio por tópico"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-surface border border-hairline rounded-lg self-start lg:self-auto"
          >
            {MENU_TOPIC_TABS.map((tab) => {
              const isActive = activeTopic === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTopic(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf ${
                    isActive
                      ? 'bg-leaf text-leaf-foreground'
                      : 'text-ice-secondary hover:text-ice hover:bg-surface-elevated'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="space-y-20 lg:space-y-24">
          {visibleTopics.map((topic, index) => {
            const subtopics = Array.from(
              new Set(topic.items.map((item) => item.subtopic).filter(Boolean))
            ) as string[];
            const isReversed = index % 2 === 1;

            return (
              <motion.section
                key={topic.id}
                id={`topico-${topic.id}`}
                aria-labelledby={`heading-${topic.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="pt-12 border-t border-hairline first:border-t-0 first:pt-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <div
                    className={`lg:col-span-5 lg:sticky lg:top-24 space-y-5 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {topic.image && (
                      <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-surface border border-hairline shadow-[0_18px_44px_-16px_rgba(32,26,18,0.2)]">
                        <SmartImage
                          src={topic.image}
                          alt={topic.imageAlt ?? topic.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <h3
                        id={`heading-${topic.id}`}
                        className="font-display text-3xl sm:text-4xl font-semibold text-ice"
                      >
                        {topic.title}
                      </h3>
                      <p className="text-sm text-ice-secondary">{topic.subtitle}</p>
                      {topic.highlightNote && (
                        <p className="text-xs font-medium text-leaf">{topic.highlightNote}</p>
                      )}
                    </div>

                    {topic.allowsTwoFlavors && (
                      <TwoFlavorBuilder topic={topic} onAddCombo={onAddCombo} />
                    )}
                  </div>

                  <div
                    className={`lg:col-span-7 space-y-10 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {subtopics.length > 0 ? (
                      <>
                        {subtopics.map((subtopic) => {
                          const groupItems = topic.items.filter(
                            (item) => item.subtopic === subtopic
                          );
                          return (
                            <div key={subtopic} className="space-y-2">
                              <h4 className="font-display text-xl sm:text-2xl font-semibold text-leaf pb-2 border-b border-leaf/25">
                                {subtopic}
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8">
                                {groupItems.map((item) => (
                                  <MenuItemRow
                                    key={item.id}
                                    item={item}
                                    qty={quantities[item.id] ?? 0}
                                    onIncrement={() => onIncrement(item.id)}
                                    onDecrement={() => onDecrement(item.id)}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        })}

                        <div className="bg-palm-weave border border-hairline rounded-2xl p-6 sm:p-8 space-y-6">
                          <div className="space-y-1">
                            <h4 className="font-display text-2xl font-semibold text-ice">
                              Adicionais para Pastel Grande
                            </h4>
                            <p className="text-xs text-ice-muted">
                              Personalize seu pastel com proteínas, queijos ou complementos extras.
                            </p>
                          </div>

                          <div className="space-y-6">
                            {PASTEL_ADDONS.map((group) => (
                              <div key={group.title} className="space-y-2.5">
                                <h5 className="text-xs font-semibold uppercase tracking-wider text-leaf pb-1">
                                  {group.title}
                                </h5>
                                <div>
                                  {group.items.map((addon) => (
                                    <MenuItemRow
                                      key={addon.id}
                                      item={addon}
                                      qty={quantities[addon.id] ?? 0}
                                      onIncrement={() => onIncrement(addon.id)}
                                      onDecrement={() => onDecrement(addon.id)}
                                    />
                                  ))}
                                </div>
                                <div className="pt-1">
                                  <label
                                    htmlFor={`addon-note-${group.title}`}
                                    className="block text-xs font-medium text-ice-secondary mb-1.5"
                                  >
                                    Qual adicional de {group.title.toLowerCase()} você quer?
                                  </label>
                                  <input
                                    id={`addon-note-${group.title}`}
                                    type="text"
                                    value={addonNotes[group.title] ?? ''}
                                    onChange={(e) => onAddonNoteChange(group.title, e.target.value)}
                                    placeholder={
                                      group.title === 'Proteínas'
                                        ? 'Ex.: Camarão no pastel de frango'
                                        : group.title === 'Queijos e Cremosos'
                                          ? 'Ex.: Mussarela extra no pastel de carne'
                                          : 'Ex.: Milho e azeitona no pastel de queijo'
                                    }
                                    className="w-full bg-canvas border border-hairline-strong focus:border-leaf rounded-md px-3.5 py-2.5 text-xs sm:text-sm text-ice placeholder:text-ice-muted outline-none transition-colors"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8">
                        {topic.items.map((item) => (
                          <MenuItemRow
                            key={item.id}
                            item={item}
                            qty={quantities[item.id] ?? 0}
                            onIncrement={() => onIncrement(item.id)}
                            onDecrement={() => onDecrement(item.id)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>

      <CoastalDivider className="w-full pt-24 lg:pt-32" />
    </section>
  );
}
