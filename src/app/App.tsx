import { useUnit } from 'effector-react'
import { $currentPage, pageChanged, PAGES, type Page } from './navigation'
import { Counter } from '@/features/counter/Counter'
import { Todos } from '@/features/todos/Todos'
import { Auth } from '@/features/auth/Auth'
import { Search } from '@/features/search/Search'
import { FormValidation } from '@/features/form/Form'
import styles from './App.module.scss'

const PAGE_COMPONENTS: Record<Page, React.FC | null> = {
  home: null,
  counter: Counter,
  todos: Todos,
  auth: Auth,
  search: Search,
  form: FormValidation,
}

const App = () => {
  const [currentPage, onPageChange] = useUnit([$currentPage, pageChanged])
  const PageComponent = PAGE_COMPONENTS[currentPage]

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <h1>
            <span>Effector</span> Lab
          </h1>
          <p>React + TypeScript + Patronum</p>
        </div>

        <nav className={styles.nav}>
          {PAGES.map((page) => (
            <button
              key={page.id}
              className={`${styles.navItem} ${currentPage === page.id ? styles.navItemActive : ''}`}
              onClick={() => onPageChange(page.id)}
              onKeyDown={(e) => e.key === 'Enter' && onPageChange(page.id)}
              tabIndex={0}
              aria-label={`Перейти к ${page.title}`}
              aria-current={currentPage === page.id ? 'page' : undefined}
            >
              <span className={styles.navTitle}>{page.title}</span>
              <span className={styles.navDesc}>{page.description}</span>
              <div className={styles.concepts}>
                {page.concepts.map((c) => (
                  <span key={c} className={styles.concept}>{c}</span>
                ))}
              </div>
            </button>
          ))}
        </nav>
      </aside>

      <main className={styles.main}>
        {PageComponent ? (
          <PageComponent />
        ) : (
          <div className={styles.home}>
            <h1>
              Добро пожаловать в <span>Effector Lab</span>
            </h1>
            <p>
              5 практических задач для изучения Effector и Patronum.
              Выбери задачу в сайдбаре и начни изучение.
            </p>
            <div className={styles.homeGrid}>
              {PAGES.map((page) => (
                <button
                  key={page.id}
                  className={styles.homeCard}
                  onClick={() => onPageChange(page.id)}
                  onKeyDown={(e) => e.key === 'Enter' && onPageChange(page.id)}
                  tabIndex={0}
                  aria-label={`Открыть ${page.title}`}
                >
                  <h3>{page.title}</h3>
                  <p>{page.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
