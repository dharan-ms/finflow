import React from 'react';
import { ShieldCheck, Eye } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { Role } from '../types/transaction';

const RoleSwitcher: React.FC = () => {
  const { role, setRole } = useDashboard();

  return (
    <div className="flex items-center gap-1 rounded-xl bg-gray-100 dark:bg-violet-950/45 p-1 border border-transparent dark:border-violet-800/50">
      {(['viewer', 'admin'] as Role[]).map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            role === r
              ? 'bg-white dark:bg-violet-900/70 shadow-sm text-brand-600 dark:text-violet-100'
              : 'text-gray-500 dark:text-violet-200/70 hover:text-gray-700 dark:hover:text-violet-100'
          }`}
        >
          {r === 'admin' ? <ShieldCheck size={14} /> : <Eye size={14} />}
          {r.charAt(0).toUpperCase() + r.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default RoleSwitcher;
