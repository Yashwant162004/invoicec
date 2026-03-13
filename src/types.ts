export interface InvoiceItem {
    id: string;
    name: string;
    description: string;
    hsnSac: string;
    quantity: number;
    price: number;
    discount: number;
    discountType: 'percent' | 'amount';
    taxRate: number;
    total: number;
}

export type TaxType = 'IGST' | 'CGST_SGST' | 'NONE';

export interface Invoice {
    id: string;
    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
    terms: string;
    placeOfSupply: string;
    subject: string;

    // Client details
    clientName: string;
    clientAddress: string;

    // Company details
    companyName: string;
    companyAddress: string;
    gstNumber: string;

    // Items
    items: InvoiceItem[];

    // Totals & Tax
    subtotal: number;
    taxType: TaxType;
    taxRate: number; // For IGST it would be 18, for CGST/SGST it'll be 18 (split 9/9 visually)
    taxAmount: number;
    total: number;
    balanceDue: number;

    notes: string;
    termsAndConditions: string;
    bankDetails: string;
    createdAt: string;
}
