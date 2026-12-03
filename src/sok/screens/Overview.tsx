import { useState } from 'react'
import { AllCards } from '../cards'
import { MONTH_DAYS, PAYMENTS, TODAY } from '../data'
import { Icon } from '../ui'

const GROUPS = ['Подписки', 'Связь', 'Дом'] as const

function dayLabel(abs: number) {
  return abs <= MONTH_DAYS ? String(abs) : `${abs - MONTH_DAYS}`
}

export function Overview({ onSearch }: { onSearch: (q: string) => void }) {
  const [start, setStart] = useState(TODAY - 2)
  const cols = Array.from({ length: 14 }, (_, i) => start + i)
  return (
    <>
      <div className="cards-row noscroll" aria-label="Карточки">
        <AllCards />
      </div>

      <div className="overview-tools">
        <div className="capsule">
          <span>Ноябрь · день {TODAY} из {MONTH_DAYS}</span>
          <span aria-hidden="true" style={{ position: 'relative', width: 120, height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.2)' }}>
            <span style={{ position: 'absolute', left: 0, top: 0, width: `${(TODAY / MONTH_DAYS) * 100}%`, height: 2, borderRadius: 1, background: '#fff' }} />
          </span>
          <span className="muted">{MONTH_DAYS - TODAY} дней впереди</span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div className="capsule" style={{ width: 300, padding: '0 4px', gap: 6, fontWeight: 400 }}>
            <button type="button" className="round" aria-label="Неделю назад" onClick={() => setStart((s) => Math.max(1, s - 7))}>
              <span style={{ display: 'flex', transform: 'rotate(180deg)' }}><Icon name="chev" size={14} stroke={1.8} /></span>
            </button>
            <span aria-hidden="true" style={{ flexGrow: 1, height: 12, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 6px)', transform: 'scaleX(-1)' }} />
            <span>Две недели</span>
            <span aria-hidden="true" style={{ flexGrow: 1, height: 12, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.4) 0 1px, transparent 1px 6px)' }} />
            <button type="button" className="round" aria-label="Неделю вперёд" onClick={() => setStart((s) => Math.min(TODAY + 20, s + 7))}>
              <Icon name="chev" size={14} stroke={1.8} />
            </button>
          </div>
          <label className="capsule" style={{ width: 260, gap: 10, fontWeight: 400 }}>
            <Icon name="search" size={16} />
            <span className="sr">Поиск по операциям</span>
            <input type="search" placeholder="Поиск ⌘K" onKeyDown={(e) => e.key === 'Enter' && onSearch((e.target as HTMLInputElement).value)} />
          </label>
        </div>
      </div>

      <section className="timeline noscroll" aria-label="Регулярные платежи на две недели">
        <div className="timeline-grid">
          <div style={{ gridRow: 1, gridColumn: 1 }}>
            <a href="#payments" style={{ height: 48, padding: '0 16px 0 6px', borderRadius: 24, background: '#fff', color: 'var(--bg)', display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
              <span style={{ width: 36, height: 36, borderRadius: 18, background: '#e9e8ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="music" size={16} />
              </span>
              Регулярные платежи
            </a>
          </div>
          {cols.map((d, i) => (
            <div key={d} style={{ gridRow: 1, gridColumn: i + 2, fontSize: 12, fontWeight: d === TODAY ? 500 : 300, color: d < TODAY ? '#8d8b96' : d === TODAY ? '#fff' : 'var(--text-3)', whiteSpace: 'nowrap' }}>
              {dayLabel(d)}{d === TODAY ? ' · сегодня' : d === MONTH_DAYS + 1 ? ' дек' : ''}
            </div>
          ))}
          <div aria-hidden="true" style={{ gridRow: '2 / 5', gridColumn: '2 / 16', alignSelf: 'stretch', background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0 1px, transparent 1px calc(100% / 14))' }} />
          {TODAY >= start && TODAY < start + 14 && (
            <div aria-hidden="true" style={{ gridRow: '2 / 5', gridColumn: TODAY - start + 2, alignSelf: 'stretch', width: 0, borderLeft: '1px dashed #fff' }} />
          )}
          {GROUPS.map((g, gi) => (
            <div key={g} style={{ gridRow: gi + 2, gridColumn: 1, fontSize: 13, color: 'var(--text-3)' }}>{g}</div>
          ))}
          {PAYMENTS.map((p, idx) => {
            const day = TODAY + p.inDays
            const col = day - start + 2
            if (col < 2 || col > 15) return null
            const span = Math.min(p.amount === null ? 2 : 3, 16 - col)
            return (
              <a key={p.id} href="#payments" className="tl-bar" style={{ gridRow: GROUPS.indexOf(p.group) + 2, gridColumn: `${col} / span ${span}`, background: idx === 0 ? 'var(--blue)' : undefined }}>
                {p.name}{p.amount !== null ? ` · ${p.approx ? '≈ ' : ''}${p.amount}` : ''}
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}
