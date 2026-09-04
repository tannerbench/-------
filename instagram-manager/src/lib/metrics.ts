import type { MetricSnapshot } from './types'

export function engagementRate(m: MetricSnapshot): number {
  if (!m.followers) return 0
  return ((m.likes + m.comments) / m.followers) * 100
}
