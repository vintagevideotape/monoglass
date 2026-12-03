import type { ReactNode } from 'react'
import { ACCOUNTS, DAY_NORM, DAY_SPENDS, ENVELOPES, GOALS, HONEST_BALANCE, PAYMENTS, PORTFOLIO, TODAY } from './data'
import type { IconName } from './data'
import { Icon, World } from './ui'
import { fmt } from './format'
import type { WorldKind } from './ui'

export type CardId = 'balance' | 'accounts' | 'sources' | 'envelopes' | 'payments' | 'invest' | 'goals'

function Card({ kind, title, href, ink, right, children }: { kind: WorldKind; title: string; href: string; ink: string; right?: ReactNode; children: ReactNode }) {
  return (
    <a className="card" href={href} aria-label={`${title} — открыть`}>
      <World kind={kind} />
      <div className="rim" />
      <div className="card-body">
        <div className="card-head">
          <h3>{title}</h3>
          {right ?? (
            <span className="open" style={{ color: ink }} aria-hidden="true">
              <Icon name="open" size={15} stroke={1.8} />
            </span>
          )}
        </div>
        {children}
      </div>
    </a>
  )
}

function GlassPill({ text }: { text: string }) {
  return (
    <span style={{ height: 40, padding: '0 16px', borderRadius: 20, background: 'rgba(255,255,255,0.14)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5), inset 0 0 0 1px rgba(255,255,255,0.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
      <span style={{ fontSize: 13, fontWeight: 300 }}>{text}</span>
      <span aria-hidden="true" style={{ position: 'relative', width: 44, height: 1, background: 'rgba(255,255,255,0.45)' }}>
        <span style={{ position: 'absolute', left: 14, top: -2, width: 14, height: 4, borderRadius: 2, background: '#fff' }} />
      </span>
    </span>
  )
}

function Bubble({ x, y, d, icon, ink, ring, label, bg }: { x: number; y: number; d: number; icon: IconName; ink: string; ring?: boolean; label?: string; bg?: string }) {
  return (
    <span className={`bub-ic${ring ? ' ring' : ''}`} style={{ left: x - d / 2, top: y - d / 2, width: d, height: d, color: ink, background: bg }}>
      <Icon name={icon} size={Math.round(d * 0.42)} />
      {label && <span className="lbl" style={{ fontSize: 11, marginTop: 6 }}>{label}</span>}
    </span>
  )
}

export function CardBalance() {
  const dots = Array.from({ length: 30 }, (_, i) => {
    if (i < TODAY) {
      const over = DAY_SPENDS[i] > DAY_NORM
      return (
        <span key={i} style={{ width: over ? 14 : 8, height: over ? 14 : 8, borderRadius: '50%', background: '#fff', boxShadow: over ? '0 0 12px rgba(255,255,255,0.8)' : undefined, outline: i === TODAY - 1 ? '1.5px solid #fff' : undefined, outlineOffset: 5, animation: i === TODAY - 1 ? 'pulse 2.4s ease-in-out infinite' : undefined }} />
      )
    }
    return <span key={i} style={{ width: 9, height: 9, borderRadius: '50%', border: '1.2px solid rgba(255,255,255,0.55)' }} />
  })
  return (
    <Card kind="balance" title="Баланс" href="#balance" ink="var(--ink-balance)">
      <div className="mini-pair">
        <span><span className="dot">37</span><small>операций за 11 дней</small></span>
        <span style={{ fontSize: 11, fontWeight: 300, gap: 4 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><i style={{ width: 6, height: 6, borderRadius: 3, background: '#fff' }} />в норме</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><i style={{ width: 9, height: 9, borderRadius: 5, background: '#fff', boxShadow: '0 0 8px #fff' }} />сверх нормы</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><i style={{ width: 7, height: 7, borderRadius: 4, border: '1px solid #fff' }} />впереди</span>
        </span>
      </div>
      <div role="img" aria-label="Ноябрь: 9 дней из 11 сверх нормы" style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', rowGap: 18, placeItems: 'center' }}>
        {dots}
      </div>
      <div className="card-foot">
        <small>честный баланс</small>
        <span style={{ display: 'flex', alignItems: 'baseline' }}>
          <span className="dot" style={{ fontSize: 46, lineHeight: '48px' }}>{fmt(HONEST_BALANCE)}</span>
          <span className="dot" style={{ fontSize: 17, fontWeight: 400, opacity: 0.65 }}>,00</span>
          <span style={{ marginLeft: 6, fontSize: 18, fontWeight: 300 }}>₴</span>
        </span>
      </div>
    </Card>
  )
}

export function CardAccounts() {
  const [main, ...rest] = ACCOUNTS
  return (
    <Card kind="accounts" title="Счета" href="#accounts" ink="var(--ink-accounts)">
      <div style={{ marginTop: 150, height: 70, borderRadius: 24, padding: '0 10px 0 12px', background: 'rgba(46,44,50,0.62)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.12), 0 14px 28px rgba(0,0,0,0.4)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <span aria-hidden="true" style={{ width: 52, height: 34, borderRadius: 6, background: 'linear-gradient(135deg, #3e3e45, #0e0e10)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18)' }} />
        <span style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 13, fontWeight: 300 }}>{main.name}</span>
          <span className="dot" style={{ fontSize: 22 }}>{main.balance}</span>
        </span>
      </div>
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: 13, fontWeight: 300, color: 'var(--text-3)', marginBottom: 4 }}>Ещё {rest.length} счёта</span>
        {rest.map((a) => (
          <span key={a.id} style={{ height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: 14 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <i style={{ width: 8, height: 8, borderRadius: 4, border: a.bank ? 0 : '1.2px dashed #fff', background: a.bank ? '#fff' : 'none' }} />
              {a.name}
            </span>
            <span style={{ fontWeight: 300 }}>{a.balance}</span>
          </span>
        ))}
      </div>
    </Card>
  )
}

export function CardSources() {
  return (
    <Card kind="sources" title="Откуда" href="#sources" ink="var(--ink-sources)" right={<GlassPill text="Ноябрь" />}>
      <div className="mini-pair">
        <span><span className="dot">3</span><small>источника</small></span>
        <span><span className="dot">42,8К</span><small>пришло</small></span>
      </div>
      <div style={{ position: 'relative', height: 250, marginTop: 6 }}>
        <span className="orbit-line" style={{ left: 18, top: 15, width: 220, height: 220, borderColor: 'rgba(255,255,255,0.25)' }} />
        <Bubble x={128} y={125} d={92} icon="clap" ink="var(--ink-sources)" label="40К · проекты" />
        <Bubble x={46} y={72} d={50} icon="heart" ink="#e2306f" label="2,5К" />
        <Bubble x={214} y={88} d={36} icon="pct" ink="var(--blue)" label="290" />
        <span aria-hidden="true" style={{ position: 'absolute', left: 190, top: 196, width: 38, height: 38, borderRadius: '50%', border: '1.5px dashed rgba(255,255,255,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>?</span>
      </div>
      <span style={{ marginTop: 'auto', alignSelf: 'flex-start', height: 44, padding: '0 18px', borderRadius: 22, background: 'rgba(0,0,0,0.55)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)', fontSize: 14, fontWeight: 300, display: 'flex', alignItems: 'center' }}>3 не размечены</span>
    </Card>
  )
}

export function CardEnvelopes() {
  const spent = ENVELOPES.filter((e) => e.kind === 'spend').reduce((a, e) => a + e.used, 0)
  const sats: [number, number, number, IconName, string, boolean][] = [
    [52, 70, 58, 'home', '11 500', false],
    [206, 66, 46, 'cart', '5 600', false],
    [128, 150, 64, 'cup', '3 100', true],
    [44, 200, 38, 'shield', '+4 000', false],
    [214, 196, 34, 'target', '+2 500', false],
  ]
  return (
    <Card kind="envelopes" title="Куда уходят" href="#envelopes" ink="var(--ink-envelopes)" right={<GlassPill text="Ноябрь" />}>
      <div className="mini-pair">
        <span><span className="dot">5</span><small>конвертов</small></span>
        <span><span className="dot">{(Math.round(spent / 100) / 10).toString().replace('.', ',')}К</span><small>потрачено</small></span>
      </div>
      <div style={{ position: 'relative', height: 250, marginTop: 4 }}>
        <span className="orbit-line" style={{ left: 18, top: 25, width: 220, height: 220, borderColor: 'rgba(255,255,255,0.4)' }} />
        {sats.map(([x, y, d, ic, lab, ring]) => (
          <Bubble key={ic} x={x} y={y} d={d} icon={ic} ink="var(--ink-envelopes)" ring={ring} label={lab} />
        ))}
      </div>
      <span style={{ marginTop: 'auto', height: 64, borderRadius: 20, padding: '0 14px', background: '#fff', color: 'var(--ink-envelopes)', boxShadow: '0 14px 28px rgba(10,10,40,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 18 }}>Баловство <small style={{ fontSize: 12, fontWeight: 500 }}>+25% к темпу</small></span>
          <small style={{ fontSize: 12, color: '#4a5070' }}>тратишь быстрее месяца</small>
        </span>
        <Icon name="open" size={15} stroke={1.8} />
      </span>
    </Card>
  )
}

export function CardPayments() {
  const cx = 128, cy = 118, R = 96
  const pos = (d: number) => {
    const a = ((-90 + (d / 30) * 360) * Math.PI) / 180
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)]
  }
  const next = PAYMENTS[0]
  const after = PAYMENTS[1]
  return (
    <Card kind="payments" title="Платежи" href="#payments" ink="var(--ink-payments)">
      <div className="mini-pair">
        <span><span className="dot">≈{next.amount}</span><small>{next.name}</small></span>
        <span><span className="dot">{String(next.inDays).padStart(2, '0')}</span><small>дня · 15 ноя</small></span>
      </div>
      <div style={{ position: 'relative', height: 240, marginTop: 8 }}>
        <span className="orbit-line" style={{ left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderColor: 'rgba(255,255,255,0.55)' }} />
        <span aria-hidden="true" style={{ position: 'absolute', left: cx - 4, top: cy - R - 4, width: 8, height: 8, borderRadius: 4, background: '#fff' }} />
        <span aria-hidden="true" style={{ position: 'absolute', left: cx - 40, top: cy - 40, width: 80, height: 80, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span className="dot" style={{ fontSize: 26 }}>5</span>
          <span style={{ fontSize: 10, fontWeight: 300 }}>платежей</span>
        </span>
        {PAYMENTS.map((p, i) => {
          const [x, y] = pos(p.inDays)
          return <Bubble key={p.id} x={x} y={y} d={i === 0 ? 40 : 30} icon={p.icon} ink="#1f3bd6" bg={i === 0 ? '#fff' : 'rgba(255,255,255,0.85)'} />
        })}
      </div>
      <span style={{ marginTop: 'auto', height: 52, borderRadius: 18, padding: '0 14px', background: 'rgba(16,24,63,0.6)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13 }}>
        <span>дальше · {after.name} <b className="dot" style={{ fontSize: 16 }}>≈{after.amount}</b></span>
        <span className="dot" style={{ fontSize: 16 }}>0{after.inDays} дн</span>
      </span>
    </Card>
  )
}

export function CardInvest() {
  const pts = PORTFOLIO.map((p, i) => [20 + i * 72, 136 - ((p.value - 35000) / 2000) * 105])
  const d = pts.map(([x, y], i) => (i === 0 ? `M${x},${y}` : `C${pts[i - 1][0] + 36},${pts[i - 1][1]} ${x - 36},${y} ${x},${y}`)).join(' ')
  const last = pts[pts.length - 1]
  return (
    <Card kind="invest" title="Инвестиции" href="#invest" ink="var(--ink-invest)">
      <div className="mini-pair">
        <span><span className="dot">+4,2%</span><small>за 3 месяца</small></span>
        <span><span className="dot">3</span><small>инструмента</small></span>
      </div>
      <svg viewBox="0 0 256 150" width="256" height="150" role="img" aria-label="Портфель рос с августа по ноябрь" style={{ display: 'block', marginTop: 18 }}>
        <defs>
          <linearGradient id="cardInvFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1={last[1]} x2="256" y2={last[1]} stroke="rgba(255,255,255,0.45)" strokeDasharray="2 4" />
        <path d={`${d} L${last[0]},140 L20,140 Z`} fill="url(#cardInvFill)" />
        <path d={d} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <circle cx={last[0]} cy={last[1]} r="15" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.7)" />
        <circle cx={last[0]} cy={last[1]} r="3.5" fill="#fff" />
      </svg>
      <div aria-hidden="true" style={{ marginTop: 10, display: 'grid', gridTemplateColumns: 'repeat(4, 36px)', justifyContent: 'space-between' }}>
        {PORTFOLIO.map((p, i) => (
          <span key={p.month} style={{ width: 36, height: 36, borderRadius: '50%', border: i === 3 ? 0 : '1px solid rgba(255,255,255,0.35)', background: i === 3 ? '#fff' : 'none', color: i === 3 ? 'var(--ink-invest)' : '#fff', fontSize: 11, fontWeight: i === 3 ? 500 : 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.month}</span>
        ))}
      </div>
      <div className="card-foot">
        <small>портфель · ОВДП ₴, ОВДП $, депозит</small>
        <span style={{ display: 'flex', alignItems: 'baseline' }}>
          <span className="dot" style={{ fontSize: 46, lineHeight: '48px' }}>{fmt(PORTFOLIO[3].value)}</span>
          <span style={{ marginLeft: 6, fontSize: 18, fontWeight: 300 }}>₴</span>
        </span>
      </div>
    </Card>
  )
}

export function CardGoals() {
  const saved = GOALS.reduce((a, g) => a + g.saved, 0)
  const target = GOALS.reduce((a, g) => a + g.target, 0)
  const radii = [92, 71, 50]
  return (
    <Card kind="goals" title="Цели" href="#goals" ink="var(--ink-goals)">
      <div className="mini-pair">
        <span><span className="dot">{GOALS.length}</span><small>цели</small></span>
        <span><span className="dot">{Math.round((saved / target) * 100)}%</span><small>накоплено</small></span>
      </div>
      <div style={{ position: 'relative', height: 224, marginTop: 12 }}>
        <svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="Цели по кольцам" style={{ position: 'absolute', left: 18, top: 0, transform: 'rotate(-90deg)' }}>
          {GOALS.map((g, i) => {
            const L = 2 * Math.PI * radii[i]
            return (
              <g key={g.id}>
                <circle cx="110" cy="110" r={radii[i]} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="11" />
                <circle cx="110" cy="110" r={radii[i]} fill="none" stroke={i === 0 ? '#fff' : 'rgba(255,255,255,0.5)'} strokeWidth="11" strokeLinecap="round" strokeDasharray={`${(L * g.saved) / g.target} ${L}`} />
              </g>
            )
          })}
        </svg>
        {GOALS.map((g, i) => {
          const a = ((-90 + (g.saved / g.target) * 360) * Math.PI) / 180
          return <Bubble key={g.id} x={128 + radii[i] * Math.cos(a)} y={110 + radii[i] * Math.sin(a)} d={i === 0 ? 28 : 24} icon={g.icon} ink={i === 0 ? 'var(--ink-goals)' : '#fff'} bg={i === 0 ? '#fff' : 'rgba(60,16,32,0.85)'} />
        })}
      </div>
      <div className="card-foot">
        <small>накоплено из {fmt(target)}</small>
        <span style={{ display: 'flex', alignItems: 'baseline' }}>
          <span className="dot" style={{ fontSize: 46, lineHeight: '48px' }}>{fmt(saved)}</span>
          <span style={{ marginLeft: 6, fontSize: 18, fontWeight: 300 }}>₴</span>
        </span>
      </div>
    </Card>
  )
}

export function AllCards() {
  return (
    <>
      <CardBalance />
      <CardAccounts />
      <CardSources />
      <CardEnvelopes />
      <CardPayments />
      <CardInvest />
      <CardGoals />
    </>
  )
}

