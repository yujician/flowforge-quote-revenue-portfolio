import { Save } from 'lucide-react';
import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LineItemEditor } from '../components/LineItemEditor';
import { SectionCard } from '../components/SectionCard';
import { usePortfolio } from '../context/PortfolioContext';
import { QuoteRecord, QuoteStatus } from '../types';
import { createLineItem, formatCurrency, quoteStatusLabels, sumLineItems } from '../utils/formatters';

const createDefaultQuote = (): QuoteRecord => ({
  id: `Q-${Math.floor(100000 + Math.random() * 900000)}`,
  projectName: '',
  partnerName: '',
  partnerContactName: '',
  requestDepartment: '',
  ownerName: '',
  referenceNumber: '',
  status: 'draft',
  quoteDate: new Date().toISOString().slice(0, 10),
  validUntil: '',
  deliveryLocation: '',
  specialPricing: false,
  quoteRequested: false,
  primeVendor: '',
  subcontractor: '',
  receiverName: '',
  notes: '',
  items: [createLineItem()],
  documents: [],
});

export function QuoteFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { quotes, upsertQuote } = usePortfolio();
  const current = useMemo(
    () => (mode === 'edit' ? quotes.find((item) => item.id === id) ?? null : null),
    [id, mode, quotes]
  );
  const [form, setForm] = useState<QuoteRecord>(current ?? createDefaultQuote());

  if (mode === 'edit' && !current) {
    return (
      <section className="card-panel p-6">
        <h3 className="text-lg font-semibold text-slate-900">編集対象の見積が見つかりません</h3>
      </section>
    );
  }

  const patchField = <K extends keyof QuoteRecord>(field: K, value: QuoteRecord[K]) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  };

  const handleCheckbox =
    (field: 'specialPricing' | 'quoteRequested') => (event: ChangeEvent<HTMLInputElement>) => {
      patchField(field, event.target.checked as QuoteRecord[typeof field]);
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    upsertQuote(form);
    navigate(`/quotes/${form.id}`);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">見積{mode === 'create' ? '新規作成' : '編集'}</p>
          <h3 className="text-2xl font-bold text-slate-900">
            {mode === 'create' ? '新規見積作成' : `見積 ${form.id} を編集`}
          </h3>
        </div>
        <button type="submit" className="button-primary">
          <Save className="mr-2 h-4 w-4" />
          保存
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="基本情報">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              案件名
              <input
                className="field-base mt-1"
                value={form.projectName}
                onChange={(event) => patchField('projectName', event.target.value)}
                required
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              管理番号
              <input
                className="field-base mt-1"
                value={form.referenceNumber}
                onChange={(event) => patchField('referenceNumber', event.target.value)}
                required
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              販売パートナー
              <input
                className="field-base mt-1"
                value={form.partnerName}
                onChange={(event) => patchField('partnerName', event.target.value)}
                required
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              窓口担当
              <input
                className="field-base mt-1"
                value={form.partnerContactName}
                onChange={(event) => patchField('partnerContactName', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              依頼部門
              <input
                className="field-base mt-1"
                value={form.requestDepartment}
                onChange={(event) => patchField('requestDepartment', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              案件担当
              <input
                className="field-base mt-1"
                value={form.ownerName}
                onChange={(event) => patchField('ownerName', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              見積日
              <input
                type="date"
                className="field-base mt-1"
                value={form.quoteDate}
                onChange={(event) => patchField('quoteDate', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              有効期限
              <input
                type="date"
                className="field-base mt-1"
                value={form.validUntil}
                onChange={(event) => patchField('validUntil', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              状況
              <select
                className="field-base mt-1"
                value={form.status}
                onChange={(event) => patchField('status', event.target.value as QuoteStatus)}
              >
                {Object.entries(quoteStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              受取場所
              <input
                className="field-base mt-1"
                value={form.deliveryLocation}
                onChange={(event) => patchField('deliveryLocation', event.target.value)}
              />
            </label>
          </div>
        </SectionCard>

        <SectionCard title="補足設定">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              主契約先
              <input
                className="field-base mt-1"
                value={form.primeVendor}
                onChange={(event) => patchField('primeVendor', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              協力会社
              <input
                className="field-base mt-1"
                value={form.subcontractor}
                onChange={(event) => patchField('subcontractor', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              受取担当者
              <input
                className="field-base mt-1"
                value={form.receiverName}
                onChange={(event) => patchField('receiverName', event.target.value)}
              />
            </label>
            <div className="space-y-3 rounded-md border border-slate-200 bg-slate-50 p-4">
              <label className="flex items-center justify-between text-sm font-medium text-slate-700">
                <span>特別価格</span>
                <input
                  type="checkbox"
                  checked={form.specialPricing}
                  onChange={handleCheckbox('specialPricing')}
                />
              </label>
              <label className="flex items-center justify-between text-sm font-medium text-slate-700">
                <span>見積依頼フラグ</span>
                <input
                  type="checkbox"
                  checked={form.quoteRequested}
                  onChange={handleCheckbox('quoteRequested')}
                />
              </label>
            </div>
          </div>

          <label className="mt-4 block text-sm font-medium text-slate-700">
            メモ
            <textarea
              rows={8}
              className="field-base mt-1"
              value={form.notes}
              onChange={(event) => patchField('notes', event.target.value)}
            />
          </label>
        </SectionCard>
      </div>

      <SectionCard title="見積明細" subtitle={`合計 ${formatCurrency(sumLineItems(form.items))}`}>
        <LineItemEditor items={form.items} onChange={(items) => patchField('items', items)} />
      </SectionCard>
    </form>
  );
}
