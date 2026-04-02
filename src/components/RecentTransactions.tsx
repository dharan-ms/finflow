import React from 'react';
import { motion } from 'framer-motion';
import { RECENT_TRANSACTIONS } from '../data/dashboardMock';
import { formatCurrency } from '../utils/calculations';

const RecentTransactions: React.FC = () => {
  return (
    <motion.section
      id="transactions"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="rounded-3xl border border-violet-300/70 dark:border-violet-800/55 bg-white/85 dark:bg-violet-950/20 backdrop-blur-xl p-5 sm:p-6"
    >
      <h3 className="text-xl font-semibold text-violet-900 dark:text-white mb-4">Recent Transactions</h3>
      <div className="space-y-2">
        {RECENT_TRANSACTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -2 }}
              className="flex items-center justify-between gap-3 rounded-2xl border border-violet-300/70 dark:border-violet-900/40 px-3 py-3 bg-violet-100/55 dark:bg-black/35 hover:bg-violet-200 dark:hover:bg-violet-900/20 hover:border-violet-500 dark:hover:border-violet-700/60 transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl border border-violet-400/70 dark:border-violet-700/55 bg-violet-200/80 dark:bg-violet-900/30 text-violet-800 dark:text-violet-100 flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-violet-900 dark:text-white font-medium truncate">{item.title}</p>
                  <p className="text-xs text-violet-700/80 dark:text-violet-300/75">{item.dateLabel}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-flex px-2 py-1 rounded-full text-[11px] border border-violet-400/70 dark:border-violet-700/55 bg-violet-200/80 dark:bg-violet-900/25 text-violet-900 dark:text-violet-100">
                  {item.category}
                </span>
                <p className={`text-sm font-semibold ${item.positive ? 'text-emerald-300' : 'text-rose-300'}`}>
                  {item.positive ? '+' : '-'}
                  {formatCurrency(item.amount)}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default RecentTransactions;
