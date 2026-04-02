import React from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
  small?: boolean;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'No transactions found',
  small = false,
}) => {
  if (small) {
    return (
      <div className="flex flex-col items-center justify-center h-40 text-gray-400 dark:text-violet-300/60">
        <SearchX size={28} strokeWidth={1.5} className="mb-2" />
        <p className="text-sm">{message}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400 dark:text-violet-300/60">
      <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-violet-950/35 flex items-center justify-center mb-4">
        <SearchX size={28} strokeWidth={1.5} />
      </div>
      <p className="text-base font-medium text-gray-500 dark:text-violet-200/80">{message}</p>
      <p className="text-sm mt-1 text-gray-400 dark:text-violet-300/60">Try adjusting your search or filters</p>
    </div>
  );
};

export default EmptyState;
