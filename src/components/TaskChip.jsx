import { useState } from 'react'
import { Monitor, FileText, Shield, UserCheck, Mail, ChevronDown, ChevronUp } from 'lucide-react'
import StatusBadge from './StatusBadge'
import TaskDetail from './TaskDetail'
import { formatRelativeTime } from '../utils/formatters'
import clsx from 'clsx'

const TASK_ICONS = {
  it_provisioning:  Monitor,
  nda_signing:      FileText,
  badge_access:     Shield,
  manager_approval: UserCheck,
  new_hire_welcome: Mail,
  new_hire_checkin: Mail,
}

export default function TaskChip({ task, onNudge, onResolve, expanded = false, onToggle }) {
  const Icon = TASK_ICONS[task.type] || Mail

  return (
    <div className={clsx(
      "rounded-lg border transition-colors",
      task.status === 'overdue' || task.status === 'escalated'
        ? 'border-red-200 bg-red-50'
        : 'border-slate-100 bg-white'
    )}>
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-slate-50 transition-colors duration-150 rounded-lg"
      >
        <Icon size={14} className="text-slate-400 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-800 truncate">{task.label}</p>
          <p className="text-xs text-slate-400 truncate">{task.assignee}</p>
        </div>
        <StatusBadge status={task.status} />
        <span className="text-xs text-slate-400 shrink-0 ml-1">
          {formatRelativeTime(task.lastActivityAt)}
        </span>
        {expanded
          ? <ChevronUp size={14} className="text-slate-400" />
          : <ChevronDown size={14} className="text-slate-400" />
        }
      </button>
      {expanded && (
        <div className="px-3 pb-3 fade-in-down">
          <TaskDetail task={task} onNudge={onNudge} onResolve={onResolve} />
        </div>
      )}
    </div>
  )
}
