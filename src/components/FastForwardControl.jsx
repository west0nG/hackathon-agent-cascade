import { Play, Pause, RotateCcw } from 'lucide-react'

export default function FastForwardControl({ isRunning, onStart, onReset, simulatedHours }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-lg border border-slate-200 px-4 py-3 flex items-center gap-3 slide-up-fade">
      <div className="text-xs text-slate-500">
        <span className="font-medium">Demo Mode</span>
        {simulatedHours > 0 && (
          <span className="ml-2 text-indigo-600 font-semibold">
            +{simulatedHours.toFixed(1)}h simulated
          </span>
        )}
      </div>
      <button
        onClick={isRunning ? onReset : onStart}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-colors ${
          isRunning
            ? 'bg-amber-500 text-white hover:bg-amber-600'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        {isRunning ? <Pause size={12} /> : <Play size={12} />}
        {isRunning ? 'Pause' : 'Fast Forward'}
      </button>
      {simulatedHours > 0 && (
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RotateCcw size={12} />
          Reset
        </button>
      )}
    </div>
  )
}
