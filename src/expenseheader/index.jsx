import styles from './style.module.css';

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

function ExpenseHeader({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const now = new Date();
  const monthTotal = expenses.reduce((sum, expense) => {
    const date = new Date(`${expense.date}T00:00:00`);
    return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()
      ? sum + Number(expense.amount)
      : sum;
  }, 0);
  const average = expenses.length ? total / expenses.length : 0;

  const summaries = [
    { label: 'Total spent', value: currency.format(total), icon: '↗', tone: 'green' },
    { label: 'Spent this month', value: currency.format(monthTotal), icon: '◷', tone: 'amber' },
    { label: 'Average expense', value: currency.format(average), icon: '◈', tone: 'blue' },
  ];

  return (
    <section className={styles.summary} aria-label="Expense summary">
      {summaries.map((item) => (
        <article className={styles.card} key={item.label}>
          <div className={`${styles.icon} ${styles[item.tone]}`} aria-hidden="true">{item.icon}</div>
          <div className={styles.details}>
            <p>{item.label}</p>
            <h2>{item.value}</h2>
          </div>
          {item.tone === 'green' && <span className={styles.cardNote}>Across all time</span>}
        </article>
      ))}
    </section>
  );
}

export default ExpenseHeader;
