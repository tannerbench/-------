import { useEffect, useState } from 'react'
import { loadPosts, savePosts } from './storage'
import type { Post } from './types'

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>(() => loadPosts())

  useEffect(() => {
    savePosts(posts)
  }, [posts])

  function addPost(post: Post) {
    setPosts((prev) => [...prev, post])
  }

  function updatePost(id: string, patch: Partial<Post>) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p,
      ),
    )
  }

  function removePost(id: string) {
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }

  return { posts, addPost, updatePost, removePost }
}
