import { useEffect, useRef } from 'react'

const SESSION_START = Date.now()

export function useSimulator(dispatch, cases, isFastForwarding, simulatedElapsedHours) {
  const intervalRef = useRef(null)
  const dispatchedTasksRef = useRef(new Set())
  const escalatedTasksRef = useRef(new Set())
  const simulatedHoursRef = useRef(simulatedElapsedHours)

  // Keep ref in sync
  simulatedHoursRef.current = simulatedElapsedHours

  // Handle staggered dispatch for "dispatching" cases
  useEffect(() => {
    cases.forEach(c => {
      if (c.status !== 'dispatching') return
      const queuedTasks = c.tasks.filter(t => t.status === 'queued')
      queuedTasks.forEach((task, index) => {
        const key = `dispatch-${task.taskId}`
        if (dispatchedTasksRef.current.has(key)) return
        dispatchedTasksRef.current.add(key)
        setTimeout(() => {
          dispatch({ type: 'DISPATCH_TASK', payload: { caseId: c.caseId, taskId: task.taskId } })
        }, index * 400)
      })
    })
  }, [cases, dispatch])

  // Main simulation tick
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    intervalRef.current = setInterval(() => {
      // Increment simulated hours
      const increment = isFastForwarding ? 0.5 : 0.5 / 60
      const newHours = simulatedHoursRef.current + increment
      dispatch({ type: 'SET_SIMULATED_HOURS', payload: { hours: newHours } })

      // Check tasks for escalation
      cases.forEach(c => {
        if (c.status !== 'active' && c.status !== 'dispatching') return

        c.tasks.forEach(task => {
          if (task.status !== 'dispatched' && task.status !== 'acknowledged') return
          if (task.dueByHours === 0) return
          if (task.escalationCount >= 2) return

          const escalationKey = `${task.taskId}-esc-${task.escalationCount}`
          if (escalatedTasksRef.current.has(escalationKey)) return

          let shouldEscalate = false

          if (isFastForwarding) {
            // For fast forward: use simulated hours as running clock
            // For seed tasks (dispatchedAt before session start): add real elapsed + simulated
            if (task.dispatchedAt) {
              const dispatchedTime = new Date(task.dispatchedAt).getTime()
              const realHoursElapsed = (Date.now() - dispatchedTime) / 3600000
              const totalElapsed = realHoursElapsed + newHours
              shouldEscalate = totalElapsed >= task.dueByHours
            } else {
              shouldEscalate = newHours >= task.dueByHours
            }
          } else {
            // Normal speed: use real wall clock
            if (task.dispatchedAt) {
              const dispatchedTime = new Date(task.dispatchedAt).getTime()
              const realHoursElapsed = (Date.now() - dispatchedTime) / 3600000
              shouldEscalate = realHoursElapsed >= task.dueByHours
            }
          }

          if (shouldEscalate) {
            escalatedTasksRef.current.add(escalationKey)
            dispatch({ type: 'ESCALATE_TASK', payload: { caseId: c.caseId, taskId: task.taskId } })
          }
        })
      })
    }, 500)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isFastForwarding, cases, dispatch])

  // Reset escalation tracking on simulation reset
  useEffect(() => {
    if (simulatedElapsedHours === 0) {
      escalatedTasksRef.current = new Set()
      dispatchedTasksRef.current = new Set()
    }
  }, [simulatedElapsedHours])
}
