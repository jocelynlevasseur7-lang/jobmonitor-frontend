export default function StatsBar({ stats }) {
  const items = [
    { label: 'Companies watched', value: stats.companies },
    { label: 'New this week', value: stats.new_jobs, green: true },
    { label: 'Saved', value: stats.saved },
    { label: 'Total tracked', value: stats.total },
  ]
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {items.map(s => (
        <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1.5">{s.label}</div>
          <div className={`text-2xl font-medium ${s.green ? 'text-emerald-600' : 'text-gray-900'}`}>
            {s.value}
          </div>
        </div>
      ))}
    </div>
  )
}
