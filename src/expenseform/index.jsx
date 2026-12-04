import { useState } from 'react';
import styles from './style.module.css';

const ExpenseForm = ({ onAddExpense }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount || !category || !date) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      category,
      date
    };

    onAddExpense(newExpense);
    
    // Reset form
    setTitle('');
    setAmount('');
    setCategory('');
    setDate('');
  };

  return (
    <div className={styles.formCard}>
      <h2 className={styles.formTitle}>Add New Expense</h2>
      <form onSubmit={handleSubmit} className={styles.formGrid}>
        
        <div className={styles.inputGroup}>
          <label>Expense Title</label>
          <input type="text" placeholder="Enter expense name" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div className={styles.inputGroup}>
          <label>Amount</label>
          <input type="number" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>

        <div className={styles.inputGroup}>
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Select category</option>
            <option value="Food">Food</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
            <option value="Transport">Transport</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className={styles.inputGroup}>
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>

        <div className={styles.fullWidth}>
          <button type="submit" className={styles.submitBtn}>Add Expense</button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;