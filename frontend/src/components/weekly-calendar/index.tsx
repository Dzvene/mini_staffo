import { ShiftBlock } from './shift-block'

import {
  HOUR_END,
  HOUR_START,
  TOTAL_HOURS,
  buildDayColumns,
  getHourLabels,
} from './utils'

type WeeklyCalendarProps = {
  bop: string
  eop: string
}

export const WeeklyCalendar = ({ bop, eop }: WeeklyCalendarProps) => {
  const days = buildDayColumns(bop, eop)
  const hours = getHourLabels(HOUR_START, HOUR_END)
  const gridHeight = TOTAL_HOURS * 60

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

        {days.map((day, idx) => (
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

            {idx === 0 && (
              <ShiftBlock
                startHour={9}
                startMinute={0}
                endHour={17}
                endMinute={0}
                assigned={1}
                desired={2}
                staffNames={['John Doe']}
                gridStartHour={HOUR_START}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
