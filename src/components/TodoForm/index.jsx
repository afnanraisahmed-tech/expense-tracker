import styles from './style.module.css';

function TodoForm() {
  return (
    <section className={styles.card} aria-labelledby="form-title">
      <div className={styles.heading}>
        <span className={styles.headingIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <div>
          <h2 id="form-title">Add a task</h2>
          <p>Make a little progress today.</p>
        </div>
      </div>

      <form className={styles.form}>
        <label className={styles.field}>
          <span>Task title</span>
          <input type="text" placeholder="e.g. Plan the week" />
        </label>

        <label className={styles.field}>
          <span>Description <em>Optional</em></span>
          <textarea placeholder="Add a few details..." rows="3" />
        </label>

        <label className={styles.field}>
          <span>Priority</span>
          <select defaultValue="medium">
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
        </label>

        <button className={styles.addButton} type="button">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add task
        </button>
      </form>
    </section>
  );
}

export default TodoForm;
