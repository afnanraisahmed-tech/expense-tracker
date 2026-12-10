import { useEffect, useMemo, useState } from 'react';
import ExpenseForm from '../../expenseform';
import ExpenseHeader from '../../expenseheader';
import ExpenseList from '../../expenselist';
import Header from '../../components/Header';
import styles from './style.module.css';

const STORAGE_KEY = 'expense-tracker-expenses';

function getStoredExpenses() {
  try {
    const storedExpenses = window.localStorage.getItem(STORAGE_KEY);
    const parsedExpenses = storedExpenses ? JSON.parse(storedExpenses) : [];
    if (!Array.isArray(parsedExpenses)) {
      console.error('Saved expenses have an invalid format.');
      return [];
    }

    const validExpenses = parsedExpenses.filter((expense) =>
      expense &&
      (typeof expense.id === 'string' || typeof expense.id === 'number') &&
      typeof expense.title === 'string' &&
      Number.isFinite(Number(expense.amount)) &&
      Number(expense.amount) > 0 &&
      typeof expense.category === 'string' &&
      typeof expense.date === 'string',
    );
    if (validExpenses.length !== parsedExpenses.length) {
      console.error('Some saved expenses are invalid and were skipped.');
    }

    return validExpenses.map((expense) => {
      const invoice = expense.invoice;
      const validInvoice =
        invoice &&
        typeof invoice.name === 'string' &&
        typeof invoice.type === 'string' &&
        (invoice.type === 'application/pdf' || invoice.type.startsWith('image/')) &&
        typeof invoice.data === 'string' &&
        invoice.data.startsWith(`data:${invoice.type};base64,`);

      return {
        ...expense,
        description: typeof expense.description === 'string' ? expense.description : '',
        invoice: validInvoice ? invoice : null,
      };
    });
  } catch (error) {
    console.error('Unable to load saved expenses:', error);
    return [];
  }
}

function Home() {
  const [expenses, setExpenses] = useState(getStoredExpenses);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All categories');
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Unable to save expenses:', error);
    }
  }, [expenses]);

  const visibleExpenses = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return expenses.filter((expense) => {
      const matchesQuery =
        !normalizedQuery ||
        expense.title.toLowerCase().includes(normalizedQuery) ||
        (expense.description || '').toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === 'All categories' ||
        expense.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [expenses, searchQuery, selectedCategory]);

  const saveExpense = (expense) => {
    setExpenses((currentExpenses) => {
      if (editingExpense) {
        return currentExpenses.map((item) =>
          item.id === editingExpense.id ? { ...expense, id: item.id } : item,
        );
      }
      return [expense, ...currentExpenses];
    });
    setEditingExpense(null);
  };

  const deleteExpense = (expenseId) => {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== expenseId),
    );
    if (editingExpense?.id === expenseId) {
      setEditingExpense(null);
    }
  };

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.page}>
        <section className={styles.overview} id="overview" aria-label="Expense overview">
          <ExpenseHeader expenses={expenses} />
          <ExpenseList
            expenses={visibleExpenses}
            totalExpenses={expenses.length}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onEdit={setEditingExpense}
            onDelete={deleteExpense}
          />
        </section>

        <ExpenseForm
          key={editingExpense?.id || 'new-expense'}
          expense={editingExpense}
          onSaveExpense={saveExpense}
          onCancelEdit={() => setEditingExpense(null)}
        />

        <footer className={styles.footer}>Your spending, thoughtfully tracked.</footer>
      </main>
    </div>
  );
}

export default Home;
