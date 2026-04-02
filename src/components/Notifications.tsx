import React from 'react';
import { BellRing, Dot } from 'lucide-react';
import { motion } from 'framer-motion';
import { NOTIFICATIONS } from '../data/dashboardMock';

const Notifications: React.FC = () => {
  return (
    <motion.section
      id="insights"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="rounded-3xl border border-violet-300/70 dark:border-violet-800/55 bg-white/85 dark:bg-violet-950/20 backdrop-blur-xl p-5 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <BellRing size={18} className="text-violet-700 dark:text-violet-200" />
        <h3 className="text-xl font-semibold text-violet-900 dark:text-white">Notifications</h3>
      </div>
      <div className="space-y-2">
        {NOTIFICATIONS.map((message) => (
          <motion.div
            key={message}
            whileHover={{ x: 2 }}
            className="flex items-center gap-2 rounded-xl border border-violet-300/70 dark:border-violet-900/45 bg-violet-100/60 dark:bg-black/35 px-3 py-2.5 text-sm text-violet-900 dark:text-violet-100/90 hover:border-violet-500 dark:hover:border-violet-700/60"
          >
            <Dot size={20} className="text-fuchsia-400 shrink-0" />
            <span>{message}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Notifications;
