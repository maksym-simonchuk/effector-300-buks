import { useUnit } from 'effector-react'
import {
  $count,
  $doubled,
  $summary,
  $step,
  incremented,
  decremented,
  counterReset,
  stepChanged,
} from './model'
import styles from './Counter.module.scss'

export const Counter = () => {
  /**
   * useUnit — главный хук effector-react.
   * Привязывает сторы и события к React-компоненту.
   * Сторы → реактивные значения (перерендер при изменении).
   * События → стабильные функции (не вызывают перерендер).
   */
  const [count, doubled, summary, step] = useUnit([$count, $doubled, $summary, $step])
  const [onIncrement, onDecrement, onReset, onStepChange] = useUnit([
    incremented,
    decremented,
    counterReset,
    stepChanged,
  ])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Задача 1: Счётчик</h1>
        <p>
          Базовые концепции: <code>createStore</code>, <code>createEvent</code>,{' '}
          <code>.on</code>, <code>.map</code>, <code>combine</code>
        </p>
      </header>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2>Счётчик</h2>
          <div className={styles.display}>
            <span className={styles.count} data-positive={count > 0} data-negative={count < 0}>
              {count}
            </span>
          </div>
          <div className={styles.controls}>
            <button
              className={styles.btn}
              onClick={() => onDecrement()}
              aria-label="Уменьшить"
              tabIndex={0}
            >
              −
            </button>
            <button
              className={`${styles.btn} ${styles.btnReset}`}
              onClick={() => onReset()}
              aria-label="Сбросить"
              tabIndex={0}
            >
              Reset
            </button>
            <button
              className={styles.btn}
              onClick={() => onIncrement()}
              aria-label="Увеличить"
              tabIndex={0}
            >
              +
            </button>
          </div>
        </div>

        <div className={styles.card}>
          <h2>Шаг (step)</h2>
          <div className={styles.stepControls}>
            {[1, 5, 10].map((s) => (
              <button
                key={s}
                className={`${styles.stepBtn} ${step === s ? styles.stepBtnActive : ''}`}
                onClick={() => onStepChange(s)}
                aria-label={`Установить шаг ${s}`}
                aria-pressed={step === s}
                tabIndex={0}
              >
                {s}
              </button>
            ))}
          </div>
          <p className={styles.hint}>
            Текущий шаг: <strong>{step}</strong>
          </p>
        </div>

        <div className={styles.card}>
          <h2>Derived Stores</h2>
          <p className={styles.hint}>
            Автоматически пересчитываются при изменении <code>$count</code>
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>$doubled</span>
              <span className={styles.statValue}>{doubled}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>isEven</span>
              <span className={styles.statValue}>{summary.isEven ? 'Да' : 'Нет'}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>abs</span>
              <span className={styles.statValue}>{summary.abs}</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h2>combine()</h2>
          <pre className={styles.json}>
            {JSON.stringify(summary, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}
