import { Link } from '@tanstack/react-router'

type ShiftBlockProps = {
  shiftId: string
  startHour: number
  startMinute: number
  endHour: number
  endMinute: number
  assigned: number
  desired: number
  staffNames: string[]
  gridStartHour: number
}

const formatTime = (hour: number, minute: number): string =>
  `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`

export const ShiftBlock = ({
  shiftId,
  startHour,
  startMinute,
  endHour,
  endMinute,
  assigned,
  desired,
  staffNames,
  gridStartHour,
}: ShiftBlockProps) => {
  const topPx = (startHour - gridStartHour) * 60 + startMinute
  const heightPx = (endHour - startHour) * 60 + (endMinute - startMinute)
  const isUnderCovered = assigned < desired

  return (
    <Link
      to="/shifts/$shiftId"
      params={{ shiftId }}
      className={`absolute inset-x-1 overflow-hidden rounded-md border px-2 py-1 text-xs transition-opacity hover:opacity-80 ${
        isUnderCovered
          ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200'
          : 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-200'
      }`}
      style={{ top: `${topPx}px`, height: `${Math.max(heightPx, 28)}px` }}
    >
      <div className="flex items-center gap-1 font-medium">
        <span>
          {formatTime(startHour, startMinute)}{'–'}{formatTime(endHour, endMinute)}
        </span>
        <span className="ml-auto">
          {assigned}{'/'}{desired}
          {isUnderCovered ? ' ⚠' : ''}
        </span>
      </div>
      {staffNames.length > 0 && (
        <div className="mt-0.5 truncate text-[11px] opacity-80">
          {staffNames.join(', ')}
        </div>
      )}
    </Link>
  )
}
