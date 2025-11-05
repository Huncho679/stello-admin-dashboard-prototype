/**
 * API Service Layer
 * This layer abstracts data fetching from the mock data generators.
 * Replace these functions with actual API calls when ready.
 */

import { generateDashboardData, generateTrendData } from './mockData'

let cachedData = null

// Simulate API call with delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const dashboardAPI = {
  // Get all dashboard data (calls and aggregated metrics)
  getDashboardData: async (options = {}) => {
    await delay(300) // Simulate network latency
    if (!cachedData) {
      cachedData = generateDashboardData(options.numCalls || 156)
    }
    return cachedData
  },

  // Get trend data for charts
  getTrendData: async (days = 30) => {
    await delay(200)
    return generateTrendData(days)
  },

  // Get a specific call by ID
  getCallById: async (callId) => {
    await delay(150)
    const data = cachedData || (await this.getDashboardData())
    return data.calls.find((call) => call.id === callId)
  },

  // Search calls (can be extended with real search logic)
  searchCalls: async (query) => {
    await delay(200)
    const data = cachedData || (await this.getDashboardData())
    const queryLower = query.toLowerCase()
    return data.calls.filter(
      (call) =>
        call.leadName.toLowerCase().includes(queryLower) ||
        call.phoneNumber.includes(query) ||
        call.id.includes(query)
    )
  },

  // Filter calls
  filterCalls: async (filters = {}) => {
    await delay(200)
    const data = cachedData || (await this.getDashboardData())
    let filtered = data.calls

    if (filters.outcome) {
      filtered = filtered.filter((call) => call.outcome === filters.outcome)
    }

    if (filters.sentiment) {
      filtered = filtered.filter((call) => call.sentiment.overallSentiment === filters.sentiment)
    }

    if (filters.dateFrom && filters.dateTo) {
      filtered = filtered.filter((call) => {
        const callDate = new Date(call.timestamp)
        return callDate >= filters.dateFrom && callDate <= filters.dateTo
      })
    }

    return filtered
  },

  // Refresh data (call this when you need fresh mock data)
  refreshData: async (options = {}) => {
    cachedData = null
    return this.getDashboardData(options)
  },
}
