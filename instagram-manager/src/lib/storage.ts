import type { MetricSnapshot, Post } from './types'

const POSTS_KEY = 'ig-manager:posts'
const METRICS_KEY = 'ig-manager:metrics'

function load<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T[]) : []
  } catch {
    return []
  }
}

function save<T>(key: string, items: T[]) {
  localStorage.setItem(key, JSON.stringify(items))
}

export function loadPosts(): Post[] {
  return load<Post>(POSTS_KEY)
}

export function savePosts(posts: Post[]) {
  save(POSTS_KEY, posts)
}

export function loadMetrics(): MetricSnapshot[] {
  return load<MetricSnapshot>(METRICS_KEY)
}

export function saveMetrics(metrics: MetricSnapshot[]) {
  save(METRICS_KEY, metrics)
}

export function createId(): string {
  return crypto.randomUUID()
}
