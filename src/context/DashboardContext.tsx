import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Transaction, Role, Filters, Category, TransactionType } from '../types/transaction';
import { INITIAL_TRANSACTIONS } from '../data/transactions';

interface DashboardContextValue {
  transactions: Transaction[];
  role: Role;
  filters: Filters;
  darkMode: boolean;
  lastUpdated: string;
  setRole: (role: Role) => void;
  setDarkMode: (v: boolean) => void;
  setFilters: (filters: Partial<Filters>) => void;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, t: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

const LS_KEYS = {
  transactions: 'finflow_transactions',
  role: 'finflow_role',
  darkMode: 'finflow_dark',
};

const generateId = () => `txn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
const LIVE_INTERVAL_MS = 5000;

type LiveTemplate = {
  description: string;
  category: Category;
  type: TransactionType;
  min: number;
  max: number;
};

const LIVE_TEMPLATES: LiveTemplate[] = [
  { description: 'UPI Payment', category: 'Food', type: 'expense', min: 120, max: 850 },
  { description: 'Cab Ride', category: 'Travel', type: 'expense', min: 150, max: 1400 },
  { description: 'Utility Payment', category: 'Bills', type: 'expense', min: 450, max: 2600 },
  { description: 'Movie Tickets', category: 'Entertainment', type: 'expense', min: 300, max: 1200 },
  { description: 'Online Shopping', category: 'Shopping', type: 'expense', min: 500, max: 4800 },
  { description: 'Pharmacy Purchase', category: 'Healthcare', type: 'expense', min: 250, max: 1800 },
  { description: 'SIP Contribution', category: 'Investment', type: 'expense', min: 1000, max: 12000 },
  { description: 'Freelance Payout', category: 'Freelance', type: 'income', min: 4000, max: 28000 },
  { description: 'Salary Credit', category: 'Salary', type: 'income', min: 25000, max: 90000 },
];

const pickRandom = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

const randomAmount = (min: number, max: number): number => {
  const value = Math.floor(Math.random() * (max - min + 1)) + min;
  return Math.round(value / 10) * 10;
};

const createLiveTransaction = (): Omit<Transaction, 'id'> => {
  const template = pickRandom(LIVE_TEMPLATES);
  return {
    description: template.description,
    amount: randomAmount(template.min, template.max),
    date: new Date().toISOString().split('T')[0],
    category: template.category,
    type: template.type,
  };
};

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const stored = localStorage.getItem(LS_KEYS.transactions);
      return stored ? JSON.parse(stored) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [role, setRoleState] = useState<Role>(() => {
    return (localStorage.getItem(LS_KEYS.role) as Role) || 'viewer';
  });

  const [darkMode, setDarkModeState] = useState<boolean>(() => {
    return localStorage.getItem(LS_KEYS.darkMode) === 'true';
  });
  const [lastUpdated, setLastUpdated] = useState<string>(() => new Date().toISOString());

  const [filters, setFiltersState] = useState<Filters>({
    search: '',
    type: 'all',
    category: 'all',
    sortField: 'date',
    sortOrder: 'desc',
  });

  useEffect(() => {
    localStorage.setItem(LS_KEYS.transactions, JSON.stringify(transactions));
    setLastUpdated(new Date().toISOString());
  }, [transactions]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTransactions((prev) => [{ ...createLiveTransaction(), id: generateId() }, ...prev].slice(0, 200));
    }, LIVE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem(LS_KEYS.darkMode, String(darkMode));
  }, [darkMode]);

  const setRole = useCallback((r: Role) => {
    setRoleState(r);
    localStorage.setItem(LS_KEYS.role, r);
  }, []);

  const setDarkMode = useCallback((v: boolean) => setDarkModeState(v), []);

  const setFilters = useCallback((partial: Partial<Filters>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }));
  }, []);

  const addTransaction = useCallback((t: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => [{ ...t, id: generateId() }, ...prev]);
  }, []);

  const editTransaction = useCallback((id: string, t: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => prev.map((tx) => (tx.id === id ? { ...t, id } : tx)));
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        transactions,
        role,
        filters,
        darkMode,
        lastUpdated,
        setRole,
        setDarkMode,
        setFilters,
        addTransaction,
        editTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = (): DashboardContextValue => {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used within DashboardProvider');
  return ctx;
};

// Filtered transactions helper
export const useFilteredTransactions = () => {
  const { transactions, filters } = useDashboard();

  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    );
  }

  if (filters.type !== 'all') {
    result = result.filter((t) => t.type === (filters.type as TransactionType));
  }

  if (filters.category !== 'all') {
    result = result.filter((t) => t.category === (filters.category as Category));
  }

  result.sort((a, b) => {
    const aVal = filters.sortField === 'date' ? new Date(a.date).getTime() : a.amount;
    const bVal = filters.sortField === 'date' ? new Date(b.date).getTime() : b.amount;
    return filters.sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
  });

  return result;
};
