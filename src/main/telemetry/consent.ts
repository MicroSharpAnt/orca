import type { TelemetryConsentState } from '../../shared/telemetry/telemetry-consent-types'

export type ConsentState = TelemetryConsentState

/** This build has no usage statistics, so consent is permanently off whatever a profile saved. */
const REMOVED: ConsentState = { effective: 'disabled', reason: 'orca_disabled' }

export function resolveTelemetryDisableEnv(): ConsentState | null {
  return REMOVED
}

export function resolveConsent(_settings: unknown): ConsentState {
  return REMOVED
}
