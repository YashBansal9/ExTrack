import { Transaction } from '../types';

const STORAGE_KEY = 'extrack_data_v1';

const SEED_DATA: Transaction[] = [
  {
    id: '1',
    amount: 85000,
    type: 'income',
    category: 'Salary',
    date: new Date().toISOString(),
    description: 'Monthly Salary'
  },
  {
    id: '2',
    amount: 22000,
    type: 'expense',
    category: 'Rent',
    date: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    description: 'Apartment Rent'
  },
  {
    id: '3',
    amount: 4500,
    type: 'expense',
    category: 'Groceries',
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
    description: 'BigBasket Order'
  },
  {
    id: '4',
    amount: 850,
    type: 'expense',
    category: 'Transport',
    date: new Date(Date.now() - 86400000 * 6).toISOString(),
    description: 'Uber/Ola Rides'
  },
  {
    id: '5',
    amount: 15000,
    type: 'income',
    category: 'Freelance',
    date: new Date(Date.now() - 86400000 * 10).toISOString(),
    description: 'Web Design Project'
  },
  {
    id: '6',
    amount: 2500,
    type: 'expense',
    category: 'Entertainment',
    date: new Date(Date.now() - 86400000 * 1).toISOString(),
    description: 'Weekend Movie & Dinner'
  }
];

export const getTransactions = (): Transaction[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
    return SEED_DATA;
  }
  return JSON.parse(data);
};

export const saveTransaction = (transaction: Transaction): Transaction[] => {
  const transactions = getTransactions();
  const existingIndex = transactions.findIndex((t) => t.id === transaction.id);
  
  let newTransactions;
  if (existingIndex >= 0) {
    newTransactions = [...transactions];
    newTransactions[existingIndex] = transaction;
  } else {
    newTransactions = [transaction, ...transactions];
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newTransactions));
  return newTransactions;
};

export const deleteTransaction = (id: string): Transaction[] => {
  const transactions = getTransactions();
  const newTransactions = transactions.filter((t) => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newTransactions));
  return newTransactions;
};

export const calculateSummary = (transactions: Transaction[]) => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    totalIncome,
    totalExpenses,
    totalBalance: totalIncome - totalExpenses
  };
};