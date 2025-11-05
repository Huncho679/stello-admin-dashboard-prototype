import { useState, useEffect } from 'react'
import { dashboardAPI } from './services/api'
import Dashboard from './components/Dashboard'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedCallId, setSelectedCallId] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const dashboardData = await dashboardAPI.getDashboardData()
        setData(dashboardData)
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <Dashboard
      data={data}
      selectedCallId={selectedCallId}
      onSelectCall={setSelectedCallId}
      onRefresh={async () => {
        const newData = await dashboardAPI.refreshData()
        setData(newData)
      }}
    />
  )
}

export default App
