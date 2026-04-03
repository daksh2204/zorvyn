import React, { useState } from 'react';
import Layout from '../components/Layout';
import SummaryCards from '../components/SummaryCards';
import Charts from '../components/Charts';
import Insights from '../components/Insights';
import TransactionsTable from '../components/TransactionsTable';
import TransactionForm from '../components/TransactionForm';
import { useFinanceStore } from '../store/useFinanceStore';
import { Plus } from 'lucide-react';

const Dashboard = () => {
  const { role } = useFinanceStore();
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <Layout>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">Overview</h1>
          <p className="text-slate-500 mt-1">Track and analyze your finances.</p>
        </div>
        
        {role === 'Admin' && (
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-xl shadow-sm shadow-blue-500/20 transition-all flex items-center gap-2 mb-1"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Transaction</span>
          </button>
        )}
      </div>

      <SummaryCards />
      <Insights />
      <Charts />
      <TransactionsTable />
      
      <TransactionForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </Layout>
  );
};

export default Dashboard;
