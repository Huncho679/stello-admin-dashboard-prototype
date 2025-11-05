import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'

export default function SummaryMetrics({ summary }) {
  const getStatusColor = (rate) => {
    if (rate >= 50) return 'success'
    if (rate >= 35) return 'warning'
    return 'default'
  }

  const formatMetric = (value) => {
    if (typeof value === 'number') {
      return value.toFixed(0)
    }
    return value
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Success Rate Card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
          <CardDescription>Meeting booked rate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{formatMetric(summary.successRate)}%</div>
          <Badge variant={getStatusColor(summary.successRate)} className="mt-2">
            {summary.successfulCalls} of {summary.totalCalls} calls
          </Badge>
        </CardContent>
      </Card>

      {/* Total Calls Card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
          <CardDescription>Connected calls</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{summary.connectedCalls}</div>
          <p className="text-xs text-gray-600 mt-2">
            {summary.totalCalls} total attempts
          </p>
        </CardContent>
      </Card>

      {/* Qualified Leads Card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Qualified Leads</CardTitle>
          <CardDescription>Meetings + qualified</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{summary.qualifiedLeads}</div>
          <Badge variant="outline" className="mt-2">
            {((summary.qualifiedLeads / summary.totalCalls) * 100).toFixed(0)}% qualification
          </Badge>
        </CardContent>
      </Card>

      {/* Avg Duration Card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
          <CardDescription>Call length</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{(summary.averageDuration / 60).toFixed(1)}m</div>
          <p className="text-xs text-gray-600 mt-2">
            {Math.round(summary.averageDuration)}s per call
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
