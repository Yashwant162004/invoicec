import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, FilePlus, Receipt, Users } from 'lucide-react';

const Sidebar: React.FC = () => {
    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Create Invoice', path: '/create', icon: FilePlus },
        { name: 'Saved Invoices', path: '/invoices', icon: FileText },
        { name: 'Customers', path: '/customers', icon: Users },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
            <div className="h-16 flex items-center px-6 border-b border-gray-200">
                <Receipt className="w-6 h-6 text-brand-600 mr-2" />
                <span className="text-xl font-bold text-gray-900 tracking-tight">Invoicer</span>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 ${isActive
                                        ? 'bg-brand-50 text-brand-600'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="p-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 font-medium">
                    Premium SaaS Edition
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
