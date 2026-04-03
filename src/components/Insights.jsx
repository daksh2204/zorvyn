import React, { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { Lightbulb, AlertCircle, ArrowUpRight } from 'lucide-react';

const Insights = () => {
  const { transactions } = useFinanceStore();

  const insights = useMemo(() => {
    if (!transactions || transactions.length === 0) return null;

    let totalIncome = 0;
    let totalExpense = 0;
    const expenseCategories = {};
    let largestTransaction = null;

    transactions.forEach(t => {
      if (t.type === 'Income') {
        totalIncome += t.amount;
      } else {
        totalExpense += t.amount;
        expenseCategories[t.category] = (expenseCategories[t.category] || 0) + t.amount;
      }

      if (!largestTransaction || t.amount > largestTransaction.amount) {
        largestTransaction = t;
      }
    });

    // Highest spending category
    let highestCategory = { name: 'None', amount: 0 };
    Object.entries(expenseCategories).forEach(([name, amount]) => {
      if (amount > highestCategory.amount) {
        highestCategory = { name, amount };
      }
    });

    // Ratios
    const savingsRatio = totalIncome > 0 
      ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) 
      : 0;

    return {
      highestCategory,
      savingsRatio,
      totalIncome,
      totalExpense,
      largestTransaction
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="glass-panel p-6 mb-8 text-center text-slate-500">
        Add some transactions to see AI-powered financial insights.
      </div>
    );
  }

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        <Lightbulb className="text-amber-500" />
        Financial Insights
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-white rounded-xl p-5 border-l-4 border-l-red-500 shadow-sm flex flex-col justify-between">
          <div className="flex items-start gap-3 mb-2">
            <AlertCircle className="text-red-500 mt-0.5" size={20} />
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Top Expense Category</h4>
              <p className="text-slate-500 text-xs mt-1">Where your money goes the most</p>
            </div>
          </div>
          <div className="mt-2 text-right">
            <p className="text-xl font-bold text-slate-800">
              {insights.highestCategory.name}
            </p>
            <p className="text-sm font-medium text-red-600">
              {formatCurrency(insights.highestCategory.amount)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border-l-4 border-l-emerald-500 shadow-sm flex flex-col justify-between">
          <div className="flex items-start gap-3 mb-2">
            <ArrowUpRight className="text-emerald-500 mt-0.5" size={20} />
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Savings Rate</h4>
              <p className="text-slate-500 text-xs mt-1">Income retained after expenses</p>
            </div>
          </div>
          <div className="mt-2 text-right">
            <p className={`text-xl font-bold ${Number(insights.savingsRatio) > 20 ? 'text-emerald-600' : 'text-amber-500'}`}>
              {insights.savingsRatio}%
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border-l-4 border-l-blue-500 shadow-sm flex flex-col justify-between">
          <div className="flex items-start gap-3 mb-2">
            <Lightbulb className="text-blue-500 mt-0.5" size={20} />
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Largest Transaction</h4>
            </div>
          </div>
          <div className="mt-2 text-right">
            <p className="text-base font-bold text-slate-800 truncate" title={insights.largestTransaction.description}>
              {insights.largestTransaction.description}
            </p>
            <p className={`text-sm font-medium ${insights.largestTransaction.type === 'Income' ? 'text-emerald-600' : 'text-red-600'}`}>
              {insights.largestTransaction.type === 'Income' ? '+' : '-'}{formatCurrency(insights.largestTransaction.amount)}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Insights;
