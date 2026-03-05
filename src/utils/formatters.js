import { formatDistanceToNow, format, parseISO, differenceInDays, isToday, isTomorrow } from 'date-fns'

export function formatRelativeTime(isoString) {
  if (!isoString) return ''
  try {
    const date = parseISO(isoString)
    return formatDistanceToNow(date, { addSuffix: true })
  } catch {
    return ''
  }
}

export function formatStartDate(isoString) {
  if (!isoString) return ''
  try {
    // Parse as local date to avoid timezone shift
    const [year, month, day] = isoString.split('T')[0].split('-').map(Number)
    const date = new Date(year, month - 1, day)
    return format(date, 'EEE MMM d')
  } catch {
    return isoString
  }
}

export function formatCountdown(isoString) {
  if (!isoString) return ''
  try {
    const dateStr = isoString.split('T')[0]
    const [year, month, day] = dateStr.split('-').map(Number)
    const date = new Date(year, month - 1, day)
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    if (isToday(date)) return 'today'
    if (isTomorrow(date)) return 'tomorrow'

    const days = differenceInDays(date, today)
    if (days < 0) return `${Math.abs(days)} days ago`
    return `in ${days} days`
  } catch {
    return ''
  }
}

export function slugify(name, date) {
  return name.toLowerCase().replace(/\s+/g, '-') + '-' + date.replace(/-/g, '')
}
