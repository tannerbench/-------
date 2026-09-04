export type PostStatus = 'idea' | 'draft' | 'scheduled' | 'posted'

export type ContentType = 'feed' | 'reel' | 'story' | 'carousel'

export interface Post {
  id: string
  title: string
  caption: string
  hashtags: string
  contentType: ContentType
  status: PostStatus
  scheduledDate: string // ISO yyyy-mm-dd
  memo: string
  createdAt: string
  updatedAt: string
}

export interface MetricSnapshot {
  id: string
  date: string // ISO yyyy-mm-dd
  followers: number
  posts: number
  likes: number
  comments: number
  reach: number
  impressions: number
  profileVisits: number
  memo: string
}

export const STATUS_LABEL: Record<PostStatus, string> = {
  idea: 'ネタ',
  draft: '下書き',
  scheduled: '予約済み',
  posted: '投稿済み',
}

export const CONTENT_TYPE_LABEL: Record<ContentType, string> = {
  feed: 'フィード',
  reel: 'リール',
  story: 'ストーリーズ',
  carousel: 'カルーセル',
}
