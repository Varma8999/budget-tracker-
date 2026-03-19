import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const DataContext = createContext(null);

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const normalizeId = (doc) => doc ? { ...doc, id: doc._id || doc.id } : doc;
const normalizeDocs = (docs) => Array.isArray(docs) ? docs.map(normalizeId) : [];

export function DataProvider({ children }) {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loans, setLoans] = useState([]);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState({});
  const [errors, setErrors] = useState({});

  const setLoadingKey = (key, val) => setLoading(p => ({ ...p, [key]: val }));
  const setErrorKey = (key, val) => setErrors(p => ({ ...p, [key]: val }));

  // ─── Fetch all on mount ───────────────────────────────────────────
  useEffect(() => {
    const load = async () => {
      try {
        const [inc, exp, ln, bl] = await Promise.all([
          fetch(`${API_BASE}/income`).then(r => r.json()),
          fetch(`${API_BASE}/expenses`).then(r => r.json()),
          fetch(`${API_BASE}/loans`).then(r => r.json()),
          fetch(`${API_BASE}/bills`).then(r => r.json()),
        ]);
        if (inc.success)  setIncomes(normalizeDocs(inc.data));
        if (exp.success)  setExpenses(normalizeDocs(exp.data));
        if (ln.success)   setLoans(normalizeDocs(ln.data));
        if (bl.success)   setBills(normalizeDocs(bl.data));
      } catch (e) {
        console.error('Failed to load initial data:', e.message);
      }
    };
    load();
  }, []);

  // ─── Income ──────────────────────────────────────────────────────
  const addIncome = useCallback(async (data) => {
    setLoadingKey('addIncome', true);
    setErrorKey('addIncome', null);
    try {
      const res = await fetch(`${API_BASE}/income`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, amount: parseFloat(data.amount) }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setIncomes(prev => [normalizeId(json.data), ...prev]);
    } catch (e) {
      setErrorKey('addIncome', e.message);
    } finally {
      setLoadingKey('addIncome', false);
    }
  }, []);

  const deleteIncome = useCallback(async (id) => {
    try {
      await fetch(`${API_BASE}/income/${id}`, { method: 'DELETE' });
      setIncomes(prev => prev.filter(i => i.id !== id));
    } catch (e) {
      console.error('Delete income failed:', e.message);
    }
  }, []);

  // ─── Expenses ────────────────────────────────────────────────────
  const addExpense = useCallback(async (data) => {
    setLoadingKey('addExpense', true);
    setErrorKey('addExpense', null);
    try {
      const res = await fetch(`${API_BASE}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, amount: parseFloat(data.amount) }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setExpenses(prev => [normalizeId(json.data), ...prev]);
    } catch (e) {
      setErrorKey('addExpense', e.message);
    } finally {
      setLoadingKey('addExpense', false);
    }
  }, []);

  const deleteExpense = useCallback(async (id) => {
    try {
      await fetch(`${API_BASE}/expenses/${id}`, { method: 'DELETE' });
      setExpenses(prev => prev.filter(i => i.id !== id));
    } catch (e) {
      console.error('Delete expense failed:', e.message);
    }
  }, []);

  // ─── Loans ───────────────────────────────────────────────────────
  const addLoan = useCallback(async (data) => {
    setLoadingKey('addLoan', true);
    setErrorKey('addLoan', null);
    try {
      const res = await fetch(`${API_BASE}/loans`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personName: data.person, amount: parseFloat(data.amount), type: data.type }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      const doc = normalizeId(json.data);
      // Normalize personName → person for frontend compatibility
      setLoans(prev => [{ ...doc, person: doc.personName, date: doc.createdAt }, ...prev]);
    } catch (e) {
      setErrorKey('addLoan', e.message);
    } finally {
      setLoadingKey('addLoan', false);
    }
  }, []);

  const deleteLoan = useCallback(async (id) => {
    try {
      await fetch(`${API_BASE}/loans/${id}`, { method: 'DELETE' });
      setLoans(prev => prev.filter(l => l.id !== id));
    } catch (e) {
      console.error('Delete loan failed:', e.message);
    }
  }, []);

  // ─── Bills ───────────────────────────────────────────────────────
  const addBill = useCallback(async (data) => {
    setLoadingKey('addBill', true);
    setErrorKey('addBill', null);
    try {
      const res = await fetch(`${API_BASE}/bills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, amount: parseFloat(data.amount), dueDate: data.dueDate }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setBills(prev => [normalizeId(json.data), ...prev]);
    } catch (e) {
      setErrorKey('addBill', e.message);
    } finally {
      setLoadingKey('addBill', false);
    }
  }, []);

  const toggleBillStatus = useCallback(async (id) => {
    const bill = bills.find(b => b.id === id);
    if (!bill) return;
    const newStatus = bill.status === 'Paid' ? 'Unpaid' : 'Paid';
    try {
      const res = await fetch(`${API_BASE}/bills/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setBills(prev => prev.map(b => b.id === id ? { ...normalizeId(json.data), id } : b));
    } catch (e) {
      console.error('Toggle bill status failed:', e.message);
    }
  }, [bills]);

  const deleteBill = useCallback(async (id) => {
    try {
      await fetch(`${API_BASE}/bills/${id}`, { method: 'DELETE' });
      setBills(prev => prev.filter(b => b.id !== id));
    } catch (e) {
      console.error('Delete bill failed:', e.message);
    }
  }, []);

  // ─── Derived totals ──────────────────────────────────────────────
  const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
  const totalExpense = expenses.reduce((s, i) => s + i.amount, 0);
  const totalGiven = loans.filter(l => l.type === 'Given').reduce((s, l) => s + l.amount, 0);
  const totalBorrowed = loans.filter(l => l.type === 'Borrowed').reduce((s, l) => s + l.amount, 0);
  const netBalance = totalIncome - totalExpense;

  return (
    <DataContext.Provider value={{
      incomes, expenses, loans, bills,
      addIncome, deleteIncome,
      addExpense, deleteExpense,
      addLoan, deleteLoan,
      addBill, deleteBill, toggleBillStatus,
      totalIncome, totalExpense, totalGiven, totalBorrowed, netBalance,
      loading, errors,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
