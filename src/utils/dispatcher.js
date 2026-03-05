import { STAKEHOLDER_DIRECTORY } from '../data/mockData'

const TASK_LABELS = {
  it_provisioning:  "IT Provisioning",
  nda_signing:      "NDA Signing",
  badge_access:     "Badge Access",
  manager_approval: "Manager Approval",
  new_hire_welcome: "Welcome Message",
  new_hire_checkin: "Check-In",
}

export function generateMessage(taskType, hireName, role, assignee) {
  switch (taskType) {
    case 'it_provisioning':
      return `Hi ${STAKEHOLDER_DIRECTORY.it.slack} — we have a new ${role} joining soon. Please provision: MacBook Pro 14" (16GB RAM), GitHub org invite (username TBD), AWS dev account access, and Slack workspace add. Confirm when laptop is shipped. — Cascade (on behalf of HR)`

    case 'nda_signing':
      return `Hi Legal team — ${hireName} (${role}) is joining soon. Please send the NDA signing link to their personal email within 48 hours. Reply to this email when sent. — Cascade (on behalf of HR)`

    case 'badge_access':
      return `Hi Facilities — ${hireName} (${role}) is joining soon and will need badge access. Please set up access before their start date. — Cascade (on behalf of HR)`

    case 'manager_approval':
      return `Hi ${assignee} — ${hireName} joins your team soon. Please approve their system access (Jira, Confluence, internal GitHub repos) by clicking here: [Approve Access]. This request expires in 12 hours. — Cascade`

    case 'new_hire_welcome':
      return `Hi ${hireName}! Welcome to the team. We're thrilled to have you joining. Your manager will be in touch with Day 1 details. — Cascade (on behalf of HR)`

    case 'new_hire_checkin':
      return `Hi ${hireName}! Just checking in — how's your first week going? Let your HR coordinator know if you need anything. — Cascade (on behalf of HR)`

    default:
      return `Hi — action required for ${hireName}'s onboarding. Please respond at your earliest convenience. — Cascade (on behalf of HR)`
  }
}

export function generateNudgeMessage(taskType, hireName, assignee) {
  const label = TASK_LABELS[taskType] || taskType
  return `Hi ${assignee} — ${hireName}'s ${label} request is still open. Can you confirm status? This is time-sensitive. — HR Team`
}
