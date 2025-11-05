import { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import KanbanColumn from './KanbanColumn'
import {
  groupByOutcomes,
  groupBySentiments,
  groupByIssues,
  groupByTimeOfDay,
} from '@/utils/kanbanGrouping'

export default function CallsKanbanBoard({ calls, onSelectCall, searchQuery, totalCalls }) {
  const [groupBy, setGroupBy] = useState('outcomes')

  const getGroupedData = () => {
    switch (groupBy) {
      case 'outcomes':
        return groupByOutcomes(calls)
      case 'sentiments':
        return groupBySentiments(calls)
      case 'issues':
        return groupByIssues(calls)
      case 'timeOfDay':
        return groupByTimeOfDay(calls)
      default:
        return groupByOutcomes(calls)
    }
  }

  const columns = getGroupedData()

  const displayTitle = searchQuery
    ? `Search Results (${calls.length} of ${totalCalls} calls)`
    : 'Recent Calls'

  const displayDescription = searchQuery ? `Showing calls matching "${searchQuery}"` : 'All calls'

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
          <div>
            <Tabs value={groupBy} onValueChange={setGroupBy} className="w-full">
              <TabsList className="grid w-full max-w-2xl grid-cols-4 mb-6">
                <TabsTrigger value="outcomes">Outcomes</TabsTrigger>
                <TabsTrigger value="sentiments">Sentiments</TabsTrigger>
                <TabsTrigger value="issues">Issues</TabsTrigger>
                <TabsTrigger value="timeOfDay">Time of Day</TabsTrigger>
              </TabsList>

              <TabsContent value="outcomes" className="mt-0">
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {columns.map((column) => (
                    <KanbanColumn
                      key={column.id}
                      title={column.title}
                      icon={column.icon}
                      calls={column.calls}
                      color={column.color}
                      onSelectCall={onSelectCall}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="sentiments" className="mt-0">
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {columns.map((column) => (
                    <KanbanColumn
                      key={column.id}
                      title={column.title}
                      icon={column.icon}
                      calls={column.calls}
                      color={column.color}
                      onSelectCall={onSelectCall}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="issues" className="mt-0">
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {columns.map((column) => (
                    <KanbanColumn
                      key={column.id}
                      title={column.title}
                      icon={column.icon}
                      calls={column.calls}
                      color={column.color}
                      onSelectCall={onSelectCall}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="timeOfDay" className="mt-0">
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {columns.map((column) => (
                    <KanbanColumn
                      key={column.id}
                      title={column.title}
                      icon={column.icon}
                      subtitle={column.subtitle}
                      calls={column.calls}
                      color={column.color}
                      onSelectCall={onSelectCall}
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
