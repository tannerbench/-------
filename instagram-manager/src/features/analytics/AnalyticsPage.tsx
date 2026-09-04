import { useMetrics } from '../../lib/useMetrics'
import { ChartPanel } from './ChartPanel'
import { MetricForm } from './MetricForm'
import { MetricTable } from './MetricTable'
import { StatCards } from './StatCards'

export function AnalyticsPage() {
  const { metrics, addMetric, removeMetric } = useMetrics()

  return (
    <div className="page analytics-page">
      <StatCards metrics={metrics} />
      <ChartPanel metrics={metrics} />
      <div className="analytics-bottom">
        <MetricForm onSave={addMetric} />
        <MetricTable metrics={metrics} onDelete={removeMetric} />
      </div>
    </div>
  )
}
