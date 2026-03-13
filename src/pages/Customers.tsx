import React, { useState } from 'react';
import { Search, Edit, Trash2, X, Info, Upload } from 'lucide-react';

interface Customer {
    id: string;
    customerType: 'Business' | 'Individual';
    salutation: string;
    firstName: string;
    lastName: string;
    companyName: string;
    displayName: string;
    email: string;
    workPhone: string;
    mobile: string;

    // Other Details Tab
    gstTreatment: string;
    placeOfSupply: string;
    pan: string;
    taxPreference: 'Taxable' | 'Tax Exempt';
    currency: string;
    openingBalance: string;
    paymentTerms: string;
    enablePortal: boolean;

    // Address 
    address: string;
    gstNumber: string;
}

const Customers: React.FC = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
    const [activeTab, setActiveTab] = useState('other');

    const [formData, setFormData] = useState<Partial<Customer>>({
        customerType: 'Business',
        salutation: '',
        firstName: '',
        lastName: '',
        companyName: '',
        displayName: '',
        email: '',
        workPhone: '',
        mobile: '',
        gstTreatment: '',
        placeOfSupply: '',
        pan: '',
        taxPreference: 'Taxable',
        currency: 'INR- Indian Rupee',
        openingBalance: '',
        paymentTerms: 'Advance',
        enablePortal: false,
        address: '',
        gstNumber: ''
    });

    const filteredCustomers = customers.filter(customer =>
        customer.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.companyName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddCustomer = () => {
        setEditingCustomer(null);
        setFormData({
            customerType: 'Business',
            salutation: '',
            firstName: '',
            lastName: '',
            companyName: '',
            displayName: '',
            email: '',
            workPhone: '',
            mobile: '',
            gstTreatment: '',
            placeOfSupply: '',
            pan: '',
            taxPreference: 'Taxable',
            currency: 'INR- Indian Rupee',
            openingBalance: '',
            paymentTerms: 'Advance',
            enablePortal: false,
            address: '',
            gstNumber: ''
        });
        setActiveTab('other');
        setShowForm(true);
    };

    const handleEditCustomer = (customer: Customer) => {
        setEditingCustomer(customer);
        setFormData({ ...customer });
        setActiveTab('other');
        setShowForm(true);
    };

    const handleDeleteCustomer = (id: string) => {
        setCustomers(customers.filter(c => c.id !== id));
    };

    const handleSaveCustomer = () => {
        if (!formData.displayName) return; // Display name is minimal required for Zoho usually

        if (editingCustomer) {
            setCustomers(customers.map(c =>
                c.id === editingCustomer.id ? { ...formData, id: editingCustomer.id } as Customer : c
            ));
        } else {
            const newCustomer: Customer = {
                ...(formData as Customer),
                id: crypto.randomUUID(),
                displayName: formData.displayName || `${formData.firstName} ${formData.lastName}`.trim()
            };
            setCustomers([...customers, newCustomer]);
        }
        setShowForm(false);
        setEditingCustomer(null);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingCustomer(null);
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-semibold text-gray-900">Customers</h1>
                    </div>
                    <button
                        onClick={handleAddCustomer}
                        className="px-4 py-2 bg-green-600 text-white rounded text-sm font-medium hover:bg-green-700 transition flex items-center gap-2 shadow-sm"
                    >
                        <span className="text-xl leading-none font-light">+</span> New
                    </button>
                </div>

                {/* Search Header */}
                <div className="bg-white rounded shadow-sm border border-gray-200 mb-6">
                    <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search Customers"
                                className="pl-9 pr-4 py-1.5 border border-gray-300 rounded text-sm w-64 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Customers Table / List */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 font-medium">NAME</th>
                                    <th className="px-6 py-3 font-medium">COMPANY NAME</th>
                                    <th className="px-6 py-3 font-medium">EMAIL</th>
                                    <th className="px-6 py-3 font-medium">WORK PHONE</th>
                                    <th className="px-6 py-3 font-medium">RECEIVABLES</th>
                                    <th className="px-6 py-3 font-medium text-right">ACTION</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredCustomers.length > 0 ? (
                                    filteredCustomers.map((customer) => (
                                        <tr key={customer.id} className="hover:bg-gray-50/50 group">
                                            <td className="px-6 py-4 text-blue-600 cursor-pointer">{customer.displayName}</td>
                                            <td className="px-6 py-4 text-gray-900">{customer.companyName || '-'}</td>
                                            <td className="px-6 py-4 text-gray-900">{customer.email || '-'}</td>
                                            <td className="px-6 py-4 text-gray-900">{customer.workPhone || '-'}</td>
                                            <td className="px-6 py-4 text-gray-900">₹0.00</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => handleEditCustomer(customer)} className="text-gray-500 hover:text-blue-600">
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button onClick={() => handleDeleteCustomer(customer.id)} className="text-gray-500 hover:text-red-600">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                            No customers found. <button onClick={handleAddCustomer} className="text-blue-600 hover:underline">Create one</button>.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Zoho Style Full-screen Modal for New/Edit Customer */}
            {showForm && (
                <div className="fixed inset-0 z-50 bg-white flex flex-col pt-14">
                    {/* Top Bar matching App layout loosely but specific to forms */}
                    <div className="fixed top-0 inset-x-0 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10">
                        <div className="flex items-center gap-4 text-lg font-medium text-gray-800">
                            {editingCustomer ? 'Edit Customer' : 'New Customer'}
                        </div>
                        <button onClick={handleCloseForm} className="text-gray-500 hover:text-gray-700">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto w-full max-w-4xl mx-auto px-8 py-6 pb-24">

                        <div className="text-sm text-blue-600 flex items-center gap-1 mb-8 cursor-pointer">
                            <Info className="w-4 h-4" /> Prefill Customer details from the GST portal using the Customer's GSTIN. Prefill &gt;
                        </div>

                        {/* Primary Details */}
                        <div className="space-y-6 max-w-2xl mb-10">
                            {/* Customer Type */}
                            <div className="flex items-start gap-4">
                                <label className="w-1/4 text-sm text-gray-600 flex items-center gap-1 pt-0.5">
                                    Customer Type <Info className="w-4 h-4 text-gray-400" />
                                </label>
                                <div className="w-3/4 flex items-center gap-6">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            checked={formData.customerType === 'Business'}
                                            onChange={() => setFormData({ ...formData, customerType: 'Business' })}
                                            className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                        />
                                        <span className="text-sm text-gray-800">Business</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            checked={formData.customerType === 'Individual'}
                                            onChange={() => setFormData({ ...formData, customerType: 'Individual' })}
                                            className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                        />
                                        <span className="text-sm text-gray-800">Individual</span>
                                    </label>
                                </div>
                            </div>

                            {/* Primary Contact */}
                            <div className="flex items-start gap-4">
                                <label className="w-1/4 text-sm text-gray-600 flex items-center gap-1 pt-2">
                                    Primary Contact <Info className="w-4 h-4 text-gray-400" />
                                </label>
                                <div className="w-3/4 flex gap-3">
                                    <select
                                        className="w-1/4 border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                        value={formData.salutation}
                                        onChange={(e) => setFormData({ ...formData, salutation: e.target.value })}
                                    >
                                        <option value="">Salutation</option>
                                        <option value="Mr.">Mr.</option>
                                        <option value="Mrs.">Mrs.</option>
                                        <option value="Ms.">Ms.</option>
                                        <option value="Miss.">Miss.</option>
                                        <option value="Dr.">Dr.</option>
                                    </select>
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="w-2/5 border border-blue-400 bg-blue-50/10 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                        value={formData.firstName}
                                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        className="w-1/3 flex-1 border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                        value={formData.lastName}
                                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Company Name */}
                            <div className="flex items-start gap-4">
                                <label className="w-1/4 text-sm text-gray-600 pt-2">Company Name</label>
                                <div className="w-3/4">
                                    <input
                                        type="text"
                                        className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                        value={formData.companyName}
                                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Display Name */}
                            <div className="flex items-start gap-4">
                                <label className="w-1/4 text-sm text-red-500 flex items-center gap-1 pt-2">
                                    Display Name* <Info className="w-4 h-4 text-gray-400" />
                                </label>
                                <div className="w-3/4">
                                    <select
                                        className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                        value={formData.displayName}
                                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                                    >
                                        <option value="">Select or type to add</option>
                                        {(formData.firstName || formData.lastName) && (
                                            <option value={`${formData.firstName} ${formData.lastName}`.trim()}>
                                                {`${formData.firstName} ${formData.lastName}`.trim()}
                                            </option>
                                        )}
                                        {formData.companyName && (
                                            <option value={formData.companyName}>{formData.companyName}</option>
                                        )}
                                    </select>
                                </div>
                            </div>

                            {/* Email Address */}
                            <div className="flex items-start gap-4">
                                <label className="w-1/4 text-sm text-gray-600 flex items-center gap-1 pt-2">
                                    Email Address <Info className="w-4 h-4 text-gray-400" />
                                </label>
                                <div className="w-3/4">
                                    <input
                                        type="email"
                                        className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-4">
                                <label className="w-1/4 text-sm text-gray-600 flex items-center gap-1 pt-2">
                                    Phone <Info className="w-4 h-4 text-gray-400" />
                                </label>
                                <div className="w-3/4 flex gap-4">
                                    <div className="flex w-1/2">
                                        <span className="inline-flex items-center px-3 rounded-l border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                                            +91
                                        </span>
                                        <input
                                            type="tel"
                                            placeholder="Work Phone"
                                            className="w-full border border-gray-300 rounded-r p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                            value={formData.workPhone}
                                            onChange={(e) => setFormData({ ...formData, workPhone: e.target.value })}
                                        />
                                    </div>
                                    <div className="flex w-1/2">
                                        <span className="inline-flex items-center px-3 rounded-l border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                                            +91
                                        </span>
                                        <input
                                            type="tel"
                                            placeholder="Mobile"
                                            className="w-full border border-gray-300 rounded-r p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                                            value={formData.mobile}
                                            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs Section */}
                        <div className="mt-8 border-b border-gray-200">
                            <nav className="flex space-x-6 text-sm">
                                {['Other Details', 'Address', 'Contact Persons', 'Custom Fields', 'Reporting Tags', 'Remarks'].map((tab) => {
                                    const key = tab.toLowerCase().split(' ')[0];
                                    const isActive = activeTab === key || (key === 'other' && activeTab === 'other');
                                    return (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(key)}
                                            className={`pb-3 px-1 border-b-2 font-medium transition-colors ${isActive
                                                ? 'border-blue-600 text-blue-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                                }`}
                                        >
                                            {tab}
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Tab Content */}
                        <div className="py-6 max-w-2xl">
                            {activeTab === 'other' && (
                                <div className="space-y-5">
                                    <div className="flex items-start gap-4">
                                        <label className="w-1/3 text-sm text-red-500 pt-1.5">GST Treatment*</label>
                                        <div className="w-2/3">
                                            <select
                                                className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-gray-50/50"
                                                value={formData.gstTreatment}
                                                onChange={(e) => setFormData({ ...formData, gstTreatment: e.target.value })}
                                            >
                                                <option value="">Select a GST treatment</option>
                                                <option value="Registered Business - Regular">Registered Business - Regular</option>
                                                <option value="Registered Business - Composition">Registered Business - Composition</option>
                                                <option value="Unregistered Business">Unregistered Business</option>
                                                <option value="Consumer">Consumer</option>
                                                <option value="Overseas">Overseas</option>
                                                <option value="Special Economic Zone">Special Economic Zone</option>
                                                <option value="Deemed Export">Deemed Export</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <label className="w-1/3 text-sm text-red-500 pt-1.5">Place of Supply*</label>
                                        <div className="w-2/3">
                                            <select
                                                className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-gray-50/50"
                                                value={formData.placeOfSupply}
                                                onChange={(e) => setFormData({ ...formData, placeOfSupply: e.target.value })}
                                            >
                                                <option value="">Select place of supply</option>
                                                <option value="KA">Karnataka</option>
                                                <option value="MH">Maharashtra</option>
                                                <option value="DL">Delhi</option>
                                                <option value="TN">Tamil Nadu</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <label className="w-1/3 text-sm text-gray-600 flex items-center gap-1 pt-1.5">
                                            PAN <Info className="w-4 h-4 text-gray-400" />
                                        </label>
                                        <div className="w-2/3">
                                            <input
                                                type="text"
                                                className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-gray-50/50"
                                                value={formData.pan}
                                                onChange={(e) => setFormData({ ...formData, pan: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <label className="w-1/3 text-sm text-red-500 pt-1">
                                            Tax Preference*
                                        </label>
                                        <div className="w-2/3 flex gap-6">
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    checked={formData.taxPreference === 'Taxable'}
                                                    onChange={() => setFormData({ ...formData, taxPreference: 'Taxable' })}
                                                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                />
                                                <span className="text-sm text-gray-800">Taxable</span>
                                            </label>
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    checked={formData.taxPreference === 'Tax Exempt'}
                                                    onChange={() => setFormData({ ...formData, taxPreference: 'Tax Exempt' })}
                                                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                />
                                                <span className="text-sm text-gray-800">Tax Exempt</span>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 mt-6">
                                        <label className="w-1/3 text-sm text-gray-600 pt-1.5">Currency</label>
                                        <div className="w-2/3">
                                            <select
                                                className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-gray-50/50"
                                                value={formData.currency}
                                                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                                            >
                                                <option value="INR- Indian Rupee">INR - Indian Rupee</option>
                                                <option value="USD">USD - US Dollar</option>
                                                <option value="EUR">EUR - Euro</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <label className="w-1/3 text-sm text-gray-600 pt-1.5">Opening Balance</label>
                                        <div className="w-2/3 flex gap-2">
                                            <select className="flex-1 border border-gray-300 rounded p-1.5 text-sm outline-none bg-gray-50/50">
                                                <option>Head Office</option>
                                            </select>
                                            <div className="flex-1 flex border border-gray-300 rounded overflow-hidden">
                                                <span className="bg-gray-100 flex items-center px-3 text-sm text-gray-500 border-r border-gray-300">INR</span>
                                                <input
                                                    type="text"
                                                    className="w-full p-1.5 text-sm focus:outline-none"
                                                    value={formData.openingBalance}
                                                    onChange={(e) => setFormData({ ...formData, openingBalance: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <label className="w-1/3 text-sm text-gray-600 pt-1.5">Payment Terms</label>
                                        <div className="w-2/3">
                                            <select
                                                className="w-full border border-gray-300 rounded p-1.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-gray-50/50"
                                                value={formData.paymentTerms}
                                                onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                                            >
                                                <option value="Advance">Advance</option>
                                                <option value="Due on Receipt">Due on Receipt</option>
                                                <option value="Net 15">Net 15</option>
                                                <option value="Net 30">Net 30</option>
                                                <option value="Net 45">Net 45</option>
                                                <option value="Net 60">Net 60</option>
                                                <option value="Due end of the month">Due end of the month</option>
                                                <option value="Due end of next month">Due end of next month</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <label className="w-1/3 text-sm text-gray-600 flex items-center gap-1 pt-1">
                                            Enable Portal? <Info className="w-4 h-4 text-gray-400" />
                                        </label>
                                        <div className="w-2/3">
                                            <label className="flex items-center gap-2 cursor-pointer mt-1">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.enablePortal}
                                                    onChange={(e) => setFormData({ ...formData, enablePortal: e.target.checked })}
                                                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                                />
                                                <span className="text-sm text-gray-700">Allow portal access for this customer</span>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 mt-8">
                                        <label className="w-1/3 text-sm text-gray-600 pt-2">Documents</label>
                                        <div className="w-2/3">
                                            <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 font-medium bg-white border border-gray-300 rounded hover:bg-gray-50 shadow-sm">
                                                <Upload className="w-4 h-4 text-gray-500" /> Upload File v
                                            </button>
                                            <p className="text-xs text-gray-500 mt-2">You can upload a maximum of 10 files, 10MB each</p>
                                        </div>
                                    </div>

                                    <div className="mt-6 border-t border-gray-200 pt-6"></div>
                                </div>
                            )}

                            {activeTab === 'address' && (
                                <div className="space-y-4">
                                    <h3 className="text-sm font-semibold text-gray-800 mb-4">Billing Address</h3>
                                    <textarea
                                        className="w-full border border-gray-300 rounded p-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none h-32"
                                        placeholder="Enter the full billing address and pin code"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    />
                                </div>
                            )}

                            {(activeTab !== 'other' && activeTab !== 'address') && (
                                <div className="text-center py-10 text-gray-500 text-sm">
                                    This tab is a placeholder for the UI logic.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="fixed bottom-0 inset-x-0 h-16 bg-white border-t border-gray-200 flex items-center px-8 z-10 space-x-3">
                        <button
                            onClick={handleSaveCustomer}
                            className="px-5 py-1.5 bg-green-600 text-white rounded font-medium text-sm hover:bg-green-700 shadow-sm"
                        >
                            Save
                        </button>
                        <button
                            onClick={handleCloseForm}
                            className="px-5 py-1.5 bg-white border border-gray-300 text-gray-700 rounded font-medium text-sm hover:bg-gray-50 shadow-sm"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Customers;