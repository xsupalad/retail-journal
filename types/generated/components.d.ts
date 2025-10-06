import type { Schema, Struct } from '@strapi/strapi';

export interface ReceiptPaymentEntry extends Struct.ComponentSchema {
  collectionName: 'components_receipt_payment_entries';
  info: {
    displayName: 'payment-entry';
  };
  attributes: {
    amount: Schema.Attribute.Decimal;
    type: Schema.Attribute.Enumeration<['CASH', 'CARD', 'VOUCHER', 'OTHER']>;
  };
}

export interface ReceiptReceiptItem extends Struct.ComponentSchema {
  collectionName: 'components_receipt_receipt_items';
  info: {
    displayName: 'receipt-item';
  };
  attributes: {
    amount: Schema.Attribute.Decimal;
    ean: Schema.Attribute.String;
    externalId: Schema.Attribute.String;
    measureUnitCode: Schema.Attribute.String;
    name: Schema.Attribute.String;
    plu: Schema.Attribute.Integer;
    priceListId: Schema.Attribute.Integer;
    referenceDocumentId: Schema.Attribute.String;
    revenue: Schema.Attribute.Decimal;
    tax: Schema.Attribute.Decimal;
    taxBase: Schema.Attribute.Decimal;
    unitRevenue: Schema.Attribute.Decimal;
    unitTax: Schema.Attribute.Decimal;
    unitTaxBase: Schema.Attribute.Decimal;
    vatLevelId: Schema.Attribute.Integer;
  };
}

export interface ReceiptVatRateSum extends Struct.ComponentSchema {
  collectionName: 'components_receipt_vat_rate_sums';
  info: {
    displayName: 'vat-rate-sum';
  };
  attributes: {
    tax: Schema.Attribute.Decimal;
    taxBase: Schema.Attribute.Decimal;
    vatRateId: Schema.Attribute.Integer;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'receipt.payment-entry': ReceiptPaymentEntry;
      'receipt.receipt-item': ReceiptReceiptItem;
      'receipt.vat-rate-sum': ReceiptVatRateSum;
    }
  }
}
