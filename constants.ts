
import { Category, User } from './types';

export const USERS: User[] = [
  { id: '1', name: 'Ana', avatar: 'https://picsum.photos/seed/ana/200' },
  { id: '2', name: 'Carlos', avatar: 'https://picsum.photos/seed/carlos/200' },
];

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Mercado', icon: 'shopping_cart', color: 'primary' },
  { id: '2', name: 'Lazer', icon: 'restaurant', color: 'orange-400' },
  { id: '3', name: 'Casa', icon: 'home', color: 'blue-500' },
  { id: '4', name: 'Transp.', icon: 'directions_car', color: 'purple-500' },
  { id: '5', name: 'Saúde', icon: 'medical_services', color: 'emerald-400' },
  { id: '6', name: 'Educação', icon: 'school', color: 'indigo-400' },
];

export const INITIAL_TRANSACTIONS = [
  { id: 't1', amount: 24.90, type: 'Despesa', payerId: '2', categoryId: '4', description: 'Uber para o centro', date: '2023-10-24' },
  { id: 't2', amount: 189.00, type: 'Despesa', payerId: '1', categoryId: '1', description: 'Compras na Zara', date: '2023-10-23' },
];
