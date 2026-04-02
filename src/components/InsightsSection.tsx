import React from 'react';
import { Flame, CalendarDays, PiggyBank } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import {
  getHighestSpendingCategory,
  getHighestExpenseMonth,
  getNetSavings,
  formatCurrency,
} from '../utils/calculations';

const InsightsSection: React.FC = () => {
  const { transactions } = useDashboard();

  const topCategory = getHighestSpendingCategory(transactions);
  const topMonth = getHighestExpenseMonth(transactions);
  const savings = getNetSavings(transactions);

  const insights = [
    {
      icon: Flame,
      label: 'Top Spending Category',
      value: topCategory,
      desc: `You spent the most on ${topCategory} this period. Consider reviewing those expenses.`,
      accent: 'orange',
    },
    {
      icon: CalendarDays,
      label: 'Highest Expense Month',
      value: topMonth,
      desc: `${topMonth} had the highest outflows. Seasonal spending or one-time costs likely contributed.`,
      accent: 'purple',
    },
    {
      icon: PiggyBank,
      label: 'Net Savings',
      value: formatCurrency(savings),
      desc:
        savings >= 0
          ? `Great job! You've saved ${formatCurrency(savings)} overall.`
          : `Your expenses exceed income by ${formatCurrency(Math.abs(savings))}. Time to budget!`,
      accent: savings >= 0 ? 'green' : 'red',
    },
  ];

  const accentMap: Record<string, string> = {
    orange: 'bg-orange-50 dark:bg-black/70 border-orange-100 dark:border-violet-900/70 text-orange-600 dark:text-orange-300',
    purple: 'bg-violet-50 dark:bg-black/70 border-violet-100 dark:border-violet-900/70 text-violet-600 dark:text-violet-300',
    green: 'bg-emerald-50 dark:bg-black/70 border-emerald-100 dark:border-violet-900/70 text-emerald-600 dark:text-emerald-300',
    red: 'bg-rose-50 dark:bg-black/70 border-rose-100 dark:border-violet-900/70 text-rose-600 dark:text-rose-300',
  };

  const iconBgMap: Record<string, string> = {
    orange: 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400',
    purple: 'bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400',
    green: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    red: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400',
  };

  return (
    <section id="insights" className="animate-slide-up" style={{ animationDelay: '0.15s' }}>
      <h2 className="text-lg font-display font-semibold text-gray-800 dark:text-white mb-4">
        Insights
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map(({ icon: Icon, label, value, desc, accent }) => (
          <div
            key={label}
            className={`rounded-2xl border p-5 ${accentMap[accent]} transition-all hover:shadow-md`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${iconBgMap[accent]}`}>
              <Icon size={18} />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider opacity-70 mb-1">{label}</p>
            <p className="text-xl font-display font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs mt-2 text-gray-600 dark:text-violet-200/75 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InsightsSection;
