import React, { useState } from 'react';
import {
  Search, Filter, ArrowUpDown, Pencil, Trash2, Plus,
  ChevronUp, ChevronDown, X,
} from 'lucide-react';
import { useDashboard, useFilteredTransactions } from '../context/DashboardContext';
import { formatCurrency, formatDate } from '../utils/calculations';
import { CATEGORIES } from '../data/transactions';
import { Transaction, Category } from '../types/transaction';
import EmptyState from './EmptyState';
import TransactionModal from './TransactionModal';

const categoryColors: Record<string, string> = {
  Salary: 'bg-brand-100 text-brand-700 dark:bg-violet-900/45 dark:text-violet-200',
  Freelance: 'bg-violet-100 text-violet-700 dark:bg-violet-900/45 dark:text-violet-200',
  Food: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  Shopping: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
  Travel: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
  Bills: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  Entertainment: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  Healthcare: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Investment: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  Other: 'bg-gray-100 text-gray-700 dark:bg-violet-900/30 dark:text-violet-200',
};

const TransactionTable: React.FC = () => {
  const { role, filters, setFilters, deleteTransaction } = useDashboard();
  const filtered = useFilteredTransactions();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Transaction | null>(null);

  const openAdd = () => { setEditTarget(null); setModalOpen(true); };
  const openEdit = (t: Transaction) => { setEditTarget(t); setModalOpen(true); };

  const toggleSort = (field: 'date' | 'amount') => {
    if (filters.sortField === field) {
      setFilters({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilters({ sortField: field, sortOrder: 'desc' });
    }
  };

  const SortIcon = ({ field }: { field: 'date' | 'amount' }) => {
    if (filters.sortField !== field) return <ArrowUpDown size={13} className="opacity-40" />;
    return filters.sortOrder === 'asc'
      ? <ChevronUp size={13} className="text-brand-500" />
      : <ChevronDown size={13} className="text-brand-500" />;
  };

  return (
    <section id="transactions" className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-display font-semibold text-gray-800 dark:text-white">
          Transactions
        </h2>
        {role === 'admin' && (
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
          >
            <Plus size={15} />
            Add Transaction
          </button>
        )}
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-black/70 border border-gray-100 dark:border-violet-900/70 rounded-2xl p-4 mb-4 shadow-card dark:shadow-card-dark">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions…"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 dark:bg-violet-950/35 border border-gray-200 dark:border-violet-800/70 rounded-xl text-gray-700 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 transition"
            />
            {filters.search && (
              <button
                onClick={() => setFilters({ search: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Type Filter */}
          <div className="relative">
            <Filter size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={filters.type}
              onChange={(e) => setFilters({ type: e.target.value as typeof filters.type })}
              className="pl-8 pr-4 py-2 text-sm bg-gray-50 dark:bg-violet-950/35 border border-gray-200 dark:border-violet-800/70 rounded-xl text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 appearance-none cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => setFilters({ category: e.target.value as Category | 'all' })}
            className="px-4 py-2 text-sm bg-gray-50 dark:bg-violet-950/35 border border-gray-200 dark:border-violet-800/70 rounded-xl text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 appearance-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-black/70 border border-gray-100 dark:border-violet-900/70 rounded-2xl shadow-card dark:shadow-card-dark overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-violet-900/70">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <button
                      className="flex items-center gap-1.5 hover:text-brand-500 transition-colors"
                      onClick={() => toggleSort('date')}
                    >
                      Date <SortIcon field="date" />
                    </button>
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">
                    Category
                  </th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">
                    Type
                  </th>
                  <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <button
                      className="flex items-center gap-1.5 ml-auto hover:text-brand-500 transition-colors"
                      onClick={() => toggleSort('amount')}
                    >
                      Amount <SortIcon field="amount" />
                    </button>
                  </th>
                  {role === 'admin' && (
                    <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-violet-950/80">
                {filtered.map((t) => (
                  <tr
                    key={t.id}
                    className="hover:bg-gray-50 dark:hover:bg-violet-900/20 transition-colors group"
                  >
                    <td className="px-5 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap font-mono text-xs">
                      {formatDate(t.date)}
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-medium text-gray-800 dark:text-gray-200">
                        {t.description}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${categoryColors[t.category] || categoryColors.Other}`}>
                        {t.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        t.type === 'income'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
                      }`}>
                        {t.type === 'income' ? '↑ Income' : '↓ Expense'}
                      </span>
                    </td>
                    <td className={`px-5 py-4 text-right font-mono font-semibold whitespace-nowrap ${
                      t.type === 'income'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                    {role === 'admin' && (
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => openEdit(t)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-brand-50 dark:bg-violet-900/35 text-brand-600 dark:text-violet-200 hover:bg-brand-100 dark:hover:bg-violet-800/45 transition-colors"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            onClick={() => deleteTransaction(t.id)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 hover:bg-rose-100 transition-colors"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer count */}
        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-50 dark:border-violet-900/70 text-xs text-gray-400 dark:text-violet-300/60">
            Showing {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <TransactionModal
          onClose={() => setModalOpen(false)}
          editTarget={editTarget}
        />
      )}
    </section>
  );
};

export default TransactionTable;
