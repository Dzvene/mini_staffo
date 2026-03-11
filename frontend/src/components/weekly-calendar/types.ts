export type DayColumn = {
  date: Date
  label: string
  dateKey: string
}

export type CalendarShift = {
  id: string
  startHour: number
  startMinute: number
  endHour: number
  endMinute: number
  desired: number
  dateKey: string
}
