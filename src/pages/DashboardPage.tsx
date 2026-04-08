import { BarChart3, FileText, PackageCheck, ReceiptText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MetricCard } from '../components/MetricCard';
import { DeliveryStatusPill, QuoteStatusPill } from '../components/StatusPill';
import { usePortfolio } from '../context/PortfolioContext';
import { formatCurrency, formatDate, sumLineItems } from '../utils/formatters';

export function DashboardPage() {
  const { quotes, revenue } = usePortfolio();

  const quoteAmount = quotes.reduce((total, quote) => total + sumLineItems(quote.items), 0);
  const revenueAmount = revenue.reduce((total, record) => total + sumLineItems(record.items), 0);
  const acceptedQuotes = quotes.filter((quote) => quote.status === 'accepted').length;
  const deliveredRevenue = revenue.filter((record) => record.deliveryStatus === 'delivered').length;

  return (
    <div className="space-y-6">
      <section className="card-panel overflow-hidden">
        <div className="grid gap-6 bg-gradient-to-r from-blue-800 via-blue-700 to-blue-600 px-6 py-8 text-white lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-sm font-medium text-blue-100">公開用に切り出した業務デモ</p>
            <h3 className="mt-2 text-3xl font-bold">見積管理と売上管理の主要フローを確認できます</h3>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-100">
              一覧、詳細、新規作成、編集、見積から売上への変換までをローカルデータで動かしています。
              実案件の固有名詞や外部接続はすべて除去済みです。
            </p>
          </div>
          <div className="flex flex-wrap items-end gap-3 lg:justify-end">
            <Link to="/quotes" className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-blue-700">
              見積管理へ
            </Link>
            <Link
              to="/revenue"
              className="rounded-lg border border-blue-300 px-4 py-2 text-sm font-medium text-white"
            >
              売上管理へ
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="見積総額"
          value={formatCurrency(quoteAmount)}
          subtext={`${quotes.length} 件の見積を保存中`}
          icon={<FileText className="h-5 w-5" />}
        />
        <MetricCard
          label="売上総額"
          value={formatCurrency(revenueAmount)}
          subtext={`${revenue.length} 件の売上を保存中`}
          icon={<ReceiptText className="h-5 w-5" />}
        />
        <MetricCard
          label="受注確定"
          value={`${acceptedQuotes} 件`}
          subtext="売上変換まで確認できる状態"
          icon={<BarChart3 className="h-5 w-5" />}
        />
        <MetricCard
          label="納品完了"
          value={`${deliveredRevenue} 件`}
          subtext="納品済みステータスの売上"
          icon={<PackageCheck className="h-5 w-5" />}
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="card-panel">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">最近の見積</h3>
              <p className="text-sm text-slate-500">詳細画面から編集や売上変換へ進めます。</p>
            </div>
            <Link to="/quotes" className="text-sm font-medium text-blue-600">
              一覧へ
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {quotes.slice(0, 4).map((quote) => (
              <Link
                key={quote.id}
                to={`/quotes/${quote.id}`}
                className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50"
              >
                <div>
                  <p className="font-medium text-slate-900">{quote.projectName}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {quote.partnerName} / {formatDate(quote.quoteDate)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <QuoteStatusPill status={quote.status} />
                  <span className="text-sm font-medium text-slate-700">
                    {formatCurrency(sumLineItems(quote.items))}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="card-panel">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">最近の売上</h3>
              <p className="text-sm text-slate-500">納品状況と請求状況を一覧で確認できます。</p>
            </div>
            <Link to="/revenue" className="text-sm font-medium text-blue-600">
              一覧へ
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {revenue.slice(0, 4).map((record) => (
              <Link
                key={record.id}
                to={`/revenue/${record.id}`}
                className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50"
              >
                <div>
                  <p className="font-medium text-slate-900">{record.projectName}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {record.partnerName} / {formatDate(record.salesDate)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <DeliveryStatusPill status={record.deliveryStatus} />
                  <span className="text-sm font-medium text-slate-700">
                    {formatCurrency(sumLineItems(record.items))}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
