import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { SentimentType } from '@/types'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const sentimentColors = {
  [SentimentType.POSITIVE]: '#10b981',
  [SentimentType.NEUTRAL]: '#f59e0b',
  [SentimentType.NEGATIVE]: '#ef4444',
}

const sentimentLabels = {
  [SentimentType.POSITIVE]: 'Positive',
  [SentimentType.NEUTRAL]: 'Neutral',
  [SentimentType.NEGATIVE]: 'Negative',
}

export default function Layer3UserReaction({ data }) {
  const { summary, calls } = data

  const sentimentCounts = summary.sentimentCounts
  const sentimentEntries = Object.entries(sentimentCounts).map(([sentiment, count]) => ({
    name: sentimentLabels[sentiment],
    value: count,
    fill: sentimentColors[sentiment],
    sentiment,
  }))

  const frustrationCount = calls.filter((c) => c.sentiment.frustrationDetected).length
  const confusionCount = calls.filter((c) => c.sentiment.confusionDetected).length
  const delightCount = calls.reduce((sum, c) => sum + c.sentiment.delightMoments, 0)

  // Group by outcome sentiment for correlation
  const outcomeCorrelation = [
    { outcome: 'Meetings', positive: 0, neutral: 0, negative: 0 },
    { outcome: 'Callbacks', positive: 0, neutral: 0, negative: 0 },
    { outcome: 'Not Interested', positive: 0, neutral: 0, negative: 0 },
  ]

  calls.forEach((call) => {
    const sentiment = call.sentiment.overallSentiment
    if (call.outcome === 'meeting_booked') {
      outcomeCorrelation[0][sentiment]++
    } else if (call.outcome === 'callback_scheduled') {
      outcomeCorrelation[1][sentiment]++
    } else if (call.outcome === 'not_interested') {
      outcomeCorrelation[2][sentiment]++
    }
  })

  return (
    <div className="space-y-6">
      {/* Key Sentiment Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Positive Sentiment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{sentimentCounts[SentimentType.POSITIVE]}</div>
            <Badge variant="success" className="mt-2">
              {((sentimentCounts[SentimentType.POSITIVE] / calls.length) * 100).toFixed(0)}% of calls
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Neutral Sentiment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{sentimentCounts[SentimentType.NEUTRAL]}</div>
            <Badge variant="warning" className="mt-2">
              {((sentimentCounts[SentimentType.NEUTRAL] / calls.length) * 100).toFixed(0)}% of calls
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Negative Sentiment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{sentimentCounts[SentimentType.NEGATIVE]}</div>
            <Badge variant="destructive" className="mt-2">
              {((sentimentCounts[SentimentType.NEGATIVE] / calls.length) * 100).toFixed(0)}% of calls
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Negative Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Frustration:</span>
                <span className="font-medium">{frustrationCount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Confusion:</span>
                <span className="font-medium">{confusionCount}</span>
              </div>
              <div className="flex justify-between text-sm mt-2 pt-2 border-t border-gray-200">
                <span>Delight Moments:</span>
                <span className="font-medium text-green-600">{delightCount}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sentiment Distribution Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Sentiment Distribution</CardTitle>
          <CardDescription>Overall user reaction across all calls</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-8">
            <ResponsiveContainer width="40%" height={300}>
              <PieChart>
                <Pie
                  data={sentimentEntries}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sentimentEntries.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="w-60 space-y-3">
              {sentimentEntries.map((entry) => (
                <div key={entry.name}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: entry.fill }}
                    ></div>
                    <span className="text-sm font-medium">{entry.name}</span>
                    <span className="text-sm ml-auto">{entry.value}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 mt-1">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(entry.value / calls.length) * 100}%`,
                        backgroundColor: entry.fill,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sentiment vs Outcome Correlation */}
      <Card>
        <CardHeader>
          <CardTitle>Sentiment Impact on Outcomes</CardTitle>
          <CardDescription>How sentiment correlates with business results</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={outcomeCorrelation}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="outcome" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="positive" stackId="a" fill={sentimentColors[SentimentType.POSITIVE]} name="Positive" />
              <Bar dataKey="neutral" stackId="a" fill={sentimentColors[SentimentType.NEUTRAL]} name="Neutral" />
              <Bar dataKey="negative" stackId="a" fill={sentimentColors[SentimentType.NEGATIVE]} name="Negative" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Key Sentiment Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <span className="text-xl">✨</span>
              <div>
                <p className="font-medium text-sm">Positive Engagement</p>
                <p className="text-xs text-gray-600">
                  {((sentimentCounts[SentimentType.POSITIVE] / calls.length) * 100).toFixed(0)}% of calls show positive sentiment
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
              <span className="text-xl">⚠️</span>
              <div>
                <p className="font-medium text-sm">Frustration Detection</p>
                <p className="text-xs text-gray-600">
                  {frustrationCount} calls with detected frustration - may require follow-up
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <span className="text-xl">❓</span>
              <div>
                <p className="font-medium text-sm">Confusion Detected</p>
                <p className="text-xs text-gray-600">
                  {confusionCount} calls showing signs of confusion during conversation
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
