import { useState } from 'react'
import { CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import CallsTableView from './CallsTableView'
import CallsKanbanBoard from './CallsKanbanBoard'

export default function CallsList({ calls, onSelectCall, searchQuery, onSearchChange, searchResultCount, totalCalls }) {
  const [viewMode, setViewMode] = useState('table') // 'table' or 'kanban'
  const [selectedDate, setSelectedDate] = useState('') // Date filter

  // Filter calls by selected date
  const filteredByDate = selectedDate
    ? calls.filter((call) => {
        // Parse call timestamp to YYYY-MM-DD format
        const callDate = new Date(call.timestamp)
        const callYear = callDate.getFullYear()
        const callMonth = String(callDate.getMonth() + 1).padStart(2, '0')
        const callDay = String(callDate.getDate()).padStart(2, '0')
        const callDateString = `${callYear}-${callMonth}-${callDay}`

        return callDateString === selectedDate
      })
    : calls

  return (
    <div>
      {/* Filters and View Toggle */}
      <div className="flex flex-col gap-4 mb-4">
        {/* View Toggle and Date Filter Row */}
        <div className="flex gap-3 items-center flex-wrap justify-between">
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'table' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('table')}
            >
              📋 Table
            </Button>
            <Button
              variant={viewMode === 'kanban' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('kanban')}
            >
              📊 Kanban
            </Button>
          </div>

          {/* Date Filter and Search Bar - grouped on the right */}
          <div className="flex gap-3 items-center">
            {/* Date Filter */}
            <div className="flex items-center gap-2">
              <label htmlFor="dateFilter" className="text-sm font-medium text-gray-700">
                Filter by Date:
              </label>
              <input
                id="dateFilter"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {selectedDate && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDate('')}
                >
                  Clear Date
                </Button>
              )}
            </div>

            {/* Search Bar */}
            <Input
              placeholder="Search by name, phone, or call ID..."
              className="w-64"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        {/* Filter Status */}
        {selectedDate && (
          <div className="text-sm text-gray-600">
            Showing {filteredByDate.length} call{filteredByDate.length !== 1 ? 's' : ''} from {(() => {
              const [year, month, day] = selectedDate.split('-')
              const dateObj = new Date(year, parseInt(month) - 1, parseInt(day))
              return dateObj.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })
            })()}
          </div>
        )}
      </div>

      {/* Conditional Rendering */}
      {viewMode === 'table' ? (
        <CallsTableView
          calls={filteredByDate}
          onSelectCall={onSelectCall}
          searchQuery={searchQuery}
          totalCalls={totalCalls}
        />
      ) : (
        <CallsKanbanBoard
          calls={filteredByDate}
          onSelectCall={onSelectCall}
          searchQuery={searchQuery}
          totalCalls={totalCalls}
        />
      )}
    </div>
  )
}
