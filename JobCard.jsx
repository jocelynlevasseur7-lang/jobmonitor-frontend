import { Check, X, ExternalLink } from 'lucide-react'
import { getCompanyColor, getInitials } from '../lib/data'

export default function JobCard({ job, onSave, onDismiss }) {
  const colorClass = getCompanyColor(job.company)
  const initials = getInitials(job.company)

  return (
    <div className={`
      bg-white border rounded-xl px-4 py-3.5 flex items-center gap-3 transition-all
      ${job.status === 'saved' ? 'border-l-4 border-l-emerald-400 border-t-gray-100 border-r-gray-100 border-b-gray-100' : 'border-gray-100'}
      ${job.status === 'dismissed' ? 'opacity-40' : ''}
      hover:border-gray-200
    `}>
      {/* Company badge */}
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-medium flex-shrink-0 ${colorClass}`}>
        {initials}
      </div>

      {/* Job info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-medium text-gray-900 truncate">{job.title}</span>
          {job.isNew && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium flex-shrink-0">
              new
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>{job.company}</span>
          <span>·</span>
          <span>{job.location}</span>
          <span>·</span>
          <span>{job.date}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
          title="Open job"
        >
          <ExternalLink size={13} className="text-gray-400" />
        </a>
        <button
          onClick={() => onSave(job.id)}
          title="Save"
          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors
            ${job.status === 'saved'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
              : 'border-gray-100 hover:bg-gray-50 text-gray-400'
            }`}
        >
          <Check size={13} />
        </button>
        <button
          onClick={() => onDismiss(job.id)}
          title="Dismiss"
          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors
            ${job.status === 'dismissed'
              ? 'bg-red-50 border-red-200 text-red-500'
              : 'border-gray-100 hover:bg-gray-50 text-gray-400'
            }`}
        >
          <X size={13} />
        </button>
      </div>
    </div>
  )
}
