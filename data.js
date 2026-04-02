// Initial demo data — replace with real API calls later
export const INITIAL_COMPANIES = [
  { id: 1, name: 'Notion', url: 'https://www.notion.so/jobs', jobCount: 12, lastScan: '2h ago' },
  { id: 2, name: 'Linear', url: 'https://linear.app/careers', jobCount: 5, lastScan: '2h ago' },
  { id: 3, name: 'Figma', url: 'https://www.figma.com/careers/', jobCount: 8, lastScan: '2h ago' },
  { id: 4, name: 'Vercel', url: 'https://vercel.com/careers', jobCount: 6, lastScan: '2h ago' },
  { id: 5, name: 'Stripe', url: 'https://stripe.com/jobs', jobCount: 22, lastScan: '2h ago' },
]

export const INITIAL_JOBS = [
  { id: 1, company: 'Notion', title: 'Product Designer', url: 'https://notion.so/jobs', isNew: true, status: 'unseen', date: 'Today', location: 'Remote' },
  { id: 2, company: 'Notion', title: 'Growth Lead', url: 'https://notion.so/jobs', isNew: true, status: 'unseen', date: 'Today', location: 'San Francisco' },
  { id: 3, company: 'Linear', title: 'Senior Engineer', url: 'https://linear.app/careers', isNew: true, status: 'saved', date: 'Today', location: 'Remote' },
  { id: 4, company: 'Figma', title: 'Head of Product', url: 'https://figma.com/careers', isNew: false, status: 'unseen', date: 'Yesterday', location: 'New York' },
  { id: 5, company: 'Figma', title: 'Data Analyst', url: 'https://figma.com/careers', isNew: false, status: 'dismissed', date: 'Yesterday', location: 'Remote' },
  { id: 6, company: 'Vercel', title: 'DevRel Engineer', url: 'https://vercel.com/careers', isNew: false, status: 'unseen', date: '3 days ago', location: 'Remote' },
  { id: 7, company: 'Stripe', title: 'Product Manager', url: 'https://stripe.com/jobs', isNew: false, status: 'saved', date: '3 days ago', location: 'Dublin' },
  { id: 8, company: 'Stripe', title: 'Backend Engineer', url: 'https://stripe.com/jobs', isNew: false, status: 'unseen', date: '5 days ago', location: 'Remote' },
]

const BG_COLORS = [
  'bg-emerald-100 text-emerald-800',
  'bg-blue-100 text-blue-800',
  'bg-amber-100 text-amber-800',
  'bg-pink-100 text-pink-800',
  'bg-violet-100 text-violet-800',
  'bg-orange-100 text-orange-800',
  'bg-teal-100 text-teal-800',
]

export function getCompanyColor(name) {
  const idx = name.charCodeAt(0) % BG_COLORS.length
  return BG_COLORS[idx]
}

export function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}
