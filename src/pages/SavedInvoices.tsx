import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { Eye, Edit, Trash2, Download, X } from 'lucide-react';
import { useInvoices } from '../hooks/useInvoices';
import type { Invoice } from '../types';
import InvoicePreview from '../components/invoice/InvoicePreview';

const SavedInvoices = () => {
    const { invoices, deleteInvoice } = useInvoices();
    const navigate = useNavigate();

    const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
    const printRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: printRef,
        documentTitle: viewingInvoice ? `Invoice_${viewingInvoice.invoiceNumber}` : 'Invoice',
        pageStyle: `@page { size: A4 portrait; margin: 0; } @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`
    });

    const handleDelete = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this invoice?')) {
            deleteInvoice(id);
        }
    };

    const openInvoice = (invoice: Invoice) => {
        setViewingInvoice(invoice);
    };

    const closeInvoice = () => {
        setViewingInvoice(null);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl card-shadow border border-gray-100 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Saved Invoices</h2>
                    <p className="text-gray-500 text-sm mt-1">Manage and view your generated invoices.</p>
                </div>
                <button
                    onClick={() => navigate('/create')}
                    className="px-6 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 hover:shadow-lg transition-all"
                >
                    Create New
                </button>
            </div>

            <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden relative z-10">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead>
                            <tr className="bg-gray-50/50 text-gray-500 border-b border-gray-100">
                                <th className="px-6 py-4 font-medium">Invoice Number</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Client</th>
                                <th className="px-6 py-4 font-medium text-right">Amount (₹)</th>
                                <th className="px-6 py-4 font-medium text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {invoices.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-300">
                                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                            </div>
                                            <p className="text-base font-medium text-gray-900 mb-1">No invoices found</p>
                                            <p className="text-sm">Create an invoice to see it here.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                invoices.map((inv) => (
                                    <tr
                                        key={inv.id}
                                        className="hover:bg-gray-50/50 transition cursor-pointer group"
                                        onClick={() => openInvoice(inv)}
                                    >
                                        <td className="px-6 py-4 font-medium text-gray-900">{inv.invoiceNumber}</td>
                                        <td className="px-6 py-4 text-gray-600">{inv.invoiceDate}</td>
                                        <td className="px-6 py-4">
                                            <div className="text-gray-900">{inv.clientName || 'Unnamed Client'}</div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900 text-right">
                                            {inv.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center flex-nowrap space-x-2">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); openInvoice(inv); }}
                                                    className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition"
                                                    title="View / Print"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); openInvoice(inv); setTimeout(() => handlePrint(), 100); }}
                                                    className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition"
                                                    title="Download PDF"
                                                >
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); navigate(`/edit/${inv.id}`); }}
                                                    className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={(e) => handleDelete(inv.id, e)}
                                                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Invoice View Modal */}
            {viewingInvoice && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
                    <div className="bg-gray-100 w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
                        <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-white rounded-t-2xl">
                            <h3 className="font-semibold text-lg">Viewing Invoice {viewingInvoice.invoiceNumber}</h3>
                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={() => handlePrint()}
                                    className="flex items-center space-x-2 bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition"
                                >
                                    <Download className="w-4 h-4" />
                                    <span>Download / Print</span>
                                </button>
                                <button
                                    onClick={closeInvoice}
                                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 flex justify-center bg-gray-100">
                            {/* Hidden printable area for react-to-print, but displayed visually here */}
                            <div className="relative shadow-xl">
                                {/* Visual rendered version */}
                                <div className="pointer-events-none">
                                    <InvoicePreview invoice={viewingInvoice} />
                                </div>
                                {/* Invisible absolute clone used strictly for printing mechanism to capture correctly */}
                                <div className="hidden">
                                    <InvoicePreview ref={printRef} invoice={viewingInvoice} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SavedInvoices
