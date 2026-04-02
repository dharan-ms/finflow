import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/calculations';

interface StatCardProps {
  title: string;
  amount: number;
  change: string;
  positive: boolean;
  icon: LucideIcon;
}

const StatCard: React.FC<StatCardProps> = ({ title, amount, change, positive, icon: Icon }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.35 }}
      className="relative rounded-3xl border border-violet-300/70 dark:border-violet-800/55 bg-white/85 dark:bg-violet-950/15 backdrop-blur-md p-5 shadow-[0_10px_25px_rgba(14,6,30,0.15)] dark:shadow-[0_10px_25px_rgba(14,6,30,0.45)] hover:shadow-[0_0_24px_rgba(139,92,246,0.3)]"
    >
      <div className="absolute inset-0 rounded-3xl pointer-events-none bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/10" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-violet-700/85 dark:text-violet-200/75">{title}</p>
          <p className="text-3xl font-semibold text-violet-950 dark:text-white mt-2 tracking-tight">{formatCurrency(amount)}</p>
          <p className={`text-xs mt-2 ${positive ? 'text-emerald-300' : 'text-rose-300'}`}>
            {change} this month
          </p>
        </div>
        <div className="w-14 h-14 rounded-full border border-violet-500/70 dark:border-violet-700/60 bg-violet-200/70 dark:bg-violet-800/35 backdrop-blur-md text-violet-800 dark:text-violet-100 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.22)] dark:shadow-[0_0_20px_rgba(139,92,246,0.32)]">
          <Icon size={24} />
        </div>
      </div>
    </motion.article>
  );
};

export default StatCard;
