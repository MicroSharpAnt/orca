// Matches a PostHog project key or ingestion host; the brand name alone is a bot connector, not a sender.
export const USAGE_STATISTICS_SENDER_RE =
  /["'`]phc_[A-Za-z0-9_-]+["'`]|\b(?:us|eu|app)(?:\.i)?\.posthog\.com\b/
