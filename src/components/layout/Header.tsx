import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, UserCircle } from 'lucide-react';

const Header: React.FC = () => {
    const location = useLocation();

    const getPageTitle = () => {
        switch (location.pathname) {
            case '/dashboard': return 'Dashboard';
            case '/create': return 'Create Invoice';
            case '/invoices': return 'Saved Invoices';
            default: return 'Overview';
        }
    };

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex justify-between items-center px-6 shrink-0">
            <h1 className="text-xl font-semibold text-gray-800 tracking-tight">
                {getPageTitle()}
            </h1>

            <div className="flex items-center space-x-4">
                <div className="relative hidden sm:block text-gray-400 focus-within:text-brand-600">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="pl-9 pr-4 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-gray-900 w-64"
                    />
                </div>

                <button className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors">
                    <Bell className="w-5 h-5" />
                </button>

                <div className="h-8 w-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-semibold text-sm border border-brand-200 cursor-pointer">
                    <UserCircle className="w-8 h-8 opacity-80" />
                </div>
            </div>
        </header>
    );
};

export default Header;
