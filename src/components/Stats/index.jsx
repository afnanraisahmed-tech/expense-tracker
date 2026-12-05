import styles from './style.module.css';

const stats = [
  { label: 'Total tasks', value: '12', detail: 'across your lists', icon: 'grid', color: 'green' },
  { label: 'Completed', value: '08', detail: 'looking good!', icon: 'check', color: 'gold' },
  { label: 'Due today', value: '04', detail: 'one step at a time', icon: 'clock', color: 'rose' },
];

const icons = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  check: <><path d="M20 6 9 17l-5-5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
};

function Stats() {
  return (
    <section className={styles.stats} aria-label="Task overview">
      {stats.map((stat) => (
        <article className={styles.stat} key={stat.label}>
          <span className={`${styles.icon} ${styles[stat.color]}`} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">{icons[stat.icon]}</svg>
          </span>
          <div className={styles.info}>
            <span className={styles.label}>{stat.label}</span>
            <div className={styles.valueRow}>
              <strong>{stat.value}</strong>
              <span>{stat.detail}</span>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default Stats;
