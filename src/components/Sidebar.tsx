import React, { useEffect, useMemo, useState } from 'react';
import { LucideIcon } from 'lucide-react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '../data/dashboardMock';

const Sidebar: React.FC = () => {
  const [active, setActive] = useState<string>('overview');

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace('#', '') || 'overview';
      setActive(id);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const compactNav = useMemo(() => NAV_ITEMS.slice(0, 5), []);

  const renderNavLink = (id: string, label: string, Icon: LucideIcon) => {
    const isActive = active === id;
    return (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => setActive(id)}
        className={`relative group flex items-center gap-3 rounded-2xl px-3 py-2.5 border transition-all duration-300 ${
          isActive
            ? 'bg-violet-200/80 dark:bg-violet-900/40 text-violet-900 dark:text-white border-violet-500/70 dark:border-violet-700/70 backdrop-blur-md shadow-[0_0_16px_rgba(168,85,247,0.2)] dark:shadow-[0_0_20px_rgba(168,85,247,0.35)]'
            : 'text-violet-700/85 dark:text-violet-200/75 border-transparent hover:text-violet-900 dark:hover:text-white hover:bg-violet-200/70 dark:hover:bg-violet-900/25 hover:border-violet-500/60 dark:hover:border-violet-700/45'
        }`}
      >
        {isActive && (
          <span className="absolute -left-2 top-2 bottom-2 w-1 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(192,132,252,0.95)]" />
        )}
        <Icon size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        <span className="hidden lg:inline text-sm font-medium">{label}</span>
      </a>
    );
  };

  return (
    <>
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-20 lg:w-64 z-30 flex-col bg-white/80 dark:bg-black/70 backdrop-blur-xl border-r border-violet-300/65 dark:border-violet-900/45 px-3 lg:px-4 py-6 transition-colors">
        <div className="flex items-center gap-2.5 px-2 lg:px-1 mb-6">
          <img src="/finflow-logo.png" alt="Finflow logo" className="w-10 h-10 rounded-xl bg-white object-cover" />
          <div className="hidden lg:block">
            <p className="font-script text-4xl leading-none text-violet-900 dark:text-white">finflow</p>
            <p className="text-[10px] tracking-[0.26em] uppercase text-violet-700/75 dark:text-violet-300/75">ONLINE</p>
          </div>
        </div>

        <p className="px-2 text-[10px] tracking-[0.28em] text-violet-700/65 dark:text-violet-300/45 uppercase font-semibold mb-3 hidden lg:block">
          Navigation
        </p>

        <nav className="space-y-2">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => renderNavLink(id, label, Icon))}
        </nav>

        <motion.a
          href="https://x.com/shan_dharan"
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -2 }}
          className="mt-auto flex items-center justify-between rounded-2xl px-3 py-2.5 text-violet-800 dark:text-violet-200/80 border border-violet-300/70 dark:border-violet-800/55 bg-violet-100/65 dark:bg-violet-950/20 hover:bg-violet-200 dark:hover:bg-violet-900/35 transition-all"
        >
          <span className="hidden lg:inline text-sm">X: @shan_dharan</span>
          <span className="lg:hidden text-xs">@X</span>
          <ExternalLink size={14} />
        </motion.a>
      </aside>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 py-2 bg-white/90 dark:bg-black/90 backdrop-blur-xl border-t border-violet-300/65 dark:border-violet-900/55">
        <div className="grid grid-cols-5 gap-2">
          {compactNav.map(({ id, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setActive(id)}
              className={`flex items-center justify-center rounded-xl py-2 border ${
                active === id
                  ? 'bg-violet-700/30 dark:bg-violet-900/45 border-violet-500/70 dark:border-violet-700/70 text-violet-900 dark:text-white'
                  : 'border-violet-400/45 dark:border-violet-900/30 text-violet-700 dark:text-violet-200/75'
              }`}
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
