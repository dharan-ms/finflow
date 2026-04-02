import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { Transaction, Category, TransactionType } from '../types/transaction';
import { CATEGORIES } from '../data/transactions';

interface Props {
  onClose: () => void;
  editTarget: Transaction | null;
}

const TransactionModal: React.FC<Props> = ({ onClose, editTarget }) => {
  const { addTransaction, editTransaction } = useDashboard();
  const isEdit = editTarget !== null;

  const [form, setForm] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: 'Salary' as Category,
    type: 'income' as TransactionType,
  });

  const [errors, setErrors] = useState<Partial<typeof form>>({});

  useEffect(() => {
    if (editTarget) {
      setForm({
        description: editTarget.description,
        amount: String(editTarget.amount),
        date: editTarget.date,
        category: editTarget.category,
        type: editTarget.type,
      });
    }
  }, [editTarget]);

  const set = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = (): boolean => {
    const errs: Partial<typeof form> = {};
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      errs.amount = 'Enter a valid amount';
    if (!form.date) errs.date = 'Date is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const data = {
      description: form.description.trim(),
      amount: parseFloat(form.amount),
      date: form.date,
      category: form.category,
      type: form.type,
    };
    if (isEdit && editTarget) {
      editTransaction(editTarget.id, data);
    } else {
      addTransaction(data);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-black/90 rounded-2xl shadow-2xl w-full max-w-md animate-scale-in border border-gray-100 dark:border-violet-900/70">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-violet-900/70">
          <h2 className="font-display font-semibold text-gray-900 dark:text-white">
            {isEdit ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-violet-950/40 text-gray-500 dark:text-violet-200 hover:bg-gray-200 dark:hover:bg-violet-900/55 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">
          {/* Type Toggle */}
          <div>
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">
              Type
            </label>
            <div className="flex gap-2">
              {(['income', 'expense'] as TransactionType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => set('type', t)}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                    form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'bg-rose-500 text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-violet-950/45 text-gray-600 dark:text-violet-200/75 hover:bg-gray-200 dark:hover:bg-violet-900/55'
                  }`}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">
              Description
            </label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="e.g. Monthly Salary"
              className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-gray-50 dark:bg-violet-950/35 text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 transition ${
                errors.description ? 'border-rose-400' : 'border-gray-200 dark:border-violet-800/70'
              }`}
            />
            {errors.description && (
              <p className="text-xs text-rose-500 mt-1">{errors.description}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">
              Amount (₹)
            </label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => set('amount', e.target.value)}
              placeholder="0.00"
              min="0"
              className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-gray-50 dark:bg-violet-950/35 text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-400 transition font-mono ${
                errors.amount ? 'border-rose-400' : 'border-gray-200 dark:border-violet-800/70'
              }`}
            />
            {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">
              Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
              className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-gray-50 dark:bg-violet-950/35 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 transition ${
                errors.date ? 'border-rose-400' : 'border-gray-200 dark:border-violet-800/70'
              }`}
            />
            {errors.date && <p className="text-xs text-rose-500 mt-1">{errors.date}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-violet-800/70 bg-gray-50 dark:bg-violet-950/35 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 transition appearance-none cursor-pointer"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 pb-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-violet-800/70 text-sm font-medium text-gray-600 dark:text-violet-200/80 hover:bg-gray-50 dark:hover:bg-violet-950/45 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors shadow-sm"
          >
            {isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionModal;
