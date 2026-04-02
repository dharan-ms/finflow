import React from 'react';
import { motion } from 'framer-motion';
import { QUICK_ACTIONS } from '../data/dashboardMock';

const QuickActions: React.FC = () => {
  return (
    <section>
      <h2 className="text-xl font-semibold text-violet-900 dark:text-white mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {QUICK_ACTIONS.map(({ label, icon: Icon }, index) => (
          <motion.button
            key={label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -3 }}
            className="group relative overflow-hidden rounded-2xl px-5 py-4 text-left border border-violet-400/75 dark:border-violet-700/60 bg-gradient-to-r from-violet-500/55 to-fuchsia-500/45 dark:from-violet-700/55 dark:to-fuchsia-700/45 hover:shadow-[0_0_22px_rgba(168,85,247,0.45)] transition-all"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-violet-400/10 to-fuchsia-300/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative flex items-center gap-3 text-white font-medium">
              <Icon size={18} />
              {label}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;
