import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { ListItem } from './ui/ListItem';

export function ExpenseSection({ expenses, onAdd }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category || !date) return;
    
    // Simulate API call
    setTimeout(() => {
      onAdd({
        id: Date.now().toString(),
        amount: parseFloat(amount),
        category,
        date
      });
      setAmount('');
      setCategory('');
      setDate('');
    }, 100);
  };

  return (
    <Card title="Expenses">
      <form onSubmit={handleSubmit} className="mb-6 space-y-4">
        <Input 
          label="Amount (₹)" 
          type="number" 
          step="0.01"
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
          required 
          placeholder="e.g. 2000"
        />
        <Input 
          label="Category" 
          type="text" 
          value={category} 
          onChange={(e) => setCategory(e.target.value)} 
          required 
          placeholder="e.g. Groceries"
        />
        <Input 
          label="Date" 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
          required 
        />
        <Button type="submit" variant="danger" className="w-full">Add Expense</Button>
      </form>

      <div className="space-y-1 mt-4">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Recent Expenses</h3>
        <div className="max-h-60 overflow-y-auto pr-2">
          {expenses.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-4">No expenses recorded</p>
          ) : (
            expenses.map(item => (
              <ListItem 
                key={item.id} 
                title={item.category} 
                subtitle={new Date(item.date).toLocaleDateString()}
                amount={`-₹${item.amount.toLocaleString('en-IN')}`}
                amountColor="text-red-600"
              />
            ))
          )}
        </div>
      </div>
    </Card>
  );
}
