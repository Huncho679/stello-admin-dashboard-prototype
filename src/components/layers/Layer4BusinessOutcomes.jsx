import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { dashboardAPI } from '@/services/api'
import { useEffect, useState } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CallOutcomeType } from '@/types'

const outcomeColors = {
  [CallOutcomeType.MEETING_BOOKED]: '#10b981',
  [CallOutcomeType.CALLBACK_SCHEDULED]: '#3b82f6',
  [CallOutcomeType.QUALIFIED]: '#8b5cf6',
  [CallOutcomeType.NOT_INTERESTED]: '#ef4444',
  [CallOutcomeType.WRONG_NUMBER]: '#6b7280',
  [CallOutcomeType.NO_ANSWER]: '#9ca3af',
  [CallOutcomeType.INFO_ONLY]: '#f59e0b',
}

export default function Layer4BusinessOutcomes({ data, detailed = false }) {
  const [trendData, setTrendData] = useState([])

  useEffect(() => {
    const loadTrends = async () => {
      const trends = await dashboardAPI.getTrendData(30)
      setTrendData(trends)
    }
    loadTrends()
  }, [])

  const { summary } = data
  const outcomeEntries = Object.entries(summary.outcomeCounts).map(([outcome, count]) => ({
    name: outcome.replace(/_/g, ' ').toUpperCase(),
    value: count,
    fill: outcomeColors[outcome],
  }))

  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Meetings Booked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{summary.outcomeCounts[CallOutcomeType.MEETING_BOOKED]}</div>
            <p className="text-xs text-gray-600 mt-1">Primary objective achieved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Callback Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{summary.outcomeCounts[CallOutcomeType.CALLBACK_SCHEDULED]}</div>
            <p className="text-xs text-gray-600 mt-1">Requires follow-up</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Qualification Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {((summary.qualifiedLeads / summary.totalCalls) * 100).toFixed(0)}%
            </div>
            <p className="text-xs text-gray-600 mt-1">
              {summary.qualifiedLeads} of {summary.totalCalls}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Trends Chart */}
      {trendData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Success Rate Trend</CardTitle>
            <CardDescription>Last 30 days performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="successRate"
                  stroke="#3b82f6"
                  name="Success Rate %"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Outcome Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Call Outcomes Distribution</CardTitle>
          <CardDescription>Breakdown of all call results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-8">
            <ResponsiveContainer width="40%" height={300}>
              <PieChart>
                <Pie
                  data={outcomeEntries}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {outcomeEntries.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="w-60 space-y-2">
              {outcomeEntries.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: entry.fill }}
                  ></div>
                  <span className="text-sm">{entry.name}</span>
                  <span className="text-sm font-medium ml-auto">{entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call Volume Trend */}
      {trendData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Call Volume Trend</CardTitle>
            <CardDescription>Daily call attempts</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="totalCalls" fill="#3b82f6" name="Total Calls" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
