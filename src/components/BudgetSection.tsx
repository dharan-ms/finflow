import React from 'react';
import { motion } from 'framer-motion';
import { BUDGET_ITEMS } from '../data/dashboardMock';
import { formatCurrency } from '../utils/calculations';

const BudgetSection: React.FC = () => {
  return (
    <motion.section
      id="budget"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: 0.06 }}
      className="rounded-3xl border border-violet-300/70 dark:border-violet-800/55 bg-white/85 dark:bg-violet-950/20 backdrop-blur-xl p-5 sm:p-6"
    >
      <h3 className="text-xl font-semibold text-violet-900 dark:text-white mb-4">Monthly Budget</h3>
      <div className="space-y-4">
        {BUDGET_ITEMS.map((item) => {
          const percent = Math.min((item.used / item.total) * 100, 100);
          return (
            <div key={item.id}>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-violet-900 dark:text-violet-100">{item.label}</span>
                <span className="text-violet-700/85 dark:text-violet-300/85">
                  {formatCurrency(item.used)} / {formatCurrency(item.total)} ({percent.toFixed(0)}%)
                </span>
              </div>
              <div className="h-3 rounded-full bg-violet-200 dark:bg-violet-950/70 border border-violet-300 dark:border-violet-900/60 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.barClass}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default BudgetSection;
