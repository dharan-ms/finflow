import React, { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from 'recharts';
import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';
import { formatCurrency, getCategoryBreakdown, getMonthlyData } from '../utils/calculations';

const COLORS = ['#7c3aed', '#10b981', '#f59e0b', '#06b6d4', '#ef4444', '#f472b6', '#8b5cf6'];
const CATEGORY_ORDER = ['Investment', 'Shopping', 'Bills', 'Travel', 'Healthcare', 'Entertainment', 'Food'];

const Card: React.FC<{ title: string; children: React.ReactNode; delay?: number }> = ({ title, children, delay = 0 }) => (
  <motion.article
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.35, delay }}
    className="rounded-3xl border border-violet-300/70 dark:border-violet-800/55 bg-white/85 dark:bg-violet-950/20 backdrop-blur-xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(13,5,28,0.12)] dark:shadow-[0_10px_30px_rgba(13,5,28,0.55)]"
  >
    <h3 className="text-sm font-semibold text-violet-900 dark:text-violet-100 mb-4">{title}</h3>
    {children}
  </motion.article>
);

const TooltipBox = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-violet-300/70 dark:border-violet-700/60 bg-white/95 dark:bg-black/90 px-3 py-2 text-xs shadow-xl">
      {label && <p className="text-violet-700 dark:text-violet-200/80 mb-1">{label}</p>}
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color }} className="flex items-center justify-between gap-4">
          <span>{entry.name}</span>
          <span className="font-semibold">{formatCurrency(Number(entry.value || 0))}</span>
        </p>
      ))}
    </div>
  );
};

const AnalyticsSection: React.FC = () => {
  const { transactions } = useDashboard();
  const [activeSlice, setActiveSlice] = useState<number | null>(null);

  const monthly = useMemo(() => getMonthlyData(transactions), [transactions]);
  const category = useMemo(() => {
    const raw = getCategoryBreakdown(transactions);
    const withOrder = CATEGORY_ORDER.map((name) => raw.find((item) => item.name === name) || { name, value: 0 });
    const total = withOrder.reduce((sum, item) => sum + item.value, 0) || 1;
    return withOrder.map((item) => ({ ...item, percent: (item.value / total) * 100 }));
  }, [transactions]);

  return (
    <section id="charts" className="space-y-4">
      <h2 className="text-xl font-semibold text-violet-900 dark:text-white">Analytics</h2>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card title="Monthly Balance Trend">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.2)" />
              <XAxis dataKey="month" tick={{ fill: '#7c3aed', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#7c3aed', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
              />
              <Tooltip content={<TooltipBox />} />
              <Line type="monotone" dataKey="income" name="Income" stroke="#22c55e" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="balance" name="Balance" stroke="#a855f7" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Spending by Category" delay={0.07}>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-3">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={category}
                  dataKey="value"
                  innerRadius={66}
                  outerRadius={94}
                  paddingAngle={3}
                  onMouseEnter={(_, index) => setActiveSlice(index)}
                  onMouseLeave={() => setActiveSlice(null)}
                >
                  {category.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={COLORS[index % COLORS.length]}
                      fillOpacity={activeSlice === null || activeSlice === index ? 1 : 0.5}
                      style={{ transition: 'all 180ms ease' }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<TooltipBox />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {category.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 text-violet-900 dark:text-violet-100/90">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    {item.name}
                  </span>
                  <span className="text-violet-700/80 dark:text-violet-300/80">{item.percent.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
          <Legend wrapperStyle={{ display: 'none' }} />
        </Card>
      </div>
    </section>
  );
};

export default AnalyticsSection;
