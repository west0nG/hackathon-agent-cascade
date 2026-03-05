export const STAKEHOLDER_DIRECTORY = {
  it: { slack: "@it-team", email: "it@company.com" },
  legal: { slack: "@legal-team", email: "legal@company.com" },
  facilities: { slack: "@facilities", email: "facilities@company.com" },
}

export const SEED_CASES = [
  {
    caseId: "case-alex-chen-20260310",
    hireId: "hire-001",
    name: "Alex Chen",
    role: "engineer",
    department: "Engineering",
    startDate: "2026-03-10",
    hiringManagerSlack: "@sarah-kim",
    status: "active",
    createdAt: "2026-03-03T10:00:00Z",
    tasks: [
      {
        taskId: "task-it-provisioning-case-alex-chen-20260310",
        caseId: "case-alex-chen-20260310",
        type: "it_provisioning",
        label: "IT Provisioning",
        assignee: "@it-team",
        channel: "slack",
        messageBody: "Hi @it-team — we have a new engineer joining on Mon Mar 10. Please provision: MacBook Pro 14\" (16GB RAM), GitHub org invite (username TBD), AWS dev account access, and Slack workspace add. Confirm when laptop is shipped. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T10:01:00Z",
            body: "Hi @it-team — we have a new engineer joining on Mon Mar 10. Please provision: MacBook Pro 14\" (16GB RAM), GitHub org invite (username TBD), AWS dev account access, and Slack workspace add. Confirm when laptop is shipped. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          },
          {
            sentAt: "2026-03-04T10:01:00Z",
            body: "Hi @it-team — Alex Chen's IT provisioning for Mar 10 start is now overdue. Please confirm status. — Cascade",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T10:01:00Z",
        dueByHours: 24,
        status: "overdue",
        acknowledgedAt: null,
        completedAt: null,
        escalationCount: 1,
        lastActivityAt: "2026-03-04T10:01:00Z"
      },
      {
        taskId: "task-nda-signing-case-alex-chen-20260310",
        caseId: "case-alex-chen-20260310",
        type: "nda_signing",
        label: "NDA Signing",
        assignee: "legal@company.com",
        channel: "email",
        messageBody: "Hi Legal team — Alex Chen (Engineer, Engineering) is joining on Mar 10. Please send the NDA signing link to alex.chen@personal.com within 48 hours. Reply to this email when sent. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T10:01:00Z",
            body: "Hi Legal team — Alex Chen (Engineer, Engineering) is joining on Mar 10. Please send the NDA signing link to alex.chen@personal.com within 48 hours. Reply to this email when sent. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T10:01:00Z",
        dueByHours: 48,
        status: "completed",
        acknowledgedAt: "2026-03-03T13:00:00Z",
        completedAt: "2026-03-03T18:00:00Z",
        escalationCount: 0,
        lastActivityAt: "2026-03-03T18:00:00Z"
      },
      {
        taskId: "task-badge-access-case-alex-chen-20260310",
        caseId: "case-alex-chen-20260310",
        type: "badge_access",
        label: "Badge Access",
        assignee: "facilities@company.com",
        channel: "email",
        messageBody: "Hi Facilities — Alex Chen (Engineer) is joining on Mar 10 and will need badge access to floors 2 and 3. Please set up access by Mar 9. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T10:01:00Z",
            body: "Hi Facilities — Alex Chen (Engineer) is joining on Mar 10 and will need badge access to floors 2 and 3. Please set up access by Mar 9. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T10:01:00Z",
        dueByHours: 24,
        status: "acknowledged",
        acknowledgedAt: "2026-03-03T11:30:00Z",
        completedAt: null,
        escalationCount: 0,
        lastActivityAt: "2026-03-03T11:30:00Z"
      },
      {
        taskId: "task-manager-approval-case-alex-chen-20260310",
        caseId: "case-alex-chen-20260310",
        type: "manager_approval",
        label: "Manager Approval",
        assignee: "@sarah-kim",
        channel: "slack",
        messageBody: "Hi @sarah-kim — Alex Chen joins your team on Mar 10. Please approve their system access (Jira, Confluence, internal GitHub repos) by clicking here: [Approve Access]. This request expires in 12 hours. — Cascade",
        messageLog: [
          {
            sentAt: "2026-03-03T10:01:00Z",
            body: "Hi @sarah-kim — Alex Chen joins your team on Mar 10. Please approve their system access (Jira, Confluence, internal GitHub repos) by clicking here: [Approve Access]. This request expires in 12 hours. — Cascade",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T10:01:00Z",
        dueByHours: 12,
        status: "completed",
        acknowledgedAt: "2026-03-03T11:00:00Z",
        completedAt: "2026-03-03T14:00:00Z",
        escalationCount: 0,
        lastActivityAt: "2026-03-03T14:00:00Z"
      },
      {
        taskId: "task-new-hire-welcome-case-alex-chen-20260310",
        caseId: "case-alex-chen-20260310",
        type: "new_hire_welcome",
        label: "Welcome Message",
        assignee: "alex.chen@personal.com",
        channel: "email",
        messageBody: "Hi Alex! Welcome to the team. We're thrilled to have you joining on Mar 10. Your manager @sarah-kim will be in touch with Day 1 details. See you Monday! — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T10:02:00Z",
            body: "Hi Alex! Welcome to the team. We're thrilled to have you joining on Mar 10. Your manager @sarah-kim will be in touch with Day 1 details. See you Monday! — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T10:02:00Z",
        dueByHours: 0,
        status: "dispatched",
        acknowledgedAt: null,
        completedAt: null,
        escalationCount: 0,
        lastActivityAt: "2026-03-03T10:02:00Z"
      }
    ]
  },
  {
    caseId: "case-priya-sharma-20260312",
    hireId: "hire-002",
    name: "Priya Sharma",
    role: "sales",
    department: "Sales",
    startDate: "2026-03-12",
    hiringManagerSlack: "@raj-patel",
    status: "active",
    createdAt: "2026-03-03T08:30:00Z",
    tasks: [
      {
        taskId: "task-it-provisioning-case-priya-sharma-20260312",
        caseId: "case-priya-sharma-20260312",
        type: "it_provisioning",
        label: "IT Provisioning",
        assignee: "@it-team",
        channel: "slack",
        messageBody: "Hi @it-team — we have a new sales rep joining on Wed Mar 12. Please provision: MacBook Air 13\" (8GB RAM), Salesforce CRM access, company Slack workspace add, and standard sales toolkit (Zoom, LinkedIn Sales Navigator). Confirm when setup is complete. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T08:32:00Z",
            body: "Hi @it-team — we have a new sales rep joining on Wed Mar 12. Please provision: MacBook Air 13\" (8GB RAM), Salesforce CRM access, company Slack workspace add, and standard sales toolkit (Zoom, LinkedIn Sales Navigator). Confirm when setup is complete. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T08:32:00Z",
        dueByHours: 24,
        status: "dispatched",
        acknowledgedAt: null,
        completedAt: null,
        escalationCount: 0,
        lastActivityAt: "2026-03-03T08:32:00Z"
      },
      {
        taskId: "task-nda-signing-case-priya-sharma-20260312",
        caseId: "case-priya-sharma-20260312",
        type: "nda_signing",
        label: "NDA Signing",
        assignee: "legal@company.com",
        channel: "email",
        messageBody: "Hi Legal team — Priya Sharma (Sales) is joining on Mar 12. Please send the NDA signing link to priya.sharma@personal.com within 48 hours. Reply to this email when sent. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T08:32:00Z",
            body: "Hi Legal team — Priya Sharma (Sales) is joining on Mar 12. Please send the NDA signing link to priya.sharma@personal.com within 48 hours. Reply to this email when sent. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T08:32:00Z",
        dueByHours: 48,
        status: "dispatched",
        acknowledgedAt: null,
        completedAt: null,
        escalationCount: 0,
        lastActivityAt: "2026-03-03T08:32:00Z"
      },
      {
        taskId: "task-badge-access-case-priya-sharma-20260312",
        caseId: "case-priya-sharma-20260312",
        type: "badge_access",
        label: "Badge Access",
        assignee: "facilities@company.com",
        channel: "email",
        messageBody: "Hi Facilities — Priya Sharma (Sales) is joining on Mar 12 and will need badge access to floors 1 and 4 (sales floor). Please set up access by Mar 11. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T08:32:00Z",
            body: "Hi Facilities — Priya Sharma (Sales) is joining on Mar 12 and will need badge access to floors 1 and 4 (sales floor). Please set up access by Mar 11. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T08:32:00Z",
        dueByHours: 24,
        status: "dispatched",
        acknowledgedAt: null,
        completedAt: null,
        escalationCount: 0,
        lastActivityAt: "2026-03-03T08:32:00Z"
      },
      {
        taskId: "task-manager-approval-case-priya-sharma-20260312",
        caseId: "case-priya-sharma-20260312",
        type: "manager_approval",
        label: "Manager Approval",
        assignee: "@raj-patel",
        channel: "slack",
        messageBody: "Hi @raj-patel — Priya Sharma joins your sales team on Mar 12. Please approve their system access (Salesforce, HubSpot, internal sales playbooks) by clicking here: [Approve Access]. This request expires in 12 hours. — Cascade",
        messageLog: [
          {
            sentAt: "2026-03-03T08:32:00Z",
            body: "Hi @raj-patel — Priya Sharma joins your sales team on Mar 12. Please approve their system access (Salesforce, HubSpot, internal sales playbooks) by clicking here: [Approve Access]. This request expires in 12 hours. — Cascade",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T08:32:00Z",
        dueByHours: 12,
        status: "dispatched",
        acknowledgedAt: null,
        completedAt: null,
        escalationCount: 0,
        lastActivityAt: "2026-03-03T08:32:00Z"
      },
      {
        taskId: "task-new-hire-welcome-case-priya-sharma-20260312",
        caseId: "case-priya-sharma-20260312",
        type: "new_hire_welcome",
        label: "Welcome Message",
        assignee: "priya.sharma@personal.com",
        channel: "email",
        messageBody: "Hi Priya! Welcome to the team. We're so excited to have you joining on Mar 12. Your manager @raj-patel will reach out with your Day 1 schedule and team intro details. Can't wait to see you! — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-03-03T08:32:00Z",
            body: "Hi Priya! Welcome to the team. We're so excited to have you joining on Mar 12. Your manager @raj-patel will reach out with your Day 1 schedule and team intro details. Can't wait to see you! — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-03-03T08:32:00Z",
        dueByHours: 0,
        status: "dispatched",
        acknowledgedAt: null,
        completedAt: null,
        escalationCount: 0,
        lastActivityAt: "2026-03-03T08:32:00Z"
      }
    ]
  },
  {
    caseId: "case-james-okafor-20260317",
    hireId: "hire-003",
    name: "James Okafor",
    role: "engineer",
    department: "Platform Engineering",
    startDate: "2026-03-17",
    hiringManagerSlack: "@mei-tanaka",
    status: "complete",
    createdAt: "2026-02-24T09:00:00Z",
    tasks: [
      {
        taskId: "task-it-provisioning-case-james-okafor-20260317",
        caseId: "case-james-okafor-20260317",
        type: "it_provisioning",
        label: "IT Provisioning",
        assignee: "@it-team",
        channel: "slack",
        messageBody: "Hi @it-team — we have a new engineer joining on Mon Mar 17. Please provision: MacBook Pro 14\" (32GB RAM), GitHub org invite, AWS dev + staging account access, and Slack workspace add. Confirm when laptop is shipped. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-02-24T09:01:00Z",
            body: "Hi @it-team — we have a new engineer joining on Mon Mar 17. Please provision: MacBook Pro 14\" (32GB RAM), GitHub org invite, AWS dev + staging account access, and Slack workspace add. Confirm when laptop is shipped. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-02-24T09:01:00Z",
        dueByHours: 24,
        status: "completed",
        acknowledgedAt: "2026-02-24T10:30:00Z",
        completedAt: "2026-02-25T14:00:00Z",
        escalationCount: 0,
        lastActivityAt: "2026-02-25T14:00:00Z"
      },
      {
        taskId: "task-nda-signing-case-james-okafor-20260317",
        caseId: "case-james-okafor-20260317",
        type: "nda_signing",
        label: "NDA Signing",
        assignee: "legal@company.com",
        channel: "email",
        messageBody: "Hi Legal team — James Okafor (Engineer, Platform Engineering) is joining on Mar 17. Please send the NDA signing link to james.okafor@personal.com within 48 hours. Reply to this email when sent. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-02-24T09:01:00Z",
            body: "Hi Legal team — James Okafor (Engineer, Platform Engineering) is joining on Mar 17. Please send the NDA signing link to james.okafor@personal.com within 48 hours. Reply to this email when sent. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-02-24T09:01:00Z",
        dueByHours: 48,
        status: "completed",
        acknowledgedAt: "2026-02-24T12:00:00Z",
        completedAt: "2026-02-24T17:30:00Z",
        escalationCount: 0,
        lastActivityAt: "2026-02-24T17:30:00Z"
      },
      {
        taskId: "task-badge-access-case-james-okafor-20260317",
        caseId: "case-james-okafor-20260317",
        type: "badge_access",
        label: "Badge Access",
        assignee: "facilities@company.com",
        channel: "email",
        messageBody: "Hi Facilities — James Okafor (Engineer, Platform Engineering) is joining on Mar 17 and will need badge access to floors 2, 3, and the server room (B1). Please set up access by Mar 16. — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-02-24T09:01:00Z",
            body: "Hi Facilities — James Okafor (Engineer, Platform Engineering) is joining on Mar 17 and will need badge access to floors 2, 3, and the server room (B1). Please set up access by Mar 16. — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-02-24T09:01:00Z",
        dueByHours: 24,
        status: "completed",
        acknowledgedAt: "2026-02-24T11:00:00Z",
        completedAt: "2026-02-26T10:00:00Z",
        escalationCount: 0,
        lastActivityAt: "2026-02-26T10:00:00Z"
      },
      {
        taskId: "task-manager-approval-case-james-okafor-20260317",
        caseId: "case-james-okafor-20260317",
        type: "manager_approval",
        label: "Manager Approval",
        assignee: "@mei-tanaka",
        channel: "slack",
        messageBody: "Hi @mei-tanaka — James Okafor joins your platform engineering team on Mar 17. Please approve their system access (Jira, Confluence, internal GitHub repos, PagerDuty) by clicking here: [Approve Access]. This request expires in 12 hours. — Cascade",
        messageLog: [
          {
            sentAt: "2026-02-24T09:01:00Z",
            body: "Hi @mei-tanaka — James Okafor joins your platform engineering team on Mar 17. Please approve their system access (Jira, Confluence, internal GitHub repos, PagerDuty) by clicking here: [Approve Access]. This request expires in 12 hours. — Cascade",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-02-24T09:01:00Z",
        dueByHours: 12,
        status: "completed",
        acknowledgedAt: "2026-02-24T09:45:00Z",
        completedAt: "2026-02-24T13:00:00Z",
        escalationCount: 0,
        lastActivityAt: "2026-02-24T13:00:00Z"
      },
      {
        taskId: "task-new-hire-welcome-case-james-okafor-20260317",
        caseId: "case-james-okafor-20260317",
        type: "new_hire_welcome",
        label: "Welcome Message",
        assignee: "james.okafor@personal.com",
        channel: "email",
        messageBody: "Hi James! Welcome to the team. We're thrilled to have you joining the Platform Engineering team on Mar 17. Your manager @mei-tanaka will be in touch with Day 1 logistics. Looking forward to having you on board! — Cascade (on behalf of HR)",
        messageLog: [
          {
            sentAt: "2026-02-24T09:02:00Z",
            body: "Hi James! Welcome to the team. We're thrilled to have you joining the Platform Engineering team on Mar 17. Your manager @mei-tanaka will be in touch with Day 1 logistics. Looking forward to having you on board! — Cascade (on behalf of HR)",
            sentBy: "cascade"
          }
        ],
        scheduledFor: null,
        dispatchedAt: "2026-02-24T09:02:00Z",
        dueByHours: 0,
        status: "completed",
        acknowledgedAt: null,
        completedAt: "2026-02-24T09:02:00Z",
        escalationCount: 0,
        lastActivityAt: "2026-02-24T09:02:00Z"
      }
    ]
  }
]
