import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { engagementRate } from '../../lib/metrics'
import type { MetricSnapshot } from '../../lib/types'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

interface Props {
  metrics: MetricSnapshot[]
}

const commonOptions = {
  responsive: true,
  plugins: { legend: { display: true } },
  scales: { y: { beginAtZero: false } },
}

export function ChartPanel({ metrics }: Props) {
  if (metrics.length === 0) return null

  const labels = metrics.map((m) => m.date)

  const followersData = {
    labels,
    datasets: [
      {
        label: 'フォロワー数',
        data: metrics.map((m) => m.followers),
        borderColor: '#e1306c',
        backgroundColor: '#e1306c33',
        tension: 0.3,
      },
    ],
  }

  const reachData = {
    labels,
    datasets: [
      {
        label: 'リーチ',
        data: metrics.map((m) => m.reach),
        borderColor: '#833ab4',
        backgroundColor: '#833ab433',
        tension: 0.3,
      },
      {
        label: 'インプレッション',
        data: metrics.map((m) => m.impressions),
        borderColor: '#fd1d1d',
        backgroundColor: '#fd1d1d33',
        tension: 0.3,
      },
    ],
  }

  const engagementData = {
    labels,
    datasets: [
      {
        label: 'エンゲージメント率 (%)',
        data: metrics.map((m) => Number(engagementRate(m).toFixed(2))),
        borderColor: '#fcaf45',
        backgroundColor: '#fcaf4533',
        tension: 0.3,
      },
    ],
  }

  return (
    <div className="chart-grid">
      <div className="chart-card">
        <h4>フォロワー推移</h4>
        <Line data={followersData} options={commonOptions} />
      </div>
      <div className="chart-card">
        <h4>リーチ / インプレッション推移</h4>
        <Line data={reachData} options={commonOptions} />
      </div>
      <div className="chart-card">
        <h4>エンゲージメント率推移</h4>
        <Line data={engagementData} options={commonOptions} />
      </div>
    </div>
  )
}
