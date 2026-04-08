import { Save } from 'lucide-react';
import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LineItemEditor } from '../components/LineItemEditor';
import { SectionCard } from '../components/SectionCard';
import { usePortfolio } from '../context/PortfolioContext';
import { BillingStatus, DeliveryStatus, RevenueRecord, TransactionCategory } from '../types';
import {
  billingStatusLabels,
  createLineItem,
  createRevenueId,
  deliveryStatusLabels,
  formatCurrency,
  sumLineItems,
  transactionCategoryLabels,
} from '../utils/formatters';

const createDefaultRevenue = (): RevenueRecord => ({
  id: createRevenueId(),
  projectName: '',
  partnerName: '',
  partnerContactName: '',
  requestDepartment: '',
  ownerName: '',
  referenceNumber: '',
  salesDate: new Date().toISOString().slice(0, 10),
  shippingDate: '',
  deliveryRequestedDate: '',
  deliveryStatus: 'undelivered',
  billingStatus: 'not_billed',
  transactionCategory: 'credit',
  receivingSignatureComplete: false,
  notes: '',
  items: [createLineItem()],
});

export function RevenueFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { revenue, upsertRevenue } = usePortfolio();
  const current = useMemo(
    () => (mode === 'edit' ? revenue.find((item) => item.id === id) ?? null : null),
    [id, mode, revenue]
  );
  const [form, setForm] = useState<RevenueRecord>(current ?? createDefaultRevenue());

  if (mode === 'edit' && !current) {
    return (
      <section className="card-panel p-6">
        <h3 className="text-lg font-semibold text-slate-900">編集対象の売上が見つかりません</h3>
      </section>
    );
  }

  const patchField = <K extends keyof RevenueRecord>(field: K, value: RevenueRecord[K]) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  };

  const handleCheckbox =
    (field: 'receivingSignatureComplete') => (event: ChangeEvent<HTMLInputElement>) => {
      const checked = event.target.checked;
      patchField(field, checked as RevenueRecord[typeof field]);
      if (checked && !form.receivingSignatureDate) {
        patchField('receivingSignatureDate', new Date().toISOString().slice(0, 10));
      }
      if (!checked) {
        patchField('receivingSignatureDate', undefined);
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    upsertRevenue(form);
    navigate(`/revenue/${form.id}`);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">売上{mode === 'create' ? '新規作成' : '編集'}</p>
          <h3 className="text-2xl font-bold text-slate-900">
            {mode === 'create' ? '新規売上作成' : `売上 ${form.id} を編集`}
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
              売上日
              <input
                type="date"
                className="field-base mt-1"
                value={form.salesDate}
                onChange={(event) => patchField('salesDate', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              出荷日
              <input
                type="date"
                className="field-base mt-1"
                value={form.shippingDate}
                onChange={(event) => patchField('shippingDate', event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              納品希望日
              <input
                type="date"
                className="field-base mt-1"
                value={form.deliveryRequestedDate}
                onChange={(event) => patchField('deliveryRequestedDate', event.target.value)}
              />
            </label>
          </div>
        </SectionCard>

        <SectionCard title="ステータス情報">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              納品状況
              <select
                className="field-base mt-1"
                value={form.deliveryStatus}
                onChange={(event) =>
                  patchField('deliveryStatus', event.target.value as DeliveryStatus)
                }
              >
                {Object.entries(deliveryStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              請求状況
              <select
                className="field-base mt-1"
                value={form.billingStatus}
                onChange={(event) => patchField('billingStatus', event.target.value as BillingStatus)}
              >
                {Object.entries(billingStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              取引区分
              <select
                className="field-base mt-1"
                value={form.transactionCategory}
                onChange={(event) =>
                  patchField('transactionCategory', event.target.value as TransactionCategory)
                }
              >
                {Object.entries(transactionCategoryLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <div className="space-y-3 rounded-md border border-slate-200 bg-slate-50 p-4">
              <label className="flex items-center justify-between text-sm font-medium text-slate-700">
                <span>受領サイン済み</span>
                <input
                  type="checkbox"
                  checked={form.receivingSignatureComplete}
                  onChange={handleCheckbox('receivingSignatureComplete')}
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                受領サイン日
                <input
                  type="date"
                  className="field-base mt-1"
                  value={form.receivingSignatureDate ?? ''}
                  onChange={(event) =>
                    patchField('receivingSignatureDate', event.target.value || undefined)
                  }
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

      <SectionCard title="売上明細" subtitle={`合計 ${formatCurrency(sumLineItems(form.items))}`}>
        <LineItemEditor items={form.items} onChange={(items) => patchField('items', items)} />
      </SectionCard>
    </form>
  );
}
