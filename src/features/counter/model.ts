/**
 * ЗАДАЧА 1: Счётчик
 *
 * Изучаемые концепции Effector:
 * - createEvent  → создание событий (действий пользователя)
 * - createStore  → создание хранилища (состояния)
 * - .on          → реакция стора на событие (редьюсер)
 * - .map         → производный стор (derived store)
 * - combine      → объединение нескольких сторов
 * - .reset       → сброс стора к начальному значению
 */

import { createStore, createEvent, combine } from 'effector'

// ─── Events ─────────────────────────────────────────────
// createEvent() — создаёт событие. Событие — это функция,
// которую можно вызвать: incremented() — и все подписчики среагируют.

export const incremented = createEvent()
export const decremented = createEvent()
export const counterReset = createEvent()
export const stepChanged = createEvent<number>()

// ─── Stores ─────────────────────────────────────────────
// createStore(initialValue) — создаёт реактивное хранилище.
// .on(event, reducer) — при срабатывании события обновляет значение.

export const $step = createStore(1)
  .on(stepChanged, (_, newStep) => newStep)

export const $count = createStore(0)
  .on(incremented, (count) => count + 1)
  .on(decremented, (count) => count - 1)
  .reset(counterReset)

// ─── Derived Stores ─────────────────────────────────────
// $store.map(fn) — создаёт производный стор, который автоматически
// пересчитывается при изменении исходного. Read-only.

export const $doubled = $count.map((count) => count * 2)
export const $isPositive = $count.map((count) => count > 0)
export const $isNegative = $count.map((count) => count < 0)

// combine() — объединяет несколько сторов в один.
// Пересчитывается при изменении любого из исходных сторов.

export const $summary = combine(
  { count: $count, doubled: $doubled, step: $step },
  ({ count, doubled, step }) => ({
    count,
    doubled,
    step,
    isEven: count % 2 === 0,
    abs: Math.abs(count),
  }),
)

// ─── History ────────────────────────────────────────────
// Пример: трекинг истории изменений через .on

export const $history = createStore<number[]>([0])
  .on(incremented, (history, _, count) => [...history.slice(-9), count as unknown as number])
  .on(decremented, (history, _, count) => [...history.slice(-9), count as unknown as number])
  .reset(counterReset)

// Более простой подход — подписка через watch или sample (см. Task 2)
