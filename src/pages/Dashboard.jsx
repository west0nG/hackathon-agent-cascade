import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCaseStore } from '../hooks/useCaseStore'
import { useSimulator } from '../hooks/useSimulator'
import MetricStrip from '../components/MetricStrip'
import ExceptionsPanel from '../components/ExceptionsPanel'
import CaseCard from '../components/CaseCard'
import NewHireModal from '../components/NewHireModal'
import FastForwardControl from '../components/FastForwardControl'

export default function Dashboard() {
  const { state, dispatch } = useCaseStore()
  const [modalOpen, setModalOpen] = useState(false)

  useSimulator(dispatch, state.cases, state.isFastForwarding, state.simulatedElapsedHours)

  const activeCases = state.cases.filter(
    c => c.status !== 'complete' && c.status !== 'failed'
  ).length

  const exceptions = state.cases.flatMap(c =>
    c.tasks
      .filter(t => t.status === 'overdue' || t.status === 'escalated')
      .map(task => ({ case: c, task }))
  )
  const exceptionCount = exceptions.length

  const nextStartDate = state.cases
    .filter(c => c.status !== 'complete')
    .map(c => c.startDate)
    .sort()[0] || null

  const handleNudge = (caseId, taskId) => {
    dispatch({ type: 'MANUAL_NUDGE', payload: { caseId, taskId } })
  }

  const handleResolve = (caseId, taskId) => {
    dispatch({ type: 'RESOLVE_TASK', payload: { caseId, taskId } })
  }

  const handleCreateCase = (hireInput) => {
    dispatch({ type: 'CREATE_CASE', payload: { hireInput } })
  }

  const handleStartFastForward = () => {
    dispatch({ type: 'START_FAST_FORWARD' })
  }

  const handleReset = () => {
    dispatch({ type: 'RESET_SIMULATION' })
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col fade-in">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Cascade</h1>
          <p className="text-sm text-slate-500">Onboarding Orchestration</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} />
          New Hire
        </button>
      </header>

      {/* Metric strip */}
      <MetricStrip
        activeCases={activeCases}
        exceptionCount={exceptionCount}
        nextStartDate={nextStartDate}
      />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Exceptions panel */}
        <aside className="w-80 border-r border-slate-200 bg-white flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-base font-semibold text-slate-900">Exceptions</h2>
            <p className="text-xs text-slate-500 mt-0.5">Items needing your attention</p>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ExceptionsPanel
              exceptions={exceptions}
              onNudge={handleNudge}
              onResolve={handleResolve}
            />
          </div>
        </aside>

        {/* Right: Case cards */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">Active Onboardings</h2>
            <span className="text-sm text-slate-500">{state.cases.length} total</span>
          </div>
          <div className="space-y-4">
            {state.cases.map(c => (
              <CaseCard
                key={c.caseId}
                case={c}
                onNudge={handleNudge}
                onResolve={handleResolve}
                defaultExpanded={
                  c.status === 'active' &&
                  c.tasks.some(t => t.status === 'overdue' || t.status === 'escalated')
                }
              />
            ))}
          </div>
        </main>
      </div>

      {/* Modal */}
      <NewHireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateCase}
      />

      {/* Fast forward control */}
      <FastForwardControl
        isRunning={state.isFastForwarding}
        onStart={handleStartFastForward}
        onReset={handleReset}
        simulatedHours={state.simulatedElapsedHours}
      />
    </div>
  )
}
