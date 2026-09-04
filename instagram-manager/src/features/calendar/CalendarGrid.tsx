import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns'
import { ja } from 'date-fns/locale'
import type { Post } from '../../lib/types'

const STATUS_DOT: Record<Post['status'], string> = {
  idea: 'dot-idea',
  draft: 'dot-draft',
  scheduled: 'dot-scheduled',
  posted: 'dot-posted',
}

interface Props {
  month: Date
  posts: Post[]
  selectedDate: string
  onMonthChange: (month: Date) => void
  onSelectDate: (date: string) => void
}

export function CalendarGrid({ month, posts, selectedDate, onMonthChange, onSelectDate }: Props) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 })
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 0 })
  const days = eachDayOfInterval({ start, end })

  const postsByDate = new Map<string, Post[]>()
  for (const post of posts) {
    const key = post.scheduledDate
    const list = postsByDate.get(key) ?? []
    list.push(post)
    postsByDate.set(key, list)
  }

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button type="button" onClick={() => onMonthChange(subMonths(month, 1))}>
          ← 前月
        </button>
        <h2>{format(month, 'yyyy年 M月', { locale: ja })}</h2>
        <button type="button" onClick={() => onMonthChange(addMonths(month, 1))}>
          翌月 →
        </button>
      </div>
      <div className="calendar-weekdays">
        {['日', '月', '火', '水', '木', '金', '土'].map((d) => (
          <div key={d} className="weekday">
            {d}
          </div>
        ))}
      </div>
      <div className="calendar-grid">
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd')
          const dayPosts = postsByDate.get(key) ?? []
          const outside = !isSameMonth(day, month)
          const selected = key === selectedDate
          const today = isSameDay(day, new Date())
          return (
            <button
              type="button"
              key={key}
              className={`calendar-cell${outside ? ' outside' : ''}${selected ? ' selected' : ''}${today ? ' today' : ''}`}
              onClick={() => onSelectDate(key)}
            >
              <span className="cell-date">{format(day, 'd')}</span>
              <span className="cell-dots">
                {dayPosts.slice(0, 4).map((p) => (
                  <span key={p.id} className={`dot ${STATUS_DOT[p.status]}`} title={p.title} />
                ))}
                {dayPosts.length > 4 && <span className="dot-more">+{dayPosts.length - 4}</span>}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
