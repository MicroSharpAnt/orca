import { afterEach, describe, expect, it } from 'vitest'
import { clearHostQuitPending } from '../../../host/host-shutdown-state'
import { installProviderRelayRoute } from '../../../provider-relay/app-provider-relays'
import { chat, fakeCodex, launch } from './codex-shared-server-pool-fixture'

afterEach(() => {
  clearHostQuitPending()
  installProviderRelayRoute(null)
})

describe('shared Codex server isolation', () => {
  it('never shares a server across different OPENAI_API_KEY values for the same home and binary', async () => {
    const { servers, pool } = fakeCodex()
    const base = launch('/home/a/.codex')
    await pool.open(
      { ...base, env: { ...base.env, OPENAI_API_KEY: 'sk-test-a' } },
      chat().handlers,
      { sessionId: 'api-a', skillRoots: [] }
    )
    await pool.open(
      { ...base, env: { ...base.env, OPENAI_API_KEY: 'sk-test-b' } },
      chat().handlers,
      { sessionId: 'api-b', skillRoots: [] }
    )
    expect(servers).toHaveLength(2)
  })
})
