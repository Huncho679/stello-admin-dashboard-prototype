// Layer 1: Infrastructure Types
export const InfrastructureMetricType = {
  RESPONSE_TIME: 'response_time',
  AUDIO_QUALITY: 'audio_quality',
  PACKET_LOSS: 'packet_loss',
  JITTER: 'jitter',
  CALL_DROP_RATE: 'call_drop_rate',
}

// Layer 2: Agent Execution Types
export const ToolCallStatus = {
  SUCCESS: 'success',
  FAILED: 'failed',
  TIMEOUT: 'timeout',
  RETRY: 'retry',
}

// Layer 3: User Reaction Types
export const SentimentType = {
  POSITIVE: 'positive',
  NEUTRAL: 'neutral',
  NEGATIVE: 'negative',
}

// Layer 4: Business Outcomes Types
export const CallOutcomeType = {
  MEETING_BOOKED: 'meeting_booked',
  CALLBACK_SCHEDULED: 'callback_scheduled',
  QUALIFIED: 'qualified',
  NOT_INTERESTED: 'not_interested',
  WRONG_NUMBER: 'wrong_number',
  NO_ANSWER: 'no_answer',
  INFO_ONLY: 'info_only',
}

export const CallStatus = {
  COMPLETED: 'completed',
  IN_PROGRESS: 'in_progress',
  FAILED: 'failed',
}
