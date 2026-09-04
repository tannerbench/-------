import type { Post } from '../../lib/types'
import { CONTENT_TYPE_LABEL, STATUS_LABEL } from '../../lib/types'

interface Props {
  date: string
  posts: Post[]
  onEdit: (post: Post) => void
  onDelete: (id: string) => void
  onAddNew: () => void
}

export function PostList({ date, posts, onEdit, onDelete, onAddNew }: Props) {
  return (
    <div className="post-list">
      <div className="post-list-header">
        <h3>{date} の投稿</h3>
        <button type="button" className="btn-primary" onClick={onAddNew}>
          + 追加
        </button>
      </div>
      {posts.length === 0 && <p className="empty">この日の投稿予定はまだありません。</p>}
      <ul>
        {posts.map((post) => (
          <li key={post.id} className={`post-item status-${post.status}`}>
            <div className="post-item-main">
              <span className={`badge badge-${post.status}`}>{STATUS_LABEL[post.status]}</span>
              <span className="badge badge-type">{CONTENT_TYPE_LABEL[post.contentType]}</span>
              <strong>{post.title}</strong>
            </div>
            {post.caption && <p className="post-caption">{post.caption}</p>}
            <div className="post-item-actions">
              <button type="button" onClick={() => onEdit(post)}>
                編集
              </button>
              <button type="button" className="btn-danger" onClick={() => onDelete(post.id)}>
                削除
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
