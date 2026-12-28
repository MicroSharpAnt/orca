import type { UpdateFeed } from './update-feed'

/** Official releases only remind this self-maintained build to merge upstream; a local build may still be installed. */
export function isReminderOnlyFeed(source: UpdateFeed['source']): boolean {
  return source !== 'local'
}

/** The official release a `build:mac` version (`1.4.214-local.<time>.<commit>`) was built from; semver sorts it below that release. */
export function mergedReleaseVersion(appVersion: string): string {
  return appVersion.replace(/[-.]local\.\d+\.[0-9A-Za-z-]+$/, '')
}
