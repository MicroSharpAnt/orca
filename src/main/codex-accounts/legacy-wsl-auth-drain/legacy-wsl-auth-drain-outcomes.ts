/** How each distro's last legacy Codex auth drain this run ended; tells when the drain can go. */
export const LEGACY_WSL_AUTH_DRAIN_OUTCOMES = ['nothing', 'drained', 'deferred', 'failed'] as const
export type LegacyWslAuthDrainOutcome = (typeof LEGACY_WSL_AUTH_DRAIN_OUTCOMES)[number]

/** No-op: only the removed usage statistics read these. The signature stays for upstream call sites. */
export function noteLegacyWslAuthDrainOutcome(
  _distroKey: string,
  _outcome: LegacyWslAuthDrainOutcome
): void {}
