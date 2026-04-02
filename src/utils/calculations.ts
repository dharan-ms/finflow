import { Transaction } from '../types/transaction';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const getTotalIncome = (transactions: Transaction[]): number =>
  transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);

export const getTotalExpenses = (transactions: Transaction[]): number =>
  transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

export const getBalance = (transactions: Transaction[]): number =>
  getTotalIncome(transactions) - getTotalExpenses(transactions);

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

export const getMonthlyData = (transactions: Transaction[]): MonthlyData[] => {
  const map: Record<string, MonthlyData> = {};
  transactions.forEach((t) => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    if (!map[key]) map[key] = { month: label, income: 0, expenses: 0, balance: 0 };
    if (t.type === 'income') map[key].income += t.amount;
    else map[key].expenses += t.amount;
    map[key].balance = map[key].income - map[key].expenses;
  });
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v);
};

export interface CategoryData {
  name: string;
  value: number;
}

export const getCategoryBreakdown = (transactions: Transaction[]): CategoryData[] => {
  const map: Record<string, number> = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const getHighestSpendingCategory = (transactions: Transaction[]): string => {
  const breakdown = getCategoryBreakdown(transactions);
  return breakdown.length > 0 ? breakdown[0].name : '—';
};

export const getHighestExpenseMonth = (transactions: Transaction[]): string => {
  const monthly = getMonthlyData(transactions);
  if (!monthly.length) return '—';
  return monthly.reduce((prev, cur) => (cur.expenses > prev.expenses ? cur : prev)).month;
};

export const getNetSavings = (transactions: Transaction[]): number => getBalance(transactions);
