// ─────────────────────────────────────────────
// Replace this URL with your Railway backend URL
// after deploying. Example:
// https://jobmonitor-production.up.railway.app
// ─────────────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

async function request(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  if (res.status === 204) return null
  return res.json()
}

export const api = {
  // Stats
  getStats: () => request('GET', '/stats'),

  // Companies
  getCompanies: () => request('GET', '/companies'),
  addCompany: (name, url) => request('POST', '/companies', { name, url }),
  deleteCompany: (id) => request('DELETE', `/companies/${id}`),

  // Jobs
  getJobs: (status) => request('GET', `/jobs${status ? `?status=${status}` : ''}`),
  updateJobStatus: (id, status) => request('PATCH', `/jobs/${id}`, { status }),

  // Scan
  triggerScan: () => request('POST', '/scan'),
  getScanStatus: () => request('GET', '/scan/status'),
}
