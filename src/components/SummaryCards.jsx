import React, { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const SummaryCards = () => {
  const { transactions } = useFinanceStore();

  const { income, expense, balance } = useMemo(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'Income') {
          acc.income += curr.amount;
        } else {
          acc.expense += curr.amount;
        }
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [transactions]);

  const totalBalance = income - expense;

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(val);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Balance Card */}
      <div className="glass-panel p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <DollarSign size={80} className="text-blue-600" />
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-blue-100 p-3 rounded-xl border border-blue-200">
            <DollarSign className="text-blue-600 h-6 w-6" />
          </div>
          <h3 className="text-slate-500 font-medium">Total Balance</h3>
        </div>
        <p className={`text-3xl font-bold ${totalBalance >= 0 ? 'text-slate-800' : 'text-red-500'}`}>
          {formatCurrency(totalBalance)}
        </p>
      </div>

      {/* Income Card */}
      <div className="glass-panel p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <TrendingUp size={80} className="text-emerald-500" />
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-emerald-100 p-3 rounded-xl border border-emerald-200">
            <TrendingUp className="text-emerald-600 h-6 w-6" />
          </div>
          <h3 className="text-slate-500 font-medium">Total Income</h3>
        </div>
        <p className="text-3xl font-bold text-slate-800">
          {formatCurrency(income)}
        </p>
      </div>

      {/* Expense Card */}
      <div className="glass-panel p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <TrendingDown size={80} className="text-red-500" />
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-red-100 p-3 rounded-xl border border-red-200">
            <TrendingDown className="text-red-600 h-6 w-6" />
          </div>
          <h3 className="text-slate-500 font-medium">Total Expenses</h3>
        </div>
        <p className="text-3xl font-bold text-slate-800">
          {formatCurrency(expense)}
        </p>
      </div>
    </div>
  );
};

export default SummaryCards;
