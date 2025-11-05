import {
  CallOutcomeType,
  SentimentType,
  ToolCallStatus,
  CallStatus,
} from '@/types'

// Helper functions
const generateRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const generateRandomFloat = (min, max) => Math.random() * (max - min) + min

const names = [
  'John Smith',
  'Sarah Johnson',
  'Mike Davis',
  'Emily Wilson',
  'Robert Brown',
  'Jessica Lee',
  'David Martinez',
  'Lisa Anderson',
]

const phoneNumbers = [
  '(555) 123-4567',
  '(555) 234-5678',
  '(555) 345-6789',
  '(555) 456-7890',
  '(555) 567-8901',
  '(555) 678-9012',
]

const outcomes = Object.values(CallOutcomeType)
const sentiments = Object.values(SentimentType)

// Mock Layer 4: Business Outcomes
export const generateCallOutcome = () => ({
  id: Math.random().toString(36).substr(2, 9),
  leadName: names[Math.floor(Math.random() * names.length)],
  phoneNumber: phoneNumbers[Math.floor(Math.random() * phoneNumbers.length)],
  outcome: outcomes[Math.floor(Math.random() * outcomes.length)],
  timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
  status: CallStatus.COMPLETED,
})

// Mock Layer 3: User Reaction/Sentiment
export const generateSentimentData = (callId) => ({
  callId,
  overallSentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
  sentimentScore: generateRandomFloat(-1, 1),
  sentimentTimeline: [
    { time: 0, score: generateRandomFloat(-1, 1), event: 'greeting' },
    { time: 45, score: generateRandomFloat(-1, 1), event: 'qualification' },
    { time: 180, score: generateRandomFloat(-1, 1), event: 'discussion' },
    { time: 240, score: generateRandomFloat(-1, 1), event: 'closing' },
  ],
  frustrationDetected: Math.random() > 0.7,
  confusionDetected: Math.random() > 0.8,
  delightMoments: generateRandomNumber(0, 2),
})

// Mock Layer 2: Agent Execution/Tool Calls
export const generateToolExecution = () => {
  const tools = ['CRM Lookup', 'Calendar Check', 'Lead Qualify', 'Send Email', 'Data Validation']
  return {
    toolName: tools[Math.floor(Math.random() * tools.length)],
    status: Math.random() > 0.15 ? ToolCallStatus.SUCCESS : ToolCallStatus.FAILED,
    executionTime: generateRandomNumber(50, 500),
    timestamp: new Date(),
    errorMessage: Math.random() > 0.7 ? 'API Timeout' : null,
  }
}

export const generateAgentExecution = (callId) => {
  const toolCalls = Array.from({ length: generateRandomNumber(2, 5) }, generateToolExecution)
  const successCount = toolCalls.filter((t) => t.status === ToolCallStatus.SUCCESS).length

  return {
    callId,
    toolCalls,
    totalToolCalls: toolCalls.length,
    successfulToolCalls: successCount,
    failedToolCalls: toolCalls.length - successCount,
    successRate: (successCount / toolCalls.length) * 100,
    realTimeFailures: toolCalls.filter((t) => t.status === ToolCallStatus.FAILED && Math.random() > 0.5).length,
    postCallFailures: toolCalls.filter((t) => t.status === ToolCallStatus.FAILED && Math.random() <= 0.5).length,
  }
}

// Mock Layer 1: Infrastructure
export const generateInfrastructureMetrics = (callId) => ({
  callId,
  responseTime: generateRandomNumber(150, 400),
  audioQuality: generateRandomNumber(70, 100),
  packetLoss: generateRandomFloat(0, 5),
  jitter: generateRandomFloat(0, 50),
  audioLatency: generateRandomNumber(100, 300),
  callDropRate: generateRandomFloat(0, 2),
  connectionStability: generateRandomNumber(80, 100),
})

// Generate complete call record with all layers
export const generateCompleteCall = () => {
  const call = generateCallOutcome()
  return {
    ...call,
    duration: generateRandomNumber(120, 480),
    sentiment: generateSentimentData(call.id),
    agentExecution: generateAgentExecution(call.id),
    infrastructure: generateInfrastructureMetrics(call.id),
  }
}

// Generate mock dashboard data
export const generateDashboardData = (numCalls = 156) => {
  const calls = Array.from({ length: numCalls }, generateCompleteCall)

  // Aggregate Layer 4 metrics
  const successCount = calls.filter((c) => c.outcome === CallOutcomeType.MEETING_BOOKED).length
  const qualifiedCount = calls.filter((c) => [CallOutcomeType.MEETING_BOOKED, CallOutcomeType.QUALIFIED].includes(c.outcome)).length

  return {
    calls,
    summary: {
      totalCalls: calls.length,
      connectedCalls: calls.filter((c) => c.status === CallStatus.COMPLETED).length,
      successfulCalls: successCount,
      qualifiedLeads: qualifiedCount,
      successRate: (successCount / calls.length) * 100,
      averageDuration: calls.reduce((sum, c) => sum + c.duration, 0) / calls.length,
      outcomeCounts: {
        [CallOutcomeType.MEETING_BOOKED]: calls.filter((c) => c.outcome === CallOutcomeType.MEETING_BOOKED).length,
        [CallOutcomeType.CALLBACK_SCHEDULED]: calls.filter((c) => c.outcome === CallOutcomeType.CALLBACK_SCHEDULED).length,
        [CallOutcomeType.QUALIFIED]: calls.filter((c) => c.outcome === CallOutcomeType.QUALIFIED).length,
        [CallOutcomeType.NOT_INTERESTED]: calls.filter((c) => c.outcome === CallOutcomeType.NOT_INTERESTED).length,
        [CallOutcomeType.WRONG_NUMBER]: calls.filter((c) => c.outcome === CallOutcomeType.WRONG_NUMBER).length,
        [CallOutcomeType.NO_ANSWER]: calls.filter((c) => c.outcome === CallOutcomeType.NO_ANSWER).length,
        [CallOutcomeType.INFO_ONLY]: calls.filter((c) => c.outcome === CallOutcomeType.INFO_ONLY).length,
      },
      sentimentCounts: {
        [SentimentType.POSITIVE]: calls.filter((c) => c.sentiment.overallSentiment === SentimentType.POSITIVE).length,
        [SentimentType.NEUTRAL]: calls.filter((c) => c.sentiment.overallSentiment === SentimentType.NEUTRAL).length,
        [SentimentType.NEGATIVE]: calls.filter((c) => c.sentiment.overallSentiment === SentimentType.NEGATIVE).length,
      },
    },
  }
}

// Generate time-series data for trends
export const generateTrendData = (days = 30) => {
  const data = []
  for (let i = 0; i < days; i++) {
    data.push({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      successRate: generateRandomNumber(30, 60),
      totalCalls: generateRandomNumber(150, 200),
      averageResponseTime: generateRandomNumber(150, 350),
      audioQuality: generateRandomNumber(75, 95),
    })
  }
  return data
}
