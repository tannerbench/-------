import { useEffect, useState } from 'react'
import { loadMetrics, saveMetrics } from './storage'
import type { MetricSnapshot } from './types'

export function useMetrics() {
  const [metrics, setMetrics] = useState<MetricSnapshot[]>(() => loadMetrics())

  useEffect(() => {
    saveMetrics(metrics)
  }, [metrics])

  function addMetric(metric: MetricSnapshot) {
    setMetrics((prev) =>
      [...prev.filter((m) => m.date !== metric.date), metric].sort((a, b) =>
        a.date.localeCompare(b.date),
      ),
    )
  }

  function removeMetric(id: string) {
    setMetrics((prev) => prev.filter((m) => m.id !== id))
  }

  return { metrics, addMetric, removeMetric }
}
