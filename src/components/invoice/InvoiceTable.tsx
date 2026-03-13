import React, { useState, useRef, useEffect } from 'react';
import type { InvoiceItem } from '../../types';
import { Plus, Trash2, ChevronDown, Search, Calculator, Info, Image as ImageIcon } from 'lucide-react';

interface Props {
    items: InvoiceItem[];
    onChange: (items: InvoiceItem[]) => void;
}

const SERVICE_OPTIONS = [
    'Bike Parking Charges',
    'BMTC Parking Charges',
    'Car Parking Charges',
    'CCTV Installation Charges',
    'E-Stamps Service Charges',
    'Insurance',
    'Management Fee',
    'Parking Attendant',
    'Packing Fabrication',
    'Parking Operator',
    'Parking Slots - Other',
    'Parking Tags',
    'Refundable Security Deposit',
    'Shuttle Service',
    'Site Construction',
    'Supervisor',
    'Valet and Parking Services',
    'Valet Driver'
];

const InvoiceTable: React.FC<Props> = ({ items, onChange }) => {
    const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setDropdownOpen(null);
                setSearchTerm('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredOptions = SERVICE_OPTIONS.filter(option =>
        option.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const updateItem = (id: string, field: keyof InvoiceItem, value: unknown) => {
        onChange(
            items.map(item => {
                if (item.id === id) {
                    const updated = { ...item, [field]: value };

                    // Calculation logic
                    const qty = Number(updated.quantity) || 0;
                    const price = Number(updated.price) || 0;
                    const discount = Number(updated.discount) || 0;

                    const baseAmount = qty * price;
                    const discountAmount = updated.discountType === 'percent'
                        ? (baseAmount * discount / 100)
                        : discount;

                    // Line amount (usually after discount but before tax in Zoho)
                    updated.total = baseAmount - discountAmount;

                    return updated;
                }
                return item;
            })
        );
    };

    const selectServiceOption = (itemId: string, option: string) => {
        updateItem(itemId, 'name', option);
        setDropdownOpen(null);
        setSearchTerm('');
    };

    const addItem = () => {
        const newItem: InvoiceItem = {
            id: crypto.randomUUID(),
            name: '',
            description: '',
            hsnSac: '',
            quantity: 1,
            price: 0,
            discount: 0,
            discountType: 'percent',
            taxRate: 0,
            total: 0
        };
        onChange([...items, newItem]);
    };

    const removeItem = (id: string) => {
        onChange(items.filter(item => item.id !== id));
    };

    return (
        <div className="w-full bg-white border border-gray-200 rounded shadow-sm overflow-hidden border-b-0">
            <div className="overflow-x-auto">
                <table className="w-full text-left table-fixed min-w-[1000px] border-collapse">
                    <thead>
                        <tr className="bg-[#f9f9fb] border-b border-gray-200 text-gray-800 uppercase text-[11px] font-bold">
                            <th className="py-2.5 px-4 w-[40%] border-r border-gray-200 font-bold">Item Details</th>
                            <th className="py-2.5 px-3 w-[10%] text-right border-r border-gray-200 font-bold">Quantity</th>
                            <th className="py-2.5 px-3 w-[12%] text-right border-r border-gray-200 font-bold">
                                <span className="flex items-center justify-end gap-1">Rate <Calculator className="w-3.5 h-3.5 text-gray-500" /></span>
                            </th>
                            <th className="py-2.5 px-3 w-[12%] text-right border-r border-gray-200 font-bold">Discount</th>
                            <th className="py-2.5 px-3 w-[14%] text-left border-r border-gray-200 font-bold">
                                <span className="flex items-center gap-1">Tax <Info className="w-3.5 h-3.5 text-gray-400" /></span>
                            </th>
                            <th className="py-2.5 px-4 w-[12%] text-right font-bold">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-[13px]">
                        {items.map((item) => (
                            <tr key={item.id} className="group hover:bg-[#f6fbff] bg-white transition-colors border-b border-gray-200">
                                <td className="p-3 align-top border-r border-gray-200 relative group/td">
                                    <div className="flex gap-3">
                                        <div className="w-8 h-8 mt-1 bg-[#f9f9fb] rounded border border-gray-200 flex items-center justify-center shrink-0 cursor-pointer text-gray-300 overflow-hidden" title="Add Image">
                                            <ImageIcon className="w-4 h-4" />
                                        </div>
                                        <div className="flex-1 relative">
                                            <textarea
                                                rows={1}
                                                placeholder="Type or click to select an item."
                                                className="w-full border-none focus:ring-0 text-[13px] text-gray-800 p-0 bg-transparent placeholder-gray-500 resize-none font-medium mt-1 leading-5 h-6"
                                                value={item.name}
                                                onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                                                onFocus={() => setDropdownOpen(item.id)}
                                            />
                                            {dropdownOpen === item.id && (
                                                <div ref={dropdownRef} className="absolute top-10 left-0 right-0 z-50 mt-1 bg-white border border-gray-200 rounded shadow-xl overflow-hidden w-[400px]">
                                                    <div className="p-2 border-b border-gray-100">
                                                        <div className="relative">
                                                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                            <input
                                                                type="text"
                                                                placeholder="Search services..."
                                                                className="w-full pl-9 pr-4 py-1.5 text-sm border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                                                value={searchTerm}
                                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="max-h-48 overflow-y-auto">
                                                        {filteredOptions.map((option) => (
                                                            <button
                                                                key={option}
                                                                type="button"
                                                                onClick={() => selectServiceOption(item.id, option)}
                                                                className="w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors border-b border-gray-50 last:border-b-0"
                                                            >
                                                                {option}
                                                            </button>
                                                        ))}
                                                        {filteredOptions.length === 0 && (
                                                            <div className="px-4 py-3 text-sm text-gray-500 text-center">
                                                                No services found
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td className="p-3 align-top border-r border-gray-200">
                                    <input
                                        type="number"
                                        className="w-full text-right border-none focus:ring-0 text-[13px] p-0 bg-transparent text-gray-800 h-6 mt-1"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                                        onFocus={(e) => e.target.select()}
                                    />
                                </td>
                                <td className="p-3 align-top border-r border-gray-200">
                                    <input
                                        type="number"
                                        className="w-full text-right border-none focus:ring-0 text-[13px] p-0 bg-transparent text-gray-800 h-6 mt-1"
                                        value={item.price}
                                        onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                                        onFocus={(e) => e.target.select()}
                                    />
                                </td>
                                <td className="p-3 align-top border-r border-gray-200">
                                    <div className="flex items-center justify-end mt-1">
                                        <input
                                            type="number"
                                            className="w-12 text-right border-none focus:ring-0 text-[13px] p-0 bg-transparent text-gray-800 h-6"
                                            value={item.discount}
                                            onChange={(e) => updateItem(item.id, 'discount', e.target.value)}
                                            onFocus={(e) => e.target.select()}
                                        />
                                        <div className="relative flex items-center ml-1">
                                            <select
                                                className="text-[13px] border-none focus:ring-0 bg-transparent text-gray-700 font-medium cursor-pointer p-0 pr-4 h-6 appearance-none hover:text-blue-600 outline-none"
                                                value={item.discountType}
                                                onChange={(e) => updateItem(item.id, 'discountType', e.target.value as 'percent' | 'amount')}
                                            >
                                                <option value="percent">%</option>
                                                <option value="amount">₹</option>
                                            </select>
                                            <ChevronDown className="w-3 h-3 text-gray-600 absolute right-0 pointer-events-none" />
                                        </div>
                                    </div>
                                </td>
                                <td className="p-3 align-top border-r border-gray-200">
                                    <div className="flex items-center gap-1 mt-1">
                                        <div className="relative flex-1">
                                            <select
                                                className="w-full text-[13px] border-none focus:ring-0 bg-transparent p-0 pr-4 cursor-pointer text-gray-600 h-6 appearance-none outline-none"
                                                value={item.taxRate}
                                                onChange={(e) => updateItem(item.id, 'taxRate', Number(e.target.value))}
                                            >
                                                <option value="0">Select a Tax</option>
                                                <option value="5">GST [5%]</option>
                                                <option value="12">GST [12%]</option>
                                                <option value="18">GST [18%]</option>
                                                <option value="28">GST [28%]</option>
                                            </select>
                                            <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        </div>
                                    </div>
                                </td>
                                <td className="p-3 align-top text-right relative">
                                    <div className="text-[14px] text-gray-900 font-medium mt-1">
                                        {item.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </div>
                                    {items.length > 1 && (
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="absolute -right-8 top-4 opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                                            title="Remove Item"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="px-4 py-3 bg-[#f9f9fb] border-t border-gray-200 border-b border-b-gray-400 flex items-center gap-2">
                <div className="flex border-r border-gray-300 pr-2">
                    <button
                        onClick={addItem}
                        className="flex items-center gap-1 text-[13px] font-medium text-blue-600 hover:underline px-2 py-1"
                    >
                        <Plus className="w-4 h-4" />
                        Add New Row
                    </button>
                    <button className="px-2 text-blue-600 hover:bg-gray-200 rounded">
                        <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                </div>
                <button
                    className="flex items-center gap-1 text-[13px] font-medium text-blue-600 hover:underline px-2 py-1"
                >
                    <Plus className="w-4 h-4" />
                    Add Items in Bulk
                </button>
            </div>
        </div>
    );
};

export default InvoiceTable;
