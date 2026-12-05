import styles from './style.module.css';

function TodoCard({ todo }) {
  return (
    <article className={`${styles.card} ${todo.completed ? styles.completed : ''}`}>
      <button
        className={styles.checkbox}
        type="button"
        aria-label={todo.completed ? `Mark ${todo.title} active` : `Complete ${todo.title}`}
      >
        {todo.completed && (
          <svg viewBox="0 0 16 16" fill="none">
            <path d="m3.5 8 3 3 6-6" />
          </svg>
        )}
      </button>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3>{todo.title}</h3>
          <span className={`${styles.priority} ${styles[todo.priority.toLowerCase()]}`}>
            <span />
            {todo.priority}
          </span>
        </div>
        <p>{todo.description}</p>
        <div className={styles.meta}>
          <span className={styles.due}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="5.6" />
              <path d="M8 4.7V8l2.2 1.3" />
            </svg>
            {todo.due}
          </span>
          {todo.completed && <span className={styles.done}>Completed</span>}
        </div>
      </div>

      <div className={styles.actions} aria-label={`${todo.title} actions`}>
        <button type="button" aria-label={`Edit ${todo.title}`}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m12.8 4.2 3 3M4 16l3.2-.7L15.8 6.7a1.8 1.8 0 0 0-2.5-2.5L4.7 12.8 4 16Z" />
          </svg>
        </button>
        <button type="button" aria-label={`Delete ${todo.title}`}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4.5 6h11M8 6V4.5h4V6m2.5 0-.6 9H6.1l-.6-9m3 2.5v4m3-4v4" />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default TodoCard;
