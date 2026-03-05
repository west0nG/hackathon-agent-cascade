import StatusBadge from './StatusBadge'
import { formatRelativeTime } from '../utils/formatters'

export default function TaskDetail({ task, onNudge, onResolve }) {
  const canAct = task.status === 'overdue' || task.status === 'escalated'

  return (
    <div className="mt-3 pt-3 border-t border-slate-100 space-y-3">
      {/* Original message */}
      <div className="text-xs text-slate-600 bg-slate-50 rounded p-3">
        <p className="font-medium text-slate-700 mb-1">Original message</p>
        <p>{task.messageBody}</p>
      </div>

      {/* Message log */}
      {task.messageLog.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-700">Message log</p>
          {task.messageLog.map((entry, i) => (
            <div key={i} className="text-xs text-slate-600 flex gap-2">
              <span className={`shrink-0 px-1.5 py-0.5 rounded text-xs font-medium ${
                entry.sentBy === 'coordinator'
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'bg-slate-100 text-slate-500'
              }`}>
                {entry.sentBy === 'coordinator' ? 'You' : 'Cascade'}
              </span>
              <div>
                <p>{entry.body}</p>
                <p className="text-slate-400 mt-0.5">{formatRelativeTime(entry.sentAt)}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      {canAct && (
        <div className="flex gap-2">
          <button
            onClick={() => onNudge(task.taskId)}
            className="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Send Manual Nudge
          </button>
          <button
            onClick={() => onResolve(task.taskId)}
            className="text-xs px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Mark Resolved
          </button>
        </div>
      )}
    </div>
  )
}
