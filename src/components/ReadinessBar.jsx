import clsx from 'clsx'

export default function ReadinessBar({ completed, total, showLabel = true }) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100)
  const barColor = pct === 100
    ? 'bg-green-500'
    : pct >= 80
    ? 'bg-indigo-500'
    : pct >= 40
    ? 'bg-amber-400'
    : 'bg-slate-300'

  return (
    <div className="space-y-1">
      {showLabel && (
        <p className="text-xs text-slate-500">{completed} of {total} completed</p>
      )}
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={clsx("h-full rounded-full transition-all duration-500", barColor)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
