import { useEffect, useState } from 'react';
import styles from './style.module.css';

const navigationItems = [
  { label: 'Home', icon: '⌂', href: '#overview' },
  { label: 'Expenses', icon: '▤', href: '#expenses' },
];

function Header() {
  const [activeHash, setActiveHash] = useState(window.location.hash || '#overview');

  useEffect(() => {
    const updateActiveHash = () => setActiveHash(window.location.hash || '#overview');
    window.addEventListener('hashchange', updateActiveHash);
    return () => window.removeEventListener('hashchange', updateActiveHash);
  }, []);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.profile}>
        <div className={styles.avatar} aria-hidden="true">AA</div>
        <span>Afnan Ahmed</span>
      </div>

      <nav className={styles.navigation} aria-label="Main navigation">
        {navigationItems.map((item) => {
          const isActive = item.href === activeHash;
          const className = `${styles.navItem}${isActive ? ` ${styles.active}` : ''}`;
          const contents = (
            <>
              <span className={styles.navIcon} aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </>
          );

          return (
            <a
              className={className}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              key={item.label}
            >
              {contents}
            </a>
          );
        })}
      </nav>

      <div className={styles.wordmark} aria-label="Expense tracker">
        <span className={styles.wordmarkIcon} aria-hidden="true">↔</span>
        <span>EXPENS<span>IO</span></span>
      </div>
    </aside>
  );
}

export default Header;
