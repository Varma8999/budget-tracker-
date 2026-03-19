import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

function fmt(n) { return `₹${Number(n).toLocaleString('en-IN')}`; }

export default function LoansPage() {
  const { loans, addLoan, totalGiven, totalBorrowed, loading, errors } = useData();
  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Given');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!person || !amount) return;
    await addLoan({ person, amount, type });
    setPerson(''); setAmount(''); setType('Given');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Loans</h1>
        <p className="text-slate-500 text-sm mt-1">Manage money you've given or borrowed</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-purple-500/20 relative overflow-hidden group border border-white/10 md:col-span-1">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:bg-white/20 transition-all duration-500 pointer-events-none" />
          <div className="relative z-10 flex gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md h-min">
              <svg className="w-6 h-6 text-purple-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
            </div>
            <div>
              <p className="text-purple-100 text-xs font-semibold tracking-wide">TOTAL LOANS</p>
              <p className="text-3xl font-bold mt-1 tracking-tight">{fmt(totalGiven + totalBorrowed)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-500/20 relative overflow-hidden group border border-white/10">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:bg-white/20 transition-all duration-500 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-emerald-100 text-xs font-semibold tracking-wide">TOTAL GIVEN</p>
            <p className="text-3xl font-bold mt-1 tracking-tight">{fmt(totalGiven)}</p>
            <p className="text-emerald-100 text-xs mt-1.5 opacity-90">Money owed to you</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-lg shadow-red-500/20 relative overflow-hidden group border border-white/10">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:bg-white/20 transition-all duration-500 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-red-100 text-xs font-semibold tracking-wide">TOTAL BORROWED</p>
            <p className="text-3xl font-bold mt-1 tracking-tight">{fmt(totalBorrowed)}</p>
            <p className="text-red-100 text-xs mt-1.5 opacity-90">Money you need to pay</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Add Loan">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Person Name" type="text" required placeholder="e.g. John Doe"
              value={person} onChange={e => setPerson(e.target.value)} />
            <Input label="Amount (₹)" type="number" step="0.01" required placeholder="e.g. 5000"
              value={amount} onChange={e => setAmount(e.target.value)} />
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-700">Type</label>
              <div className="flex gap-4 p-1 bg-slate-100/80 rounded-xl border border-slate-200/50">
                <button type="button" onClick={() => setType('Given')} className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${type === 'Given' ? 'bg-white text-emerald-600 shadow-sm ring-1 ring-slate-900/5' : 'text-slate-500 hover:text-slate-700'}`}>Given</button>
                <button type="button" onClick={() => setType('Borrowed')} className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${type === 'Borrowed' ? 'bg-white text-red-600 shadow-sm ring-1 ring-slate-900/5' : 'text-slate-500 hover:text-slate-700'}`}>Borrowed</button>
              </div>
            </div>
            {errors.addLoan && <p className="text-sm text-red-500">{errors.addLoan}</p>}
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 shadow-purple-600/30 text-white" disabled={loading.addLoan}>
              {loading.addLoan ? 'Adding...' : 'Add Loan'}
            </Button>
          </form>
        </Card>

        <div className="lg:col-span-2">
          <Card title={`All Loans (${loans.length})`}>
            {loans.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <svg className="w-12 h-12 text-slate-200 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
                <p className="text-slate-500 font-medium">No loan records yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100/80 bg-slate-50/50">
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Person</th>
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Type</th>
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Date</th>
                      <th className="text-right py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/60">
                    {loans.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-4 px-6 font-semibold text-slate-800">{item.person}</td>
                        <td className="py-4 px-6">
                          <span className={`text-[10px] uppercase tracking-wide font-bold px-2 py-1 rounded-md ${
                            item.type === 'Given' ? 'bg-emerald-100/60 text-emerald-700' : 'bg-red-100/60 text-red-700'
                          }`}>{item.type}</span>
                        </td>
                        <td className="py-4 px-6 text-slate-500 font-medium">{new Date(item.date).toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'})}</td>
                        <td className={`py-4 px-6 text-right font-bold tracking-tight ${item.type === 'Given' ? 'text-emerald-600' : 'text-red-500'}`}>
                          {item.type === 'Given' ? '+' : '-'}{fmt(item.amount)}
                        </td>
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
