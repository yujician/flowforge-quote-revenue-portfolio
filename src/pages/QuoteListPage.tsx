import { ChevronDown, ChevronUp, FileSpreadsheet, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { QuoteStatusPill } from '../components/StatusPill';
import { usePortfolio } from '../context/PortfolioContext';
import { QuoteStatus } from '../types';
import { formatCurrency, formatDate, quoteStatusLabels, sumLineItems } from '../utils/formatters';

export function QuoteListPage() {
  const { quotes } = usePortfolio();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | QuoteStatus>('all');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [partnerName, setPartnerName] = useState('');
  const [ownerName, setOwnerName] = useState('');

  const filtered = useMemo(() => {
    return quotes.filter((quote) => {
      const matchesStatus = status === 'all' || quote.status === status;
      const matchesQuery = [quote.id, quote.projectName, quote.referenceNumber]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesPartner =
        partnerName.trim() === '' ||
        quote.partnerName.toLowerCase().includes(partnerName.toLowerCase());
      const matchesOwner =
        ownerName.trim() === '' || quote.ownerName.toLowerCase().includes(ownerName.toLowerCase());
      return matchesStatus && matchesQuery && matchesPartner && matchesOwner;
    });
  }, [ownerName, partnerName, query, quotes, status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">販売管理</p>
          <h3 className="text-2xl font-bold text-slate-900">見積管理</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="button-secondary">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            一覧を出力
          </button>
          <Link to="/quotes/new" className="button-primary">
            <Plus className="mr-2 h-4 w-4" />
            新規見積作成
          </Link>
        </div>
      </div>

      <section className="card-panel">
        <div className="border-b border-slate-200 px-6 py-5">
          <div className="grid gap-4 lg:grid-cols-4">
            <label className="block text-sm font-medium text-slate-700 lg:col-span-2">
              管理番号 / 案件名
              <div className="relative mt-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="field-base pl-9"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="管理番号、案件名を入力"
                />
              </div>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              状況
              <select
                className="field-base mt-1"
                value={status}
                onChange={(event) => setStatus(event.target.value as 'all' | QuoteStatus)}
              >
                <option value="all">すべて</option>
                {Object.entries(quoteStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-end">
              <button
                type="button"
                className="button-secondary w-full justify-center"
                onClick={() => setAdvancedOpen((value) => !value)}
              >
                詳細条件
                {advancedOpen ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
              </button>
            </div>
          </div>

          {advancedOpen && (
            <div className="mt-4 grid gap-4 border-t border-slate-200 pt-4 md:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                販売パートナー名
                <input
                  className="field-base mt-1"
                  value={partnerName}
                  onChange={(event) => setPartnerName(event.target.value)}
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                案件担当者名
                <input
                  className="field-base mt-1"
                  value={ownerName}
                  onChange={(event) => setOwnerName(event.target.value)}
                />
              </label>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="table-head-cell">見積ID</th>
                <th className="table-head-cell">案件名</th>
                <th className="table-head-cell">販売パートナー</th>
                <th className="table-head-cell">見積日</th>
                <th className="table-head-cell">有効期限</th>
                <th className="table-head-cell">状況</th>
                <th className="table-head-cell">金額</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((quote) => (
                <tr key={quote.id} className="hover:bg-slate-50">
                  <td className="table-body-cell">
                    <Link to={`/quotes/${quote.id}`} className="font-medium text-blue-600 hover:text-blue-700">
                      {quote.id}
                    </Link>
                  </td>
                  <td className="table-body-cell">
                    <div>
                      <p className="font-medium text-slate-900">{quote.projectName}</p>
                      <p className="mt-1 text-xs text-slate-500">管理番号: {quote.referenceNumber}</p>
                    </div>
                  </td>
                  <td className="table-body-cell">{quote.partnerName}</td>
                  <td className="table-body-cell">{formatDate(quote.quoteDate)}</td>
                  <td className="table-body-cell">{formatDate(quote.validUntil)}</td>
                  <td className="table-body-cell">
                    <QuoteStatusPill status={quote.status} />
                  </td>
                  <td className="table-body-cell font-medium text-slate-900">
                    {formatCurrency(sumLineItems(quote.items))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
