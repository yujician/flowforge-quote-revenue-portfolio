import { Plus, Trash2 } from 'lucide-react';
import { LineItem } from '../types';
import { createLineItem, formatCurrency } from '../utils/formatters';

interface LineItemEditorProps {
  items: LineItem[];
  onChange: (items: LineItem[]) => void;
}

const toNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export function LineItemEditor({ items, onChange }: LineItemEditorProps) {
  const patchItem = (
    itemId: string,
    field: keyof LineItem,
    value: string | number | boolean
  ) => {
    onChange(
      items.map((item) => {
        if (item.id !== itemId) return item;
        const updated = { ...item, [field]: value };
        updated.amount = Number(updated.quantity) * Number(updated.unitPrice);
        return updated;
      })
    );
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-900">明細 {index + 1}</h4>
              <p className="text-xs text-slate-500">数量・単価の変更で金額を再計算します。</p>
            </div>
            <button
              type="button"
              className="inline-flex items-center rounded-md border border-red-200 bg-white px-3 py-2 text-sm text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => onChange(items.filter((current) => current.id !== item.id))}
              disabled={items.length === 1}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              削除
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <label className="block text-sm font-medium text-slate-700">
              品番
              <input
                className="field-base mt-1"
                value={item.code}
                onChange={(event) => patchItem(item.id, 'code', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              品名
              <input
                className="field-base mt-1"
                value={item.name}
                onChange={(event) => patchItem(item.id, 'name', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              数量
              <input
                type="number"
                min="0"
                className="field-base mt-1"
                value={item.quantity}
                onChange={(event) => patchItem(item.id, 'quantity', toNumber(event.target.value))}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              単価
              <input
                type="number"
                min="0"
                className="field-base mt-1"
                value={item.unitPrice}
                onChange={(event) => patchItem(item.id, 'unitPrice', toNumber(event.target.value))}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              納期
              <input
                type="date"
                className="field-base mt-1"
                value={item.deliveryDate}
                onChange={(event) => patchItem(item.id, 'deliveryDate', event.target.value)}
              />
            </label>
            <label className="flex items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700">
              <span>直送</span>
              <input
                type="checkbox"
                checked={item.isDirectShipment}
                onChange={(event) =>
                  patchItem(item.id, 'isDirectShipment', event.target.checked)
                }
              />
            </label>
          </div>

          <div className="mt-4 rounded-md bg-white px-4 py-3 text-right text-sm font-semibold text-slate-700">
            金額: {formatCurrency(item.amount)}
          </div>
        </div>
      ))}

      <button
        type="button"
        className="button-secondary"
        onClick={() => onChange([...items, createLineItem(`${Date.now()}-${items.length}`)])}
      >
        <Plus className="mr-2 h-4 w-4" />
        明細を追加
      </button>
    </div>
  );
}
