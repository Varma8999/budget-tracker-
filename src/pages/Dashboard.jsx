import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useData } from '../context/DataContext';
import { Card } from '../components/ui/Card';

const FILTERS = ['Daily', 'Weekly', 'Monthly', 'Yearly'];

const Icons = {
  Green: () => (
    <div className="p-2 bg-white/20 rounded-lg">
      <svg className="w-5 h-5 text-emerald-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    </div>
  ),
  Red: () => (
    <div className="p-2 bg-white/20 rounded-lg">
      <svg className="w-5 h-5 text-red-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    </div>
  ),
  Blue: () => (
    <div className="p-2 bg-white/20 rounded-lg">
      <svg className="w-5 h-5 text-blue-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    </div>
  ),
  Purple: () => (
    <div className="p-2 bg-white/20 rounded-lg">
      <svg className="w-5 h-5 text-purple-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    </div>
  )
};

function SummaryCard({ label, value, color, sub }) {
  const configs = {
    green:  { bg: 'bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-emerald-500/20', Icon: Icons.Green, labelC: 'text-emerald-100' },
    red:    { bg: 'bg-gradient-to-br from-red-500 to-red-600 shadow-red-500/20',       Icon: Icons.Red,   labelC: 'text-red-100' },
    blue:   { bg: 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/20',     Icon: Icons.Blue,  labelC: 'text-blue-100' },
    purple: { bg: 'bg-gradient-to-br from-purple-500 to-purple-600 shadow-purple-500/20', Icon: Icons.Purple,labelC: 'text-purple-100' },
  };
  const { bg, Icon, labelC } = configs[color];

  return (
    <div className={`${bg} rounded-2xl p-5 text-white shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative overflow-hidden group border border-white/10`}>
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:bg-white/20 transition-all duration-500" />
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className={`text-sm font-medium ${labelC}`}>{label}</p>
          <p className="text-3xl font-bold mt-1 tracking-tight">₹{value.toLocaleString('en-IN')}</p>
          {sub && <p className={`text-xs mt-1.5 ${labelC} opacity-90`}>{sub}</p>}
        </div>
        <Icon />
      </div>
    </div>
  );
}

function formatLabel(dateStr, filter) {
  const d = new Date(dateStr);
  if (filter === 'Daily') return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  if (filter === 'Weekly') {
    const start = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil(((d - start) / 86400000 + start.getDay() + 1) / 7);
    return `W${week}`;
  }
  if (filter === 'Monthly') return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
  if (filter === 'Yearly') return `${d.getFullYear()}`;
  return dateStr;
}

function getGroupKey(dateStr, filter) {
  const d = new Date(dateStr);
  if (filter === 'Daily') return d.toISOString().slice(0, 10);
  if (filter === 'Weekly') {
    const start = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil(((d - start) / 86400000 + start.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${week}`;
  }
  if (filter === 'Monthly') return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  if (filter === 'Yearly') return `${d.getFullYear()}`;
  return dateStr;
}

function buildChartData(incomes, expenses, loans, bills, filter) {
  const map = {};
  const add = (items, key) => items.forEach(item => {
    const dateStr = item.date || item.dueDate || new Date().toISOString();
    const gk = getGroupKey(dateStr, filter);
    if (!map[gk]) map[gk] = { label: formatLabel(dateStr, filter), Income: 0, Expenses: 0, Loans: 0, Bills: 0 };
    map[gk][key] += item.amount;
  });
  add(incomes, 'Income');
  add(expenses, 'Expenses');
  add(loans, 'Loans');
  add(bills, 'Bills');
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b)).map(([, v]) => v);
}

function EmptyStateMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center bg-slate-50/50 rounded-xl border border-dashed border-slate-200 m-2">
      <svg className="w-10 h-10 text-slate-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
      <p className="text-sm text-slate-500 font-medium">{message}</p>
    </div>
  );
}

function RecentSection({ title, items, renderItem, to }) {
  return (
    <Card>
      <div className="flex justify-between items-center mb-5">
        <h3 className="font-semibold text-slate-800 text-base">{title}</h3>
        <Link to={to} className="text-xs text-blue-600 hover:text-blue-700 hover:underline font-semibold flex items-center gap-1">
          View all 
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      {items.length === 0 ? (
        <EmptyStateMessage message="No data yet" />
      ) : (
        <ul className="divide-y divide-slate-100/80">
          {items.map(v => (
            <div key={v.id} className="hover:bg-slate-50/50 transition-colors -mx-4 px-4 rounded-lg">
              {renderItem(v)}
            </div>
          ))}
        </ul>
      )}
    </Card>
  );
}

function fmt(n) { return `₹${Number(n).toLocaleString('en-IN')}`; }

export default function Dashboard() {
  const { incomes, expenses, loans, bills, totalIncome, totalExpense, netBalance, totalGiven, totalBorrowed } = useData();
  const [filter, setFilter] = useState('Monthly');

  const chartData = useMemo(() => buildChartData(incomes, expenses, loans, bills, filter), [incomes, expenses, loans, bills, filter]);

  const isOverdue = (dateStr, status) => {
    if (status === 'Paid') return false;
    const due = new Date(dateStr); due.setHours(0,0,0,0);
    const today = new Date(); today.setHours(0,0,0,0);
    return due < today;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 block">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500 text-sm mt-1">Here's what's happening with your money.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <SummaryCard label="Total Income" value={totalIncome} color="green" />
        <SummaryCard label="Total Expenses" value={totalExpense} color="red" />
        <SummaryCard label="Net Balance" value={netBalance} color="blue" />
        <SummaryCard label="Loans" value={totalGiven + totalBorrowed} color="purple" sub={`Given ₹${totalGiven} / Borrowed ₹${totalBorrowed}`} />
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-semibold text-slate-800 text-lg">Cash Flow Analytics</h2>
          <div className="flex p-1 bg-slate-100/80 rounded-xl border border-slate-200/50 overflow-hidden shadow-inner">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200
                  ${filter === f ? 'bg-white text-slate-800 shadow-sm ring-1 ring-slate-900/5' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        {chartData.length === 0 ? (
          <EmptyStateMessage message="Add some data to see the analytics graph" />
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="cIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cLoans" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cBills" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v >= 1000 ? (v/1000)+'k' : v}`} dx={-10} />
              <Tooltip formatter={(val) => `₹${Number(val).toLocaleString('en-IN')}`} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', fontSize: '13px', fontWeight: 500 }} />
              <Legend wrapperStyle={{ fontSize: '13px', paddingTop: '10px' }} iconType="circle" />
              <Area type="monotone" dataKey="Income" stroke="#10b981" strokeWidth={3} fill="url(#cIncome)" />
              <Area type="monotone" dataKey="Expenses" stroke="#ef4444" strokeWidth={3} fill="url(#cExpenses)" />
              <Area type="monotone" dataKey="Loans" stroke="#a855f7" strokeWidth={3} fill="url(#cLoans)" />
              <Area type="monotone" dataKey="Bills" stroke="#f97316" strokeWidth={3} fill="url(#cBills)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentSection title="Recent Incomes" to="/income" items={incomes.slice(0, 5)} renderItem={(item) => (
          <li className="flex justify-between items-center py-3 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-50 relative flex items-center justify-center border border-emerald-100/50">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
              </div>
              <div><p className="font-semibold text-slate-800">{item.source}</p><p className="text-xs text-slate-500">{new Date(item.date).toLocaleDateString()}</p></div>
            </div>
            <span className="font-bold text-emerald-600 tracking-tight">+{fmt(item.amount)}</span>
          </li>
        )} />

        <RecentSection title="Recent Expenses" to="/expenses" items={expenses.slice(0, 5)} renderItem={(item) => (
          <li className="flex justify-between items-center py-3 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-50 relative flex items-center justify-center border border-red-100/50">
                <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4"/></svg>
              </div>
              <div><p className="font-semibold text-slate-800">{item.category}</p><p className="text-xs text-slate-500">{new Date(item.date).toLocaleDateString()}</p></div>
            </div>
            <span className="font-bold text-red-500 tracking-tight">-{fmt(item.amount)}</span>
          </li>
        )} />

        <RecentSection title="Recent Loans" to="/loans" items={loans.slice(0, 5)} renderItem={(item) => (
          <li className="flex justify-between items-center py-3 text-sm">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${item.type === 'Given' ? 'bg-emerald-50 border-emerald-100/50' : 'bg-red-50 border-red-100/50'} border relative flex items-center justify-center`}>
                <svg className={`w-5 h-5 ${item.type === 'Given' ? 'text-emerald-500' : 'text-red-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
              </div>
              <div>
                <p className="font-semibold text-slate-800 flex items-center gap-2">
                  {item.person}
                  <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-md ${item.type === 'Given' ? 'bg-emerald-100/50 text-emerald-700' : 'bg-red-100/50 text-red-700'}`}>{item.type}</span>
                </p>
                <p className="text-xs text-slate-500">{new Date(item.date).toLocaleDateString()}</p>
              </div>
            </div>
            <span className={`font-bold tracking-tight ${item.type === 'Given' ? 'text-emerald-600' : 'text-red-500'}`}>
              {item.type === 'Given' ? '+' : '-'}{fmt(item.amount)}
            </span>
          </li>
        )} />

        <RecentSection title="Upcoming & Overdue Bills" to="/bills" items={bills.slice(0, 5)} renderItem={(item) => {
          const overdue = isOverdue(item.dueDate, item.status);
          return (
            <li className="flex justify-between items-center py-3 text-sm">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${item.status === 'Paid' ? 'bg-emerald-50 border-emerald-100/50' : overdue ? 'bg-red-50 border-red-100/50' : 'bg-amber-50 border-amber-100/50'} border relative flex items-center justify-center`}>
                  <svg className={`w-5 h-5 ${item.status === 'Paid' ? 'text-emerald-500' : overdue ? 'text-red-500' : 'text-amber-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                </div>
                <div>
                  <p className={`font-semibold ${overdue && item.status !== 'Paid' ? 'text-red-600' : 'text-slate-800'} flex items-center gap-2`}>
                    {item.name}
                    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-md ${item.status === 'Paid' ? 'bg-emerald-100/50 text-emerald-700' : overdue ? 'bg-red-100/50 text-red-700' : 'bg-amber-100/50 text-amber-700'}`}>
                      {overdue && item.status !== 'Paid' ? 'Overdue' : item.status}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500">Due: {new Date(item.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
              <span className="font-bold text-slate-700 tracking-tight">{fmt(item.amount)}</span>
            </li>
          );
        }} />
      </div>
    </div>
  );
}
