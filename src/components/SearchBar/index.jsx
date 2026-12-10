import styles from './style.module.css';

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Other'];

function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div className={styles.controls}>
      <label className={styles.search} htmlFor="expense-search">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          id="expense-search"
          type="search"
          placeholder="Search expenses..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>
      <label className={styles.filter}>
        <span className={styles.filterLabel}>Category</span>
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option>All categories</option>
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select>
      </label>
    </div>
  );
}

export default SearchBar;
