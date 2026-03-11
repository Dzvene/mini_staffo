import { ShiftBlock } from './shift-block'
import {
  buildDayColumns,
  getHourLabels,
  getTimeRange,
  groupShiftsByDay,
  parseShifts,
} from './utils'
import type { ShiftCoverage } from './types'
import type { ShiftItem } from '@/generated/schemas'

type WeeklyCalendarProps = {
  bop: string
  eop: string
  shifts: ShiftItem[]
  coverageMap: Map<string, ShiftCoverage>
}

export const WeeklyCalendar = ({ bop, eop, shifts, coverageMap }: WeeklyCalendarProps) => {
  const days = buildDayColumns(bop, eop)
  const calendarShifts = parseShifts(shifts)
  const shiftsByDay = groupShiftsByDay(calendarShifts)
  const { startHour, endHour, totalHours } = getTimeRange(calendarShifts)
  const hours = getHourLabels(startHour, endHour)
  const gridHeight = totalHours * 60

  return (
    <div className="rounded-lg border">
      <div
        className="grid"
        style={{ gridTemplateColumns: '60px repeat(7, 1fr)' }}
      >
        <div className="border-b bg-muted/50 p-2" />
        {days.map((day) => (
          <div
            key={day.dateKey}
            className="border-b border-l bg-muted/50 p-2 text-center text-sm font-medium"
          >
            {day.label}
          </div>
        ))}

        <div className="relative" style={{ height: `${gridHeight}px` }}>
          {hours.map((label, i) => (
            <div
              key={label}
              className="text-muted-foreground absolute right-2 text-xs"
              style={{ top: `${i * 60}px` }}
            >
              {label}
            </div>
          ))}
        </div>

        {days.map((day) => {
          const dayShifts = shiftsByDay.get(day.dateKey) ?? []

          return (
            <div
              key={day.dateKey}
              className="relative border-l"
              style={{ height: `${gridHeight}px` }}
            >
              {hours.map((label, i) => (
                <div
                  key={label}
                  className="border-b border-dashed border-muted absolute w-full"
                  style={{ top: `${i * 60}px` }}
                />
              ))}

              {dayShifts.map((shift) => {
                const coverage = coverageMap.get(shift.id)

                return (
                  <ShiftBlock
                    key={shift.id}
                    shiftId={shift.id}
                    startHour={shift.startHour}
                    startMinute={shift.startMinute}
                    endHour={shift.endHour}
                    endMinute={shift.endMinute}
                    assigned={coverage?.assigned ?? 0}
                    desired={shift.desired}
                    staffNames={coverage?.staffNames ?? []}
                    gridStartHour={startHour}
                  />
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
