import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { ListItem } from './ui/ListItem';

export function LoanSection({ loans, onAdd }) {
  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Given');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!person || !amount || !type) return;
    setTimeout(() => {
      onAdd({
        id: Date.now().toString(),
        person,
        amount: parseFloat(amount),
        type,
        date: new Date().toISOString()
      });
      setPerson('');
      setAmount('');
      setType('Given');
    }, 100);
  };

  const totalGiven = loans.filter(l => l.type === 'Given').reduce((sum, l) => sum + l.amount, 0);
  const totalBorrowed = loans.filter(l => l.type === 'Borrowed').reduce((sum, l) => sum + l.amount, 0);

  return (
    <Card title="Loans">
      <div className="flex justify-between mb-4 px-2 text-sm">
        <div className="text-emerald-700 font-medium">Total Given: ₹{totalGiven.toLocaleString('en-IN')}</div>
        <div className="text-red-700 font-medium">Total Borrowed: ₹{totalBorrowed.toLocaleString('en-IN')}</div>
      </div>

      <form onSubmit={handleSubmit} className="mb-6 space-y-4">
        <Input label="Person Name" type="text" value={person} onChange={(e) => setPerson(e.target.value)} required placeholder="e.g. John Doe" />
        <Input label="Amount (₹)" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required placeholder="e.g. 5000" />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Type</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input type="radio" value="Given" checked={type === 'Given'} onChange={() => setType('Given')} className="accent-blue-600" />
              Given
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input type="radio" value="Borrowed" checked={type === 'Borrowed'} onChange={() => setType('Borrowed')} className="accent-blue-600" />
              Borrowed
            </label>
          </div>
        </div>
        <Button type="submit" variant="primary" className="w-full">Add Loan</Button>
      </form>

      <div className="space-y-1 mt-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Recent Loans</h3>
        <div className="max-h-60 overflow-y-auto pr-2">
          {loans.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">No loans recorded</p>
          ) : (
            loans.map(item => (
              <ListItem
                key={item.id}
                title={item.person}
                subtitle={`${item.type}`}
                amount={`${item.type === 'Given' ? '+' : '-'}₹${item.amount.toLocaleString('en-IN')}`}
                amountColor={item.type === 'Given' ? 'text-emerald-600' : 'text-red-600'}
              />
            ))
          )}
        </div>
      </div>
    </Card>
  );
}
