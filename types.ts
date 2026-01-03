
export type TransactionType = 'Despesa' | 'Receita';

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  payerId: string;
  categoryId: string;
  description: string;
  date: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  limit: number;
  spent: number;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline?: string;
  icon: string;
  completed: boolean;
}
