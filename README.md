# Cascade

> Built by Hackathon Agents

## What is this?

**Cascade** is a multi-agent onboarding orchestration platform that helps HR coordinators at scaling tech companies eliminate manual administrative work by automatically dispatching, tracking, and esc

## Solution

HR coordinators stop being the manual relay node between IT, legal, facilities, and hiring managers. Every task is automatically dispatched on hire confirmation, every overdue item is automatically escalated, and the coordinator sees the real-time status of every new hire's onboarding without opening a single email thread. The coordinator's job becomes reviewing exceptions, not initiating and chasing every action.

---

## Tech Stack

- **Framework**: React 18 + Vite
- **UI**: Tailwind CSS (via @tailwindcss/vite plugin)
- **Router**: react-router-dom v6
- **Additional Dependencies**:
  - `date-fns` — date formatting and relative time calculations (start date countdowns, task due window calculations, "2h ago" timestamps)
  - `lucide-react` — icon set for status chips, action buttons, and sidebar navigation (no SVG files to maintain)
  - `clsx` — conditional className composition for status-based color variants across task chips and case cards
- **AI/API Strategy**: All data is simulated via mock state with realistic setTimeout delays. The "Fast Forward" demo control compresses 24h of task state transitions into 10 seconds by advancing a simulated clock. No real Slack, email, or HRIS API calls are made.

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
demo/
├── src/
│   ├── components/
│   │   ├── CaseCard.jsx          # Onboarding case summary card with readiness bar
│   │   ├── TaskChip.jsx          # Individual task status indicator with expand/action
│   │   ├── ExceptionsPanel.jsx   # Filtered view of overdue/escalated tasks only
│   │   ├── StatusBadge.jsx       # Color-coded status pill (dispatched/completed/overdue/escalated)
│   │   ├── ReadinessBar.jsx      # Progress bar showing completed/total tasks
│   │   ├── MetricStrip.jsx       # Top summary: active cases, exceptions, next start date
│   │   ├── NewHireModal.jsx      # 5-field form modal to trigger a new onboarding case
│   │   ├── TaskDetail.jsx        # Expanded task view with message log and action buttons
│   │   └── FastForwardControl.jsx # Demo control to simulate time passing
│   ├── pages/
│   │   └── Dashboard.jsx         # Single-page coordinator dashboard (all modules rendered here)
│   ├── data/
│   │   └── mockData.js           # Seed data: initial cases, task templates by role, stakeholder directory
│   ├── hooks/
│   │   ├── useCaseStore.js       # Central state management via useReducer for all OnboardingCase records
│   │   └── useSimulator.js       # Simulated time engine: triggers status transitions on interval
│   ├── utils/
│   │   ├── taskTemplates.js      # Role-based task template factory (engineer/sales/other)
│   │   └── dispatcher.js         # Simulated dispatch logic: generates message bodies, fakes send delays
│   ├── App.jsx                   # Router setup (single route "/" to Dashboard)
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Tailwind base import
├── index.html
├── package.json
└── vite.config.js
```

---

*This project was built autonomously by Hackathon Agents — an AI system that discovers problems, designs products, and builds demos without human intervention.*
