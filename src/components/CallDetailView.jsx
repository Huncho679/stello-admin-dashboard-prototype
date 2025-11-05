import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs'
import { CallOutcomeType, SentimentType, ToolCallStatus } from '@/types'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const outcomeLabels = {
  [CallOutcomeType.MEETING_BOOKED]: { label: 'Meeting Booked', icon: '✓', color: 'success' },
  [CallOutcomeType.CALLBACK_SCHEDULED]: { label: 'Callback Scheduled', icon: '⏰', color: 'outline' },
  [CallOutcomeType.QUALIFIED]: { label: 'Qualified', icon: '✓', color: 'success' },
  [CallOutcomeType.NOT_INTERESTED]: { label: 'Not Interested', icon: '✗', color: 'default' },
  [CallOutcomeType.WRONG_NUMBER]: { label: 'Wrong Number', icon: '✗', color: 'default' },
  [CallOutcomeType.NO_ANSWER]: { label: 'No Answer', icon: '📞', color: 'default' },
  [CallOutcomeType.INFO_ONLY]: { label: 'Info Only', icon: 'ℹ️', color: 'outline' },
}

const sentimentLabels = {
  [SentimentType.POSITIVE]: { label: 'Positive', icon: '😊', color: 'success' },
  [SentimentType.NEUTRAL]: { label: 'Neutral', icon: '😐', color: 'warning' },
  [SentimentType.NEGATIVE]: { label: 'Negative', icon: '😞', color: 'destructive' },
}

export default function CallDetailView({ call, onBack }) {
  const [activeTab, setActiveTab] = useState('overview')

  const outcomeInfo = outcomeLabels[call.outcome]
  const sentimentInfo = sentimentLabels[call.sentiment.overallSentiment]
  const formatTime = (date) => new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  // Prepare sentiment timeline data
  const sentimentData = call.sentiment.sentimentTimeline.map((point) => ({
    time: `${point.time}s`,
    sentiment: point.score,
  }))

  // Prepare infrastructure data
  const infraData = [
    { metric: 'Response Time (ms)', value: call.infrastructure.responseTime, target: 200 },
    { metric: 'Audio Quality (%)', value: call.infrastructure.audioQuality, target: 85 },
    { metric: 'Connection Stability (%)', value: call.infrastructure.connectionStability, target: 95 },
  ]

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <div>
        <Button onClick={onBack} variant="outline">
          ← Back to Dashboard
        </Button>
      </div>

      {/* Call Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{call.leadName}</CardTitle>
              <CardDescription className="mt-2">
                Call ID: {call.id} | {formatDate(call.timestamp)} at {formatTime(call.timestamp)}
              </CardDescription>
            </div>
            <div className="text-right">
              <Badge variant={outcomeInfo.color} className="text-base mb-2">
                {outcomeInfo.icon} {outcomeInfo.label}
              </Badge>
              <p className="text-sm text-gray-600">
                Duration: {formatDuration(call.duration)}
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Outcome</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant={outcomeInfo.color}>{outcomeInfo.label}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Sentiment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{sentimentInfo.icon}</span>
              <Badge variant={sentimentInfo.color}>{sentimentInfo.label}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tool Calls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Badge variant="success">{call.agentExecution.successfulToolCalls}✓</Badge>
              {call.agentExecution.failedToolCalls > 0 && (
                <Badge variant="destructive">{call.agentExecution.failedToolCalls}✗</Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Connection Quality</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  call.infrastructure.audioQuality > 85
                    ? 'bg-green-500'
                    : call.infrastructure.audioQuality > 75
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                }`}
              ></div>
              <span className="text-sm font-medium">{call.infrastructure.audioQuality}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Layer Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sentiment">Layer 3</TabsTrigger>
          <TabsTrigger value="tools">Layer 2</TabsTrigger>
          <TabsTrigger value="infra">Layer 1</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Call Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-sm mb-2">Call Metrics</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <p className="text-xs text-gray-600">Duration</p>
                    <p className="text-lg font-bold mt-1">{formatDuration(call.duration)}</p>
                  </div>
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <p className="text-xs text-gray-600">Phone</p>
                    <p className="text-lg font-bold mt-1">{call.phoneNumber}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-sm mb-3">Key Observations</h4>
                <div className="space-y-2">
                  {call.sentiment.frustrationDetected && (
                    <div className="flex gap-2 p-2 bg-red-50 rounded border border-red-200">
                      <span>⚠️</span>
                      <p className="text-sm">Frustration was detected during the call</p>
                    </div>
                  )}
                  {call.sentiment.confusionDetected && (
                    <div className="flex gap-2 p-2 bg-yellow-50 rounded border border-yellow-200">
                      <span>❓</span>
                      <p className="text-sm">Confusion was detected during the call</p>
                    </div>
                  )}
                  {call.agentExecution.failedToolCalls > 0 && (
                    <div className="flex gap-2 p-2 bg-red-50 rounded border border-red-200">
                      <span>🔧</span>
                      <p className="text-sm">
                        {call.agentExecution.failedToolCalls} tool call(s) failed during execution
                      </p>
                    </div>
                  )}
                  {call.infrastructure.audioQuality < 80 && (
                    <div className="flex gap-2 p-2 bg-orange-50 rounded border border-orange-200">
                      <span>🔊</span>
                      <p className="text-sm">Audio quality was below target threshold</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Layer 3: Sentiment */}
        <TabsContent value="sentiment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Reaction Analysis</CardTitle>
              <CardDescription>Sentiment and emotional signals during the call</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-600 mb-2">Overall Sentiment</p>
                  <p className="text-3xl">{sentimentInfo.icon}</p>
                  <Badge variant={sentimentInfo.color} className="mt-2">
                    {sentimentInfo.label}
                  </Badge>
                </div>

                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-600 mb-2">Sentiment Score</p>
                  <p className="text-3xl font-bold">{call.sentiment.sentimentScore.toFixed(2)}</p>
                  <p className="text-xs text-gray-600 mt-1">Range: -1 to +1</p>
                </div>

                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <p className="text-xs text-gray-600 mb-2">Sentiment Events</p>
                  <div className="space-y-1 mt-2">
                    {call.sentiment.frustrationDetected && (
                      <Badge variant="destructive">Frustration</Badge>
                    )}
                    {call.sentiment.confusionDetected && (
                      <Badge variant="warning">Confusion</Badge>
                    )}
                    {call.sentiment.delightMoments > 0 && (
                      <Badge variant="success">Delight x{call.sentiment.delightMoments}</Badge>
                    )}
                  </div>
                </div>
              </div>

              {sentimentData.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm mb-3">Sentiment Timeline</h4>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={sentimentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis domain={[-1, 1]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="sentiment"
                        stroke="#3b82f6"
                        dot={{ r: 4 }}
                        name="Sentiment Score"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Layer 2: Tools */}
        <TabsContent value="tools" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tool Execution Details</CardTitle>
              <CardDescription>All tool calls made during this call</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-xs text-gray-600 mb-1">Successful</p>
                  <p className="text-3xl font-bold text-green-600">
                    {call.agentExecution.successfulToolCalls}
                  </p>
                </div>
                <div
                  className={`text-center p-4 rounded-lg border ${
                    call.agentExecution.failedToolCalls > 0
                      ? 'bg-red-50 border-red-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <p className="text-xs text-gray-600 mb-1">Failed</p>
                  <p
                    className={`text-3xl font-bold ${
                      call.agentExecution.failedToolCalls > 0 ? 'text-red-600' : 'text-gray-600'
                    }`}
                  >
                    {call.agentExecution.failedToolCalls}
                  </p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-gray-600 mb-1">Success Rate</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {call.agentExecution.successRate.toFixed(0)}%
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-3">Tool Execution Log</h4>
                <div className="space-y-2">
                  {call.agentExecution.toolCalls.map((tool, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border ${
                        tool.status === ToolCallStatus.SUCCESS
                          ? 'bg-green-50 border-green-200'
                          : 'bg-red-50 border-red-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">
                            {tool.status === ToolCallStatus.SUCCESS ? '✓' : '✗'}
                          </span>
                          <div>
                            <p className="font-medium text-sm">{tool.toolName}</p>
                            {tool.errorMessage && (
                              <p className="text-xs text-red-600 mt-1">{tool.errorMessage}</p>
                            )}
                          </div>
                        </div>
                        <Badge
                          variant={
                            tool.status === ToolCallStatus.SUCCESS ? 'success' : 'destructive'
                          }
                        >
                          {tool.executionTime}ms
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Layer 1: Infrastructure */}
        <TabsContent value="infra" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Infrastructure Metrics</CardTitle>
              <CardDescription>Technical performance during this call</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {infraData.map((metric) => (
                  <div key={metric.metric}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{metric.metric}</span>
                      <span className="text-sm font-bold">{metric.value}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          metric.value >= metric.target * 0.9
                            ? 'bg-green-500'
                            : metric.value >= metric.target * 0.8
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                        }`}
                        style={{
                          width: `${Math.min((metric.value / metric.target) * 100, 100)}%`,
                        }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Target: {metric.target} | Status:{' '}
                      {metric.value >= metric.target * 0.9
                        ? 'Good'
                        : metric.value >= metric.target * 0.8
                          ? 'Warning'
                          : 'Poor'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-sm mb-3">Detailed Metrics</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <p className="text-xs text-gray-600">Packet Loss</p>
                    <p className="text-lg font-bold mt-1">{call.infrastructure.packetLoss.toFixed(2)}%</p>
                  </div>
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <p className="text-xs text-gray-600">Jitter</p>
                    <p className="text-lg font-bold mt-1">{call.infrastructure.jitter.toFixed(0)}ms</p>
                  </div>
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <p className="text-xs text-gray-600">Audio Latency</p>
                    <p className="text-lg font-bold mt-1">{call.infrastructure.audioLatency}ms</p>
                  </div>
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <p className="text-xs text-gray-600">Call Drop Rate</p>
                    <p className="text-lg font-bold mt-1">{call.infrastructure.callDropRate.toFixed(2)}%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
