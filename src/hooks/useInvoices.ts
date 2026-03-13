import { useState, useEffect } from 'react';
import type { Invoice } from '../types';

const STORAGE_KEY = 'invoicer_data';

export function useInvoices() {
    const [invoices, setInvoices] = useState<Invoice[]>(() => {
        try {
            const item = window.localStorage.getItem(STORAGE_KEY);
            return item ? JSON.parse(item) : [];
        } catch (error) {
            console.error(error);
            return [];
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
        } catch (error) {
            console.error(error);
        }
    }, [invoices]);

    const addInvoice = (invoice: Invoice) => {
        setInvoices(prev => [invoice, ...prev]);
    };

    const updateInvoice = (updatedInvoice: Invoice) => {
        setInvoices(prev => prev.map(inv => inv.id === updatedInvoice.id ? updatedInvoice : inv));
    };

    const deleteInvoice = (id: string) => {
        setInvoices(prev => prev.filter(inv => inv.id !== id));
    };

    const getInvoice = (id: string) => {
        return invoices.find(inv => inv.id === id);
    };

    return { invoices, addInvoice, updateInvoice, deleteInvoice, getInvoice };
}
