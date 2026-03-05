import clsx from 'clsx'
import { formatStartDate } from '../utils/formatters'

export default function MetricStrip({ activeCases, exceptionCount, nextStartDate }) {
  return (
    <div className="flex items-center gap-8 px-6 py-3 bg-white border-b border-slate-200">
      <div className="flex flex-col">
        <span className="text-xs text-slate-400 uppercase tracking-wide font-medium">Active</span>
        <span className="text-lg font-bold text-slate-900 leading-tight">{activeCases}</span>
      </div>
      <div className="w-px h-8 bg-slate-100" />
      <div className="flex flex-col">
        <span className="text-xs text-slate-400 uppercase tracking-wide font-medium">Exceptions</span>
        <span className={clsx("text-lg font-bold leading-tight", exceptionCount > 0 ? "text-red-600" : "text-slate-900")}>
          {exceptionCount}
        </span>
      </div>
      <div className="w-px h-8 bg-slate-100" />
      <div className="flex flex-col">
        <span className="text-xs text-slate-400 uppercase tracking-wide font-medium">Next Start</span>
        <span className="text-sm font-semibold text-slate-900 leading-tight mt-0.5">
          {nextStartDate ? formatStartDate(nextStartDate) : '—'}
        </span>
      </div>
    </div>
  )
}
