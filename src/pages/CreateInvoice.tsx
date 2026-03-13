import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save } from 'lucide-react';
import InvoiceForm from '../components/invoice/InvoiceForm';
import InvoiceTable from '../components/invoice/InvoiceTable';
import TaxSelector from '../components/invoice/TaxSelector';
import type { Invoice, InvoiceItem } from '../types';
import { useInvoices } from '../hooks/useInvoices';
import { generateInvoiceNumber, getTodayDate } from '../utils/formatters';

const CreateInvoice = () => {
    const { invoices, addInvoice, updateInvoice, getInvoice } = useInvoices();
    const navigate = useNavigate();
    const { id } = useParams();

    const [invoice, setInvoice] = useState<Invoice>(() => {
        if (id) {
            const existing = getInvoice(id);
            if (existing) return existing;
        }
        return {
            id: crypto.randomUUID(),
            invoiceNumber: generateInvoiceNumber(invoices),
            invoiceDate: getTodayDate(),
            dueDate: getTodayDate(),
            terms: 'Net 20',
            placeOfSupply: 'Telangana (36)',
            subject: 'Invoice for Valet services',
            clientName: '',
            clientAddress: '',
            companyName: 'GUPIO SERVICES PRIVATE LIMITED',
            companyAddress: 'Shop No.3B, # 358, 25th Main Road, 22 Cross Rd,\nParangi Palaya, Sector 2, HSR layout Bengaluru,\nKarnataka\nBENGALURU Karnataka 560078\nIndia',
            gstNumber: '29AAKCG6211C1ZT',
            items: [
                {
                    id: crypto.randomUUID(),
                    name: 'Valet Driver',
                    description: 'From 6th Feb to 28th of Feb',
                    hsnSac: '996743',
                    quantity: 4,
                    price: 24854.00,
                    discount: 0,
                    discountType: 'percent',
                    taxRate: 0,
                    total: 99416.00
                },
                {
                    id: crypto.randomUUID(),
                    name: 'Insurance',
                    description: 'From 6th Feb to 28th of Feb',
                    hsnSac: '996743',
                    quantity: 1,
                    price: 3710.00,
                    discount: 0,
                    discountType: 'percent',
                    taxRate: 0,
                    total: 3710.00
                }
            ],
            subtotal: 0,
            taxType: 'IGST',
            taxRate: 18,
            taxAmount: 0,
            total: 0,
            balanceDue: 0,
            notes: 'Thank you for your valued business. We value your trust and confidence in us and sincerely appreciate you!',
            termsAndConditions: '1. TDS of 2% under Section 194C of the Income Tax Act applicable on this invoice.\n2. Payment is due within 20 Days from the invoice date. Late payments may incur interest charges of 12% per annum.\n3.This is a computer-generated invoice and does not require a signature.',
            bankDetails: 'Bank: ICICI Bank\nAccount #: 004705018716\nIFSC Code: ICIC0000357\nBranch: HSR Layout, Bangalore',
            createdAt: new Date().toISOString(),
        };
    });

    useEffect(() => {
        const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);

        // Calculate items tax total if we are doing per-item tax
        const itemsTaxAmount = invoice.items.reduce((sum, item) => {
            const itemBase = (item.quantity * item.price);
            const disc = item.discountType === 'percent' ? (itemBase * item.discount / 100) : item.discount;
            const taxable = itemBase - disc;
            return sum + (taxable * item.taxRate / 100);
        }, 0);

        const globalTaxRate = invoice.taxType === 'NONE' ? 0 : 18;
        const globalTaxAmount = (subtotal * globalTaxRate) / 100;

        const taxAmount = itemsTaxAmount + globalTaxAmount;
        const total = subtotal + taxAmount;

        setInvoice(prev => ({
            ...prev,
            subtotal,
            taxAmount,
            total,
            balanceDue: total
        }));
    }, [invoice.items, invoice.taxType]);

    const handleFieldChange = (field: keyof Invoice, value: any) => {
        setInvoice(prev => ({ ...prev, [field]: value }));
    };

    const handleItemsChange = (items: InvoiceItem[]) => {
        setInvoice(prev => ({ ...prev, items }));
    };

    const handleSave = () => {
        if (id) {
            updateInvoice(invoice);
        } else {
            addInvoice(invoice);
        }
        navigate('/invoices'); // Go to Saved Invoices list to Print
    };

    return (
        <div className="w-full min-h-screen bg-gray-50 pb-20 animate-in fade-in duration-300">
            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">Edit Invoice</h2>
                    <p className="text-gray-500 text-xs mt-0.5">Edit and manage your invoice details in full-screen mode.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/invoices')}
                        className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex items-center px-6 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 hover:shadow-md transition-all"
                    >
                        <Save className="w-4 h-4 mr-2" />
                        Save
                    </button>
                </div>
            </div>

            <div className="px-8 py-8 space-y-10">
                <section className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Primary Details</h3>
                    </div>
                    <div className="p-6">
                        <InvoiceForm invoice={invoice} onChange={handleFieldChange} />
                    </div>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Item Table</h3>
                    </div>
                    <InvoiceTable items={invoice.items} onChange={handleItemsChange} />
                </section>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                            <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
                                <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Customer Notes</h3>
                            </div>
                            <div className="p-4">
                                <textarea
                                    className="w-full border-none focus:ring-0 text-sm text-gray-700 placeholder-gray-400 min-h-[100px] resize-none"
                                    value={invoice.notes}
                                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                                    placeholder="Will be displayed on the invoice"
                                />
                            </div>
                        </div>
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                            <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
                                <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Terms & Conditions</h3>
                            </div>
                            <div className="p-4">
                                <textarea
                                    className="w-full border-none focus:ring-0 text-sm text-gray-700 placeholder-gray-400 min-h-[100px] resize-none"
                                    value={invoice.termsAndConditions}
                                    onChange={(e) => handleFieldChange('termsAndConditions', e.target.value)}
                                    placeholder="Enter the terms and conditions..."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <TaxSelector taxType={invoice.taxType} subtotal={invoice.subtotal} onChange={(val) => handleFieldChange('taxType', val)} />

                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 space-y-4 ml-auto w-full max-w-md">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Sub Total</span>
                                <span className="font-mono">{invoice.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Tax Amount</span>
                                <span className="font-mono">{invoice.taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                                <span className="text-base font-bold text-gray-900">Total (₹)</span>
                                <span className="text-xl font-bold text-blue-600 font-mono">{invoice.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateInvoice;
