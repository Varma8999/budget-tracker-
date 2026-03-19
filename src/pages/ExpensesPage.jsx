import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

function fmt(n) { return `₹${Number(n).toLocaleString('en-IN')}`; }

export default function ExpensesPage() {
  const { expenses, addExpense, totalExpense, loading, errors } = useData();
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !category || !date) return;
    await addExpense({ amount, category, date });
    setAmount(''); setCategory(''); setDate('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Expenses</h1>
        <p className="text-slate-500 text-sm mt-1">Track all your spending</p>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-lg shadow-red-500/20 relative overflow-hidden group border border-white/10">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-500 pointer-events-none" />
        <div className="flex items-center gap-4 relative z-10">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
            <svg className="w-8 h-8 text-red-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </div>
          <div>
            <p className="text-red-100 font-medium text-sm tracking-wide">TOTAL EXPENSES</p>
            <p className="text-4xl font-bold mt-0.5 tracking-tight">{fmt(totalExpense)}</p>
            <p className="text-red-100 text-xs mt-1.5 opacity-90">{expenses.length} Total Entries</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Add Expense">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Amount (₹)" type="number" step="0.01" required placeholder="e.g. 2000"
              value={amount} onChange={e => setAmount(e.target.value)} />
            <Input label="Category" type="text" required placeholder="e.g. Groceries"
              value={category} onChange={e => setCategory(e.target.value)} />
            <Input label="Date" type="date" required
              value={date} onChange={e => setDate(e.target.value)} />
            {errors.addExpense && <p className="text-sm text-red-500">{errors.addExpense}</p>}
            <Button type="submit" variant="danger" className="w-full shadow-red-500/30" disabled={loading.addExpense}>
              {loading.addExpense ? 'Adding...' : 'Add Expense'}
            </Button>
          </form>
        </Card>

        <div className="lg:col-span-2">
          <Card title={`All Expenses (${expenses.length})`}>
            {expenses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <svg className="w-12 h-12 text-slate-200 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 12H4" />
                </svg>
                <p className="text-slate-500 font-medium">No expense records yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100/80 bg-slate-50/50">
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Category</th>
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Date</th>
                      <th className="text-right py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/60">
                    {expenses.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="py-4 px-6 font-semibold text-slate-800">{item.category}</td>
                        <td className="py-4 px-6 text-slate-500 font-medium">{new Date(item.date).toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'})}</td>
                        <td className="py-4 px-6 text-right font-bold text-red-500 tracking-tight">-{fmt(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
