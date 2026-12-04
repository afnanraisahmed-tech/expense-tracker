import styles from './style.module.css';

const ExpenseList = ({ expenses }) => {
  return (
    <div className={styles.listCard}>
      <h2 className={styles.listTitle}>Recent Expenses</h2>
      
      {expenses.length === 0 ? (
        <p className={styles.empty}>No expenses added yet.</p>
      ) : (
        <ul className={styles.list}>
          {expenses.map((expense) => (
            <li key={expense.id} className={styles.listItem}>
              <div className={styles.itemInfo}>
                <h3 className={styles.itemTitle}>{expense.title}</h3>
                <p className={styles.itemMeta}>{expense.category} • {expense.date}</p>
              </div>
              <span className={styles.itemAmount}>-${expense.amount}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;