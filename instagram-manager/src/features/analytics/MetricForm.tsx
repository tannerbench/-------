import { format } from 'date-fns'
import { useState } from 'react'
import { createId } from '../../lib/storage'
import type { MetricSnapshot } from '../../lib/types'

interface Props {
  onSave: (metric: MetricSnapshot) => void
}

const emptyForm = () => ({
  date: format(new Date(), 'yyyy-MM-dd'),
  followers: '',
  posts: '',
  likes: '',
  comments: '',
  reach: '',
  impressions: '',
  profileVisits: '',
  memo: '',
})

const numberFields = [
  { key: 'followers', label: 'フォロワー数' },
  { key: 'posts', label: '投稿数(累計)' },
  { key: 'likes', label: 'いいね数' },
  { key: 'comments', label: 'コメント数' },
  { key: 'reach', label: 'リーチ' },
  { key: 'impressions', label: 'インプレッション' },
  { key: 'profileVisits', label: 'プロフィール閲覧数' },
] as const

export function MetricForm({ onSave }: Props) {
  const [form, setForm] = useState(emptyForm)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.date || form.followers === '') return
    onSave({
      id: createId(),
      date: form.date,
      followers: Number(form.followers) || 0,
      posts: Number(form.posts) || 0,
      likes: Number(form.likes) || 0,
      comments: Number(form.comments) || 0,
      reach: Number(form.reach) || 0,
      impressions: Number(form.impressions) || 0,
      profileVisits: Number(form.profileVisits) || 0,
      memo: form.memo,
    })
    setForm(emptyForm())
  }

  return (
    <form className="metric-form" onSubmit={handleSubmit}>
      <h3>データ記録を追加</h3>
      <label>
        日付
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          required
        />
      </label>

      <div className="metric-grid">
        {numberFields.map(({ key, label }) => (
          <label key={key}>
            {label}
            <input
              type="number"
              min={0}
              value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
              placeholder="0"
            />
          </label>
        ))}
      </div>

      <label>
        メモ
        <input
          type="text"
          value={form.memo}
          onChange={(e) => setForm((f) => ({ ...f, memo: e.target.value }))}
          placeholder="施策メモなど"
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          保存(同日データは上書き)
        </button>
      </div>
    </form>
  )
}
