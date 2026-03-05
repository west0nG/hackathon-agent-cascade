import { STAKEHOLDER_DIRECTORY } from '../data/mockData'
import { generateMessage } from './dispatcher'

const TASK_TYPES = {
  it_provisioning:  { label: "IT Provisioning",  dueByHours: 24, channel: "slack" },
  nda_signing:      { label: "NDA Signing",       dueByHours: 48, channel: "email" },
  badge_access:     { label: "Badge Access",      dueByHours: 24, channel: "email" },
  manager_approval: { label: "Manager Approval",  dueByHours: 12, channel: "slack" },
  new_hire_welcome: { label: "Welcome Message",   dueByHours:  0, channel: "email" },
}

function derivePersonalEmail(name) {
  return name.toLowerCase().replace(/\s+/g, '.') + '@personal.com'
}

export function getTasksForRole(role, caseId, hiringManagerSlack, name) {
  const now = new Date().toISOString()

  const assignees = {
    it_provisioning:  STAKEHOLDER_DIRECTORY.it.slack,
    nda_signing:      STAKEHOLDER_DIRECTORY.legal.email,
    badge_access:     STAKEHOLDER_DIRECTORY.facilities.email,
    manager_approval: hiringManagerSlack,
    new_hire_welcome: derivePersonalEmail(name),
  }

  return Object.entries(TASK_TYPES).map(([type, config]) => {
    const taskId = `task-${type.replace(/_/g, '-')}-${caseId}`
    const assignee = assignees[type]
    const messageBody = generateMessage(type, name, role, assignee)

    return {
      taskId,
      caseId,
      type,
      label: config.label,
      assignee,
      channel: config.channel,
      messageBody,
      messageLog: [
        {
          sentAt: now,
          body: messageBody,
          sentBy: "cascade"
        }
      ],
      scheduledFor: null,
      dispatchedAt: null,
      dueByHours: config.dueByHours,
      status: "queued",
      acknowledgedAt: null,
      completedAt: null,
      escalationCount: 0,
      lastActivityAt: now,
    }
  })
}
