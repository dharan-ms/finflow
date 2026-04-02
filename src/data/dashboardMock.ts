import {
  LayoutDashboard,
  BarChart3,
  Lightbulb,
  ArrowLeftRight,
  WalletCards,
  Target,
  Settings,
  PlusCircle,
  Send,
  Download,
  ShoppingBag,
  Landmark,
  Film,
  Zap,
  Repeat,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'charts', label: 'Charts', icon: BarChart3 },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'budget', label: 'Budget', icon: WalletCards },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const;

export const QUICK_ACTIONS = [
  { label: 'Add Transaction', icon: PlusCircle },
  { label: 'Transfer Money', icon: Send },
  { label: 'Download Report', icon: Download },
] as const;

export interface RecentTransactionItem {
  id: string;
  title: string;
  amount: number;
  positive: boolean;
  category: string;
  dateLabel: string;
  icon: typeof ShoppingBag;
}

export const RECENT_TRANSACTIONS: RecentTransactionItem[] = [
  { id: 'r1', title: 'Amazon Purchase', amount: 1499, positive: false, category: 'Shopping', dateLabel: 'Today', icon: ShoppingBag },
  { id: 'r2', title: 'Salary Credit', amount: 25000, positive: true, category: 'Income', dateLabel: 'Yesterday', icon: Landmark },
  { id: 'r3', title: 'Netflix Subscription', amount: 649, positive: false, category: 'Entertainment', dateLabel: '2 days ago', icon: Film },
  { id: 'r4', title: 'Electricity Bill', amount: 2340, positive: false, category: 'Bills', dateLabel: '3 days ago', icon: Zap },
  { id: 'r5', title: 'UPI Transfer', amount: 5000, positive: false, category: 'Transfer', dateLabel: '4 days ago', icon: Repeat },
];

export const BUDGET_ITEMS = [
  { id: 'b1', label: 'Food', used: 8000, total: 10000, barClass: 'from-emerald-400 to-green-500' },
  { id: 'b2', label: 'Shopping', used: 12000, total: 15000, barClass: 'from-violet-400 to-fuchsia-500' },
  { id: 'b3', label: 'Entertainment', used: 4500, total: 5000, barClass: 'from-rose-400 to-pink-500' },
] as const;

export const NOTIFICATIONS = [
  'Your electricity bill is due in 3 days',
  'You saved 12% more this month',
  'Shopping budget is nearly reached',
] as const;
