import { ChevronDown, ChevronUp, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BillingStatusPill,
  DeliveryStatusPill,
  TransactionTypePill,
} from '../components/StatusPill';
import { usePortfolio } from '../context/PortfolioContext';
import { BillingStatus, DeliveryStatus } from '../types';
import {
  billingStatusLabels,
  deliveryStatusLabels,
  formatCurrency,
  formatDate,
  sumLineItems,
} from '../utils/formatters';

export function RevenueListPage() {
  const { revenue } = usePortfolio();
  const [query, setQuery] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState<'all' | DeliveryStatus>('all');
  const [billingStatus, setBillingStatus] = useState<'all' | BillingStatus>('all');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [partnerName, setPartnerName] = useState('');
  const [ownerName, setOwnerName] = useState('');

  const filtered = useMemo(() => {
    return revenue.filter((record) => {
      const matchesDelivery = deliveryStatus === 'all' || record.deliveryStatus === deliveryStatus;
      const matchesBilling = billingStatus === 'all' || record.billingStatus === billingStatus;
      const matchesQuery = [record.id, record.projectName, record.referenceNumber]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesPartner =
        partnerName.trim() === '' ||
        record.partnerName.toLowerCase().includes(partnerName.toLowerCase());
      const matchesOwner =
        ownerName.trim() === '' || record.ownerName.toLowerCase().includes(ownerName.toLowerCase());
      return matchesDelivery && matchesBilling && matchesQuery && matchesPartner && matchesOwner;
    });
  }, [billingStatus, deliveryStatus, ownerName, partnerName, query, revenue]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">販売管理</p>
          <h3 className="text-2xl font-bold text-slate-900">売上管理</h3>
        </div>
        <Link to="/revenue/new" className="button-primary">
          <Plus className="mr-2 h-4 w-4" />
          新規売上作成
        </Link>
      </div>

      <section className="card-panel">
        <div className="border-b border-slate-200 px-6 py-5">
          <div className="grid gap-4 lg:grid-cols-4">
            <label className="block text-sm font-medium text-slate-700 lg:col-span-2">
              売上ID / 案件名
              <div className="relative mt-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="field-base pl-9"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="売上ID、案件名を入力"
                />
              </div>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              納品状況
              <select
                className="field-base mt-1"
                value={deliveryStatus}
                onChange={(event) =>
                  setDeliveryStatus(event.target.value as 'all' | DeliveryStatus)
                }
              >
                <option value="all">すべて</option>
                {Object.entries(deliveryStatusLabels).map(([value, label]) => (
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
            <div className="mt-4 grid gap-4 border-t border-slate-200 pt-4 md:grid-cols-3">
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
              <label className="block text-sm font-medium text-slate-700">
                請求状況
                <select
                  className="field-base mt-1"
                  value={billingStatus}
                  onChange={(event) =>
                    setBillingStatus(event.target.value as 'all' | BillingStatus)
                  }
                >
                  <option value="all">すべて</option>
                  {Object.entries(billingStatusLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="table-head-cell">売上ID</th>
                <th className="table-head-cell">案件名</th>
                <th className="table-head-cell">売上日</th>
                <th className="table-head-cell">出荷日</th>
                <th className="table-head-cell">納品状況</th>
                <th className="table-head-cell">請求状況</th>
                <th className="table-head-cell">取引区分</th>
                <th className="table-head-cell">金額</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50">
                  <td className="table-body-cell">
                    <Link to={`/revenue/${record.id}`} className="font-medium text-blue-600 hover:text-blue-700">
                      {record.id}
                    </Link>
                  </td>
                  <td className="table-body-cell">
                    <div>
                      <p className="font-medium text-slate-900">{record.projectName}</p>
                      <p className="mt-1 text-xs text-slate-500">{record.partnerName}</p>
                    </div>
                  </td>
                  <td className="table-body-cell">{formatDate(record.salesDate)}</td>
                  <td className="table-body-cell">{formatDate(record.shippingDate)}</td>
                  <td className="table-body-cell">
                    <DeliveryStatusPill status={record.deliveryStatus} />
                  </td>
                  <td className="table-body-cell">
                    <BillingStatusPill status={record.billingStatus} />
                  </td>
                  <td className="table-body-cell">
                    <TransactionTypePill category={record.transactionCategory} />
                  </td>
                  <td className="table-body-cell font-medium text-slate-900">
                    {formatCurrency(sumLineItems(record.items))}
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
