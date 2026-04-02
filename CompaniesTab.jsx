import { useState } from 'react'
import { Plus } from 'lucide-react'
import CompanyCard from './CompanyCard'

export default function CompaniesTab({ companies, onAdd, onRemove }) {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  function handleAdd() {
    if (!name.trim()) { setError('Company name is required'); return }
    if (!url.trim() || !url.startsWith('http')) { setError('Please enter a valid URL (starting with https://)'); return }
    onAdd({ name: name.trim(), url: url.trim() })
    setName('')
    setUrl('')
    setError('')
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div>
      {/* Add form */}
      <div className="bg-white border border-gray-100 rounded-xl p-4 mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Add a company to watch</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Company name"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={handleKey}
            className="flex-1 text-sm px-3 py-2 border border-gray-100 rounded-lg focus:outline-none focus:border-gray-300 placeholder-gray-300"
          />
          <input
            type="url"
            placeholder="https://company.com/careers"
            value={url}
            onChange={e => setUrl(e.target.value)}
            onKeyDown={handleKey}
            className="flex-[2] text-sm px-3 py-2 border border-gray-100 rounded-lg focus:outline-none focus:border-gray-300 placeholder-gray-300"
          />
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 text-sm px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap"
          >
            <Plus size={14} />
            Add
          </button>
        </div>
        {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
      </div>

      {/* Companies grid */}
      {companies.length === 0 ? (
        <div className="text-center py-16 text-sm text-gray-400">
          No companies yet. Add one above to start monitoring.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {companies.map(c => (
            <CompanyCard key={c.id} company={c} onRemove={onRemove} />
          ))}
        </div>
      )}
    </div>
  )
}
