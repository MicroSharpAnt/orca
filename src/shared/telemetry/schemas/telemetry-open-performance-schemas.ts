import { z } from 'zod'
import { lazyZodSchema } from '../../schema/lazy-zod-schema'

export const OPEN_WORKSPACE_COUNT_BUCKETS = ['1_5', '6_20', '21_plus'] as const

export const openPerformanceSummarySchema = lazyZodSchema(() => {
  const count = z.number().int().positive().optional()
  return z
    .object({
      usage_day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      sample_rate: z.literal(0.05),
      workspace_count_bucket: z.enum(OPEN_WORKSPACE_COUNT_BUCKETS).optional(),
      chat_first_lt_100ms: count,
      chat_first_lt_300ms: count,
      chat_first_lt_500ms: count,
      chat_first_lt_1s: count,
      chat_first_lt_3s: count,
      chat_first_lt_10s: count,
      chat_later_lt_100ms: count,
      chat_later_lt_300ms: count,
      chat_later_lt_500ms: count,
      chat_later_lt_1s: count,
      chat_later_lt_3s: count,
      chat_later_lt_10s: count,
      workspace_first_lt_100ms: count,
      workspace_first_lt_300ms: count,
      workspace_first_lt_500ms: count,
      workspace_first_lt_1s: count,
      workspace_first_lt_3s: count,
      workspace_first_lt_10s: count,
      workspace_repeat_lt_100ms: count,
      workspace_repeat_lt_300ms: count,
      workspace_repeat_lt_500ms: count,
      workspace_repeat_lt_1s: count,
      workspace_repeat_lt_3s: count,
      workspace_repeat_lt_10s: count,
      chat_failed_unreadable: count,
      chat_failed_journal_unavailable: count,
      chat_failed_disk_full: count,
      chat_failed_record_missing: count,
      chat_failed_refused: count,
      chat_failed_read_error: count,
      chat_failed_timed_out: count,
      chat_failed_recovered: count,
      chat_writer_replaced_readonly: count,
      workspace_failed_missing: count,
      workspace_failed_path_blocked: count,
      workspace_failed_stalled: count,
      host_folders_lt_1s: count,
      host_folders_lt_3s: count,
      host_folders_lt_10s: count,
      host_folders_over_10s: count,
      host_folders_failed_unreachable: count,
      host_folders_failed_timed_out: count,
      host_folders_failed_refused: count
    })
    .strict()
})
