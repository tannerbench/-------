import { engagementRate } from '../../lib/metrics'
import type { MetricSnapshot } from '../../lib/types'

interface Props {
  metrics: MetricSnapshot[]
}

export function StatCards({ metrics }: Props) {
  if (metrics.length === 0) {
    return <p className="empty">まだデータがありません。下のフォームから記録を追加してください。</p>
  }

  const latest = metrics[metrics.length - 1]
  const prev = metrics.length > 1 ? metrics[metrics.length - 2] : null

  const cards = [
    { label: 'フォロワー数', value: latest.followers, delta: prev ? latest.followers - prev.followers : null },
    { label: 'リーチ', value: latest.reach, delta: prev ? latest.reach - prev.reach : null },
    {
      label: 'インプレッション',
      value: latest.impressions,
      delta: prev ? latest.impressions - prev.impressions : null,
    },
    {
      label: 'エンゲージメント率',
      value: `${engagementRate(latest).toFixed(2)}%`,
      delta: prev ? Number((engagementRate(latest) - engagementRate(prev)).toFixed(2)) : null,
      isPercent: true,
    },
  ]

  return (
    <div className="stat-cards">
      {cards.map((card) => (
        <div key={card.label} className="stat-card">
          <span className="stat-label">{card.label}</span>
          <span className="stat-value">{card.value.toLocaleString?.() ?? card.value}</span>
          {card.delta !== null && (
            <span className={`delta ${card.delta > 0 ? 'delta-up' : card.delta < 0 ? 'delta-down' : 'delta-flat'}`}>
              {card.delta > 0 ? '+' : ''}
              {card.delta}
              {card.isPercent ? 'pt' : ''} (前回比)
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
