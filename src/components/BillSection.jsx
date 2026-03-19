import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { ListItem } from './ui/ListItem';

export function BillSection({ bills, onAdd, onToggleStatus }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !amount || !dueDate) return;
    setTimeout(() => {
      onAdd({
        id: Date.now().toString(),
        name,
        amount: parseFloat(amount),
        dueDate,
        status: 'Unpaid'
      });
      setName('');
      setAmount('');
      setDueDate('');
    }, 100);
  };

  const isOverdue = (dateString, status) => {
    if (status === 'Paid') return false;
    const due = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  return (
    <Card title="Bills & Subscriptions">
      <form onSubmit={handleSubmit} className="mb-6 space-y-4">
        <Input label="Bill Name" type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Internet Bill" />
        <Input label="Amount (₹)" type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required placeholder="e.g. 1500" />
        <Input label="Due Date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
        <Button type="submit" variant="primary" className="w-full">Add Bill</Button>
      </form>

      <div className="space-y-1 mt-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Upcoming & Overdue Bills</h3>
        <div className="max-h-60 overflow-y-auto pr-2">
          {bills.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">No bills recorded</p>
          ) : (
            bills.map(item => {
              const overdue = isOverdue(item.dueDate, item.status);
              let statusLabel = item.status;
              let statusColorClass = 'bg-slate-100 text-slate-600';

              if (item.status === 'Paid') {
                statusColorClass = 'bg-emerald-100 text-emerald-700';
              } else if (overdue) {
                statusLabel = 'Overdue';
                statusColorClass = 'bg-red-100 text-red-700';
              } else {
                statusColorClass = 'bg-amber-100 text-amber-700';
              }

              return (
                <div key={item.id} className="flex flex-col border-b border-slate-100 last:border-0 py-3">
                  <ListItem
                    className="border-none py-0"
                    title={item.name}
                    subtitle={`Due: ${new Date(item.dueDate).toLocaleDateString()}`}
                    status={{ label: statusLabel, colorClass: statusColorClass }}
                    amount={`₹${item.amount.toLocaleString('en-IN')}`}
                    amountColor={overdue ? 'text-red-600' : 'text-slate-900'}
                  />
                  {item.status === 'Unpaid' && (
                    <div className="mt-2 flex justify-end">
                      <button
                        onClick={() => onToggleStatus(item.id)}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        Mark as Paid
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </Card>
  );
}
