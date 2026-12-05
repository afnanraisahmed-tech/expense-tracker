import { useState } from 'react';
import styles from './style.module.css';

const ExpenseForm = ({ onAddExpense }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [focusedField, setFocusedField] = useState('');
  const [validationMessage, setValidationMessage] = useState('');

  const inputGroupClass = (field) =>
    `${styles.inputGroup} ${focusedField === field ? styles.focused : ''}`;

  const handleChange = (field, setValue) => (event) => {
    const value = event.target.value;
    setValue(value);
    console.log(`${field} changed:`, value);
  };

  const handleFocus = (field) => () => {
    setFocusedField(field);
    console.log(`${field} focused`);
  };

  const handleBlur = (field, value) => () => {
    setFocusedField('');
    console.log(`${field} blurred:`, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) {
      setValidationMessage('Please enter both an expense title and a date.');
      return;
    }

    if (!amount || !category) {
      setValidationMessage('Please enter an amount and choose a category.');
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      date
    };

    console.log('Expense submitted:', {
      title: newExpense.title,
      date: newExpense.date,
    });
    onAddExpense(newExpense);
    setTitle('');
    setAmount('');
    setCategory('');
    setDate('');
    setValidationMessage('');
  };

  return (
    <div className={styles.formCard}>
      <h2 className={styles.formTitle}>Add New Expense</h2>
      <form onSubmit={handleSubmit} className={styles.formGrid} noValidate>
        <div className={inputGroupClass('title')}>
          <label htmlFor="expense-title">Expense Title</label>
          <input
            id="expense-title"
            type="text"
            placeholder="Enter expense name"
            value={title}
            onChange={handleChange('Expense title', setTitle)}
            onFocus={handleFocus('Expense title')}
            onBlur={handleBlur('Expense title', title)}
            required
          />
        </div>

        <div className={inputGroupClass('amount')}>
          <label htmlFor="expense-amount">Amount</label>
          <input
            id="expense-amount"
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={handleChange('Amount', setAmount)}
            onFocus={handleFocus('Amount')}
            onBlur={handleBlur('Amount', amount)}
            required
          />
        </div>

        <div className={inputGroupClass('category')}>
          <label htmlFor="expense-category">Category</label>
          <select
            id="expense-category"
            value={category}
            onChange={handleChange('Category', setCategory)}
            onFocus={handleFocus('Category')}
            onBlur={handleBlur('Category', category)}
            required
          >
            <option value="">Select category</option>
            <option value="Food">Food</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
            <option value="Transport">Transport</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className={inputGroupClass('date')}>
          <label htmlFor="expense-date">Date</label>
          <input
            id="expense-date"
            type="date"
            value={date}
            onChange={handleChange('Date', setDate)}
            onFocus={handleFocus('Date')}
            onBlur={handleBlur('Date', date)}
            required
          />
        </div>

        <div className={styles.fullWidth}>
          <button type="submit" className={styles.submitBtn}>Add Expense</button>
        </div>
      </form>

      {validationMessage && (
        <div className={styles.modalOverlay}>
          <section
            className={styles.modal}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="expense-validation-title"
            aria-describedby="expense-validation-message"
          >
            <button
              className={styles.modalClose}
              type="button"
              onClick={() => setValidationMessage('')}
              aria-label="Close validation message"
            >
              &times;
            </button>
            <span className={styles.modalIcon} aria-hidden="true">!</span>
            <p className={styles.modalEyebrow}>ONE MORE THING</p>
            <h3 className={styles.modalTitle} id="expense-validation-title">
              Almost there
            </h3>
            <p className={styles.modalMessage} id="expense-validation-message">
              {validationMessage}
            </p>
            <button
              className={styles.modalButton}
              type="button"
              onClick={() => setValidationMessage('')}
            >
              Got it
            </button>
          </section>
        </div>
      )}
    </div>
  );
};

export default ExpenseForm;
