import ExpenseCard from '../components/ExpenseCard';
import SearchBar from '../components/SearchBar';
import styles from './style.module.css';

function ExpenseList({
  expenses,
  totalExpenses,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onEdit,
  onDelete,
}) {
  const isFiltering = Boolean(searchQuery.trim()) || selectedCategory !== 'All categories';

  return (
    <section className={styles.listCard} id="expenses" aria-labelledby="expense-list-title">
      <div className={styles.listHeading}>
        <div>
          <p className={styles.eyebrow}>YOUR ACTIVITY</p>
          <h2 id="expense-list-title">Recent expenses</h2>
        </div>
        <span className={styles.count}>{totalExpenses} {totalExpenses === 1 ? 'entry' : 'entries'}</span>
      </div>

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
      />

      {expenses.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">⌕</span>
          <h3>{isFiltering ? 'No matching expenses' : 'Nothing here yet'}</h3>
          <p>
            {isFiltering
              ? 'Try another search or category.'
              : 'Add your first expense to start keeping track.'}
          </p>
        </div>
      ) : (
        <div className={styles.list}>
          {expenses.map((expense) => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
