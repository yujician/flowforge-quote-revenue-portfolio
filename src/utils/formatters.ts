import { BillingStatus, DeliveryStatus, LineItem, QuoteStatus, TransactionCategory } from '../types';

const currencyFormatter = new Intl.NumberFormat('ja-JP', {
  style: 'currency',
  currency: 'JPY',
  maximumFractionDigits: 0,
});

export const quoteStatusLabels: Record<QuoteStatus, string> = {
  draft: '下書き',
  review: 'レビュー中',
  approved: '承認済み',
  accepted: '受注確定',
  rejected: '失注',
};

export const deliveryStatusLabels: Record<DeliveryStatus, string> = {
  undelivered: '未納品',
  partial: '一部納品',
  delivered: '納品済み',
};

export const billingStatusLabels: Record<BillingStatus, string> = {
  not_billed: '未請求',
  partial: '一部請求',
  billed: '請求済み',
};

export const transactionCategoryLabels: Record<TransactionCategory, string> = {
  credit: '掛取引',
  cash: '現金',
  return: '返品',
  adjustment: '調整',
};

export const formatCurrency = (value: number) => currencyFormatter.format(value || 0);

export const formatDate = (value?: string) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

export const sumLineItems = (items: LineItem[]) =>
  items.reduce((total, item) => total + (Number.isFinite(item.amount) ? item.amount : 0), 0);

export const createLineItem = (suffix = `${Date.now()}`): LineItem => ({
  id: `item-${suffix}`,
  code: '',
  name: '',
  quantity: 1,
  unitPrice: 0,
  amount: 0,
  deliveryDate: '',
  isDirectShipment: false,
});

export const createRevenueId = () =>
  `S-${Math.floor(100000 + Math.random() * 900000).toString()}`;
