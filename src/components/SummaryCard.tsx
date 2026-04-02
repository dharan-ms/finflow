import React from 'react';
import { LucideIcon } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  accent: 'blue' | 'green' | 'red';
  trend?: number;
}

const accentStyles = {
  blue: {
    bg: 'bg-brand-50 dark:bg-brand-900/20',
    icon: 'bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400',
    text: 'text-brand-600 dark:text-brand-400',
    border: 'border-brand-100 dark:border-brand-900/30',
    gradient: 'from-brand-500 to-brand-700',
  },
  green: {
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    icon: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-100 dark:border-emerald-900/30',
    gradient: 'from-emerald-500 to-teal-600',
  },
  red: {
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    icon: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400',
    text: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-100 dark:border-rose-900/30',
    gradient: 'from-rose-500 to-pink-600',
  },
};

const SummaryCard: React.FC<SummaryCardProps> = ({ title, amount, icon: Icon, accent }) => {
  const styles = accentStyles[accent];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-white dark:bg-black/70 border ${styles.border} dark:border-violet-900/70 shadow-card dark:shadow-card-dark p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group`}
    >
      {/* Background accent circle */}
      <div
        className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${styles.gradient} opacity-[0.07] group-hover:opacity-[0.12] transition-opacity`}
      />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-violet-200/75 mb-1">{title}</p>
          <p className="text-2xl font-display font-bold text-gray-900 dark:text-white mt-2 tracking-tight">
            {formatCurrency(amount)}
          </p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${styles.icon} flex-shrink-0`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
