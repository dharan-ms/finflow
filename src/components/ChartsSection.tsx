import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, TooltipProps,
} from 'recharts';
import { useDashboard } from '../context/DashboardContext';
import { getMonthlyData, getCategoryBreakdown, formatCurrency } from '../utils/calculations';
import EmptyState from './EmptyState';

const COLORS = ['#9747ff', '#10b981', '#f59e0b', '#ef4444', '#22d3ee', '#f472b6', '#818cf8', '#a3e635'];

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-black/95 border border-gray-100 dark:border-violet-900/80 rounded-xl p-3 shadow-lg text-sm">
        <p className="font-semibold text-gray-700 dark:text-gray-200 mb-2">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.color }} className="flex gap-2">
            <span className="capitalize">{entry.name}:</span>
            <span className="font-mono font-medium">{formatCurrency(entry.value as number)}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PieTooltip = ({ active, payload }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-black/95 border border-gray-100 dark:border-violet-900/80 rounded-xl p-3 shadow-lg text-sm">
        <p className="font-semibold text-gray-700 dark:text-gray-200">{payload[0].name}</p>
        <p className="font-mono text-brand-600 dark:text-violet-300 mt-1">
          {formatCurrency(payload[0].value as number)}
        </p>
      </div>
    );
  }
  return null;
};

const ChartsSection: React.FC = () => {
  const { transactions } = useDashboard();
  const monthlyData = getMonthlyData(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  const isEmpty = transactions.length === 0;

  return (
    <section id="charts" className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <h2 className="text-lg font-display font-semibold text-gray-800 dark:text-white mb-4">
        Analytics
      </h2>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Line Chart */}
        <div className="bg-white dark:bg-black/70 rounded-2xl border border-gray-100 dark:border-violet-900/70 shadow-card dark:shadow-card-dark p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-violet-100 mb-4">
            Monthly Balance Trend
          </h3>
          {isEmpty ? (
            <EmptyState message="No data to display" small />
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyData} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(167,139,250,0.2)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: '#a78bfa' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#a78bfa' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#10b981' }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#ef4444' }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="#9747ff"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#9747ff' }}
                  activeDot={{ r: 5 }}
                  strokeDasharray="5 3"
                />
              </LineChart>
            </ResponsiveContainer>
          )}
          {!isEmpty && (
            <div className="flex gap-4 mt-3 justify-center text-xs text-gray-500 dark:text-violet-200/80">
              {[
                { color: '#10b981', label: 'Income' },
                { color: '#ef4444', label: 'Expenses' },
                { color: '#9747ff', label: 'Balance' },
              ].map((item) => (
                <span key={item.label} className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-black/70 rounded-2xl border border-gray-100 dark:border-violet-900/70 shadow-card dark:shadow-card-dark p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-violet-100 mb-4">
            Spending by Category
          </h3>
          {isEmpty || categoryData.length === 0 ? (
            <EmptyState message="No expense data" small />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
                <Legend
                  formatter={(value) => (
                    <span className="text-xs text-gray-600 dark:text-violet-200/80">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </section>
  );
};

export default ChartsSection;
