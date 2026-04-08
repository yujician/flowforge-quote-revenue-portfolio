export type QuoteStatus = 'draft' | 'review' | 'approved' | 'accepted' | 'rejected';
export type DeliveryStatus = 'undelivered' | 'partial' | 'delivered';
export type BillingStatus = 'not_billed' | 'partial' | 'billed';
export type TransactionCategory = 'credit' | 'cash' | 'return' | 'adjustment';

export interface LineItem {
  id: string;
  code: string;
  name: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  deliveryDate: string;
  isDirectShipment: boolean;
}

export interface QuoteDocument {
  id: string;
  issueDate: string;
  issuer: string;
  fileName: string;
}

export interface QuoteRecord {
  id: string;
  projectName: string;
  partnerName: string;
  partnerContactName: string;
  requestDepartment: string;
  ownerName: string;
  referenceNumber: string;
  status: QuoteStatus;
  quoteDate: string;
  validUntil: string;
  deliveryLocation: string;
  specialPricing: boolean;
  quoteRequested: boolean;
  primeVendor: string;
  subcontractor: string;
  receiverName: string;
  notes: string;
  items: LineItem[];
  documents: QuoteDocument[];
}

export interface RevenueRecord {
  id: string;
  sourceQuoteId?: string;
  projectName: string;
  partnerName: string;
  partnerContactName: string;
  requestDepartment: string;
  ownerName: string;
  referenceNumber: string;
  salesDate: string;
  shippingDate: string;
  deliveryRequestedDate: string;
  deliveryStatus: DeliveryStatus;
  billingStatus: BillingStatus;
  transactionCategory: TransactionCategory;
  receivingSignatureComplete: boolean;
  receivingSignatureDate?: string;
  notes: string;
  items: LineItem[];
}
