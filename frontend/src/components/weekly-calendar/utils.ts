import type { DayColumn } from './types'

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const toDateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export const buildDayColumns = (bop: string, eop: string): DayColumn[] => {
  const start = new Date(bop)
  const end = new Date(eop)
  const columns: DayColumn[] = []

  const current = new Date(start)
  while (current <= end) {
    const dayOfWeek = (current.getDay() + 6) % 7
    columns.push({
      date: new Date(current),
      label: `${DAY_LABELS[dayOfWeek]} ${current.getMonth() + 1}/${current.getDate()}`,
      dateKey: toDateKey(current),
    })
    current.setDate(current.getDate() + 1)
  }

  return columns
}

export const HOUR_START = 6
export const HOUR_END = 22
export const TOTAL_HOURS = HOUR_END - HOUR_START

export const getHourLabels = (startHour: number, endHour: number): string[] => {
  const labels: string[] = []
  for (let h = startHour; h <= endHour; h++) {
    labels.push(`${h.toString().padStart(2, '0')}:00`)
  }
  return labels
}
