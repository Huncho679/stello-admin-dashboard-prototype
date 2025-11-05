import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'

const sentimentIcons = {
  POSITIVE: '😊',
  NEUTRAL: '😐',
  NEGATIVE: '😞',
}

export default function CallKanbanCard({ call, onSelectCall }) {
  const hasIssues = call.agentExecution.failedToolCalls > 0 || call.sentiment.frustrationDetected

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
    <Card
      className="mb-2 cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onSelectCall(call.id)}
    >
      <CardContent className="p-3">
        {/* Lead Name and Sentiment */}
        <div className="flex items-start justify-between mb-2">
          <div className="font-medium text-sm flex-1">{call.leadName}</div>
          <div className="text-lg ml-2">{sentimentIcons[call.sentiment.overallSentiment]}</div>
        </div>

        {/* Date and Time */}
        <div className="text-xs text-gray-500 mb-1">{formatDate(call.timestamp)}</div>
        <div className="text-xs text-gray-600 mb-2">{formatTime(call.timestamp)}</div>

        {/* Duration and Issue Indicator */}
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-600">{formatDuration(call.duration)}</div>
          {hasIssues && <Badge variant="warning">⚠️</Badge>}
        </div>
      </CardContent>
    </Card>
  )
}
