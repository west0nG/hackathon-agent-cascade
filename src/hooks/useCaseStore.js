import { createContext, useContext, useReducer } from 'react'
import { SEED_CASES } from '../data/mockData'
import { getTasksForRole } from '../utils/taskTemplates'
import { generateNudgeMessage } from '../utils/dispatcher'
import { slugify } from '../utils/formatters'

const initialState = {
  cases: SEED_CASES,
  isFastForwarding: false,
  simulatedElapsedHours: 0,
}

function allTasksCompleted(tasks) {
  return tasks.length > 0 && tasks.every(t => t.status === 'completed')
}

function reducer(state, action) {
  switch (action.type) {
    case 'CREATE_CASE': {
      const { hireInput } = action.payload
      const { name, role, department, startDate, hiringManagerSlack } = hireInput
      const slug = slugify(name, startDate)
      const caseId = `case-${slug}`
      const hireId = `hire-${Date.now()}`
      const now = new Date().toISOString()

      const tasks = getTasksForRole(role, caseId, hiringManagerSlack, name)

      const newCase = {
        caseId,
        hireId,
        name,
        role,
        department,
        startDate,
        hiringManagerSlack,
        status: 'dispatching',
        tasks,
        createdAt: now,
      }

      return {
        ...state,
        cases: [newCase, ...state.cases],
      }
    }

    case 'START_DISPATCHING': {
      const { caseId } = action.payload
      return {
        ...state,
        cases: state.cases.map(c =>
          c.caseId === caseId ? { ...c, status: 'dispatching' } : c
        ),
      }
    }

    case 'DISPATCH_TASK': {
      const { caseId, taskId } = action.payload
      const now = new Date().toISOString()
      return {
        ...state,
        cases: state.cases.map(c => {
          if (c.caseId !== caseId) return c
          const updatedTasks = c.tasks.map(t =>
            t.taskId === taskId
              ? { ...t, status: 'dispatched', dispatchedAt: now, lastActivityAt: now }
              : t
          )
          const newStatus = c.status === 'dispatching' || c.status === 'initiated' ? 'active' : c.status
          return { ...c, tasks: updatedTasks, status: newStatus }
        }),
      }
    }

    case 'UPDATE_TASK_STATUS': {
      const { caseId, taskId, status, timestamp } = action.payload
      const now = timestamp || new Date().toISOString()
      return {
        ...state,
        cases: state.cases.map(c => {
          if (c.caseId !== caseId) return c
          const updatedTasks = c.tasks.map(t => {
            if (t.taskId !== taskId) return t
            const updates = { status, lastActivityAt: now }
            if (status === 'acknowledged') updates.acknowledgedAt = now
            if (status === 'completed') updates.completedAt = now
            return { ...t, ...updates }
          })
          return { ...c, tasks: updatedTasks }
        }),
      }
    }

    case 'ESCALATE_TASK': {
      const { caseId, taskId } = action.payload
      const now = new Date().toISOString()
      return {
        ...state,
        cases: state.cases.map(c => {
          if (c.caseId !== caseId) return c
          const updatedTasks = c.tasks.map(t => {
            if (t.taskId !== taskId) return t
            if (t.escalationCount >= 2) return t
            const newCount = t.escalationCount + 1
            const newStatus = newCount === 1 ? 'overdue' : 'escalated'
            const nudgeMsg = generateNudgeMessage(t.type, c.name, t.assignee)
            return {
              ...t,
              escalationCount: newCount,
              status: newStatus,
              lastActivityAt: now,
              messageLog: [
                ...t.messageLog,
                { sentAt: now, body: nudgeMsg, sentBy: 'cascade' }
              ],
            }
          })
          return { ...c, tasks: updatedTasks }
        }),
      }
    }

    case 'RESOLVE_TASK': {
      const { caseId, taskId } = action.payload
      const now = new Date().toISOString()
      return {
        ...state,
        cases: state.cases.map(c => {
          if (c.caseId !== caseId) return c
          const updatedTasks = c.tasks.map(t =>
            t.taskId === taskId
              ? { ...t, status: 'completed', completedAt: now, lastActivityAt: now }
              : t
          )
          const newStatus = allTasksCompleted(updatedTasks) ? 'complete' : c.status
          return { ...c, tasks: updatedTasks, status: newStatus }
        }),
      }
    }

    case 'MANUAL_NUDGE': {
      const { caseId, taskId } = action.payload
      const now = new Date().toISOString()
      return {
        ...state,
        cases: state.cases.map(c => {
          if (c.caseId !== caseId) return c
          const updatedTasks = c.tasks.map(t => {
            if (t.taskId !== taskId) return t
            const nudgeMsg = generateNudgeMessage(t.type, c.name, t.assignee)
            const newCount = Math.min(t.escalationCount + 1, 2)
            return {
              ...t,
              escalationCount: newCount,
              lastActivityAt: now,
              messageLog: [
                ...t.messageLog,
                { sentAt: now, body: nudgeMsg, sentBy: 'coordinator' }
              ],
            }
          })
          return { ...c, tasks: updatedTasks }
        }),
      }
    }

    case 'SET_SIMULATED_HOURS': {
      return { ...state, simulatedElapsedHours: action.payload.hours }
    }

    case 'START_FAST_FORWARD': {
      return { ...state, isFastForwarding: true }
    }

    case 'STOP_FAST_FORWARD': {
      return { ...state, isFastForwarding: false }
    }

    case 'RESET_SIMULATION': {
      return {
        cases: SEED_CASES,
        isFastForwarding: false,
        simulatedElapsedHours: 0,
      }
    }

    default:
      return state
  }
}

export const CaseStoreContext = createContext(null)

export function CaseStoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <CaseStoreContext.Provider value={{ state, dispatch }}>
      {children}
    </CaseStoreContext.Provider>
  )
}

export function useCaseStore() {
  return useContext(CaseStoreContext)
}
