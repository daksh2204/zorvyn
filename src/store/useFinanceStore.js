import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTransactions } from '../data/mockData';

export const useFinanceStore = create(
  persist(
    (set) => ({
      // State
      transactions: initialTransactions,
      role: 'Viewer', // 'Viewer' | 'Admin'
      filters: {
        search: '',
        type: 'All', // 'All' | 'Income' | 'Expense'
        sortBy: 'Date (Newest)' // 'Date (Newest)' | 'Date (Oldest)' | 'Amount (High to Low)' | 'Amount (Low to High)'
      },

      // Actions
      addTransaction: (transaction) => set((state) => ({
        transactions: [{ ...transaction, id: crypto.randomUUID() }, ...state.transactions]
      })),

      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),

      setRole: (role) => set({ role }),

      setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters }
      })),

      resetFilters: () => set((state) => ({
        filters: {
          search: '',
          type: 'All',
          sortBy: 'Date (Newest)'
        }
      }))
    }),
    {
      name: 'finance-dashboard-storage', 
    }
  )
);
