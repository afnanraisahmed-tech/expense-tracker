import Header from '../../components/Header';
import TodoForm from '../../components/TodoForm';
import SearchBar from '../../components/SearchBar';
import FilterButtons from '../../components/FilterButtons';
import TodoCard from '../../components/TodoCard';
import Stats from '../../components/Stats';
import styles from './style.module.css';

const todos = [
  {
    id: 1,
    title: 'Review project proposal',
    description: 'Add final notes and send it over to the team.',
    priority: 'High',
    due: 'Today · 10:30 AM',
    completed: false,
  },
  {
    id: 2,
    title: 'Pick up groceries',
    description: 'Oat milk, avocados, fresh flowers.',
    priority: 'Medium',
    due: 'Today · 1:00 PM',
    completed: false,
  },
  {
    id: 3,
    title: 'Morning pages',
    description: 'A few quiet minutes before the day begins.',
    priority: 'Low',
    due: 'Today · 8:00 AM',
    completed: true,
  },
  {
    id: 4,
    title: 'Book dentist appointment',
    description: 'Call the clinic and check next week’s availability.',
    priority: 'Low',
    due: 'Tomorrow',
    completed: false,
  },
];

function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <section className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>YOUR PERSONAL SPACE</p>
            <h1>Make room for <span>what matters.</span></h1>
            <p className={styles.subtitle}>A little focus goes a long way. Here’s your day at a glance.</p>
          </div>
          <div className={styles.dayNote}>
            <span className={styles.sun} aria-hidden="true">✳</span>
            <span>One thing at a time.</span>
          </div>
        </section>

        <Stats />

        <section className={styles.workspace} aria-label="Your tasks">
          <aside className={styles.sidebar}>
            <TodoForm />
            <div className={styles.quote}>
              <span aria-hidden="true">“</span>
              <p>Small steps every day add up to big change.</p>
              <span className={styles.quoteCaption}>A GENTLE REMINDER</span>
            </div>
          </aside>

          <section className={styles.taskPanel} aria-labelledby="tasks-title">
            <div className={styles.taskHeading}>
              <div>
                <p className={styles.eyebrow}>SATURDAY, DECEMBER 5</p>
                <h2 id="tasks-title">Your tasks <span>04</span></h2>
              </div>
              <button className={styles.sortButton} type="button">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 6h12M6.5 10h7M9 14h2" />
                </svg>
                Priority
                <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="m4 6 4 4 4-4" />
                </svg>
              </button>
            </div>

            <div className={styles.tools}>
              <SearchBar />
              <FilterButtons />
            </div>

            <div className={styles.list}>
              {todos.map((todo) => <TodoCard key={todo.id} todo={todo} />)}
            </div>
            <p className={styles.footerNote}>You’re doing better than you think <span aria-hidden="true">✳</span></p>
          </section>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>daymark<span className={styles.footerDot}>.</span></span>
        <span>A calmer way to get things done.</span>
      </footer>
    </div>
  );
}

export default Home;
