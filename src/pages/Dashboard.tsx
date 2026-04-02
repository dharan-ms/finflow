import React, { useState } from 'react';
import { CheckCircle2, Goal, Settings2, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';
import {
  getBalance,
  getTotalIncome,
  getTotalExpenses,
} from '../utils/calculations';
import StatCard from '../components/StatCard';
import QuickActions from '../components/QuickActions';
import AnalyticsSection from '../components/AnalyticsSection';
import RecentTransactions from '../components/RecentTransactions';
import BudgetSection from '../components/BudgetSection';
import Notifications from '../components/Notifications';

const Dashboard: React.FC = () => {
  const { transactions } = useDashboard();
  const [settings, setSettings] = useState({
    billReminders: true,
    weeklySummary: true,
    securityAlerts: false,
  });

  const balance = getBalance(transactions);
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);

  return (
    <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-black transition-colors">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-10 space-y-8"
      >
        <section id="overview">
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white tracking-tight">Financial Overview</h1>
          <p className="text-violet-700/80 dark:text-violet-200/70 text-sm mt-1">Track your income, expenses and savings at a glance</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
            <StatCard title="Total Balance" amount={balance} change="+8.2%" positive icon={Wallet} />
            <StatCard title="Total Income" amount={income} change="+12.4%" positive icon={TrendingUp} />
            <StatCard title="Total Expenses" amount={expenses} change="-3.1%" positive={false} icon={TrendingDown} />
          </div>
        </section>

        <QuickActions />
        <AnalyticsSection />

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <RecentTransactions />
          <BudgetSection />
        </section>

        <Notifications />

        <section id="goals" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-violet-300/70 dark:border-violet-800/55 bg-white/85 dark:bg-violet-950/20 backdrop-blur-xl p-6"
          >
            <div className="flex items-center gap-2 mb-2 text-violet-900 dark:text-white">
              <Goal size={18} />
              <h3 className="text-lg font-semibold">Goals</h3>
            </div>
            <div className="space-y-3 mt-4">
              {[
                { label: 'Emergency Fund', value: 72, target: 'Target ₹3,00,000' },
                { label: 'Vacation Fund', value: 44, target: 'Target ₹1,20,000' },
                { label: 'Investment Milestone', value: 86, target: 'Target ₹5,00,000' },
              ].map((goal) => (
                <div key={goal.label} className="rounded-2xl border border-violet-300/70 dark:border-violet-800/45 bg-violet-100/60 dark:bg-black/35 px-4 py-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-violet-900 dark:text-violet-100">{goal.label}</span>
                    <span className="text-violet-700/80 dark:text-violet-300/80">{goal.value}%</span>
                  </div>
                  <p className="text-xs text-violet-700/75 dark:text-violet-300/60 mt-1">{goal.target}</p>
                  <div className="h-2 rounded-full bg-violet-200 dark:bg-violet-950/70 mt-2 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                      style={{ width: `${goal.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            id="settings"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="rounded-3xl border border-violet-300/70 dark:border-violet-800/55 bg-white/85 dark:bg-violet-950/20 backdrop-blur-xl p-6"
          >
            <div className="flex items-center gap-2 mb-2 text-violet-900 dark:text-white">
              <Settings2 size={18} />
              <h3 className="text-lg font-semibold">Settings</h3>
            </div>
            <div className="space-y-3 mt-4">
              {[
                { key: 'billReminders', label: 'Bill Reminders', desc: 'Receive reminders before due date' },
                { key: 'weeklySummary', label: 'Weekly Summary', desc: 'Get spending report every Sunday' },
                { key: 'securityAlerts', label: 'Security Alerts', desc: 'Notify suspicious sign-in activity' },
              ].map((item) => {
                const enabled = settings[item.key as keyof typeof settings];
                return (
                  <button
                    key={item.key}
                    onClick={() => setSettings((prev) => ({ ...prev, [item.key]: !enabled }))}
                    className="w-full text-left rounded-2xl border border-violet-300/70 dark:border-violet-800/45 bg-violet-100/60 dark:bg-black/35 px-4 py-3 flex items-center justify-between hover:border-violet-500 dark:hover:border-violet-600/60 transition-colors"
                  >
                    <div>
                      <p className="text-sm text-violet-900 dark:text-violet-100">{item.label}</p>
                      <p className="text-xs text-violet-700/80 dark:text-violet-300/65 mt-0.5">{item.desc}</p>
                    </div>
                    <span
                      className={`w-12 h-6 rounded-full p-1 transition-colors ${
                        enabled ? 'bg-violet-500' : 'bg-violet-900/60'
                      }`}
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                          enabled ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-300">
              <CheckCircle2 size={14} />
              Settings saved locally
            </div>
          </motion.div>
        </section>
      </motion.div>
    </main>
  );
};

export default Dashboard;
