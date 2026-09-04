import { engagementRate } from '../../lib/metrics'
import type { MetricSnapshot } from '../../lib/types'

interface Props {
  metrics: MetricSnapshot[]
  onDelete: (id: string) => void
}

export function MetricTable({ metrics, onDelete }: Props) {
  if (metrics.length === 0) return null

  const rows = [...metrics].reverse()

  return (
    <div className="metric-table-wrap">
      <table className="metric-table">
        <thead>
          <tr>
            <th>日付</th>
            <th>フォロワー</th>
            <th>いいね</th>
            <th>コメント</th>
            <th>リーチ</th>
            <th>インプレッション</th>
            <th>Eng.率</th>
            <th>メモ</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((m) => (
            <tr key={m.id}>
              <td>{m.date}</td>
              <td>{m.followers.toLocaleString()}</td>
              <td>{m.likes.toLocaleString()}</td>
              <td>{m.comments.toLocaleString()}</td>
              <td>{m.reach.toLocaleString()}</td>
              <td>{m.impressions.toLocaleString()}</td>
              <td>{engagementRate(m).toFixed(2)}%</td>
              <td className="memo-cell">{m.memo}</td>
              <td>
                <button type="button" className="btn-danger" onClick={() => onDelete(m.id)}>
                  削除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
