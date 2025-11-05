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

const sentimentConfig = {
  [SentimentType.POSITIVE]: { label: 'Positive', icon: '😊', color: 'success' },
  [SentimentType.NEUTRAL]: { label: 'Neutral', icon: '😐', color: 'outline' },
  [SentimentType.NEGATIVE]: { label: 'Negative', icon: '😞', color: 'destructive' },
}

const timeOfDayConfig = {
  morning: { label: 'Morning', icon: '🌅', range: '6am-12pm', color: 'outline' },
  afternoon: { label: 'Afternoon', icon: '☀️', range: '12pm-6pm', color: 'outline' },
  evening: { label: 'Evening', icon: '🌆', range: '6pm-10pm', color: 'outline' },
  night: { label: 'Night', icon: '🌙', range: '10pm-6am', color: 'outline' },
}

const getTimeOfDay = (timestamp) => {
  const hour = new Date(timestamp).getHours()

  if (hour >= 6 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 22) return 'evening'
  return 'night'
}

const sortCalls = (calls) => {
  return [...calls].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
}

export const groupByOutcomes = (calls) => {
  const groups = {
    [CallOutcomeType.MEETING_BOOKED]: [],
    [CallOutcomeType.CALLBACK_SCHEDULED]: [],
    [CallOutcomeType.QUALIFIED]: [],
    [CallOutcomeType.NOT_INTERESTED]: [],
    [CallOutcomeType.WRONG_NUMBER]: [],
    [CallOutcomeType.NO_ANSWER]: [],
    [CallOutcomeType.INFO_ONLY]: [],
  }

  calls.forEach((call) => {
    if (groups[call.outcome]) {
      groups[call.outcome].push(call)
    }
  })

  return Object.entries(groups).map(([outcome, callList]) => ({
    id: outcome,
    title: outcomeLabels[outcome].label,
    icon: outcomeLabels[outcome].icon,
    color: outcomeLabels[outcome].color,
    calls: sortCalls(callList),
  }))
}

export const groupBySentiments = (calls) => {
  const groups = {
    [SentimentType.POSITIVE]: [],
    [SentimentType.NEUTRAL]: [],
    [SentimentType.NEGATIVE]: [],
  }

  calls.forEach((call) => {
    const sentiment = call.sentiment.overallSentiment
    if (groups[sentiment]) {
      groups[sentiment].push(call)
    }
  })

  return Object.entries(groups).map(([sentiment, callList]) => ({
    id: sentiment,
    title: sentimentConfig[sentiment].label,
    icon: sentimentConfig[sentiment].icon,
    color: sentimentConfig[sentiment].color,
    calls: sortCalls(callList),
  }))
}

export const groupByIssues = (calls) => {
  const hasIssuesCalls = []
  const noIssuesCalls = []

  calls.forEach((call) => {
    const hasIssues = call.agentExecution.failedToolCalls > 0 || call.sentiment.frustrationDetected

    if (hasIssues) {
      hasIssuesCalls.push(call)
    } else {
      noIssuesCalls.push(call)
    }
  })

  return [
    {
      id: 'has-issues',
      title: 'Has Issues',
      icon: '⚠️',
      color: 'warning',
      calls: sortCalls(hasIssuesCalls),
    },
    {
      id: 'no-issues',
      title: 'No Issues',
      icon: '✓',
      color: 'success',
      calls: sortCalls(noIssuesCalls),
    },
  ]
}

export const groupByTimeOfDay = (calls) => {
  const groups = {
    morning: [],
    afternoon: [],
    evening: [],
    night: [],
  }

  calls.forEach((call) => {
    const timeOfDay = getTimeOfDay(call.timestamp)
    groups[timeOfDay].push(call)
  })

  return Object.entries(groups).map(([timeOfDay, callList]) => ({
    id: timeOfDay,
    title: timeOfDayConfig[timeOfDay].label,
    icon: timeOfDayConfig[timeOfDay].icon,
    subtitle: timeOfDayConfig[timeOfDay].range,
    color: timeOfDayConfig[timeOfDay].color,
    calls: sortCalls(callList),
  }))
}
