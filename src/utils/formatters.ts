import { format } from 'date-fns';

import type { Invoice } from '../types';

export const generateInvoiceNumber = (invoices: Invoice[] = []) => {
    const prefix = 'INV';
    const now = new Date();

    // Financial year logic (April to March)
    const currentMonth = now.getMonth();
    const startYear = currentMonth >= 3 ? now.getFullYear() : now.getFullYear() - 1;

    const year = startYear.toString().slice(-2);
    const nextYear = (startYear + 1).toString().slice(-2);
    const sequencePrefix = `${prefix}/${year}-${nextYear}/`;

    let maxSequence = 0;

    for (const inv of invoices) {
        if (inv.invoiceNumber?.startsWith(sequencePrefix)) {
            const parts = inv.invoiceNumber.split('/');
            const seqStr = parts[parts.length - 1];
            if (seqStr) {
                const seq = parseInt(seqStr, 10);
                if (!isNaN(seq) && seq > maxSequence) {
                    maxSequence = seq;
                }
            }
        }
    }

    const nextSequenceStr = (maxSequence + 1).toString().padStart(3, '0');
    return `${sequencePrefix}${nextSequenceStr}`;
};

export const getTodayDate = () => format(new Date(), 'yyyy-MM-dd');

export const numberToWords = (num: number): string => {
    if (num === 0) return 'Zero';

    const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    const convertWholeNumber = (n: number): string => {
        if (n < 20) return a[n];
        if (n < 100) return b[Math.floor(n / 10)] + (n % 10 !== 0 ? '-' + a[n % 10] : ' ');
        if (n < 1000) return a[Math.floor(n / 100)] + 'Hundred ' + (n % 100 !== 0 ? 'and ' + convertWholeNumber(n % 100) : '');
        if (n < 100000) return convertWholeNumber(Math.floor(n / 1000)) + 'Thousand ' + (n % 1000 !== 0 ? convertWholeNumber(n % 1000) : '');
        if (n < 10000000) return convertWholeNumber(Math.floor(n / 100000)) + 'Lakh ' + (n % 100000 !== 0 ? convertWholeNumber(n % 100000) : '');
        return convertWholeNumber(Math.floor(n / 10000000)) + 'Crore ' + (n % 10000000 !== 0 ? convertWholeNumber(n % 10000000) : '');
    };

    const wholePart = Math.floor(num);
    const decimalPart = Math.round((num - wholePart) * 100);

    let result = 'Indian Rupee ' + convertWholeNumber(wholePart).trim();

    if (decimalPart > 0) {
        result += ' and ' + convertWholeNumber(decimalPart).trim() + ' Paise';
    }

    return result + ' Only';
};
