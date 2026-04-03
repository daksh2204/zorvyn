import React, { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { Search, Filter, ArrowUpDown } from 'lucide-react';

const TransactionsTable = () => {
  const { transactions, filters, setFilters } = useFinanceStore();

  const handleSearch = (e) => setFilters({ search: e.target.value });
  const handleTypeChange = (e) => setFilters({ type: e.target.value });
  const handleSortChange = (e) => setFilters({ sortBy: e.target.value });

  const processedTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Search filter (Description or Category or Amount)
    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(t => 
        t.description.toLowerCase().includes(q) || 
        t.category.toLowerCase().includes(q) ||
        t.amount.toString().includes(q)
      );
    }

    // Type filter
    if (filters.type !== 'All') {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    // Sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();

      switch (filters.sortBy) {
        case 'Date (Newest)': return dateB - dateA;
        case 'Date (Oldest)': return dateA - dateB;
        case 'Amount (High to Low)': return b.amount - a.amount;
        case 'Amount (Low to High)': return a.amount - b.amount;
        default: return 0;
      }
    });

    return filtered;
  }, [transactions, filters]);

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  const formatDate = (dateStr) => new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(dateStr));

  return (
    <div className="glass-panel overflow-hidden mb-8">
      {/* Controls */}
      <div className="p-4 sm:p-6 border-b border-slate-100 bg-slate-50 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
        
        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>

          <div className="flex w-full sm:w-auto gap-3">
            <div className="relative flex-1 sm:flex-none">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-4 w-4 text-slate-400" />
              </div>
              <select
                value={filters.type}
                onChange={handleTypeChange}
                className="pl-10 pr-8 py-2 w-full border border-slate-200 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              >
                <option value="All">All Types</option>
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </select>
            </div>

            <div className="relative flex-1 sm:flex-none">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <ArrowUpDown className="h-4 w-4 text-slate-400" />
              </div>
              <select
                value={filters.sortBy}
                onChange={handleSortChange}
                className="pl-10 pr-8 py-2 w-full border border-slate-200 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              >
                <option value="Date (Newest)">Newest</option>
                <option value="Date (Oldest)">Oldest</option>
                <option value="Amount (High to Low)">Highest $</option>
                <option value="Amount (Low to High)">Lowest $</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table Area */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">Description</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {processedTransactions.length > 0 ? (
              processedTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-800">{tx.description}</p>
                    <span className="inline-block sm:hidden text-xs text-slate-500 mt-1">{tx.category}</span>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                    {formatDate(tx.date)}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <span className={`text-sm font-bold ${tx.type === 'Income' ? 'text-emerald-600' : 'text-slate-800'}`}>
                      {tx.type === 'Income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;
