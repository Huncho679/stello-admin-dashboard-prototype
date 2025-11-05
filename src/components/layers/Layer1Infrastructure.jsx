import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function Layer1Infrastructure({ data }) {
  const { calls } = data

  // Aggregate infrastructure metrics
  let totalResponseTime = 0
  let totalAudioQuality = 0
  let totalPacketLoss = 0
  let totalJitter = 0
  let totalCallDropRate = 0
  let totalConnStability = 0

  calls.forEach((call) => {
    const infra = call.infrastructure
    totalResponseTime += infra.responseTime
    totalAudioQuality += infra.audioQuality
    totalPacketLoss += infra.packetLoss
    totalJitter += infra.jitter
    totalCallDropRate += infra.callDropRate
    totalConnStability += infra.connectionStability
  })

  const avgResponseTime = totalResponseTime / calls.length
  const avgAudioQuality = totalAudioQuality / calls.length
  const avgPacketLoss = totalPacketLoss / calls.length
  const avgJitter = totalJitter / calls.length
  const avgCallDropRate = totalCallDropRate / calls.length
  const avgConnStability = totalConnStability / calls.length

  // Generate timeline data for charts
  const timelineData = calls.slice(0, 20).map((call, idx) => ({
    time: `Call ${idx + 1}`,
    responseTime: call.infrastructure.responseTime,
    audioQuality: call.infrastructure.audioQuality,
    packetLoss: call.infrastructure.packetLoss,
  }))

  const getStatus = (value, thresholds) => {
    if (value >= thresholds.good) return { color: 'success', label: 'Good' }
    if (value >= thresholds.warning) return { color: 'warning', label: 'Warning' }
    return { color: 'destructive', label: 'Poor' }
  }

  const responseTimeStatus = getStatus(avgResponseTime, { good: 200, warning: 300 })
  const audioQualityStatus = getStatus(avgAudioQuality, { good: 85, warning: 75 })
  const packetLossStatus =
    avgPacketLoss < 1
      ? { color: 'success', label: 'Good' }
      : avgPacketLoss < 3
        ? { color: 'warning', label: 'Warning' }
        : { color: 'destructive', label: 'Poor' }
  const stabilityStatus = getStatus(avgConnStability, { good: 95, warning: 85 })

  return (
    <div className="space-y-6">
      {/* Key Infrastructure Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgResponseTime.toFixed(0)}ms</div>
            <Badge variant={responseTimeStatus.color} className="mt-2">
              {responseTimeStatus.label}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Audio Quality</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgAudioQuality.toFixed(0)}%</div>
            <Badge variant={audioQualityStatus.color} className="mt-2">
              {audioQualityStatus.label}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Packet Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgPacketLoss.toFixed(2)}%</div>
            <Badge variant={packetLossStatus.color} className="mt-2">
              {packetLossStatus.label}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Stability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgConnStability.toFixed(0)}%</div>
            <Badge variant={stabilityStatus.color} className="mt-2">
              {stabilityStatus.label}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Health Status Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle>System Health Status</CardTitle>
          <CardDescription>Traffic light indicators for infrastructure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Audio Quality', status: audioQualityStatus.color, value: avgAudioQuality.toFixed(0) },
              { name: 'Response Time', status: responseTimeStatus.color, value: avgResponseTime.toFixed(0) },
              { name: 'Packet Loss', status: packetLossStatus.color, value: avgPacketLoss.toFixed(2) },
              { name: 'Jitter', status: 'success', value: avgJitter.toFixed(0) },
              { name: 'Call Stability', status: stabilityStatus.color, value: avgConnStability.toFixed(0) },
              { name: 'Drop Rate', status: 'success', value: avgCallDropRate.toFixed(2) },
            ].map((metric) => (
              <div key={metric.name} className="text-center p-4 border border-gray-200 rounded-lg">
                <div
                  className={`w-4 h-4 rounded-full mx-auto mb-2 ${
                    metric.status === 'success'
                      ? 'bg-green-500'
                      : metric.status === 'warning'
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                  }`}
                ></div>
                <p className="text-xs font-medium">{metric.name}</p>
                <p className="text-sm font-bold mt-1">{metric.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Response Time Trend */}
      {timelineData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Response Time Trend</CardTitle>
            <CardDescription>Latency across recent calls (Target: &lt;200ms)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="responseTime"
                  stroke="#3b82f6"
                  name="Response Time (ms)"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Audio Quality Trend */}
      {timelineData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Audio Quality Timeline</CardTitle>
            <CardDescription>Quality score across recent calls (Target: &gt;85%)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="audioQuality" fill="#10b981" name="Audio Quality %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Detailed Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Infrastructure Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Response Time</span>
                <span className="text-sm">{avgResponseTime.toFixed(0)}ms</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">
                Time between caller stops speaking and AI starts responding
              </p>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${avgResponseTime < 200 ? 'bg-green-500' : avgResponseTime < 300 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${Math.min((avgResponseTime / 400) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Jitter</span>
                <span className="text-sm">{avgJitter.toFixed(2)}ms</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">
                Variance in packet arrival times (Lower is better)
              </p>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-green-500"
                  style={{ width: `${Math.max(100 - (avgJitter / 50) * 100, 0)}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Call Drop Rate</span>
                <span className="text-sm">{avgCallDropRate.toFixed(2)}%</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">
                Percentage of calls that disconnect unexpectedly
              </p>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-green-500"
                  style={{ width: `${Math.max(100 - (avgCallDropRate / 5) * 100, 0)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Infrastructure Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {avgResponseTime > 250 && (
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm font-medium">⚠️ Response Time High</p>
                <p className="text-xs text-gray-600">
                  Consider optimizing inference models or adding server capacity
                </p>
              </div>
            )}
            {avgAudioQuality < 85 && (
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm font-medium">🔴 Audio Quality Issues</p>
                <p className="text-xs text-gray-600">
                  Review codec settings and network conditions
                </p>
              </div>
            )}
            {avgPacketLoss > 2 && (
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm font-medium">🔴 High Packet Loss</p>
                <p className="text-xs text-gray-600">
                  Network stability issues detected. Check ISP and CDN configuration
                </p>
              </div>
            )}
            {avgConnStability < 95 && (
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm font-medium">⚠️ Connection Stability</p>
                <p className="text-xs text-gray-600">
                  Implement better error recovery and reconnection logic
                </p>
              </div>
            )}
            {avgResponseTime <= 250 && avgAudioQuality >= 85 && avgPacketLoss <= 2 && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-medium">✅ Infrastructure Healthy</p>
                <p className="text-xs text-gray-600">
                  All metrics are within acceptable ranges
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
