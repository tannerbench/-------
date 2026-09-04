import { useState } from 'react'
import { createId } from '../../lib/storage'
import type { ContentType, Post, PostStatus } from '../../lib/types'
import { CONTENT_TYPE_LABEL, STATUS_LABEL } from '../../lib/types'

interface Props {
  defaultDate: string
  editingPost: Post | null
  onSave: (post: Post) => void
  onCancel: () => void
}

const emptyForm = (date: string) => ({
  title: '',
  caption: '',
  hashtags: '',
  contentType: 'feed' as ContentType,
  status: 'idea' as PostStatus,
  scheduledDate: date,
  memo: '',
})

// The parent remounts this component (via `key`) whenever the target post
// changes, so the initial state below only needs to be computed once per mount.
export function PostForm({ defaultDate, editingPost, onSave, onCancel }: Props) {
  const [form, setForm] = useState(() =>
    editingPost
      ? {
          title: editingPost.title,
          caption: editingPost.caption,
          hashtags: editingPost.hashtags,
          contentType: editingPost.contentType,
          status: editingPost.status,
          scheduledDate: editingPost.scheduledDate,
          memo: editingPost.memo,
        }
      : emptyForm(defaultDate),
  )

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) return
    const now = new Date().toISOString()
    onSave({
      id: editingPost?.id ?? createId(),
      ...form,
      createdAt: editingPost?.createdAt ?? now,
      updatedAt: now,
    })
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h3>{editingPost ? '投稿を編集' : '新規投稿ネタ'}</h3>

      <label>
        タイトル / ネタ
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          placeholder="例: 新商品の紹介リール"
          required
        />
      </label>

      <div className="form-row">
        <label>
          予定日
          <input
            type="date"
            value={form.scheduledDate}
            onChange={(e) => setForm((f) => ({ ...f, scheduledDate: e.target.value }))}
            required
          />
        </label>

        <label>
          種別
          <select
            value={form.contentType}
            onChange={(e) => setForm((f) => ({ ...f, contentType: e.target.value as ContentType }))}
          >
            {Object.entries(CONTENT_TYPE_LABEL).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label>
          ステータス
          <select
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as PostStatus }))}
          >
            {Object.entries(STATUS_LABEL).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        キャプション
        <textarea
          rows={4}
          value={form.caption}
          onChange={(e) => setForm((f) => ({ ...f, caption: e.target.value }))}
          placeholder="投稿本文の下書き"
        />
      </label>

      <label>
        ハッシュタグ
        <input
          type="text"
          value={form.hashtags}
          onChange={(e) => setForm((f) => ({ ...f, hashtags: e.target.value }))}
          placeholder="#タグ1 #タグ2"
        />
      </label>

      <label>
        メモ
        <textarea
          rows={2}
          value={form.memo}
          onChange={(e) => setForm((f) => ({ ...f, memo: e.target.value }))}
          placeholder="撮影メモ、参考リンクなど"
        />
      </label>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          キャンセル
        </button>
        <button type="submit" className="btn-primary">
          {editingPost ? '更新する' : '追加する'}
        </button>
      </div>
    </form>
  )
}
