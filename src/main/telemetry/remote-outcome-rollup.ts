// No-op since usage statistics were removed; signatures stay for upstream call sites.

import type { EventProps } from '../../shared/telemetry/telemetry-event-classification'
import type { RuntimeHostStatusSnapshot } from '../../shared/remote-runtime/host-status/runtime-host-status'
import type { RemoteOutcomeCounterKey } from '../../shared/telemetry/schemas/telemetry-remote-outcomes-event-schemas'

export function recordRemoteOutcome(_key: RemoteOutcomeCounterKey): boolean {
  return false
}

export function observeManagedUpdatePromise<T>(
  promise: Promise<T>,
  _signal: AbortSignal | undefined,
  _emit: (props: EventProps<'remote_server_update_result'>) => void
): Promise<T> {
  return promise
}

export function createHostRecoveryTracker(): (snapshot: RuntimeHostStatusSnapshot) => void {
  return () => {}
}
