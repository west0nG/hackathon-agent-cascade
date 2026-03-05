import { CheckCircle } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { formatRelativeTime } from '../utils/formatters'

export default function ExceptionsPanel({ exceptions, onNudge, onResolve }) {
  if (exceptions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-40 text-center">
        <CheckCircle size={32} className="text-green-500 mb-2" />
        <p className="text-sm font-medium text-slate-700">All onboardings on track</p>
        <p className="text-xs text-slate-400 mt-1">No exceptions right now</p>
      </div>
    )
  }

  // Group by case
  const grouped = exceptions.reduce((acc, { case: c, task }) => {
    if (!acc[c.caseId]) acc[c.caseId] = { case: c, tasks: [] }
    acc[c.caseId].tasks.push(task)
    return acc
  }, {})

  return (
    <div className="space-y-4">
      {Object.values(grouped).map(({ case: c, tasks }) => (
        <div key={c.caseId}>
          <p className="text-xs font-semibold text-slate-700 mb-2">{c.name}</p>
          <div className="space-y-2">
            {tasks.map(task => (
              <div key={task.taskId} className="bg-red-50 border border-red-200 rounded-lg p-3 transition-shadow hover:shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <StatusBadge status={task.status} />
                  <span className="text-xs text-slate-600 font-medium">{task.label}</span>
                </div>
                <p className="text-xs text-slate-500 mb-2">
                  {task.escalationCount > 0
                    ? `Auto-escalation sent ${formatRelativeTime(task.lastActivityAt)}`
                    : `Overdue since ${formatRelativeTime(task.lastActivityAt)}`
                  }
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => onNudge(c.caseId, task.taskId)}
                    className="text-xs px-2.5 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Send Manual Nudge
                  </button>
                  <button
                    onClick={() => onResolve(c.caseId, task.taskId)}
                    className="text-xs px-2.5 py-1 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Mark Resolved
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
