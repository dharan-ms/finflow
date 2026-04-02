import React, { useEffect, useState } from 'react';
import { LucideIcon } from 'lucide-react';
import { Bell, CalendarDays, Clock3, Moon, ShieldCheck, SlidersHorizontal, Sun, TrendingUp, WalletCards } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDashboard } from '../context/DashboardContext';

interface NavbarProps {
  onLogout: () => void;
  userName: string;
}

const TopPill: React.FC<{
  icon: LucideIcon;
  label: string;
  value: string;
}> = ({ icon: Icon, label, value }) => (
  <motion.div
    whileHover={{ y: -2, scale: 1.01 }}
    className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/85 dark:bg-violet-950/25 border border-violet-300/70 dark:border-violet-700/45 backdrop-blur-md shadow-[0_0_14px_rgba(139,92,246,0.12)] dark:shadow-[0_0_14px_rgba(139,92,246,0.16)]"
  >
    <div className="w-8 h-8 rounded-xl bg-violet-200 dark:bg-violet-900/45 text-violet-700 dark:text-violet-200 flex items-center justify-center">
      <Icon size={15} />
    </div>
    <div className="leading-tight">
      <p className="text-[10px] uppercase tracking-[0.18em] text-violet-600/70 dark:text-violet-300/60">{label}</p>
      <p className="text-xs font-semibold text-violet-900 dark:text-violet-100">{value}</p>
    </div>
  </motion.div>
);

const Navbar: React.FC<NavbarProps> = ({ onLogout, userName }) => {
  const { darkMode, setDarkMode } = useDashboard();
  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-violet-300/65 dark:border-violet-900/45 bg-white/80 dark:bg-black/65 backdrop-blur-xl transition-colors">
      <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="hidden xl:flex items-center gap-3">
          <TopPill icon={CalendarDays} label="Today's Date" value={today} />
          <TopPill icon={TrendingUp} label="Savings Growth" value="+12.4%" />
          <TopPill icon={WalletCards} label="Next Bill Due" value="3 days" />
          <TopPill icon={Clock3} label="Live Timer" value={time} />
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <motion.div whileHover={{ y: -1 }} className="hidden sm:flex items-center gap-3 px-3 py-2 rounded-2xl border border-violet-300/70 dark:border-violet-800/60 bg-white/85 dark:bg-violet-950/25">
            <p className="text-sm font-semibold text-violet-900 dark:text-violet-100">{userName}</p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full border border-violet-400/70 dark:border-violet-700/60 bg-violet-200/75 dark:bg-violet-900/35 text-violet-900 dark:text-violet-100">
              <ShieldCheck size={12} />
              Admin
            </span>
          </motion.div>

          <button className="w-10 h-10 rounded-xl border border-violet-300/70 dark:border-violet-800/60 bg-white/85 dark:bg-violet-950/25 text-violet-700 dark:text-violet-100 hover:bg-violet-200 dark:hover:bg-violet-900/40 transition-colors">
            <Bell size={16} className="mx-auto" />
          </button>
          <button className="w-10 h-10 rounded-xl border border-violet-300/70 dark:border-violet-800/60 bg-white/85 dark:bg-violet-950/25 text-violet-700 dark:text-violet-100 hover:bg-violet-200 dark:hover:bg-violet-900/40 transition-colors">
            <SlidersHorizontal size={16} className="mx-auto" />
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-xl border border-violet-300/70 dark:border-violet-800/60 bg-white/85 dark:bg-violet-950/25 text-violet-700 dark:text-violet-100 hover:bg-violet-200 dark:hover:bg-violet-900/40 transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={16} className="mx-auto" /> : <Moon size={16} className="mx-auto" />}
          </button>
          <button
            onClick={onLogout}
            className="px-3 py-2 rounded-xl bg-rose-950/50 border border-rose-700/60 text-rose-200 text-xs font-semibold hover:bg-rose-900/55 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
