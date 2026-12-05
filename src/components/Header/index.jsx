import styles from './style.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/" aria-label="Daymark home">
        <span className={styles.brandMark} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M7 5.5h11.5v13H7a2.5 2.5 0 0 1 0-5h11.5" />
            <path d="m10 9 2 2 4-4" />
          </svg>
        </span>
        <span className={styles.brandName}>daymark<span>.</span></span>
      </a>

      <div className={styles.headerRight}>
        <span className={styles.today}>SATURDAY, DECEMBER 5</span>
        <span className={styles.avatar} aria-label="Your profile">A</span>
      </div>
    </header>
  );
}

export default Header;
