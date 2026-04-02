export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Food'
  | 'Shopping'
  | 'Travel'
  | 'Bills'
  | 'Entertainment'
  | 'Healthcare'
  | 'Investment'
  | 'Other';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO string
  category: Category;
  type: TransactionType;
}

export type Role = 'viewer' | 'admin';

export type SortField = 'date' | 'amount';
export type SortOrder = 'asc' | 'desc';

export interface Filters {
  search: string;
  type: TransactionType | 'all';
  category: Category | 'all';
  sortField: SortField;
  sortOrder: SortOrder;
}
