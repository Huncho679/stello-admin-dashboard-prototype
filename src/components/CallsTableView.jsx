import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { CallOutcomeType, SentimentType } from '@/types'

const outcomeLabels = {
  [CallOutcomeType.MEETING_BOOKED]: { label: 'Meeting Booked', icon: '✓', color: 'success' },
  [CallOutcomeType.CALLBACK_SCHEDULED]: { label: 'Callback Scheduled', icon: '⏰', color: 'outline' },
  [CallOutcomeType.QUALIFIED]: { label: 'Qualified', icon: '✓', color: 'success' },
  [CallOutcomeType.NOT_INTERESTED]: { label: 'Not Interested', icon: '✗', color: 'default' },
  [CallOutcomeType.WRONG_NUMBER]: { label: 'Wrong Number', icon: '✗', color: 'default' },
  [CallOutcomeType.NO_ANSWER]: { label: 'No Answer', icon: '📞', color: 'default' },
  [CallOutcomeType.INFO_ONLY]: { label: 'Info Only', icon: 'ℹ️', color: 'outline' },
}

const sentimentIcons = {
  [SentimentType.POSITIVE]: '😊',
  [SentimentType.NEUTRAL]: '😐',
  [SentimentType.NEGATIVE]: '😞',
}

export default function CallsTableView({ calls, onSelectCall, searchQuery, totalCalls }) {
  const recentCalls = calls.slice(0, 10)

  const displayTitle = searchQuery
    ? `Search Results (${calls.length} of ${totalCalls} calls)`
    : 'Recent Calls'

  const displayDescription = searchQuery
    ? `Showing calls matching "${searchQuery}"`
    : 'Last 10 completed calls'

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{displayTitle}</CardTitle>
        <CardDescription>{displayDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        {calls.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 text-sm mb-2">No calls found matching your search.</p>
            <p className="text-gray-500 text-xs">Try searching for a different name, phone number, or call ID.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Time</th>
                  <th className="text-left py-3 px-4 font-medium">Lead</th>
                  <th className="text-left py-3 px-4 font-medium">Outcome</th>
                  <th className="text-left py-3 px-4 font-medium">Sentiment</th>
                  <th className="text-left py-3 px-4 font-medium">Duration</th>
                  <th className="text-left py-3 px-4 font-medium">Issues</th>
                  <th className="text-left py-3 px-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentCalls.map((call) => {
                  const outcomeInfo = outcomeLabels[call.outcome]
                  const hasIssues = call.agentExecution.failedToolCalls > 0 || call.sentiment.frustrationDetected

                  return (
                    <tr key={call.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm">{formatDate(call.timestamp)}</td>
                      <td className="py-3 px-4">{formatTime(call.timestamp)}</td>
                      <td className="py-3 px-4 font-medium">{call.leadName}</td>
                      <td className="py-3 px-4">
                        <Badge variant={outcomeInfo.color}>
                          {outcomeInfo.icon} {outcomeInfo.label}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-lg">
                        {sentimentIcons[call.sentiment.overallSentiment]}
                      </td>
                      <td className="py-3 px-4">{formatDuration(call.duration)}</td>
                      <td className="py-3 px-4">
                        {hasIssues ? (
                          <Badge variant="default">
                            ⚠️ {call.agentExecution.failedToolCalls}
                          </Badge>
                        ) : (
                          <span className="text-gray-600">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onSelectCall(call.id)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
