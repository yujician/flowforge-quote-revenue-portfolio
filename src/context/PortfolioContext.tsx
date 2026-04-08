import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { seedQuotes, seedRevenue } from '../data/seed';
import { QuoteRecord, RevenueRecord } from '../types';
import { createRevenueId } from '../utils/formatters';

interface PortfolioContextValue {
  quotes: QuoteRecord[];
  revenue: RevenueRecord[];
  upsertQuote: (quote: QuoteRecord) => void;
  deleteQuote: (quoteId: string) => void;
  upsertRevenue: (record: RevenueRecord) => void;
  deleteRevenue: (revenueId: string) => void;
  convertQuoteToRevenue: (quoteId: string) => RevenueRecord | null;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'flowforge-business-studio';

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const cloneLineItems = (items: QuoteRecord['items'] | RevenueRecord['items']) =>
  items.map((item) => ({ ...item, id: `${item.id}-${Math.floor(Math.random() * 1000)}` }));

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [quotes, setQuotes] = useState<QuoteRecord[]>(() => {
    if (typeof window === 'undefined') return seedQuotes;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedQuotes;
    try {
      const parsed = JSON.parse(raw) as { quotes?: QuoteRecord[]; revenue?: RevenueRecord[] };
      return parsed.quotes && parsed.quotes.length > 0 ? parsed.quotes : seedQuotes;
    } catch {
      return seedQuotes;
    }
  });

  const [revenue, setRevenue] = useState<RevenueRecord[]>(() => {
    if (typeof window === 'undefined') return seedRevenue;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedRevenue;
    try {
      const parsed = JSON.parse(raw) as { quotes?: QuoteRecord[]; revenue?: RevenueRecord[] };
      return parsed.revenue && parsed.revenue.length > 0 ? parsed.revenue : seedRevenue;
    } catch {
      return seedRevenue;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ quotes, revenue }));
  }, [quotes, revenue]);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      quotes,
      revenue,
      upsertQuote: (quote) => {
        setQuotes((current) => {
          const index = current.findIndex((item) => item.id === quote.id);
          if (index === -1) return [quote, ...current];
          return current.map((item) => (item.id === quote.id ? quote : item));
        });
      },
      deleteQuote: (quoteId) => {
        setQuotes((current) => current.filter((item) => item.id !== quoteId));
      },
      upsertRevenue: (record) => {
        setRevenue((current) => {
          const index = current.findIndex((item) => item.id === record.id);
          if (index === -1) return [record, ...current];
          return current.map((item) => (item.id === record.id ? record : item));
        });
      },
      deleteRevenue: (revenueId) => {
        setRevenue((current) => current.filter((item) => item.id !== revenueId));
      },
      convertQuoteToRevenue: (quoteId) => {
        const source = quotes.find((item) => item.id === quoteId);
        if (!source) return null;

        const existing = revenue.find((item) => item.sourceQuoteId === quoteId);
        if (existing) return existing;

        const nextRecord: RevenueRecord = {
          id: createRevenueId(),
          sourceQuoteId: source.id,
          projectName: source.projectName,
          partnerName: source.partnerName,
          partnerContactName: source.partnerContactName,
          requestDepartment: source.requestDepartment,
          ownerName: source.ownerName,
          referenceNumber: source.referenceNumber,
          salesDate: source.quoteDate,
          shippingDate: source.items[0]?.deliveryDate ?? source.quoteDate,
          deliveryRequestedDate: source.items[0]?.deliveryDate ?? source.validUntil,
          deliveryStatus: 'undelivered',
          billingStatus: 'not_billed',
          transactionCategory: 'credit',
          receivingSignatureComplete: false,
          notes: `見積 ${source.id} から生成したデモ売上です。`,
          items: cloneLineItems(source.items),
        };

        setRevenue((current) => [nextRecord, ...current]);
        setQuotes((current) =>
          current.map((item) =>
            item.id === source.id
              ? {
                  ...item,
                  status: item.status === 'accepted' ? item.status : 'accepted',
                }
              : item
          )
        );
        return nextRecord;
      },
      resetDemoData: () => {
        setQuotes(seedQuotes);
        setRevenue(seedRevenue);
      },
    }),
    [quotes, revenue]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return context;
};
