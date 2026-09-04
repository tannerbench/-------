import { format } from 'date-fns'
import { useMemo, useState } from 'react'
import { usePosts } from '../../lib/usePosts'
import type { Post } from '../../lib/types'
import { CalendarGrid } from './CalendarGrid'
import { PostForm } from './PostForm'
import { PostList } from './PostList'

export function CalendarPage() {
  const { posts, addPost, updatePost, removePost } = usePosts()
  const [month, setMonth] = useState(() => new Date())
  const [selectedDate, setSelectedDate] = useState(() => format(new Date(), 'yyyy-MM-dd'))
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [formOpen, setFormOpen] = useState(false)

  const postsForDate = useMemo(
    () => posts.filter((p) => p.scheduledDate === selectedDate).sort((a, b) => a.title.localeCompare(b.title)),
    [posts, selectedDate],
  )

  function handleSave(post: Post) {
    if (editingPost) {
      updatePost(post.id, post)
    } else {
      addPost(post)
    }
    setFormOpen(false)
    setEditingPost(null)
  }

  function handleEdit(post: Post) {
    setEditingPost(post)
    setFormOpen(true)
  }

  function handleAddNew() {
    setEditingPost(null)
    setFormOpen(true)
  }

  function handleDelete(id: string) {
    if (confirm('この投稿を削除しますか?')) {
      removePost(id)
    }
  }

  return (
    <div className="page calendar-page">
      <CalendarGrid
        month={month}
        posts={posts}
        selectedDate={selectedDate}
        onMonthChange={setMonth}
        onSelectDate={(date) => {
          setSelectedDate(date)
          setFormOpen(false)
          setEditingPost(null)
        }}
      />

      <div className="calendar-side">
        {formOpen ? (
          <PostForm
            key={editingPost?.id ?? `new-${selectedDate}`}
            defaultDate={selectedDate}
            editingPost={editingPost}
            onSave={handleSave}
            onCancel={() => {
              setFormOpen(false)
              setEditingPost(null)
            }}
          />
        ) : (
          <PostList
            date={selectedDate}
            posts={postsForDate}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAddNew={handleAddNew}
          />
        )}
      </div>
    </div>
  )
}
