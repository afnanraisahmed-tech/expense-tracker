import styles from './style.module.css';

function SearchBar() {
  return (
    <label className={styles.search}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4 4" />
      </svg>
      <input type="search" placeholder="Search your tasks..." aria-label="Search your tasks" />
      <kbd>⌘ K</kbd>
    </label>
  );
}

export default SearchBar;
