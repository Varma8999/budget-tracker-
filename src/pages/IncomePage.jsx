import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

function fmt(n) { return `₹${Number(n).toLocaleString('en-IN')}`; }

export default function IncomePage() {
  const { incomes, addIncome, totalIncome, loading, errors } = useData();
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !source || !date) return;
    await addIncome({ amount, source, date });
    setAmount(''); setSource(''); setDate('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Income</h1>
        <p className="text-slate-500 text-sm mt-1">Track all your income sources</p>
      </div>

      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-500/20 relative overflow-hidden group border border-white/10">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-500 pointer-events-none" />
        <div className="flex items-center gap-4 relative z-10">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
            <svg className="w-8 h-8 text-emerald-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <div>
            <p className="text-emerald-100 font-medium text-sm tracking-wide">TOTAL INCOME</p>
            <p className="text-4xl font-bold mt-0.5 tracking-tight">{fmt(totalIncome)}</p>
            <p className="text-emerald-100 text-xs mt-1.5 opacity-90">{incomes.length} Total Entries</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Add Income">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Amount (₹)" type="number" step="0.01" required placeholder="e.g. 50000"
              value={amount} onChange={e => setAmount(e.target.value)} />
            <Input label="Source" type="text" required placeholder="e.g. Salary"
              value={source} onChange={e => setSource(e.target.value)} />
            <Input label="Date" type="date" required
              value={date} onChange={e => setDate(e.target.value)} />
            {errors.addIncome && <p className="text-sm text-red-500">{errors.addIncome}</p>}
            <Button type="submit" variant="success" className="w-full shadow-emerald-500/30" disabled={loading.addIncome}>
              {loading.addIncome ? 'Adding...' : 'Add Income'}
            </Button>
          </form>
        </Card>

        <div className="lg:col-span-2">
          <Card title={`All Incomes (${incomes.length})`}>
            {incomes.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <svg className="w-12 h-12 text-slate-200 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <p className="text-slate-500 font-medium">No income records yet</p>
                <p className="text-xs text-slate-400 mt-1">Add your first income using the form.</p>
              </div>
            ) : (
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100/80 bg-slate-50/50">
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Source</th>
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Date</th>
                      <th className="text-right py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/60">
                    {incomes.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="py-4 px-6 font-semibold text-slate-800">{item.source}</td>
                        <td className="py-4 px-6 text-slate-500 font-medium">{new Date(item.date).toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'})}</td>
                        <td className="py-4 px-6 text-right font-bold text-emerald-600 tracking-tight">+{fmt(item.amount)}</td>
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
