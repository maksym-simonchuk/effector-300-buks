import { useUnit, useList } from 'effector-react'
import {
  $todoText,
  $filteredTodos,
  $filter,
  $todosCount,
  $activeTodosCount,
  $hasCompleted,
  $isEmpty,
  todoTextChanged,
  todoAdded,
  todoToggled,
  todoRemoved,
  filterChanged,
  allCompleted,
  completedCleared,
  type,
} from './model'
import styles from './Todos.module.scss'

type Filter = 'all' | 'active' | 'completed'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'completed', label: 'Готовые' },
]

export const Todos = () => {
  const [
    todoText,
    filter,
    todosCount,
    activeTodosCount,
    hasCompleted,
    isEmpty,
  ] = useUnit([
    $todoText,
    $filter,
    $todosCount,
    $activeTodosCount,
    $hasCompleted,
    $isEmpty,
  ])

  const [
    onTextChange,
    onAdd,
    onToggle,
    onRemove,
    onFilterChange,
    onCompleteAll,
    onClearCompleted,
  ] = useUnit([
    todoTextChanged,
    todoAdded,
    todoToggled,
    todoRemoved,
    filterChanged,
    allCompleted,
    completedCleared,
  ])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onAdd()
    }
  }

  /**
   * useList — оптимизированный хук для рендеринга списков.
   * Перерендеривает только изменённые элементы, а не весь список.
   * Принимает стор с массивом и render-функцию.
   */
  const todoList = useList($filteredTodos, {
    keys: [filter],
    fn: (todo) => (
      <li className={styles.todoItem} key={todo.id}>
        <button
          className={`${styles.checkbox} ${todo.completed ? styles.checkboxDone : ''}`}
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? 'Отметить как невыполненное' : 'Отметить как выполненное'}
          tabIndex={0}
        >
          {todo.completed && '✓'}
        </button>
        <span className={`${styles.todoText} ${todo.completed ? styles.todoTextDone : ''}`}>
          {todo.text}
        </span>
        <button
          className={styles.deleteBtn}
          onClick={() => onRemove(todo.id)}
          aria-label={`Удалить: ${todo.text}`}
          tabIndex={0}
        >
          ×
        </button>
      </li>
    ),
  })

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Задача 2: Todo List</h1>
        <p>
          <code>sample</code>, <code>combine</code>, <code>useList</code>,
          производные сторы
        </p>
      </header>

      <div className={styles.container}>
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            type="text"
            value={todoText}
            onChange={(e) => onTextChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Что нужно сделать?"
            aria-label="Новая задача"
          />
          <button
            className={styles.addBtn}
            onClick={() => onAdd()}
            aria-label="Добавить задачу"
            tabIndex={0}
          >
            Добавить
          </button>
        </div>

        {!isEmpty && (
          <div className={styles.filters}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className={`${styles.filterBtn} ${filter === f.id ? styles.filterBtnActive : ''}`}
                onClick={() => onFilterChange(f.id)}
                aria-label={`Фильтр: ${f.label}`}
                aria-pressed={filter === f.id}
                tabIndex={0}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        <ul className={styles.list}>{todoList}</ul>

        {isEmpty && (
          <div className={styles.empty}>
            <p>Добавь первую задачу!</p>
          </div>
        )}

        {!isEmpty && (
          <div className={styles.footer}>
            <span className={styles.count}>
              {activeTodosCount} из {todosCount} осталось
            </span>
            <div className={styles.actions}>
              <button
                className={styles.actionBtn}
                onClick={() => onCompleteAll()}
                aria-label="Завершить все"
                tabIndex={0}
              >
                Завершить все
              </button>
              {hasCompleted && (
                <button
                  className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                  onClick={() => onClearCompleted()}
                  aria-label="Очистить завершённые"
                  tabIndex={0}
                >
                  Очистить готовые
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
