import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import JobsTab from './components/JobsTab'
import CompaniesTab from './components/CompaniesTab'
import { api } from './lib/api'

const TABS = [
  { key: 'jobs', label: 'Jobs' },
  { key: 'companies', label: 'Companies' },
]

export default function App() {
  const [tab, setTab] = useState('jobs')
  const [companies, setCompanies] = useState([])
  const [jobs, setJobs] = useState([])
  const [stats, setStats] = useState({ companies: 0, new_jobs: 0, saved: 0, total: 0 })
  const [lastScan, setLastScan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadAll = useCallback(async () => {
    try {
      const [companiesData, jobsData, statsData] = await Promise.all([
        api.getCompanies(),
        api.getJobs(),
        api.getStats(),
      ])
      setCompanies(companiesData)
      setJobs(jobsData.map(j => ({
        ...j,
        isNew: j.is_new === 1,
        date: formatDate(j.date_found),
      })))
      setStats(statsData)
      setError(null)
    } catch (e) {
      setError('Cannot connect to backend. Make sure your Railway API is running.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadAll() }, [loadAll])

  function formatDate(isoString) {
    if (!isoString) return ''
    const d = new Date(isoString)
    const now = new Date()
    const diffH = Math.floor((now - d) / 3600000)
    const diffD = Math.floor((now - d) / 86400000)
    if (diffH < 1) return 'Just now'
    if (diffH < 24) return `${diffH}h ago`
    if (diffD === 1) return 'Yesterday'
    if (diffD < 7) return `${diffD} days ago`
    return d.toLocaleDateString()
  }

  async function handleSave(id) {
    const job = jobs.find(j => j.id === id)
    if (!job) return
    const newStatus = job.status === 'saved' ? 'unseen' : 'saved'
    await api.updateJobStatus(id, newStatus)
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: newStatus } : j))
    setStats(await api.getStats())
  }

  async function handleDismiss(id) {
    const job = jobs.find(j => j.id === id)
    if (!job) return
    const newStatus = job.status === 'dismissed' ? 'unseen' : 'dismissed'
    await api.updateJobStatus(id, newStatus)
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: newStatus } : j))
    setStats(await api.getStats())
  }

  async function handleAddCompany({ name, url }) {
    const newCompany = await api.addCompany(name, url)
    setCompanies(prev => [...prev, newCompany])
    setStats(await api.getStats())
  }

  async function handleRemoveCompany(id) {
    await api.deleteCompany(id)
    setCompanies(prev => prev.filter(c => c.id !== id))
    setStats(await api.getStats())
  }

  async function handleScan(done) {
    await api.triggerScan()
    const poll = setInterval(async () => {
      const { scanning } = await api.getScanStatus()
      if (!scanning) {
        clearInterval(poll)
        await loadAll()
        const now = new Date()
        setLastScan(now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0'))
        done()
      }
    }, 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-sm text-gray-400">Connecting to backend...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
            {error}
          </div>
        )}
        <Header onScan={handleScan} lastScan={lastScan} />
        <StatsBar stats={stats} />
        <div className="flex gap-1 mb-5 border-b border-gray-100">
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`text-sm px-4 py-2 border-b-2 -mb-px transition-colors
                ${tab === t.key ? 'border-gray-900 text-gray-900 font-medium' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>
              {t.label}
            </button>
          ))}
        </div>
        {tab === 'jobs' && <JobsTab jobs={jobs} onSave={handleSave} onDismiss={handleDismiss} />}
        {tab === 'companies' && <CompaniesTab companies={companies} onAdd={handleAddCompany} onRemove={handleRemoveCompany} />}
      </div>
    </div>
  )
}
