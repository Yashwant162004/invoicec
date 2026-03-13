import React from 'react';
import type { TaxType } from '../../types';

interface Props {
    taxType: TaxType;
    onChange: (taxType: TaxType) => void;
    subtotal: number;
}

const TaxSelector: React.FC<Props> = ({ taxType, onChange, subtotal }) => {
    const taxRate = taxType === 'NONE' ? 0 : 18;
    const taxAmount = (subtotal * taxRate) / 100;

    return (
        <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">Tax Configuration</h2>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2 w-full md:w-1/2">
                    <label className="block text-sm font-medium text-gray-700">GST Type</label>
                    <select
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition bg-white"
                        value={taxType}
                        onChange={(e) => onChange(e.target.value as TaxType)}
                    >
                        <option value="NONE">No GST</option>
                        <option value="IGST">IGST (18%)</option>
                        <option value="CGST_SGST">CGST (9%) + SGST (9%)</option>
                    </select>
                </div>

                <div className="w-full md:w-1/2 bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal:</span>
                            <span className="font-medium text-gray-900">₹{subtotal.toLocaleString()}</span>
                        </div>

                        {taxType === 'IGST' && (
                            <div className="flex justify-between text-gray-600">
                                <span>IGST (18%):</span>
                                <span>₹{taxAmount.toLocaleString()}</span>
                            </div>
                        )}

                        {taxType === 'CGST_SGST' && (
                            <>
                                <div className="flex justify-between text-gray-600">
                                    <span>CGST (9%):</span>
                                    <span>₹{(taxAmount / 2).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>SGST (9%):</span>
                                    <span>₹{(taxAmount / 2).toLocaleString()}</span>
                                </div>
                            </>
                        )}

                        <div className="pt-2 border-t border-gray-200 flex justify-between font-semibold text-gray-900 text-lg">
                            <span>Total:</span>
                            <span className="text-brand-600">₹{(subtotal + taxAmount).toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaxSelector;
