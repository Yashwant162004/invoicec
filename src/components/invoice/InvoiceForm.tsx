import React from 'react';
import type { Invoice } from '../../types';

interface Props {
    invoice: Invoice;
    onChange: (field: keyof Invoice, value: any) => void;
}

const InvoiceForm: React.FC<Props> = ({ invoice, onChange }) => {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-4">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1 h-3 bg-blue-500 rounded-full"></span>
                        Billed To
                    </h3>
                    <div className="space-y-4 pt-2">
                        <div className="group">
                            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Customer Name</label>
                            <input
                                type="text"
                                className="w-full border-b border-gray-200 focus:border-blue-500 text-sm font-medium py-1 filter grayscale hover:grayscale-0 transition-all outline-none bg-transparent"
                                value={invoice.clientName}
                                onChange={(e) => onChange('clientName', e.target.value)}
                                placeholder="Select or type customer name"
                            />
                        </div>
                        <div className="group">
                            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Billing Address</label>
                            <textarea
                                className="w-full border-b border-gray-200 focus:border-blue-500 text-sm py-1 min-h-[60px] resize-none outline-none bg-transparent"
                                value={invoice.clientAddress}
                                onChange={(e) => onChange('clientAddress', e.target.value)}
                                placeholder="Street, City, Zip Code..."
                            />
                        </div>
                        <div className="group">
                            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Place of Supply</label>
                            <input
                                type="text"
                                className="w-full border-b border-gray-200 focus:border-blue-500 text-sm py-1 outline-none bg-transparent"
                                value={invoice.placeOfSupply}
                                onChange={(e) => onChange('placeOfSupply', e.target.value)}
                                placeholder="State (Code)"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1 h-3 bg-blue-500 rounded-full"></span>
                        Invoice Meta
                    </h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-4 pt-2">
                        <div className="group">
                            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Invoice#</label>
                            <input
                                type="text"
                                className="w-full border-b border-gray-100 text-sm font-mono py-1 outline-none bg-gray-50/50 cursor-default"
                                value={invoice.invoiceNumber}
                                readOnly
                            />
                        </div>
                        <div className="group">
                            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Order Date</label>
                            <input
                                type="date"
                                className="w-full border-b border-gray-200 focus:border-blue-500 text-sm py-1 outline-none bg-transparent"
                                value={invoice.invoiceDate}
                                onChange={(e) => onChange('invoiceDate', e.target.value)}
                            />
                        </div>
                        <div className="group">
                            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Terms</label>
                            <select
                                className="w-full border-b border-gray-200 focus:border-blue-500 text-sm py-1 outline-none bg-transparent cursor-pointer"
                                value={invoice.terms}
                                onChange={(e) => onChange('terms', e.target.value)}
                            >
                                <option value="Due on Receipt">Due on Receipt</option>
                                <option value="Net 15">Net 15</option>
                                <option value="Net 20">Net 20</option>
                                <option value="Net 30">Net 30</option>
                                <option value="Net 45">Net 45</option>
                                <option value="Net 60">Net 60</option>
                            </select>
                        </div>
                        <div className="group">
                            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Due Date</label>
                            <input
                                type="date"
                                className="w-full border-b border-gray-200 focus:border-blue-500 text-sm py-1 outline-none bg-transparent"
                                value={invoice.dueDate}
                                onChange={(e) => onChange('dueDate', e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-6 border-t border-gray-50 group">
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1 group-focus-within:text-blue-500 transition-colors">Subject</label>
                <input
                    type="text"
                    className="w-full border-b border-gray-200 focus:border-blue-500 text-sm font-medium py-1 outline-none bg-transparent"
                    value={invoice.subject}
                    onChange={(e) => onChange('subject', e.target.value)}
                    placeholder="Enter the subject of the invoice"
                />
            </div>
        </div>
    );
};

export default InvoiceForm;
