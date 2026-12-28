// Usage statistics are removed from this build: nothing is collected or sent. The no-op signatures stay so upstream call sites keep merging cleanly.

import type * as events from '../../shared/telemetry/telemetry-event-classification'
import type { Store } from '../persistence/loading-store/store'
import type { GlobalSettings } from '../../shared/settings/global-settings-types'
import { setRolloutInstallId } from '../updater/rollout/rollout-flags'

export function initTelemetry(store: Store): void {
  // Rollout cohorts bucket by install locally; the id never leaves the machine.
  setRolloutInstallId(store.getSettings().telemetry?.installId ?? null)
}

export function isTelemetryEnabled(): boolean {
  return false
}

export function track<N extends events.EventName>(_name: N, _props: events.EventProps<N>): boolean {
  return false
}

export function telemetrySettings(): GlobalSettings['telemetry'] | undefined {
  return undefined
}
