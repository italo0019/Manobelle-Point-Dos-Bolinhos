import { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ALL_CATALOG_ITEMS } from '../data/menu';
import { buildWhatsAppUrl, formatBRL } from '../utils/whatsapp';
import type { CustomCombo } from './MenuSection';

interface OrderDrawerProps {
  quantities: Record<string, number>;
  combos: CustomCombo[];
  addonNotes: Record<string, string>;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onRemoveCombo: (uid: string) => void;
  onClear: () => void;
}

export function OrderDrawer({
  quantities,
  combos,
  addonNotes,
  onIncrement,
  onDecrement,
  onRemoveCombo,
  onClear,
}: OrderDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customerNote, setCustomerNote] = useState('');

  const selectedItems = ALL_CATALOG_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0);
  const standardCount = selectedItems.reduce((sum, item) => sum + (quantities[item.id] ?? 0), 0);
  const totalCount = standardCount + combos.length;

  if (totalCount === 0) {
    return null;
  }

  const standardTotal = selectedItems.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] ?? 0),
    0
  );
  const combosTotal = combos.reduce((sum, combo) => sum + combo.estimatedPrice, 0);
  const estimatedSubtotal = standardTotal + combosTotal;

  const orderLines = [
    ...selectedItems.map(
      (item) =>
        `- ${quantities[item.id]}x ${item.name} (${formatBRL(item.price * (quantities[item.id] ?? 0))})`
    ),
    ...combos.map(
      (combo) =>
        `- 1x ${combo.topicTitle}: 1/2 ${combo.flavors[0].name} (${formatBRL(combo.flavors[0].price / 2)}) + 1/2 ${combo.flavors[1].name} (${formatBRL(combo.flavors[1].price / 2)}) = ${formatBRL(combo.estimatedPrice)}`
    ),
  ];

  const filledAddonNotes = Object.entries(addonNotes)
    .map(([group, note]) => [group, note.trim()] as const)
    .filter(([, note]) => note.length > 0);

  const fullMessage = [
    'Olá, Manobelle Point dos Bolinhos! Gostaria de fazer o seguinte pedido:',
    '',
    ...orderLines,
    ...(filledAddonNotes.length > 0
      ? [
          '',
          'Adicionais escolhidos:',
          ...filledAddonNotes.map(([group, note]) => `- ${group}: ${note}`),
        ]
      : []),
    '',
    `Total estimado: ${formatBRL(estimatedSubtotal)}`,
    customerNote.trim() ? `Observação / Referência: ${customerNote.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const whatsappOrderUrl = buildWhatsAppUrl(fullMessage);

  return (
    <>
      <div className="fixed bottom-4 right-4 z-30">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="h-11 inline-flex items-center gap-2.5 bg-leaf hover:bg-leaf-hover text-leaf-foreground text-xs sm:text-sm font-semibold px-4 rounded-md shadow-lg border border-ice/15 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ice"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Ver pedido ({totalCount})</span>
          <span className="tabular-nums bg-black/20 px-2 py-0.5 rounded text-xs">
            {formatBRL(estimatedSubtotal)}
          </span>
        </button>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resumo do seu pedido"
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
        >
          <div className="w-full max-w-md bg-surface border-l border-hairline h-full flex flex-col justify-between shadow-2xl">
            <div className="px-6 py-5 border-b border-hairline flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-ice">Seu pedido</h2>
                <p className="text-xs text-ice-muted tabular-nums">
                  {totalCount} {totalCount === 1 ? 'item selecionado' : 'itens selecionados'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fechar resumo do pedido"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-hairline text-ice hover:bg-surface-elevated cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {selectedItems.map((item) => {
                const qty = quantities[item.id] ?? 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 pb-5 border-b border-hairline"
                  >
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-semibold text-ice truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-ice-muted tabular-nums">
                        {formatBRL(item.price)} un. · Total {formatBRL(item.price * qty)}
                      </p>
                    </div>

                    <div className="inline-flex items-center bg-canvas border border-hairline-strong rounded-md shrink-0">
                      <button
                        type="button"
                        onClick={() => onDecrement(item.id)}
                        aria-label={`Remover um ${item.name}`}
                        className="w-9 h-9 inline-flex items-center justify-center text-ice hover:bg-leaf hover:text-leaf-foreground transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums text-ice">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onIncrement(item.id)}
                        aria-label={`Adicionar mais um ${item.name}`}
                        className="w-9 h-9 inline-flex items-center justify-center text-ice hover:bg-leaf hover:text-leaf-foreground transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {combos.map((combo) => (
                <div
                  key={combo.uid}
                  className="flex items-center justify-between gap-4 pb-5 border-b border-hairline"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-sans text-sm font-semibold text-ice">
                      {combo.topicTitle}
                    </p>
                    <p className="text-xs text-ice-secondary tabular-nums">
                      1/2 {combo.flavors[0].name} ({formatBRL(combo.flavors[0].price / 2)}) + 1/2{' '}
                      {combo.flavors[1].name} ({formatBRL(combo.flavors[1].price / 2)})
                    </p>
                    <p className="text-xs font-semibold text-ice tabular-nums">
                      {formatBRL(combo.estimatedPrice)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveCombo(combo.uid)}
                    aria-label="Remover porção meio a meio"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-hairline text-ice-muted hover:text-danger hover:border-danger/50 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {filledAddonNotes.length > 0 && (
                <div className="p-3.5 rounded-lg bg-canvas border border-hairline space-y-1.5">
                  <p className="text-xs font-semibold text-leaf">Adicionais especificados</p>
                  {filledAddonNotes.map(([group, note]) => (
                    <p key={group} className="text-xs text-ice-secondary">
                      <span className="font-medium text-ice">{group}:</span> {note}
                    </p>
                  ))}
                </div>
              )}

              <div className="pt-2 space-y-1.5">
                <label htmlFor="order-note" className="block text-xs font-medium text-ice-secondary">
                  Observação ou retirada (opcional)
                </label>
                <textarea
                  id="order-note"
                  rows={3}
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="Ex.: Sem cebola, vou retirar no balcão."
                  className="w-full bg-canvas border border-hairline-strong focus:border-leaf rounded-md px-3.5 py-2.5 text-sm text-ice placeholder:text-ice-muted outline-none transition-colors resize-none"
                />
              </div>
            </div>

            <div className="p-6 border-t border-hairline space-y-3 bg-surface">
              <div className="flex items-baseline justify-between gap-4 pb-1">
                <span className="text-xs uppercase tracking-wider text-ice-muted">
                  Total estimado
                </span>
                <span className="font-display text-2xl font-bold text-ice tabular-nums">
                  {formatBRL(estimatedSubtotal)}
                </span>
              </div>

              <p className="text-xs text-ice-muted">
                Não realizamos delivery · Consumo no local ou retirada no balcão.
              </p>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-leaf hover:bg-leaf-hover text-leaf-foreground font-semibold text-sm py-3.5 px-5 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar pedido no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClear();
                  setIsOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 text-xs font-medium text-ice-muted hover:text-ice py-2.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Limpar itens</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
