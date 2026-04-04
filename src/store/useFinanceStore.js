import { create } from 'zustand';

const initialTransactions = [
  { id: 't1', date: '2026-03-01', description: 'TechCorp Salary', amount: 8500.00, category: 'Salary', type: 'income' },
  { id: 't2', date: '2026-03-02', description: 'Apartment Rent', amount: -2100.00, category: 'Rent', type: 'expense' },
  { id: 't3', date: '2026-03-05', description: 'Whole Foods Market', amount: -145.20, category: 'Groceries', type: 'expense' },
  { id: 't4', date: '2026-03-06', description: 'Electric Bill', amount: -85.50, category: 'Utilities', type: 'expense' },
  { id: 't5', date: '2026-03-08', description: 'Netflix Subscription', amount: -15.99, category: 'Entertainment', type: 'expense' },
  { id: 't6', date: '2026-03-10', description: 'Freelance Design', amount: 1200.00, category: 'Freelance', type: 'income' },
  { id: 't7', date: '2026-03-12', description: 'Uber Rides', amount: -42.30, category: 'Transport', type: 'expense' },
  { id: 't8', date: '2026-03-15', description: 'AMC Theatres', amount: -35.00, category: 'Entertainment', type: 'expense' },
  { id: 't9', date: '2026-03-18', description: 'Gas Station', amount: -45.00, category: 'Transport', type: 'expense' },
  { id: 't10', date: '2026-03-20', description: 'Trader Joe\'s', amount: -89.40, category: 'Groceries', type: 'expense' },
  { id: 't11', date: '2026-03-22', description: 'Internet Bill', amount: -70.00, category: 'Utilities', type: 'expense' },
  { id: 't12', date: '2026-03-25', description: 'Stock Dividend', amount: 350.00, category: 'Investment', type: 'income' },
  { id: 't13', date: '2026-03-28', description: 'Gym Membership', amount: -50.00, category: 'Health', type: 'expense' },
  { id: 't14', date: '2026-03-30', description: 'Restaurant Dinner', amount: -110.00, category: 'Dining', type: 'expense' },
  { id: 't15', date: '2026-04-01', description: 'Coffee Shop', amount: -12.50, category: 'Dining', type: 'expense' },
];

export const useFinanceStore = create((set, get) => ({
  role: 'admin', // default role
  theme: 'light', // default theme
  transactions: initialTransactions,

  addTransaction: (transaction) => {
    const { role } = get();
    if (role === 'admin') {
      set((state) => ({
        transactions: [
          {
            ...transaction,
            id: `t-${Date.now()}`,
          },
          ...state.transactions,
        ],
      }));
    } else {
      console.warn("Unauthorized: Only admins can add transactions.");
    }
  },

  editTransaction: (updatedTransaction) => {
    const { role } = get();
    if (role === 'admin') {
      set((state) => ({
        transactions: state.transactions.map((t) => 
          t.id === updatedTransaction.id ? updatedTransaction : t
        ),
      }));
    } else {
      console.warn("Unauthorized: Only admins can edit transactions.");
    }
  },

  setRole: (role) => set({ role }),

  setTheme: (theme) => {
    set({ theme });
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  toggleTheme: () => {
    const { theme, setTheme } = get();
    setTheme(theme === 'light' ? 'dark' : 'light');
  },
}));
