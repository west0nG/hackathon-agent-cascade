import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import ReadinessBar from './ReadinessBar'
import TaskChip from './TaskChip'
import { formatStartDate, formatCountdown } from '../utils/formatters'
import clsx from 'clsx'

function getStatusDot(tasks) {
  if (tasks.some(t => t.status === 'overdue' || t.status === 'escalated')) return 'bg-red-500'
  if (tasks.every(t => t.status === 'completed')) return 'bg-green-500'
  return 'bg-amber-400'
}

export default function CaseCard({ case: c, onNudge, onResolve, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded)
  const [expandedTaskId, setExpandedTaskId] = useState(null)

  const completed = c.tasks.filter(t => t.status === 'completed').length
  const allComplete = completed === c.tasks.length
  const dotColor = getStatusDot(c.tasks)

  return (
    <div className={clsx(
      "bg-white rounded-xl border shadow-sm overflow-hidden transition-shadow hover:shadow-md",
      allComplete ? "border-green-200" : "border-slate-200"
    )}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors duration-150"
      >
        <div className={clsx("w-2.5 h-2.5 rounded-full shrink-0", dotColor)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-slate-900">{c.name}</h3>
            <span className="px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-600 rounded capitalize">
              {c.role}
            </span>
            <span className="text-xs text-slate-400">{c.department}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">
              {formatStartDate(c.startDate)} · {formatCountdown(c.startDate)}
            </span>
            {allComplete && (
              <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded">
                Ready for Day 1
              </span>
            )}
          </div>
          <div className="mt-2">
            <ReadinessBar completed={completed} total={c.tasks.length} />
          </div>
        </div>
        {expanded
          ? <ChevronUp size={16} className="text-slate-400 shrink-0" />
          : <ChevronDown size={16} className="text-slate-400 shrink-0" />
        }
      </button>

      {expanded && (
        <div className="px-5 pb-4 space-y-2 border-t border-slate-100 fade-in-down">
          <p className="text-xs font-medium text-slate-500 pt-3">Tasks</p>
          {c.tasks.map(task => (
            <TaskChip
              key={task.taskId}
              task={task}
              expanded={expandedTaskId === task.taskId}
              onToggle={() => setExpandedTaskId(expandedTaskId === task.taskId ? null : task.taskId)}
              onNudge={(taskId) => onNudge(c.caseId, taskId)}
              onResolve={(taskId) => onResolve(c.caseId, taskId)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
