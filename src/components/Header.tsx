import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import RoleSwitcher from './RoleSwitcher';
import LiveClock from './LiveClock';

interface HeaderProps {
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  const { darkMode, setDarkMode } = useDashboard();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-100 dark:border-violet-950">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-gray-100 dark:border-violet-800/60 bg-white">
          <img src="/finflow-logo.png" alt="Finflow logo" className="w-full h-full object-cover" />
        </div>
        <div className="leading-none">
          <p className="font-script text-3xl text-gray-900 dark:text-white">𝓯𝓲𝓷𝓯𝓵𝓸𝔀</p>
          <p className="text-[10px] font-semibold tracking-[0.28em] text-gray-500 dark:text-violet-300/70 uppercase mt-0.5">
            online
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <LiveClock />
        <RoleSwitcher />
        <button
          onClick={onLogout}
          className="px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-200 text-xs font-semibold border border-rose-100 dark:border-rose-800/70 hover:bg-rose-100 dark:hover:bg-rose-900/45 transition-colors"
        >
          Logout
        </button>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-violet-950/50 text-gray-600 dark:text-violet-200 hover:bg-gray-200 dark:hover:bg-violet-900/60 transition-colors border border-transparent dark:border-violet-800/50"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
