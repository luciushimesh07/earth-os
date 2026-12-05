import type { FutureScenarioCatalog } from './futureEarthTypes'

export async function getFutureScenarioCatalog(signal: AbortSignal): Promise<FutureScenarioCatalog> {
  const response = await fetch('/api/future/scenarios', { signal })
  const result = await response.json()
  if (!response.ok) {
    throw new Error(result.error?.message || 'Future Earth scenario metadata is unavailable.')
  }
  return result as FutureScenarioCatalog
}
