
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { transactions as initialTransactions, budgets as initialBudgets, expenseCategories } from '@/lib/data';
import type { Transaction, Budget } from '@/lib/data';

// Define some static conversion rates for simplicity (Base: USD)
const conversionRates: { [key: string]: number } = {
  USD: 1,
  INR: 83.5,
  EUR: 0.92,
  GBP: 0.79,
};

type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

type NewTransaction = Omit<Transaction, 'id' | 'status' | 'amount'> & { amount: number };
type EditableTransaction = Omit<Transaction, 'status' | 'amount'> & { id: string; amount: number };

interface DataContextType {
  transactions: Transaction[];
  budgets: Budget[];
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  addTransaction: (transaction: NewTransaction) => void;
  editTransaction: (transaction: EditableTransaction) => void;
  deleteTransaction: (transactionId: string) => void;
  formatCurrency: (amountInUSD: number) => string;
  convertFromUSD: (amountInUSD: number) => number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Helper to convert an amount from any currency to USD for storage
const convertToUSD = (amount: number, sourceCurrency: Currency): number => {
    return amount / conversionRates[sourceCurrency];
}

export const DataProvider = ({ children }: { children: ReactNode }) => {
  // Store all monetary values in USD as a base currency
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [currency, setCurrency] = useState<Currency>('INR');

  const updateBudgets = useCallback((currentTransactions: Transaction[]) => {
      const categoryTotals = currentTransactions
        .filter(t => t.amount < 0)
        .reduce((acc, t) => {
            if (!acc[t.category]) {
                acc[t.category] = 0;
            }
            acc[t.category] += Math.abs(t.amount);
            return acc;
        }, {} as Record<string, number>);

    const newBudgets = initialBudgets.map(budget => {
        const spentInUSD = categoryTotals[budget.name] || 0;
        return { ...budget, spent: spentInUSD };
    });
    setBudgets(newBudgets);
  }, []);

  useEffect(() => {
      updateBudgets(transactions);
  }, [transactions, updateBudgets]);


  const addTransaction = (transaction: NewTransaction) => {
    // When adding a transaction, the amount is in the current currency. Convert it to USD for storage.
    const amountInUSD = convertToUSD(transaction.amount, currency);
    const categoryLabel = expenseCategories.find(c => c.value === transaction.category)?.label || transaction.category;

    const newTransaction: Transaction = {
      ...transaction,
      category: categoryLabel,
      amount: categoryLabel === 'Income' ? amountInUSD : -amountInUSD,
      id: `TXN${(transactions.length + 1).toString().padStart(3, '0')}`,
      status: 'Completed',
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const editTransaction = (transaction: EditableTransaction) => {
    const amountInUSD = convertToUSD(transaction.amount, currency);
    const categoryLabel = expenseCategories.find(c => c.value === transaction.category)?.label || transaction.category;

    const updatedTransaction: Transaction = {
        ...transaction,
        category: categoryLabel,
        amount: categoryLabel === 'Income' ? amountInUSD : -amountInUSD,
        status: 'Completed',
    };
    setTransactions(prev => prev.map(t => t.id === transaction.id ? updatedTransaction : t));
  };

  const deleteTransaction = (transactionId: string) => {
      setTransactions(prev => prev.filter(t => t.id !== transactionId));
  };

  const formatCurrency = (amountInUSD: number) => {
    const rate = conversionRates[currency] || 1;
    const convertedAmount = amountInUSD * rate;
    const locale = currency === 'INR' ? 'en-IN' : 'en-US';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
    }).format(convertedAmount);
  };
  
  const convertFromUSD = (amountInUSD: number) => {
      const rate = conversionRates[currency] || 1;
      return amountInUSD * rate;
  }


  return (
    <DataContext.Provider value={{ transactions, budgets, currency, setCurrency, addTransaction, editTransaction, deleteTransaction, formatCurrency, convertFromUSD }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
