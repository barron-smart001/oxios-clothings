import type { Metadata } from 'next'
import AdminDashboard from '@/components/admin-dashboard'

export const metadata: Metadata = {
  title: 'Store admin | Princes Luxury',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminPage() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )

  return <AdminDashboard configured={configured} />
}
