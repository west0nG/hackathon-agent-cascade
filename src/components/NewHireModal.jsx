import { useState } from 'react'
import { X } from 'lucide-react'

const INITIAL_FORM = {
  name: '',
  role: 'engineer',
  department: '',
  startDate: '',
  hiringManagerSlack: '',
}

export default function NewHireModal({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState(INITIAL_FORM)

  if (!isOpen) return null

  const isValid = form.name && form.department && form.startDate && form.hiringManagerSlack

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return
    const slack = form.hiringManagerSlack.startsWith('@')
      ? form.hiringManagerSlack
      : '@' + form.hiringManagerSlack
    onSubmit({ ...form, hiringManagerSlack: slack })
    setForm(INITIAL_FORM)
    onClose()
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 slide-up-fade">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">Add New Hire</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Alex Chen"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role *</label>
            <select
              value={form.role}
              onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="engineer">Engineer</option>
              <option value="sales">Sales</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Department *</label>
            <input
              type="text"
              value={form.department}
              onChange={e => setForm(f => ({ ...f, department: e.target.value }))}
              placeholder="Engineering"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Start Date *</label>
            <input
              type="date"
              value={form.startDate}
              min={today}
              onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Hiring Manager Slack *</label>
            <input
              type="text"
              value={form.hiringManagerSlack}
              onChange={e => setForm(f => ({ ...f, hiringManagerSlack: e.target.value }))}
              placeholder="@chris-wu"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="flex-1 px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Start Onboarding
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
