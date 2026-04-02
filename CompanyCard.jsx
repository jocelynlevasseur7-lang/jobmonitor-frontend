import { Trash2, ExternalLink } from 'lucide-react'
import { getCompanyColor, getInitials } from '../lib/data'

export default function CompanyCard({ company, onRemove }) {
  const colorClass = getCompanyColor(company.name)
  const initials = getInitials(company.name)

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-medium ${colorClass}`}>
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-gray-900">{company.name}</div>
          <div className="text-xs text-gray-400 truncate">{company.url}</div>
        </div>
        <button
          onClick={() => onRemove(company.id)}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 hover:text-red-500 text-gray-300 transition-colors"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50 text-xs text-gray-400">
        <span>
          <span className="font-medium text-gray-700">{company.jobCount}</span> jobs found
        </span>
        <span>Last scan: <span className="text-gray-600">{company.lastScan}</span></span>
        <a
          href={company.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-gray-600 transition-colors"
        >
          <ExternalLink size={11} />
          Visit
        </a>
      </div>
    </div>
  )
}
