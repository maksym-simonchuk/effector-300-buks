import { createStore, createEvent } from 'effector'

export type Page = 'home' | 'counter' | 'todos' | 'auth' | 'search' | 'form'

export const pageChanged = createEvent<Page>()

export const $currentPage = createStore<Page>('home')
  .on(pageChanged, (_, page) => page)

export type PageInfo = {
  id: Page
  title: string
  description: string
  concepts: string[]
}

export const PAGES: PageInfo[] = [
  {
    id: 'counter',
    title: '1. Счётчик',
    description: 'Базовые концепции Effector',
    concepts: ['createStore', 'createEvent', '.on', '.map', 'combine', '.reset'],
  },
  {
    id: 'todos',
    title: '2. Todo List',
    description: 'Работа с массивами и sample',
    concepts: ['sample', 'combine', 'derived stores', 'useList'],
  },
  {
    id: 'auth',
    title: '3. Авторизация',
    description: 'Эффекты и API-запросы',
    concepts: ['createEffect', '.pending', '.done', '.fail', 'attach'],
  },
  {
    id: 'search',
    title: '4. Поиск',
    description: 'Patronum: debounce и condition',
    concepts: ['debounce', 'condition', 'status', 'createEffect'],
  },
  {
    id: 'form',
    title: '5. Форма',
    description: 'Patronum: валидация и spread',
    concepts: ['every', 'reset', 'spread', 'delay'],
  },
]
