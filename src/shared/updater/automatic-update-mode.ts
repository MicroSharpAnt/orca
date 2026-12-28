import type { AgentCliAutoUpdateDefault, AgentCliUpdateMode } from './agent-cli-update-mode'

/** `auto` stays readable for settings that official builds saved; it is never offered here. */
export type AutomaticUpdateMode = 'off' | 'notify' | 'auto'

export const AUTOMATIC_UPDATE_MODES: readonly AutomaticUpdateMode[] = ['off', 'notify']

export type UpdateGlobalSettings = {
  /** Days a release must be public before Orca offers it; absent/0 offers releases immediately. */
  updateDelayDays?: number
  automaticUpdateMode?: AutomaticUpdateMode
  automaticUpdates?: boolean
  /** Whether Orca checks for updates to installed agent CLIs; absent/true enables checks. */
  checkAgentCliUpdates?: boolean
  agentCliUpdateMode?: AgentCliUpdateMode
  agentCliAutoUpdatePromptSeen?: boolean
  /** Main-owned: whether an unset mode means auto-update yet. */
  agentCliAutoUpdateDefault?: AgentCliAutoUpdateDefault
}

/** Official updates only remind this build, so a saved or synced `auto` reads as `notify`. */
export function normalizeAutomaticUpdateMode(
  mode: unknown,
  legacyAutomaticUpdates?: boolean
): AutomaticUpdateMode {
  // Older builds only write the legacy boolean, so a disagreeing `true` was written after `off`.
  return mode === 'off' && legacyAutomaticUpdates !== true ? 'off' : 'notify'
}

export function resolveAutomaticUpdateMode(
  settings?: {
    automaticUpdateMode?: unknown
    automaticUpdates?: boolean
  } | null
): AutomaticUpdateMode {
  return normalizeAutomaticUpdateMode(settings?.automaticUpdateMode, settings?.automaticUpdates)
}

export function automaticUpdateSettingsForMode(mode: AutomaticUpdateMode): {
  automaticUpdateMode: AutomaticUpdateMode
  automaticUpdates: boolean
} {
  return {
    automaticUpdateMode: mode,
    automaticUpdates: mode === 'auto'
  }
}
