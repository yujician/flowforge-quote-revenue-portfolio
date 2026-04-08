import { ArrowLeftRight, Pencil, Trash2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { SectionCard } from '../components/SectionCard';
import { QuoteStatusPill } from '../components/StatusPill';
import { usePortfolio } from '../context/PortfolioContext';
import { formatCurrency, formatDate, sumLineItems } from '../utils/formatters';

export function QuoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quotes, deleteQuote, convertQuoteToRevenue, revenue } = usePortfolio();
  const quote = quotes.find((item) => item.id === id);

  if (!quote) {
    return (
      <section className="card-panel p-6">
        <h3 className="text-lg font-semibold text-slate-900">見積が見つかりません</h3>
        <Link to="/quotes" className="mt-4 inline-flex text-sm font-medium text-blue-600">
          見積一覧へ戻る
        </Link>
      </section>
    );
  }

  const linkedRevenue = revenue.find((record) => record.sourceQuoteId === quote.id);

  const handleDelete = () => {
    if (!window.confirm(`見積 ${quote.id} を削除しますか？`)) return;
    deleteQuote(quote.id);
    navigate('/quotes');
  };

  const handleConvert = () => {
    const next = convertQuoteToRevenue(quote.id);
    if (next) navigate(`/revenue/${next.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">見積詳細</p>
          <h3 className="text-2xl font-bold text-slate-900">{quote.projectName}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <QuoteStatusPill status={quote.status} />
            <span className="text-sm text-slate-500">見積ID: {quote.id}</span>
            <span className="text-sm text-slate-500">管理番号: {quote.referenceNumber}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to={`/quotes/${quote.id}/edit`} className="button-secondary">
            <Pencil className="mr-2 h-4 w-4" />
            編集
          </Link>
          <button type="button" className="button-primary" onClick={handleConvert}>
            <ArrowLeftRight className="mr-2 h-4 w-4" />
            {linkedRevenue ? '関連売上を表示' : '売上へ変換'}
          </button>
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
              ['販売パートナー', quote.partnerName],
              ['窓口担当', quote.partnerContactName || '-'],
              ['依頼部門', quote.requestDepartment || '-'],
              ['案件担当', quote.ownerName || '-'],
              ['見積日', formatDate(quote.quoteDate)],
              ['有効期限', formatDate(quote.validUntil)],
              ['受取場所', quote.deliveryLocation || '-'],
              ['受取担当者', quote.receiverName || '-'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
                <dd className="mt-2 text-sm font-medium text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </SectionCard>

        <SectionCard title="補足情報">
          <dl className="grid gap-4 md:grid-cols-2">
            {[
              ['特別価格', quote.specialPricing ? 'あり' : 'なし'],
              ['見積依頼', quote.quoteRequested ? 'はい' : 'いいえ'],
              ['主契約先', quote.primeVendor || '-'],
              ['協力会社', quote.subcontractor || '-'],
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
              {quote.notes || '記載なし'}
            </p>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="見積明細" subtitle={`合計 ${formatCurrency(sumLineItems(quote.items))}`}>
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
              {quote.items.map((item) => (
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

      <SectionCard title="見積書ファイル">
        <div className="space-y-3">
          {quote.documents.length === 0 ? (
            <p className="text-sm text-slate-500">見積書ファイルは登録されていません。</p>
          ) : (
            quote.documents.map((document) => (
              <div
                key={document.id}
                className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium text-slate-900">{document.fileName}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    発行日: {formatDate(document.issueDate)} / 発行者: {document.issuer}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </SectionCard>
    </div>
  );
}
