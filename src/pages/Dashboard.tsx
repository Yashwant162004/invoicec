import React from 'react';
import { useInvoices } from '../hooks/useInvoices';
import { FileText, IndianRupee, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
    const { invoices } = useInvoices();

    const totalInvoices = invoices.length;
    const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);

    return (
        <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Invoices</p>
                        <p className="text-3xl font-bold text-gray-900 mt-1">{totalInvoices}</p>
                    </div>
                    <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                        <FileText className="w-6 h-6" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl card-shadow border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                        <p className="text-3xl font-bold text-gray-900 mt-1">₹{totalRevenue.toLocaleString()}</p>
                    </div>
                    <div className="h-12 w-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                        <IndianRupee className="w-6 h-6" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-6 rounded-2xl shadow-lg border border-brand-500 text-white flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-brand-100">Performance</p>
                        <p className="text-3xl font-bold mt-1 tracking-tight">Healthy</p>
                    </div>
                    <div className="h-12 w-12 bg-white/20 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl card-shadow border border-gray-100 p-6">
                <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
                {invoices.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        No invoices generated yet. Create one to see activity.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {invoices.slice(0, 5).map(inv => (
                            <div key={inv.id} className="flex justify-between items-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition">
                                <div>
                                    <p className="font-medium text-gray-900">{inv.clientName}</p>
                                    <p className="text-sm text-gray-500">{inv.invoiceNumber} • {inv.invoiceDate}</p>
                                </div>
                                <div className="font-semibold text-gray-900">
                                    ₹{inv.total.toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
