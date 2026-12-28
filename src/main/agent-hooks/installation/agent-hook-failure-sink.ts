// No-op since usage statistics were removed; signatures stay for upstream call sites.

import type { EventProps } from '#shared/telemetry/telemetry-event-classification'

type Failed = EventProps<'agent_hook_failed'>

export function reportAgentHookFailure(
  _step: Failed['step'],
  _agent: Failed['agent'],
  _source: unknown,
  _expectEnabled?: boolean
): void {}

export function observeRemoveStatus<T extends { state: string }>(
  _agent: Failed['agent'],
  status: T,
  _expectEnabled?: boolean
): T {
  return status
}
