import React from 'react';

export function Summary({ totalIncome, totalExpense }) {
  const netBalance = totalIncome - totalExpense;
  const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-sm overflow-hidden p-6 text-white">
        <p className="text-emerald-50 font-medium mb-1">Total Income</p>
        <p className="text-3xl font-bold">{formatCurrency(totalIncome)}</p>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-sm overflow-hidden p-6 text-white">
        <p className="text-red-50 font-medium mb-1">Total Expenses</p>
        <p className="text-3xl font-bold">{formatCurrency(totalExpense)}</p>
      </div>

      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm overflow-hidden p-6 text-white">
        <p className="text-blue-50 font-medium mb-1">Net Balance</p>
        <p className="text-3xl font-bold">{formatCurrency(netBalance)}</p>
      </div>
    </div>
  );
}
