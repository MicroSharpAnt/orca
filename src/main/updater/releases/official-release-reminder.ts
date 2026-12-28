import type { UpdateFeed } from './update-feed'

/** Official releases only remind this self-maintained build to merge upstream; a local build may still be installed. */
export function isReminderOnlyFeed(source: UpdateFeed['source']): boolean {
  return source !== 'local'
}
