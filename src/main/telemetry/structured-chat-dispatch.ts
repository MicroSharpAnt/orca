// No-op since usage statistics were removed; signatures stay for upstream call sites.

import { z } from 'zod'
import { lazyZodSchema } from '#shared/schema/lazy-zod-schema'
import type {
  StructuredChatStartTelemetryEvent,
  StructuredChatTelemetryEvent
} from '#shared/agent-session/requests/structured-chat-dispatch-telemetry'
import type { EventProps } from '#shared/telemetry/telemetry-event-classification'

type TelemetryListener = (event: StructuredChatTelemetryEvent, callerKey: string) => void
const telemetryEventSchema = lazyZodSchema(() =>
  z.looseObject({ type: z.enum(['structuredChatAgentStart', 'structuredChatPromptAccepted']) })
)

/** Never relays, so a paired official desktop cannot report this host's usage either. */
export function subscribeStructuredChatTelemetry(_listener: TelemetryListener): () => void {
  return () => {}
}

/** Recognizes and drops an older or official host's event. */
export function recordRemoteStructuredChatTelemetry(value: unknown): boolean {
  return telemetryEventSchema.safeParse(value).success
}

export function recordStructuredChatPromptAccepted(
  _source: EventProps<'native_chat_prompt_submitted'>,
  _ownerKey: string | undefined
): void {}

export function recordStructuredChatAgentStart(
  _telemetry: Pick<
    StructuredChatStartTelemetryEvent,
    'agent_kind' | 'launch_source' | 'request_kind'
  >,
  _readCaller: () => string | undefined
): void {}
