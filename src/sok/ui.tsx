import type { CSSProperties, ReactNode } from 'react'
import type { IconName } from './data'
import { fmt } from './format'

const PATHS: Record<string, ReactNode> = {
  home: <><path d="M4 11l8-6 8 6v8H4z" /><path d="M10 19v-5h4v5" /></>,
  cart: <><path d="M3 5h2l2 10h11l2-7H7" /><circle cx="9" cy="19" r="1.3" /><circle cx="17" cy="19" r="1.3" /></>,
  cup: <><path d="M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5z" /><path d="M16 10h1.5a2.5 2.5 0 010 5H16M9 3v3M12 3v3" /></>,
  shield: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" />,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></>,
  music: <><path d="M9 18V6l10-2v12" /><circle cx="7" cy="18" r="2.5" /><circle cx="17" cy="16" r="2.5" /></>,
  cloud: <path d="M7 18h10a4 4 0 000-8 6 6 0 00-11.6 1.6A3.3 3.3 0 007 18z" />,
  bolt: <path d="M13 3L6 13h6l-1 8 7-10h-6z" />,
  phone: <><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 18h2" /></>,
  laptop: <><rect x="5" y="5" width="14" height="10" rx="1.5" /><path d="M3 18h18" /></>,
  plane: <><path d="M3 13l18-7-5 14-4-6z" /><path d="M12 14l4-8" /></>,
  book: <><path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3z" /><path d="M5 17a3 3 0 013-3h10" /></>,
  car: <><path d="M5 16V12l2-5h10l2 5v4z" /><circle cx="8" cy="16.5" r="1.6" /><circle cx="16" cy="16.5" r="1.6" /><path d="M5 12h14" /></>,
  box: <><path d="M4 8l8-4 8 4v8l-8 4-8-4z" /><path d="M4 8l8 4 8-4M12 12v8" /></>,
  apple: <><path d="M12 7c2-3 6-2 6 2 0 5-3 10-6 10S6 14 6 9c0-4 4-5 6-2z" /><path d="M12 7c0-2 1-3 3-4" /></>,
  arrowin: <path d="M12 4v12M7 11l5 5 5-5" />,
  clap: <><rect x="4" y="9" width="16" height="11" rx="2" /><path d="M4 9l2.5-5 3 1.2L7 10M10 7.5l3-.8 2 2.6M15 6.5l3-.5 1 3" /></>,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  pct: <><path d="M6 18L18 6" /><circle cx="7.5" cy="7.5" r="2" /><circle cx="16.5" cy="16.5" r="2" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  back: <path d="M20 12H4M9 7l-5 5 5 5" />,
  open: <path d="M7 17L17 7M9 7h8v8" />,
  sync: <><path d="M4 12a8 8 0 0114-5.3L20 9M20 4v5h-5" /><path d="M20 12a8 8 0 01-14 5.3L4 15M4 20v-5h5" /></>,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l8-8M16 7l2 2M14 9l2 2" /></>,
  chev: <path d="M9 6l6 6-6 6" />,
  search: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></>,
  swap: <path d="M5 9h13l-4-4M19 15H6l4 4" />,
  into: <><path d="M12 4v11M7 10l5 5 5-5" /><path d="M5 20h14" /></>,
  pen: <path d="M4 20l4-1 11-11-3-3L5 16z" />,
  check: <path d="M5 12l5 5 9-10" />,
  sliders: <><path d="M8 4v16M16 4v16" /><circle cx="8" cy="15" r="2.4" fill="currentColor" /><circle cx="16" cy="9" r="2.4" fill="currentColor" /></>,
}

export type IconKey = IconName | 'plus' | 'close' | 'back' | 'open' | 'sync' | 'lock' | 'key' | 'chev' | 'search' | 'swap' | 'into' | 'pen' | 'check' | 'sliders'

export function Icon({ name, size = 18, stroke = 1.6 }: { name: IconKey; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}

export type WorldKind = 'balance' | 'accounts' | 'sources' | 'envelopes' | 'payments' | 'invest' | 'goals' | 'settings'
const LAYERS: Record<WorldKind, number> = { balance: 2, accounts: 4, sources: 0, envelopes: 2, payments: 1, invest: 1, goals: 1, settings: 0 }

export function World({ kind }: { kind: WorldKind }) {
  return (
    <div className={`world w-${kind}`} aria-hidden="true">
      {Array.from({ length: LAYERS[kind] }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  )
}

export function Pair({ left, leftCap, right, rightCap, size = 52 }: { left: ReactNode; leftCap: ReactNode; right: ReactNode; rightCap: ReactNode; size?: number }) {
  const num: CSSProperties = { fontSize: size, lineHeight: `${size + 2}px` }
  return (
    <div className="pair">
      <div>
        <span className="dot num" style={num}>{left}</span>
        <span className="cap">{leftCap}</span>
      </div>
      <span className="plus" aria-hidden="true">+</span>
      <div>
        <span className="dot num" style={num}>{right}</span>
        <span className="cap">{rightCap}</span>
      </div>
    </div>
  )
}

export function Plaque({ big, chip, note, ink, style }: { big: ReactNode; chip?: ReactNode; note?: ReactNode; ink: string; style?: CSSProperties }) {
  return (
    <div className="plaque" style={{ color: ink, ...style }} aria-live="polite">
      <div className="big">
        <b>{big}</b>
        {chip && <i>{chip}</i>}
      </div>
      {note && <div className="note">{note}</div>}
    </div>
  )
}

export function Period({ label, index = 1, count = 3, onClick, ink }: { label: string; index?: number; count?: number; onClick?: () => void; ink: string }) {
  const left = Math.round((index / Math.max(count - 1, 1)) * 46)
  return (
    <button type="button" className="period" style={{ color: ink }} onClick={onClick}>
      <span>{label}</span>
      <span className="track" aria-hidden="true">
        <span className="knob" style={{ left }} />
      </span>
    </button>
  )
}

export function Cta({ label, ink, onClick, disabled, round }: { label: string; ink: string; onClick?: () => void; disabled?: boolean; round?: ReactNode }) {
  return (
    <div className="cta-row">
      <button type="button" className="cta" style={{ color: ink }} onClick={onClick} disabled={disabled}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="1.5 3.2" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
        </svg>
        {label}
      </button>
      {round && (
        <>
          <span className="dots4" aria-hidden="true"><i /><i /><i /><i /></span>
          {round}
        </>
      )}
    </div>
  )
}

export function SideHead({ title, note }: { title: string; note?: string }) {
  return (
    <div className="side-head">
      <h2>{title}</h2>
      {note && <span>{note}</span>}
    </div>
  )
}

export function EnvDot({ env }: { env: string }) {
  if (env === 'none') return <span className="envdot dash" />
  if (env === 'project') return <span className="envdot hollow" />
  const c = `var(--env-${env})`
  return <span className="envdot" style={{ background: c, boxShadow: `0 0 10px ${c}` }} />
}

export function Slider({ value, max, bubble, pace, paceLabel, onDown, onUp, ink, label }: {
  value: number
  max: number
  bubble: string
  pace?: number
  paceLabel?: string
  onDown: () => void
  onUp: () => void
  ink: string
  label: string
}) {
  const pct = max ? Math.min(100, (value / max) * 100) : 0
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <button type="button" className="round mid glass" onClick={onDown} aria-label="Меньше">−</button>
      <div className="slider" role="img" aria-label={label}>
        <div className="base" />
        <div className="tick" style={{ left: 0 }} />
        <div className="tick" style={{ right: 0 }} />
        {pace !== undefined && <div className="pace" style={{ left: `${pace * 100}%` }} />}
        <div className="fill" style={{ width: `${pct}%` }} />
        <div className="bub" style={{ left: `${pct}%` }}>{bubble}</div>
        <div className="lab" style={{ left: 0 }}>0</div>
        {pace !== undefined && paceLabel && <div className="lab" style={{ left: `${pace * 100}%`, transform: 'translateX(-50%)' }}>{paceLabel}</div>}
        <div className="lab" style={{ right: 0 }}>{fmt(max)}</div>
      </div>
      <button type="button" className="round mid white" style={{ color: ink }} onClick={onUp} aria-label="Больше">+</button>
    </div>
  )
}
