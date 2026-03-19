import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

function fmt(n) { return `₹${Number(n).toLocaleString('en-IN')}`; }

function isOverdue(dateStr, status) {
  if (status === 'Paid') return false;
  const due = new Date(dateStr); due.setHours(0, 0, 0, 0);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return due < today;
}

export default function BillsPage() {
  const { bills, addBill, toggleBillStatus, loading, errors } = useData();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !amount || !dueDate) return;
    await addBill({ name, amount, dueDate });
    setName(''); setAmount(''); setDueDate('');
  };

  const paid = bills.filter(b => b.status === 'Paid').length;
  const unpaid = bills.filter(b => b.status === 'Unpaid').length;
  const overdueBills = bills.filter(b => isOverdue(b.dueDate, b.status)).length;
  const totalBillAmount = bills.reduce((s, b) => s + b.amount, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Bills & Subscriptions</h1>
        <p className="text-slate-500 text-sm mt-1">Stay on top of your bills and due dates</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-5 text-white shadow-lg shadow-orange-500/20 relative overflow-hidden group border border-white/10">
          <p className="text-orange-100 text-xs font-semibold tracking-wide">TOTAL BILLS</p>
          <p className="text-2xl font-bold mt-1 tracking-tight">{fmt(totalBillAmount)}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-5 text-white shadow-lg shadow-emerald-500/20 relative overflow-hidden group border border-white/10">
          <p className="text-emerald-100 text-xs font-semibold tracking-wide">PAID</p>
          <p className="text-2xl font-bold mt-1 tracking-tight">{paid}</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-5 text-white shadow-lg shadow-amber-500/20 relative overflow-hidden group border border-white/10">
          <p className="text-amber-100 text-xs font-semibold tracking-wide">UNPAID</p>
          <p className="text-2xl font-bold mt-1 tracking-tight">{unpaid}</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-5 text-white shadow-lg shadow-red-500/20 relative overflow-hidden group border border-white/10">
          <p className="text-red-100 text-xs font-semibold tracking-wide">OVERDUE</p>
          <p className="text-2xl font-bold mt-1 tracking-tight">{overdueBills}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Add Bill">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Bill Name" type="text" required placeholder="e.g. Internet Bill"
              value={name} onChange={e => setName(e.target.value)} />
            <Input label="Amount (₹)" type="number" step="0.01" required placeholder="e.g. 1500"
              value={amount} onChange={e => setAmount(e.target.value)} />
            <Input label="Due Date" type="date" required
              value={dueDate} onChange={e => setDueDate(e.target.value)} />
            {errors.addBill && <p className="text-sm text-red-500">{errors.addBill}</p>}
            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 shadow-orange-500/30 text-white" disabled={loading.addBill}>
              {loading.addBill ? 'Adding...' : 'Add Bill'}
            </Button>
          </form>
        </Card>

        <div className="lg:col-span-2">
          <Card title={`All Bills (${bills.length})`}>
            {bills.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <svg className="w-12 h-12 text-slate-200 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                <p className="text-slate-500 font-medium">No bills recorded yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100/80 bg-slate-50/50">
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Bill</th>
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Due Date</th>
                      <th className="text-left py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Status</th>
                      <th className="text-right py-3 px-6 text-xs font-bold text-slate-500 tracking-wider">Amount</th>
                      <th className="py-3 px-6"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/60">
                    {bills.map(item => {
                      const overdue = isOverdue(item.dueDate, item.status);
                      return (
                        <tr key={item.id} className={`hover:bg-slate-50/80 transition-colors group ${overdue && item.status !== 'Paid' ? 'bg-red-50/30 hover:bg-red-50/50' : ''}`}>
                          <td className={`py-4 px-6 font-semibold ${overdue && item.status !== 'Paid' ? 'text-red-700' : 'text-slate-800'}`}>{item.name}</td>
                          <td className="py-4 px-6 text-slate-500 font-medium">{new Date(item.dueDate).toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'})}</td>
                          <td className="py-4 px-6">
                            <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md tracking-wide ${
                              item.status === 'Paid' ? 'bg-emerald-100/60 text-emerald-700' :
                              overdue ? 'bg-red-100/60 text-red-700 shadow-sm shadow-red-500/10' : 'bg-amber-100/60 text-amber-700'
                            }`}>
                              {overdue && item.status !== 'Paid' ? 'Overdue' : item.status}
                            </span>
                          </td>
                          <td className={`py-4 px-6 text-right font-bold tracking-tight ${overdue && item.status !== 'Paid' ? 'text-red-600' : 'text-slate-700'}`}>
                            {fmt(item.amount)}
                          </td>
                          <td className="py-4 px-6 text-right">
                            {item.status === 'Unpaid' && (
                              <button
                                onClick={() => toggleBillStatus(item.id)}
                                className="text-xs text-blue-600 hover:text-blue-700 hover:underline font-semibold bg-blue-50/50 hover:bg-blue-100/50 px-3 py-1.5 rounded-md transition-colors"
                              >
                                Mark Paid
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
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
