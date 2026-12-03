import type { ReactNode } from 'react'
import { Icon, World } from './ui'
import type { WorldKind } from './ui'

export type Route = 'overview' | 'balance' | 'accounts' | 'sources' | 'envelopes' | 'payments' | 'invest' | 'goals' | 'settings' | 'data'

const TABS: { label: string; route: Route }[] = [
  { label: 'Обзор', route: 'overview' },
  { label: 'Операции', route: 'accounts' },
  { label: 'Конверты', route: 'envelopes' },
  { label: 'Платежи', route: 'payments' },
  { label: 'Инвестиции', route: 'invest' },
  { label: 'Цели', route: 'goals' },
]

export function TopBar({ route, onAdd, onSync, syncing }: { route: Route; onAdd: () => void; onSync: () => void; syncing: boolean }) {
  return (
    <header className="topbar">
      <a className="brand" href="#overview">MonoGlass</a>
      <nav className="tabs" aria-label="Разделы">
        {TABS.map((t) => (
          <a key={t.route} className="tab" href={t.route === 'overview' ? '#overview' : `#${t.route}`} aria-current={route === t.route ? 'page' : undefined}>
            {t.label}
          </a>
        ))}
      </nav>
      <div className="top-actions">
        <button type="button" className="round glass" aria-label="Обновить из банка" onClick={onSync}>
          <span className={syncing ? 'spin' : undefined} style={{ display: 'flex' }}><Icon name="sync" size={18} /></span>
        </button>
        <a className="round glass" href="#settings" aria-label="Настройки" style={{ fontSize: 15, fontWeight: 500 }}>Д</a>
        <button type="button" className="round blue" aria-label="Добавить операцию (N)" onClick={onAdd}>
          <Icon name="plus" size={18} stroke={1.8} />
        </button>
      </div>
    </header>
  )
}

export function Crumbs({ title, period }: { title: string; period?: ReactNode }) {
  return (
    <div className="crumbs">
      <a className="back" href="#overview">
        <Icon name="back" size={16} stroke={1.5} />
        Обзор
      </a>
      <h1>{title}</h1>
      <span className="grow" />
      {period}
    </div>
  )
}

export function Stage({ world, worldChildren, side, below }: { world: WorldKind; worldChildren: ReactNode; side: ReactNode; below?: ReactNode }) {
  return (
    <>
      <div className="stage">
        <section className="world-panel">
          <World kind={world} />
          <div className="rim" />
          <div className="world-inner">{worldChildren}</div>
        </section>
        <aside className="side">{side}</aside>
      </div>
      {below}
    </>
  )
}
