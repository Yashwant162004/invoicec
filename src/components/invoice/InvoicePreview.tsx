import { forwardRef } from 'react';
import type { Invoice } from '../../types';
import { numberToWords } from '../../utils/formatters';

interface Props {
    invoice: Invoice;
}

const InvoicePreview = forwardRef<HTMLDivElement, Props>(({ invoice }, ref) => {
    return (
        <div
            ref={ref}
            className="bg-white w-full max-w-[210mm] min-h-[297mm] mx-auto text-black p-10 relative"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            <div className="border border-gray-300 h-full flex flex-col text-[11px]">
                {/* Header Section */}
                <div className="flex border-b border-gray-300">
                    {/* Left: Logo & Address */}
                    <div className="w-[60%] p-4 flex gap-4 border-r border-gray-300">
                        <div className="w-24 mt-2">
                            {/* Placeholder Logo */}
                            <div className="font-bold text-orange-500 text-xl tracking-wider flex items-center">
                                <span className="text-2xl mr-1">❁</span> GUPIO
                            </div>
                            <div className="text-[8px] text-orange-500 uppercase tracking-widest mt-1 text-center">Your Vehicle Partner</div>
                        </div>
                        <div>
                            <h2 className="text-[14px] font-bold uppercase">{invoice.companyName}</h2>
                            <div className="mt-1 leading-snug whitespace-pre-wrap text-[10px] text-gray-800">
                                {invoice.companyAddress}
                            </div>
                            <div className="mt-2 text-[10px]">
                                <span className="font-semibold">GSTIN </span> {invoice.gstNumber}
                            </div>
                            <div className="mt-1 leading-snug text-[10px]">
                                +91 8884446720<br />
                                contact@mygupio.com<br />
                                www.gupio.in
                            </div>
                        </div>
                    </div>
                    {/* Right: TAX INVOICE */}
                    <div className="w-[40%] p-4 flex flex-col justify-end items-end">
                        <h1 className="text-2xl tracking-widest text-black">TAX INVOICE</h1>
                    </div>
                </div>

                {/* Invoice Info Details */}
                <div className="flex border-b border-gray-300">
                    <div className="w-1/2 p-2 border-r border-gray-300">
                        <div className="grid grid-cols-[80px_1fr] gap-2 leading-relaxed">
                            <span className="text-gray-600">Invoice No</span>
                            <span className="font-semibold">: {invoice.invoiceNumber}</span>

                            <span className="text-gray-600">Invoice Date</span>
                            <span className="font-semibold">: {invoice.invoiceDate}</span>

                            <span className="text-gray-600">Terms</span>
                            <span className="font-semibold">: {invoice.terms}</span>

                            <span className="text-gray-600">Due Date</span>
                            <span className="font-semibold">: {invoice.dueDate}</span>
                        </div>
                    </div>
                    <div className="w-1/2 p-2 relative">
                        <div className="grid grid-cols-[100px_1fr] gap-2 leading-relaxed absolute top-2 left-2">
                            <span className="text-gray-600">Place of Supply</span>
                            <span className="font-semibold">: {invoice.placeOfSupply}</span>
                        </div>
                    </div>
                </div>

                {/* Bill To */}
                <div className="flex flex-col border-b border-gray-300 p-2 leading-relaxed">
                    <span className="font-bold bg-gray-100 uppercase px-1 -mx-2 -mt-2 mb-1 border-b border-gray-300 inline-block w-[calc(100%+16px)]">Bill To</span>
                    <div className="mt-1">
                        <h3 className="font-bold text-[12px]">{invoice.clientName || 'Client Name'}</h3>
                        <p className="whitespace-pre-wrap text-gray-800 mt-1">{invoice.clientAddress || 'Client Address'}</p>
                    </div>
                </div>

                {/* Subject */}
                <div className="border-b border-gray-300 p-2 leading-relaxed pb-4">
                    <span className="text-gray-600 inline-block mb-1">Subject :</span><br />
                    <span>{invoice.subject}</span>
                </div>

                {/* Items Table */}
                <div className="flex-1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-300 text-center font-bold bg-gray-50/50">
                                <th className="py-2 px-1 border-r border-gray-300 w-8">#</th>
                                <th className="py-2 px-2 border-r border-gray-300 text-left">Item & Description</th>
                                <th className="py-2 px-2 border-r border-gray-300">HSN/SAC</th>
                                <th className="py-2 px-2 border-r border-gray-300">Qty</th>
                                <th className="py-2 px-2 border-r border-gray-300 text-right">Rate</th>
                                {invoice.taxType === 'IGST' ? (
                                    <th className="py-0 px-0 border-r border-gray-300">
                                        <div className="border-b border-gray-300 pb-1 pt-1">IGST</div>
                                        <div className="grid grid-cols-2 pt-1 pb-1">
                                            <span className="border-r border-gray-300">%</span>
                                            <span>Amt</span>
                                        </div>
                                    </th>
                                ) : invoice.taxType === 'CGST_SGST' ? (
                                    <>
                                        <th className="py-0 px-0 border-r border-gray-300">
                                            <div className="border-b border-gray-300 pb-1 pt-1">CGST</div>
                                            <div className="grid grid-cols-2 pt-1 pb-1">
                                                <span className="border-r border-gray-300">%</span>
                                                <span>Amt</span>
                                            </div>
                                        </th>
                                        <th className="py-0 px-0 border-r border-gray-300">
                                            <div className="border-b border-gray-300 pb-1 pt-1">SGST</div>
                                            <div className="grid grid-cols-2 pt-1 pb-1">
                                                <span className="border-r border-gray-300">%</span>
                                                <span>Amt</span>
                                            </div>
                                        </th>
                                    </>
                                ) : null}
                                <th className="py-2 px-2 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoice.items.map((item, index) => {
                                const itemTaxRate = invoice.taxType === 'NONE' ? 0 : 18;
                                const itemTaxAmount = (item.total * itemTaxRate) / 100;

                                return (
                                    <tr key={item.id} className="border-b border-gray-200 align-top">
                                        <td className="py-2 px-1 border-r border-gray-300 text-center">{index + 1}</td>
                                        <td className="py-2 px-2 border-r border-gray-300">
                                            <div className="text-gray-900">{item.name}</div>
                                            {item.description && <div className="text-gray-500 text-[10px] mt-0.5">{item.description}</div>}
                                        </td>
                                        <td className="py-2 px-2 border-r border-gray-300 text-center">{item.hsnSac}</td>
                                        <td className="py-2 px-2 border-r border-gray-300 text-center">{item.quantity.toFixed(2)}</td>
                                        <td className="py-2 px-2 border-r border-gray-300 text-right">{item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>

                                        {invoice.taxType === 'IGST' ? (
                                            <td className="py-2 px-0 border-r border-gray-300">
                                                <div className="grid grid-cols-2 text-right">
                                                    <span className="pr-1">18%</span>
                                                    <span className="pr-1">{itemTaxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                                </div>
                                            </td>
                                        ) : invoice.taxType === 'CGST_SGST' ? (
                                            <>
                                                <td className="py-2 px-0 border-r border-gray-300">
                                                    <div className="grid grid-cols-2 text-right">
                                                        <span className="pr-1">9%</span>
                                                        <span className="pr-1">{(itemTaxAmount / 2).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                                    </div>
                                                </td>
                                                <td className="py-2 px-0 border-r border-gray-300">
                                                    <div className="grid grid-cols-2 text-right">
                                                        <span className="pr-1">9%</span>
                                                        <span className="pr-1">{(itemTaxAmount / 2).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                                    </div>
                                                </td>
                                            </>
                                        ) : null}

                                        <td className="py-2 px-2 text-right">{item.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Footer Area */}
                <div className="flex border-t border-gray-300 mt-auto">
                    {/* Left Footer (Words & Notes) */}
                    <div className="w-[60%] p-2 border-r border-gray-300 flex flex-col justify-between">
                        <div>
                            <div className="text-gray-600 mb-0.5">Total In Words</div>
                            <div className="font-bold italic text-black pr-4">
                                {numberToWords(invoice.total)}
                            </div>
                        </div>

                        <div className="mt-4">
                            <div className="text-gray-600 mb-0.5">Notes</div>
                            <div className="whitespace-pre-wrap">{invoice.notes}</div>
                        </div>

                        <div className="mt-4">
                            <div className="text-gray-600 mb-0.5">Terms & Conditions</div>
                            <div className="whitespace-pre-wrap">{invoice.termsAndConditions}</div>
                        </div>

                        <div className="mt-4 pt-2">
                            <div className="text-gray-600 mb-0.5">Bank Details:</div>
                            <div className="whitespace-pre-wrap leading-tight">{invoice.bankDetails}</div>
                        </div>
                    </div>

                    {/* Right Footer (Totals & Stamp) */}
                    <div className="w-[40%] flex flex-col justify-between">
                        <div className="p-2 border-b border-gray-300 pb-4">
                            <div className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-right">
                                <span>Sub Total</span>
                                <span>{invoice.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>

                                {invoice.taxType === 'IGST' && (
                                    <>
                                        <span>IGST18 (18%)</span>
                                        <span>{invoice.taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                    </>
                                )}

                                {invoice.taxType === 'CGST_SGST' && (
                                    <>
                                        <span>CGST9 (9%)</span>
                                        <span>{(invoice.taxAmount / 2).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                        <span>SGST9 (9%)</span>
                                        <span>{(invoice.taxAmount / 2).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                    </>
                                )}

                                <span className="font-bold mt-1">Total</span>
                                <span className="font-bold mt-1">₹{invoice.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>

                                <span className="font-bold mt-1">Balance Due</span>
                                <span className="font-bold mt-1">₹{invoice.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                            </div>
                        </div>

                        <div className="p-4 flex flex-col items-center justify-end relative h-40">
                            {/* Stamp Placeholder */}
                            <div className="absolute top-4 opacity-50 flex items-center justify-center transform -rotate-12 scale-[0.8]">
                                <div className="w-32 h-32 rounded-full border-2 border-blue-800 flex items-center justify-center text-blue-800 font-serif">
                                    <div className="w-28 h-28 rounded-full border border-blue-800 flex items-center justify-center">
                                        <span className="text-4xl">G</span>
                                    </div>
                                </div>
                                <div className="absolute inset-0 rounded-full border-[10px] border-transparent border-t-blue-800 opacity-20 rotate-45"></div>
                            </div>
                            <div className="z-10 w-full text-center border-t border-gray-400 pt-1 mt-auto">Authorized Signature</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
});

InvoicePreview.displayName = 'InvoicePreview';

export default InvoicePreview;
