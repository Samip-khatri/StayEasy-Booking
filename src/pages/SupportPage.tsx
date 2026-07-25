import { useState } from 'react'
import Sidebar from '../components/dashboard/Sidebar'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import SupportForm from '../components/support/SupportForm'

export default function SupportPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8f9fb', fontFamily: "'Inter', sans-serif" }}>
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <DashboardHeader onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} title="Support Tickets" subtitle="Raise a Ticket" />
        <main style={{ padding: 24, flex: 1, overflow: 'auto' }}>
          <div style={{ maxWidth: 900 }}>
            <SupportForm />
          </div>
        </main>
      </div>
    </div>
  )
}
