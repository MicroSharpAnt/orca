/** How this run's last moved-row purge pass ended, for the daily WSL usage snapshot. */
export type WslMovedRowPurgeOutcome =
  | 'off'
  | 'unprovable'
  | 'nothing_retained'
  | 'state_unreadable'
  | 'registry_unreadable'
  | 'none'
  | 'purged'
  | 'failed'

/** No-op: only the removed usage statistics read this. The signature stays for upstream call sites. */
export function noteWslMovedRowPurgeOutcome(_outcome: WslMovedRowPurgeOutcome): void {}
