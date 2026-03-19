import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { ListItem } from './ui/ListItem';

export function IncomeSection({ incomes, onAdd }) {
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !source || !date) return;
    
    // Simulate API call
    setTimeout(() => {
      onAdd({
        id: Date.now().toString(),
        amount: parseFloat(amount),
        source,
        date
      });
      setAmount('');
      setSource('');
      setDate('');
    }, 100); // Small timeout to mock network request completion
  };

  return (
    <Card title="Income">
      <form onSubmit={handleSubmit} className="mb-6 space-y-4">
        <Input 
          label="Amount (₹)" 
          type="number" 
          step="0.01"
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          required 
          placeholder="e.g. 50000"
        />
        <Input 
          label="Source" 
          type="text" 
          value={source} 
          onChange={(e) => setSource(e.target.value)} 
          required 
          placeholder="e.g. Salary"
        />
        <Input 
          label="Date" 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
          required 
        />
        <Button type="submit" className="w-full">Add Income</Button>
      </form>

      <div className="space-y-1 mt-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Recent Incomes</h3>
        <div className="max-h-60 overflow-y-auto pr-2">
          {incomes.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">No income recorded</p>
          ) : (
            incomes.map(item => (
              <ListItem 
                key={item.id} 
                title={item.source} 
                subtitle={new Date(item.date).toLocaleDateString()}
                amount={`+₹${item.amount.toLocaleString('en-IN')}`}
                amountColor="text-emerald-600"
              />
            ))
          )}
        </div>
      </div>
    </Card>
  );
}
