import { useState } from 'react';
import ExpenseHeader from './expenseheader';
import ExpenseForm from './expenseform';
import ExpenseList from './expenselist';
import './index.css';

function App() {
  const [income] = useState(10000);
  const [expenses, setExpenses] = useState([
    { id: 1, title: 'Grocery Shopping', amount: 150, category: 'Food', date: '2026-11-25' },
    { id: 2, title: 'Electricity Bill', amount: 200, category: 'Bills', date: '2026-11-24' },
    { id: 3, title: 'New Shoes', amount: 100, category: 'Shopping', date: '2026-11-22' },
    { id: 4, title: 'Petrol', amount: 75, category: 'Transport', date: '2026-11-20' },
  ]);

  const addExpenseHandler = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const totalExpenses = expenses.reduce((total, item) => total + Number(item.amount), 0);
  const totalBalance = income - totalExpenses;

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ margin: 0, color: '#FFFFFF' }}>Expense Tracker</h1>
        <p style={{ color: '#9CA3AF', marginTop: '5px' }}>Manage your daily expenses</p>
      </div>

      <ExpenseHeader
        balance={totalBalance}
        income={income}
        expenses={totalExpenses}
      />

      <ExpenseForm onAddExpense={addExpenseHandler} />

      <ExpenseList expenses={expenses} />
    </main>
  );
}

export default App;
