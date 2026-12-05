import styles from './style.module.css';

const filters = [
  { label: 'All', count: '04', active: true },
  { label: 'Active', count: '03', active: false },
  { label: 'Completed', count: '01', active: false },
];

function FilterButtons() {
  return (
    <div className={styles.filters} aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          className={`${styles.filter} ${filter.active ? styles.active : ''}`}
          key={filter.label}
          type="button"
          aria-pressed={filter.active}
        >
          {filter.label}
          <span>{filter.count}</span>
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
