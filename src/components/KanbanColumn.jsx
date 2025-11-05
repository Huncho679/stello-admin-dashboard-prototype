import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import CallKanbanCard from './CallKanbanCard'

export default function KanbanColumn({ title, icon, subtitle, calls, onSelectCall, color }) {
  const getColumnBgColor = () => {
    switch (color) {
      case 'success':
        return 'bg-green-50'
      case 'warning':
        return 'bg-yellow-50'
      case 'destructive':
        return 'bg-red-50'
      case 'outline':
      default:
        return 'bg-gray-50'
    }
  }

  const getBorderColor = () => {
    switch (color) {
      case 'success':
        return 'border-green-200'
      case 'warning':
        return 'border-yellow-200'
      case 'destructive':
        return 'border-red-200'
      case 'outline':
      default:
        return 'border-gray-200'
    }
  }

  return (
    <Card className={`flex-shrink-0 w-80 ${getColumnBgColor()} border-2 ${getBorderColor()}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <div>
            <CardTitle className="text-sm">{title}</CardTitle>
            {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
          </div>
        </div>
        <p className="text-xs text-gray-600 mt-2">{calls.length} call{calls.length !== 1 ? 's' : ''}</p>
      </CardHeader>
      <CardContent className="space-y-2">
        {calls.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-xs text-gray-400">No calls in this category</p>
          </div>
        ) : (
          calls.map((call) => (
            <CallKanbanCard key={call.id} call={call} onSelectCall={onSelectCall} />
          ))
        )}
      </CardContent>
    </Card>
  )
}
