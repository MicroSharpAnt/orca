import type { LegacyJournalRetirementClaimParams } from '#shared/remote-runtime/protocol/legacy-journal-retirement-relay'

/** Usage statistics are removed, so a host's retirement report is never claimed. */
export function observeRemoteLegacyJournalRetirement(
  _request: (runtimeId: string, params: LegacyJournalRetirementClaimParams) => Promise<unknown>,
  _isCurrent: () => boolean
): { available: (runtimeId: string) => void; close: () => void } {
  return { available: () => {}, close: () => {} }
}
