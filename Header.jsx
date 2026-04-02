import { useState } from 'react'
import { RefreshCw } from 'lucide-react'

export default function Header({ onScan, lastScan }) {
  const [scanning, setScanning] = useState(false)

  function handleScan() {
    setScanning(true)
    onScan(() => setScanning(false))
  }

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
        </div>
        <div>
          <h1 className="text-base font-medium text-gray-900 leading-none">
            Job Monitor
            <span className="text-xs text-gray-400 font-normal ml-2">beta</span>
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {lastScan && (
          <span className="text-xs text-gray-400">Last scan {lastScan}</span>
        )}
        <button
          onClick={handleScan}
          disabled={scanning}
          className="flex items-center gap-2 text-sm px-3 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-60 transition-colors"
        >
          <RefreshCw size={13} className={scanning ? 'animate-spin' : ''} />
          {scanning ? 'Scanning...' : 'Scan now'}
        </button>
      </div>
    </div>
  )
}
