import {
  billingStatusLabels,
  deliveryStatusLabels,
  quoteStatusLabels,
  transactionCategoryLabels,
} from '../utils/formatters';

const colorMap = {
  draft: 'bg-slate-100 text-slate-700',
  review: 'bg-amber-100 text-amber-800',
  approved: 'bg-indigo-100 text-indigo-700',
  accepted: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-rose-100 text-rose-700',
  undelivered: 'bg-yellow-100 text-yellow-800',
  partial: 'bg-sky-100 text-sky-800',
  delivered: 'bg-emerald-100 text-emerald-700',
  not_billed: 'bg-yellow-100 text-yellow-800',
  billed: 'bg-emerald-100 text-emerald-700',
  credit: 'bg-slate-100 text-slate-700',
  cash: 'bg-violet-100 text-violet-700',
  return: 'bg-orange-100 text-orange-700',
  adjustment: 'bg-cyan-100 text-cyan-700',
} as const;

function Pill({ label, className }: { label: string; className: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${className}`}
    >
      {label}
    </span>
  );
}

export function QuoteStatusPill({ status }: { status: keyof typeof quoteStatusLabels }) {
  return <Pill label={quoteStatusLabels[status]} className={colorMap[status]} />;
}

export function DeliveryStatusPill({ status }: { status: keyof typeof deliveryStatusLabels }) {
  return <Pill label={deliveryStatusLabels[status]} className={colorMap[status]} />;
}

export function BillingStatusPill({ status }: { status: keyof typeof billingStatusLabels }) {
  return <Pill label={billingStatusLabels[status]} className={colorMap[status]} />;
}

export function TransactionTypePill({
  category,
}: {
  category: keyof typeof transactionCategoryLabels;
}) {
  return <Pill label={transactionCategoryLabels[category]} className={colorMap[category]} />;
}
