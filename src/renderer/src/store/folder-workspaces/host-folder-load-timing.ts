import type { HostCatalogFence } from '../host-catalog/host-catalog-fence'
import type { AppStoreGet } from '../types'

/** No-op since usage statistics were removed; the signature stays for upstream call sites. */
export function beginHostFoldersLoad(
  _get: AppStoreGet,
  _fence: HostCatalogFence
): ((ok: boolean, error?: unknown) => void) | null {
  return null
}
