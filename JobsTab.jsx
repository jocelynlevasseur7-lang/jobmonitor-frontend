import { useState } from 'react'
import { Search } from 'lucide-react'
import JobCard from './JobCard'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'saved', label: 'Saved' },
  { key: 'dismissed', label: 'Dismissed' },
]

export default function JobsTab({ jobs, onSave, onDismiss }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = jobs.filter(j => {
    if (filter === 'new') return j.isNew && j.status !== 'dismissed'
    if (filter === 'saved') return j.status === 'saved'
    if (filter === 'dismissed') return j.status === 'dismissed'
    return j.status !== 'dismissed'
  }).filter(j =>
    !search || j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.company.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
          <input
            type="text"
            placeholder="Search jobs or companies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-sm bg-white border border-gray-100 rounded-lg focus:outline-none focus:border-gray-300 placeholder-gray-300"
          />
        </div>
        <div className="flex gap-1.5">
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors
                ${filter === f.key
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-500 border-gray-100 hover:border-gray-200'
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Status row */}
      <div className="flex items-center justify-between mb-3 text-xs text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
          Monitoring active
        </span>
        <span>{filtered.length} job{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Job list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-sm text-gray-400">
          No jobs match this filter.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onSave={onSave}
              onDismiss={onDismiss}
            />
          ))}
        </div>
      )}
    </div>
  )
}
