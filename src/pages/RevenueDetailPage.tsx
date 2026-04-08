import { Pencil, Trash2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { SectionCard } from '../components/SectionCard';
import {
  BillingStatusPill,
  DeliveryStatusPill,
  TransactionTypePill,
} from '../components/StatusPill';
import { usePortfolio } from '../context/PortfolioContext';
import { formatCurrency, formatDate, sumLineItems } from '../utils/formatters';

export function RevenueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { revenue, deleteRevenue } = usePortfolio();
  const record = revenue.find((item) => item.id === id);

  if (!record) {
    return (
      <section className="card-panel p-6">
        <h3 className="text-lg font-semibold text-slate-900">売上が見つかりません</h3>
        <Link to="/revenue" className="mt-4 inline-flex text-sm font-medium text-blue-600">
          売上一覧へ戻る
        </Link>
      </section>
    );
  }

  const handleDelete = () => {
    if (record.deliveryStatus !== 'undelivered') {
      window.alert('未納品の売上のみ削除できます。');
      return;
    }
    if (!window.confirm(`売上 ${record.id} を削除しますか？`)) return;
    deleteRevenue(record.id);
    navigate('/revenue');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">売上詳細</p>
          <h3 className="text-2xl font-bold text-slate-900">{record.projectName}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <DeliveryStatusPill status={record.deliveryStatus} />
            <BillingStatusPill status={record.billingStatus} />
            <TransactionTypePill category={record.transactionCategory} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to={`/revenue/${record.id}/edit`} className="button-secondary">
            <Pencil className="mr-2 h-4 w-4" />
            編集
          </Link>
          <button type="button" className="button-danger" onClick={handleDelete}>
            <Trash2 className="mr-2 h-4 w-4" />
            削除
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="基本情報">
          <dl className="grid gap-4 md:grid-cols-2">
            {[
              ['販売パートナー', record.partnerName],
              ['窓口担当', record.partnerContactName || '-'],
              ['依頼部門', record.requestDepartment || '-'],
              ['案件担当', record.ownerName || '-'],
              ['売上日', formatDate(record.salesDate)],
              ['出荷日', formatDate(record.shippingDate)],
              ['納品希望日', formatDate(record.deliveryRequestedDate)],
              ['元見積', record.sourceQuoteId || '手動作成'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
                <dd className="mt-2 text-sm font-medium text-slate-900">
                  {label === '元見積' && record.sourceQuoteId ? (
                    <Link to={`/quotes/${record.sourceQuoteId}`} className="text-blue-600 hover:text-blue-700">
                      {value}
                    </Link>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </SectionCard>

        <SectionCard title="受領状態">
          <dl className="grid gap-4 md:grid-cols-2">
            {[
              ['受領サイン', record.receivingSignatureComplete ? '登録済み' : '未登録'],
              ['受領サイン日', formatDate(record.receivingSignatureDate)],
              ['管理番号', record.referenceNumber],
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
                <dd className="mt-2 text-sm font-medium text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">メモ</p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
              {record.notes || '記載なし'}
            </p>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="売上明細" subtitle={`合計 ${formatCurrency(sumLineItems(record.items))}`}>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="table-head-cell">品番</th>
                <th className="table-head-cell">品名</th>
                <th className="table-head-cell">数量</th>
                <th className="table-head-cell">単価</th>
                <th className="table-head-cell">納期</th>
                <th className="table-head-cell">配送区分</th>
                <th className="table-head-cell">金額</th>
              </tr>
            </thead>
            <tbody>
              {record.items.map((item) => (
                <tr key={item.id}>
                  <td className="table-body-cell">{item.code}</td>
                  <td className="table-body-cell">{item.name}</td>
                  <td className="table-body-cell">{item.quantity}</td>
                  <td className="table-body-cell">{formatCurrency(item.unitPrice)}</td>
                  <td className="table-body-cell">{formatDate(item.deliveryDate)}</td>
                  <td className="table-body-cell">{item.isDirectShipment ? '直送' : '通常'}</td>
                  <td className="table-body-cell font-medium text-slate-900">{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
