import { useState } from 'react'
import './App.css'
import { AnalyticsPage } from './features/analytics/AnalyticsPage'
import { CalendarPage } from './features/calendar/CalendarPage'

type Tab = 'calendar' | 'analytics'

function App() {
  const [tab, setTab] = useState<Tab>('calendar')

  return (
    <div className="app">
      <header className="app-header">
        <h1>Instagram 運用マネージャー</h1>
        <nav className="tabs">
          <button
            type="button"
            className={tab === 'calendar' ? 'active' : ''}
            onClick={() => setTab('calendar')}
          >
            📅 コンテンツカレンダー
          </button>
          <button
            type="button"
            className={tab === 'analytics' ? 'active' : ''}
            onClick={() => setTab('analytics')}
          >
            📊 分析・レポート
          </button>
        </nav>
      </header>

      <main className="app-main">{tab === 'calendar' ? <CalendarPage /> : <AnalyticsPage />}</main>
    </div>
  )
}

export default App
