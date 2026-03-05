import { Check, Clock, Eye, Bell, ArrowRight } from 'lucide-react'
import clsx from 'clsx'

const STATUS_CONFIG = {
  queued:       { label: "Queued",       bg: "bg-slate-100",  text: "text-slate-600",  Icon: Clock },
  dispatched:   { label: "Dispatched",   bg: "bg-indigo-50",  text: "text-indigo-600", Icon: ArrowRight },
  acknowledged: { label: "Acknowledged", bg: "bg-amber-100",  text: "text-amber-600",  Icon: Eye },
  completed:    { label: "Completed",    bg: "bg-green-100",  text: "text-green-600",  Icon: Check },
  overdue:      { label: "Overdue",      bg: "bg-red-100",    text: "text-red-600",    Icon: Clock },
  escalated:    { label: "Escalated",    bg: "bg-red-100",    text: "text-red-600",    Icon: Bell },
}

export default function StatusBadge({ status, size = "sm" }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.queued
  const { label, bg, text, Icon } = config
  return (
    <span className={clsx(
      "inline-flex items-center gap-1 font-medium rounded transition-colors duration-200",
      bg, text,
      size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
    )}>
      <Icon size={size === "sm" ? 10 : 12} />
      {label}
    </span>
  )
}
