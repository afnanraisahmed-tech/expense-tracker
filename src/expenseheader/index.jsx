import styles from './style.module.css';

const ExpenseHeader = ({ balance, income, expenses }) => {
  return (
    <div className={styles.headerContainer}>
      <div className={styles.balanceSection}>
        <p className={styles.label}>Total Balance</p>
        <h2 className={styles.balanceAmount}>${balance.toLocaleString()}.00</h2>
      </div>
      
      <div className={styles.statsGrid}>
        <div>
          <p className={styles.label}>Income</p>
          <p className={styles.incomeAmount}>${income.toLocaleString()}</p>
        </div>
        <div>
          <p className={styles.label}>Expenses</p>
          <p className={styles.expenseAmount}>${expenses.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default ExpenseHeader;