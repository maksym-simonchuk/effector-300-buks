/**
 * ЗАДАЧА 2: Todo List
 *
 * Изучаемые концепции Effector:
 * - sample    → связывание событий с условиями и трансформацией
 * - combine   → объединение нескольких сторов для вычислений
 * - guard     → условное выполнение (через filter в sample)
 * - useList   → оптимизированный рендеринг списков (effector-react)
 */

import { createStore, createEvent, combine, sample } from 'effector'

// ─── Types ──────────────────────────────────────────────

type Todo = {
  id: number
  text: string
  completed: boolean
}

type Filter = 'all' | 'active' | 'completed'

// ─── Events ─────────────────────────────────────────────

export const todoTextChanged = createEvent<string>()
export const todoAdded = createEvent()
export const todoToggled = createEvent<number>()
export const todoRemoved = createEvent<number>()
export const filterChanged = createEvent<Filter>()
export const allCompleted = createEvent()
export const completedCleared = createEvent()

// ─── Stores ─────────────────────────────────────────────

let nextId = 1

export const $todoText = createStore('')
  .on(todoTextChanged, (_, text) => text)

export const $todos = createStore<Todo[]>([])
  .on(todoToggled, (todos, id) =>
    todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    ),
  )
  .on(todoRemoved, (todos, id) => todos.filter((todo) => todo.id !== id))
  .on(allCompleted, (todos) =>
    todos.map((todo) => ({ ...todo, completed: true })),
  )
  .on(completedCleared, (todos) => todos.filter((todo) => !todo.completed))

export const $filter = createStore<Filter>('all')
  .on(filterChanged, (_, filter) => filter)

// ─── sample ─────────────────────────────────────────────
// sample({ clock, source, filter, fn, target })
//
// clock  — когда срабатывает (триггер)
// source — откуда взять данные
// filter — условие выполнения (predicate)
// fn     — трансформация данных
// target — куда отправить результат

// Добавить todo только если текст не пустой
sample({
  clock: todoAdded,
  source: $todoText,
  filter: (text) => text.trim().length > 0,
  fn: (text) => text.trim(),
  target: $todos.prepend((text: string) => {
    // Это хак — в реальном коде лучше использовать отдельное событие
    return [] as Todo[]
  }),
})

// Правильный подход через промежуточное событие:
const todoCreated = createEvent<string>()

$todos.on(todoCreated, (todos, text) => [
  ...todos,
  { id: nextId++, text, completed: false },
])

sample({
  clock: todoAdded,
  source: $todoText,
  filter: (text) => text.trim().length > 0,
  fn: (text) => text.trim(),
  target: todoCreated,
})

// Очистить input после добавления
sample({
  clock: todoCreated,
  fn: () => '',
  target: $todoText.prepend(() => ''),
})

// Fix: use proper event targeting
const inputCleared = createEvent()
$todoText.reset(inputCleared)

sample({
  clock: todoCreated,
  target: inputCleared,
})

// Когда все todo удалены — сбросить фильтр на 'all'
sample({
  clock: todoRemoved,
  source: $todos,
  filter: (todos) => todos.length === 0,
  fn: (): Filter => 'all',
  target: filterChanged,
})

// ─── Derived Stores ─────────────────────────────────────

export const $filteredTodos = combine($todos, $filter, (todos, filter) => {
  switch (filter) {
    case 'active':
      return todos.filter((t) => !t.completed)
    case 'completed':
      return todos.filter((t) => t.completed)
    default:
      return todos
  }
})

export const $todosCount = $todos.map((todos) => todos.length)
export const $activeTodosCount = $todos.map(
  (todos) => todos.filter((t) => !t.completed).length,
)
export const $hasCompleted = $todos.map((todos) =>
  todos.some((t) => t.completed),
)
export const $isEmpty = $todos.map((todos) => todos.length === 0)
