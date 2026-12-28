// No-op since usage statistics were removed; signatures stay for upstream call sites.

import type { ExecutionHostId } from '../../../../shared/execution-host/execution-host'
import type { StructuredAgentSessionReadOwner } from '@/runtime/native-chat/session-read/structured-agent-session-read-owner-contract'
import type { WorkspaceActivationOutcome } from '../../lib/workspace/activation/worktree-activation-outcome'

export function beginChatOpen(
  _sessionId: string,
  _owner: Pick<StructuredAgentSessionReadOwner, 'getSnapshot' | 'subscribe'>,
  _showsReplyText: boolean,
  _isLocalTarget: boolean
): (() => () => void) | undefined {
  return undefined
}

export function beginWorkspaceOpen(
  _workspaceId: string,
  _executionHostId: ExecutionHostId | undefined,
  _navigationIntent: 'user-open' | undefined
): ((outcome: WorkspaceActivationOutcome) => void) | undefined {
  return undefined
}
