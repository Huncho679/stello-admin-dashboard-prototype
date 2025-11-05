import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { ToolCallStatus } from '@/types'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

export default function Layer2AgentExecution({ data }) {
  const { calls } = data

  // Aggregate tool data
  const toolStats = {}

  calls.forEach((call) => {
    call.agentExecution.toolCalls.forEach((tool) => {
      if (!toolStats[tool.toolName]) {
        toolStats[tool.toolName] = {
          name: tool.toolName,
          total: 0,
          success: 0,
          failed: 0,
          avgTime: 0,
          times: [],
        }
      }
      toolStats[tool.toolName].total++
      toolStats[tool.toolName].times.push(tool.executionTime)
      if (tool.status === ToolCallStatus.SUCCESS) {
        toolStats[tool.toolName].success++
      } else {
        toolStats[tool.toolName].failed++
      }
    })
  })

  const toolsArray = Object.values(toolStats).map((tool) => ({
    ...tool,
    successRate: (tool.success / tool.total) * 100,
    avgTime: tool.times.reduce((a, b) => a + b, 0) / tool.times.length,
  }))

  const realTimeFailures = calls.reduce((sum, c) => sum + c.agentExecution.realTimeFailures, 0)
  const postCallFailures = calls.reduce((sum, c) => sum + c.agentExecution.postCallFailures, 0)
  const totalToolCalls = calls.reduce((sum, c) => sum + c.agentExecution.totalToolCalls, 0)
  const successfulCalls = calls.reduce((sum, c) => sum + c.agentExecution.successfulToolCalls, 0)

  const chartData = toolsArray.map((tool) => ({
    name: tool.name,
    'Success Rate': tool.successRate,
  }))

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Tool Calls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalToolCalls}</div>
            <p className="text-xs text-gray-600 mt-1">Across all calls</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Successful Calls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{successfulCalls}</div>
            <Badge variant="success" className="mt-2">
              {((successfulCalls / totalToolCalls) * 100).toFixed(0)}% success
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Real-time Failures</CardTitle>
            <CardDescription>During calls</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{realTimeFailures}</div>
            <p className="text-xs text-gray-600 mt-1">Impacts user experience</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Post-call Failures</CardTitle>
            <CardDescription>After calls</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{postCallFailures}</div>
            <p className="text-xs text-gray-600 mt-1">Affects data integrity</p>
          </CardContent>
        </Card>
      </div>

      {/* Tool Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Tool Success Rates</CardTitle>
          <CardDescription>Performance of each integration</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {toolsArray.map((tool) => {
            const isLowPerforming = tool.successRate < 85
            return (
              <div key={tool.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{tool.name}</p>
                    <p className="text-xs text-gray-600">
                      {tool.success} success, {tool.failed} failed
                    </p>
                  </div>
                  <Badge variant={isLowPerforming ? 'default' : 'success'}>
                    {tool.successRate.toFixed(0)}%
                  </Badge>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${isLowPerforming ? 'bg-red-500' : 'bg-green-500'}`}
                    style={{ width: `${tool.successRate}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600">
                  Avg execution: {tool.avgTime.toFixed(0)}ms
                </p>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Tool Performance Chart */}
      {chartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Tool Success Rate Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toFixed(0)}%`} />
                <Bar dataKey="Success Rate" fill="#3b82f6">
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry['Success Rate'] >= 85 ? '#10b981' : '#ef4444'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Failure Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Failure Types & Frequency</CardTitle>
          <CardDescription>Common failure causes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium text-sm">Real-time Tool Failures</p>
                <Badge variant="destructive">{realTimeFailures}</Badge>
              </div>
              <p className="text-xs text-gray-600">
                These failures occur during the call and directly impact the user experience. Priority: HIGH
              </p>
            </div>

            <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium text-sm">Post-call Failures</p>
                <Badge variant="warning">{postCallFailures}</Badge>
              </div>
              <p className="text-xs text-gray-600">
                These occur after the call completes and may cause data integrity issues. Priority: MEDIUM
              </p>
            </div>

            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium text-sm">Common Issues</p>
                <span className="text-sm">API Timeout, Invalid Data, Missing Fields</span>
              </div>
              <p className="text-xs text-gray-600">
                Review error logs to identify patterns and update error handling
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tool Call Workflow */}
      <Card>
        <CardHeader>
          <CardTitle>Tool Call Patterns</CardTitle>
          <CardDescription>Most common tool usage sequences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">
              Common workflow: CRM Lookup → Calendar Check → Lead Qualify → Send Email
            </p>
            <div className="flex gap-2 flex-wrap mt-4">
              {['CRM Lookup', 'Calendar Check', 'Lead Qualify', 'Send Email'].map((tool, idx) => (
                <div key={tool} className="flex items-center gap-2">
                  <Badge variant="outline">{tool}</Badge>
                  {idx < 3 && <span className="text-gray-600">→</span>}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
