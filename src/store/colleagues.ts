import { create } from 'zustand'

export interface Colleague {
  id: string
  name: string
}

export const colleaguesList: Colleague[] = [
  { id: '0', name: 'Анастасия Фоменко' },
  { id: '1', name: 'Аня Кудрина' },
  { id: '2', name: 'Диана Данелян' },
  { id: '3', name: 'Елена Лепская' },
  { id: '4', name: 'Евгения Дончулеско' },
  { id: '5', name: 'Ирина Соколовкая' },
  { id: '6', name: 'Карина Дворянкина' },
  { id: '7', name: 'Мария Дулатова' },
  { id: '8', name: 'Валерия Беликова' },
  { id: '9', name: 'Юлия Мул' },
]

interface ColleaguesState {
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  getColleagueById: (id: string) => Colleague | undefined
}

export const useColleaguesStore = create<ColleaguesState>((set) => ({
  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id }),
  getColleagueById: (id) => colleaguesList.find((c) => c.id === id),
}))
