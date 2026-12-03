// Счета и операции, откуда, настройки, настройка конвертов, окно новой операции.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ACCOUNTS, ENVELOPES, OPS, SOURCES } from '../data'
import type { EnvId, IconName } from '../data'
import { Crumbs, Stage } from '../Shell'
import { Cta, EnvDot, Icon, Pair, Period, Plaque, SideHead, Slider } from '../ui'
import { fmt, pctText, signed } from '../format'

const ENV_NAME: Record<string, string> = { needs: 'Нужды', fun: 'Баловство', fix: 'Фикс', cushion: 'Подушка', goals: 'Цели', project: 'Проект «Съёмка 14.11»', none: 'без метки' }
const ART: Record<string, [string, string, string]> = {
  black: ['linear-gradient(135deg, #3e3e45, #0e0e10)', '#fff', 'MONO'],
  white: ['linear-gradient(135deg, #ffffff, #d9d8de)', '#121115', 'MONO'],
  cash: ['linear-gradient(135deg, #2e7d5b, #0e3a28)', '#fff', 'CASH ₴'],
  usd: ['linear-gradient(135deg, #6c8a4a, #23331a)', '#fff', 'CASH $'],
}

/* ======================= СЧЕТА И ОПЕРАЦИИ ======================= */
export function Accounts({ query, onTag }: { query: string; onTag: () => void }) {
  const [acc, setAcc] = useState('all')
  const [who, setWho] = useState('all')
  const [q, setQ] = useState(query)
  const byPlace = useMemo(() => {
    const m: Record<string, { name: string; icon: IconName; sum: number }> = {}
    OPS.forEach((o) => {
      if (o.amount < 0) {
        m[o.name] = m[o.name] || { name: o.name, icon: o.icon, sum: 0 }
        m[o.name].sum += -o.amount
      }
    })
    return Object.values(m).sort((a, b) => b.sum - a.sum)
  }, [])
  const max = byPlace[0].sum
  const accName = ACCOUNTS.find((a) => a.id === acc)?.name
  const list = OPS.filter((o) => (acc === 'all' || o.account === accName) && (who === 'all' || o.name === who) && (!q || `${o.name} ${ENV_NAME[o.env]} ${Math.abs(o.amount)}`.toLowerCase().includes(q.toLowerCase())))
  const days = [...new Set(list.map((o) => o.day))].sort((a, b) => b - a)
  return (
    <div className="screen-in">
      <Crumbs title="Счета и операции" period={<Period label="Эта неделя" ink="var(--ink-accounts)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="accounts"
        worldChildren={
          <>
            <div role="radiogroup" aria-label="Где тратил" className="noscroll" style={{ display: 'flex', alignItems: 'center', gap: 8, overflowX: 'auto', height: 120, paddingBottom: 20 }}>
              {[{ name: 'all', icon: 'box' as IconName, sum: max * 0.4 }, ...byPlace].map((p) => {
                const on = who === p.name
                const d = p.name === 'all' ? 52 : Math.round(44 + (p.sum / max) * 40)
                return (
                  <button key={p.name} type="button" role="radio" aria-checked={on} aria-label={p.name === 'all' ? 'Все места' : `${p.name}, ${fmt(p.sum)} гривен`} onClick={() => setWho(on || p.name === 'all' ? 'all' : p.name)} style={{ position: 'relative', minWidth: 96, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ width: d, height: d, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? '#fff' : 'rgba(30,28,34,0.6)', color: on ? 'var(--ink-accounts)' : '#fff', boxShadow: on ? '0 0 0 6px rgba(255,255,255,0.16)' : 'inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', transition: 'all 300ms ease' }}>
                      {p.name === 'all' ? <span style={{ fontSize: 13 }}>все</span> : <Icon name={p.icon} size={Math.round(d * 0.4)} />}
                    </span>
                    <span style={{ position: 'absolute', top: '100%', marginTop: 6, fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}>{p.name === 'all' ? '' : p.name}</span>
                  </button>
                )
              })}
            </div>
            <div style={{ position: 'absolute', left: 34, right: 34, bottom: 30, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {ACCOUNTS.map((a) => {
                const on = acc === a.id
                const [art, fg, lab] = ART[a.id]
                return (
                  <button key={a.id} type="button" aria-pressed={on} onClick={() => setAcc(on ? 'all' : a.id)} style={{ flex: '1 1 200px', minWidth: 0, height: 120, borderRadius: 26, padding: '14px 16px', textAlign: 'left', background: on ? 'rgba(255,255,255,0.92)' : 'rgba(46,44,50,0.62)', color: on ? 'var(--ink-accounts)' : '#fff', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.12), 0 14px 28px rgba(0,0,0,0.4)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'all 300ms ease' }}>
                    <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 14 }}>{a.name}</span>
                      <span aria-hidden="true" style={{ position: 'relative', width: 44, height: 28, borderRadius: 5, background: art, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.2)' }}>
                        <span style={{ position: 'absolute', left: 4, top: 3, fontSize: 5, letterSpacing: '0.06em', color: fg }}>{lab}</span>
                      </span>
                    </span>
                    <span className="dot" style={{ fontSize: 26 }}>{a.balance}</span>
                  </button>
                )
              })}
            </div>
          </>
        }
        side={
          <>
            <SideHead title={acc === 'all' ? 'Все операции' : accName!} note={`${list.length} за неделю`} />
            <label style={{ height: 44, borderRadius: 22, padding: '0 16px', background: 'rgba(255,255,255,0.07)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: 10, margin: '6px 0 4px', flexShrink: 0 }}>
              <Icon name="search" size={16} />
              <span className="sr">Поиск</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Место, сумма или конверт" style={{ flexGrow: 1, fontSize: 14 }} />
            </label>
            <div className="side-scroll noscroll">
              {days.length === 0 && <p className="muted light" style={{ fontSize: 14 }}>Ничего не нашлось.</p>}
              {days.map((d) => {
                const ops = list.filter((o) => o.day === d)
                const out = ops.filter((o) => o.amount < 0).reduce((a, o) => a - o.amount, 0)
                return (
                  <div key={d}>
                    <div style={{ height: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 6, fontSize: 12, fontWeight: 300, color: 'var(--text-3)' }}>
                      <span>{d === 11 ? 'сегодня, 11 ноября' : d === 10 ? 'вчера, 10 ноября' : `${d} ноября`}</span>
                      <span>{out ? `−${fmt(out)}` : ''}</span>
                    </div>
                    {ops.map((o, i) => (
                      <div key={i} className="row" style={{ minHeight: 56, opacity: o.env === 'project' ? 0.6 : 1, borderTop: '1px solid var(--line)' }}>
                        <span className="lead"><EnvDot env={o.env} /></span>
                        <span className="txt"><b>{o.name}</b><small>{ENV_NAME[o.env]} · {o.time} · {o.account}</small></span>
                        {o.env === 'none' ? (
                          <button type="button" onClick={onTag} style={{ height: 34, padding: '0 14px', borderRadius: 17, background: '#fff', color: 'var(--ink-accounts)', fontSize: 13, whiteSpace: 'nowrap' }}>{signed(o.amount)} · Разметить</button>
                        ) : (
                          <span className="amt">{signed(o.amount)}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
            <Cta label="Перевод между своими счетами" ink="var(--ink-accounts)" />
          </>
        }
      />
    </div>
  )
}

/* ======================= ОТКУДА ======================= */
const UNTAGGED = [
  { id: 'a', amount: 995, date: 'ср 11.11 · 08:30 · Mono чёрная' },
  { id: 'b', amount: 495, date: 'сб 07.11 · 19:10 · Mono белая' },
  { id: 'c', amount: 1500, date: 'чт 05.11 · 12:44 · Mono белая' },
]
export function Sources() {
  const [tags, setTags] = useState<Record<string, string>>({})
  const left = UNTAGGED.filter((u) => !tags[u.id]).length
  const fam = SOURCES[1].amount + UNTAGGED.filter((u) => tags[u.id] === 'family').reduce((a, u) => a + u.amount, 0)
  const proj = SOURCES[0].amount + UNTAGGED.filter((u) => tags[u.id] === 'project').reduce((a, u) => a + u.amount, 0)
  const cx = 260, cy = 210
  return (
    <div className="screen-in">
      <Crumbs title="Откуда" period={<Period label="Ноябрь" ink="var(--ink-sources)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="sources"
        worldChildren={
          <>
            <Pair left="3" leftCap="источника" right={String(left)} rightCap={left ? 'перевода без метки' : 'всё размечено ✓'} />
            <div style={{ position: 'absolute', left: '50%', top: 150, width: 520, height: 440, marginLeft: -260 }}>
              <span className="orbit-line" style={{ left: cx - 180, top: cy - 180, width: 360, height: 360, borderColor: 'rgba(255,255,255,0.25)' }} />
              <span className="bub-ic" style={{ left: cx - 58, top: cy - 58, width: 116, height: 116, color: 'var(--ink-sources)', background: 'radial-gradient(circle at 40% 35%, #fff 0%, #e2e1e6 70%)' }}><Icon name="clap" size={48} /><span className="lbl">{fmt(proj)} · проекты</span></span>
              <span className="bub-ic" style={{ left: cx - 170 - 32, top: cy - 60 - 32, width: 64, height: 64, color: '#e2306f', transition: 'all 450ms var(--ease)' }}><Icon name="heart" size={26} /><span className="lbl">{fmt(fam)} · семья</span></span>
              <span className="bub-ic" style={{ left: cx + 170 - 23, top: cy - 40 - 23, width: 46, height: 46, color: 'var(--blue)' }}><Icon name="pct" size={19} /><span className="lbl">290 · кешбэк</span></span>
              {left > 0 && <span aria-hidden="true" style={{ position: 'absolute', left: cx + 120, top: cy + 110, width: 48, height: 48, borderRadius: '50%', border: '1.5px dashed rgba(255,255,255,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>?</span>}
            </div>
          </>
        }
        side={
          <>
            <SideHead title="Переводы без метки" note="кто это был?" />
            <div className="side-scroll noscroll">
              {UNTAGGED.map((u, i) => (
                <div key={u.id} style={{ padding: '12px 0', borderTop: i ? '1px solid var(--line)' : 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontSize: 15 }}>Перевод от человека</span><span className="muted light" style={{ fontSize: 12 }}>{u.date}</span></span>
                    <span className="light" style={{ fontSize: 18 }}>+{fmt(u.amount)}</span>
                  </div>
                  <div role="radiogroup" aria-label={`Чьи деньги: +${u.amount}`} style={{ display: 'flex', gap: 8 }}>
                    {[['project', 'Проект'], ['family', 'Семья'], ['income', 'Доход']].map(([k, label]) => {
                      const on = tags[u.id] === k
                      const any = !!tags[u.id]
                      return (
                        <button key={k} type="button" role="radio" aria-checked={on} onClick={() => setTags((t) => ({ ...t, [u.id]: on ? '' : k }))} style={{ flex: '1 1 0', height: 40, borderRadius: 20, fontSize: 13, transition: 'all 300ms ease', background: on ? '#fff' : any ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.1)', color: on ? 'var(--ink-sources)' : any ? '#77757d' : '#fff', boxShadow: on || any ? undefined : 'inset 0 0 0 1px rgba(255,255,255,0.14)', fontWeight: on ? 500 : 400 }}>
                          {label}{on ? ' ✓' : ''}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
            <Cta label="Запомнить отправителя" ink="var(--ink-sources)" round={<button type="button" className="round big white" aria-label="Отменить разметку" onClick={() => setTags({})} style={{ color: 'var(--ink-sources)' }}><span style={{ display: 'flex', transform: 'scaleX(-1)' }}><Icon name="sync" size={20} /></span></button>} />
          </>
        }
      />
    </div>
  )
}

/* ======================= НАСТРОЙКИ ======================= */
const RATES = ['41,20 · вручную', '41,35 · курс НБУ', '41,60 · Monobank']
export function Settings({ lastSync, onSync }: { lastSync: number; onSync: () => void }) {
  const [rate, setRate] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])
  const since = Math.max(0, Math.floor((now - lastSync) / 1000))
  const next = Math.max(0, 120 - (since % 120))
  const left = next / 120
  const ox = 260, oy = 200, R = 180
  const row = (name: string, val: string, onClick?: () => void, href?: string) => {
    const inner = (
      <>
        <span style={{ flexGrow: 1, fontSize: 15 }}>{name}</span>
        <span className="light" style={{ fontSize: 14, color: 'var(--text-2)' }}>{val}</span>
        <span aria-hidden="true" style={{ color: 'var(--text-4)', display: 'flex' }}><Icon name="chev" size={16} /></span>
      </>
    )
    const st = { minHeight: 58, display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid var(--line)', width: '100%', textAlign: 'left' as const }
    return href ? <a href={href} style={st}>{inner}</a> : <button type="button" onClick={onClick} style={st}>{inner}</button>
  }
  return (
    <div className="screen-in">
      <Crumbs title="Настройки" period={<Period label="Синхронизация" ink="var(--ink-settings)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="settings"
        worldChildren={
          <>
            <Pair left="4" leftCap="счёта · 2 из банка" right={since < 60 ? String(since) : String(Math.floor(since / 60))} rightCap={since < 60 ? 'сек с синхронизации' : 'мин с синхронизации'} />
            <div style={{ position: 'absolute', left: '50%', top: 150, width: 520, height: 400, marginLeft: -260 }}>
              <span className="orbit-line" style={{ left: ox - R, top: oy - R, width: 2 * R, height: 2 * R, borderColor: 'rgba(255,255,255,0.3)' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: ox - 110, top: oy - 110, width: 220, height: 220, borderRadius: '50%', background: `conic-gradient(#fff 0deg ${left * 360}deg, transparent ${left * 360}deg)`, WebkitMask: 'radial-gradient(circle, transparent 101px, #000 102px)', mask: 'radial-gradient(circle, transparent 101px, #000 102px)' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: ox - 110, top: oy - 110, width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.14)' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: ox - 66, top: oy - 66, width: 132, height: 132, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #4a4a52 0%, #0e0e10 70%)', boxShadow: '0 0 0 14px rgba(255,255,255,0.08), 0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <span style={{ fontSize: 22, fontWeight: 500, letterSpacing: '0.04em' }}>mono</span>
                <span className="muted light" style={{ fontSize: 12 }}>API</span>
              </span>
              {ACCOUNTS.map((a, i) => {
                const ang = ([-150, -30, 160, 20][i] * Math.PI) / 180
                const x = ox + R * Math.cos(ang), y = oy + R * Math.sin(ang)
                return (
                  <span key={a.id}>
                    <span aria-hidden="true" style={{ position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: '50%', background: a.bank ? '#fff' : 'none', border: a.bank ? 0 : '1.5px dashed #fff', boxShadow: a.bank ? '0 0 14px rgba(255,255,255,0.8)' : undefined }} />
                    <span style={{ position: 'absolute', left: x - 60, top: y + (y < oy ? -30 : 16), width: 120, textAlign: 'center', fontSize: 13 }}>{a.name}</span>
                  </span>
                )
              })}
            </div>
            <Plaque ink="var(--ink-settings)" big="Mono ок" chip={`следующий через ${Math.floor(next / 60)}:${String(next % 60).padStart(2, '0')}`} note="опрос раз в 2 минуты · токен сохранён, скрыт" style={{ position: 'absolute', right: 34, bottom: 30, width: 330 }} />
          </>
        }
        side={
          <>
            <SideHead title="Настройки" note="только твои" />
            <div className="side-scroll noscroll">
              {row('Курс доллара', RATES[rate], () => setRate((r) => (r + 1) % RATES.length))}
              {row('Дневная норма', '633 ₴ · авто')}
              {row('Конверты', '5 · 84%', undefined, '#envelopes-setup')}
              {row('Регулярные платежи', '5', undefined, '#payments')}
              {row('Профили', 'ты + место для второго')}
              {row('Monobank, наличные, перенос таблицы', 'данные', undefined, '#data')}
              <div className="muted light" style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                <Icon name="lock" size={12} />данные только в твоём Cloudflare · вход через Access
              </div>
            </div>
            <Cta label="Синхронизировать сейчас" ink="var(--ink-settings)" onClick={onSync} round={<a className="round big white" href="#data" aria-label="Токен Monobank" style={{ color: 'var(--ink-settings)' }}><Icon name="key" size={20} /></a>} />
          </>
        }
      />
    </div>
  )
}

/* ======================= НАСТРОЙКА КОНВЕРТОВ ======================= */
const BASE = 50000
export function EnvelopeSetup() {
  const init = Object.fromEntries(ENVELOPES.map((e) => [e.id, e.limit])) as Record<EnvId, number>
  const [v, setV] = useState(init)
  const [sel, setSel] = useState<EnvId>('fun')
  const total = Object.values(v).reduce((a, b) => a + b, 0)
  const free = BASE - total
  const e = ENVELOPES.find((x) => x.id === sel)!
  const set = (n: number) => setV((s) => ({ ...s, [sel]: Math.max(0, n) }))
  const ring = ENVELOPES.filter((x) => x.id !== sel)
  const angles = [-150, -90, -30, 158]
  const cx = 260, cy = 220, R = 185
  const cap = v[sel] + Math.max(free, 0)
  const fd = Math.max(0, Math.round(34 + (Math.max(free, 0) / BASE) * 200))
  const fa = (24 * Math.PI) / 180
  return (
    <div className="screen-in">
      <Crumbs title="Настройка конвертов" period={<Period label="Доход ≈ 50 000 ₴" ink="var(--ink-envelopes)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="envelopes"
        worldChildren={
          <>
            <Pair left={pctText(total / BASE)} leftCap="распределено" right={fmt(Math.abs(free))} rightCap={free >= 0 ? 'свободно, ₴' : 'перебор, ₴'} />
            <div style={{ position: 'absolute', left: '50%', top: 130, width: 520, height: 470, marginLeft: -260 }}>
              <span className="orbit-line" style={{ left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderColor: 'rgba(255,255,255,0.45)' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: cx - 80, top: cy - 80, width: 160, height: 160, borderRadius: '50%', background: `conic-gradient(#fff 0deg ${(v[sel] / BASE) * 360}deg, transparent ${(v[sel] / BASE) * 360}deg)`, WebkitMask: 'radial-gradient(circle, transparent 73px, #000 74px)', mask: 'radial-gradient(circle, transparent 73px, #000 74px)', transition: 'background 400ms ease' }} />
              <span className="bub-ic" style={{ left: cx - 50, top: cy - 50, width: 100, height: 100, color: 'var(--ink-envelopes)', background: '#fff' }}><Icon name={e.icon} size={40} /></span>
              {ring.map((x, i) => {
                const d = Math.round(40 + (v[x.id] / BASE) * 200)
                const a = (angles[i] * Math.PI) / 180
                return (
                  <button key={x.id} type="button" className="bub-ic" aria-label={`${x.name}: ${pctText(v[x.id] / BASE)}, выбрать`} onClick={() => setSel(x.id)} style={{ left: cx + R * Math.cos(a) - d / 2, top: cy + R * Math.sin(a) - d / 2, width: d, height: d, color: 'var(--ink-envelopes)' }}>
                    <Icon name={x.icon} size={Math.round(d * 0.4)} />
                    <span className="lbl">{x.name} · {pctText(v[x.id] / BASE)}</span>
                  </button>
                )
              })}
              <span aria-label={free >= 0 ? `Свободно ${fmt(free)}` : `Перебор ${fmt(-free)}`} style={{ position: 'absolute', left: cx + R * Math.cos(fa) - fd / 2, top: cy + R * Math.sin(fa) - fd / 2, width: fd, height: fd, borderRadius: '50%', border: '1.5px dashed #fff', background: free < 0 ? 'rgba(255,255,255,0.18)' : undefined, transition: 'all 450ms var(--ease)' }}>
                <span style={{ position: 'absolute', left: '50%', top: '100%', transform: 'translateX(-50%)', marginTop: 8, fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap' }}>{free > 0 ? 'свободно' : free < 0 ? 'перебор' : 'всё роздано'}</span>
              </span>
              <Plaque ink="var(--ink-envelopes)" big={`${fmt(v[sel])} ₴`} chip={`${pctText(v[sel] / BASE)} дохода`} note={`${e.name} · ${e.note}`} style={{ position: 'absolute', left: '50%', top: 350, width: 300, transform: 'translateX(-50%)' }} />
            </div>
          </>
        }
        side={
          <>
            <SideHead title={e.name} note="шаг 500 ₴ = 1%" />
            <div className="side-scroll noscroll">
              <Slider value={v[sel]} max={cap} bubble={fmt(v[sel])} ink="var(--ink-envelopes)" label={`${e.name}: ${v[sel]} из ${cap}`} onDown={() => set(v[sel] - 500)} onUp={() => set(v[sel] + 500)} />
              <div style={{ marginTop: 18 }}>
                {ENVELOPES.map((x) => {
                  const c = `var(--env-${x.id})`
                  return (
                    <button key={x.id} type="button" className="row" onClick={() => setSel(x.id)} aria-pressed={x.id === sel} style={{ minHeight: 52, background: x.id === sel ? 'rgba(255,255,255,0.06)' : undefined, borderRadius: 14, padding: '0 8px' }}>
                      <span style={{ width: 10, height: 10, borderRadius: 5, background: c, boxShadow: `0 0 10px ${c}` }} />
                      <span className="txt"><b>{x.name}</b></span>
                      <span className="light" style={{ fontSize: 14 }}>{fmt(v[x.id])} <span className="muted">· {pctText(v[x.id] / BASE)}</span></span>
                    </button>
                  )
                })}
              </div>
            </div>
            <Cta
              label={free < 0 ? `Урежь на ${fmt(-free)} ₴` : free === 0 ? 'Сохранить' : `Сохранить · остаток ${fmt(free)}`}
              ink="var(--ink-envelopes)"
              disabled={free < 0}
              round={<button type="button" className="round big white" aria-label={`Отдать остаток в ${e.name}`} disabled={free <= 0} onClick={() => free > 0 && set(v[sel] + free)} style={{ color: 'var(--ink-envelopes)', opacity: free > 0 ? 1 : 0.4 }}><Icon name="into" size={20} stroke={1.8} /></button>}
            />
          </>
        }
      />
    </div>
  )
}

/* ======================= НОВАЯ ОПЕРАЦИЯ ======================= */
const KINDS = [['expense', 'Расход', 'rgba(255,72,120,0.45)'], ['income', 'Доход', 'rgba(20,190,130,0.45)'], ['transfer', 'Перевод', 'rgba(104,56,255,0.55)']] as const
export function AddEntry({ onClose }: { onClose: () => void }) {
  const [kind, setKind] = useState<'expense' | 'income' | 'transfer'>('expense')
  const [amount, setAmount] = useState('')
  const [acc, setAcc] = useState('cash')
  const [env, setEnv] = useState<string>('fun')
  const [saved, setSaved] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    input.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  const num = Number(amount.replace(/\s/g, '').replace(',', '.')) || 0
  const glow = KINDS.find((k) => k[0] === kind)![2]
  const save = () => {
    if (!num) return
    setSaved(true)
    window.setTimeout(onClose, 700)
  }
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="addTitle">
        <div aria-hidden="true" style={{ position: 'absolute', left: -80, top: -200, width: 760, height: 420, background: `radial-gradient(ellipse at center, ${glow} 0%, transparent 68%)`, transition: 'background 500ms ease' }} />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 44 }}>
          <h2 id="addTitle" style={{ margin: 0, fontSize: 20, fontWeight: 400 }}>Новая операция</h2>
          <button type="button" className="round glass" aria-label="Закрыть" onClick={onClose}><Icon name="close" size={14} /></button>
        </div>
        <div role="radiogroup" aria-label="Тип" className="seg" style={{ position: 'relative', marginTop: 16 }}>
          {KINDS.map(([k, label]) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)}>{label}</button>
          ))}
        </div>
        <label style={{ position: 'relative', marginTop: 22, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 10 }}>
          <span className="sr">Сумма</span>
          <span className="dot" style={{ fontSize: 84, lineHeight: '92px', opacity: num ? 1 : 0.4 }}>{kind === 'expense' ? '−' : kind === 'income' ? '+' : ''}</span>
          <input ref={input} inputMode="decimal" value={amount} placeholder="0" onChange={(e) => setAmount(e.target.value.replace(/[^\d,\s]/g, '').slice(0, 9))} onKeyDown={(e) => e.key === 'Enter' && save()} className="dot" style={{ width: `${Math.max(1, amount.length || 1) * 0.72}em`, fontSize: 84, lineHeight: '92px', textAlign: 'left', outline: 'none', caretColor: '#fff' }} />
          <span style={{ fontSize: 30, fontWeight: 300 }}>{acc === 'usd' ? '$' : '₴'}</span>
        </label>
        <div style={{ position: 'relative', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="muted light" style={{ width: 70, flexShrink: 0, fontSize: 13 }}>Счёт</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {ACCOUNTS.map((a) => <button key={a.id} type="button" className="pillbtn" aria-pressed={acc === a.id} onClick={() => setAcc(a.id)}>{a.name}</button>)}
            </div>
          </div>
          {kind === 'expense' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="muted light" style={{ width: 70, flexShrink: 0, fontSize: 13 }}>Конверт</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[...ENVELOPES.map((x) => [x.id, x.name]), ['project', 'Проект']].map(([k, label]) => (
                  <button key={k} type="button" className="pillbtn" aria-pressed={env === k} onClick={() => setEnv(k)}>
                    <EnvDot env={k} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="muted light" style={{ width: 70, flexShrink: 0, fontSize: 13 }}>Заметка</span>
            <input placeholder="бар с командой" style={{ flexGrow: 1, height: 44, borderRadius: 22, padding: '0 16px', background: 'rgba(255,255,255,0.07)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)', fontSize: 14 }} />
          </label>
        </div>
        <div style={{ position: 'relative', marginTop: 22, display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="muted light" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>Enter — сохранить · Esc — закрыть</span>
          <button type="button" className="cta" disabled={!num} onClick={save} style={{ color: 'var(--bg)' }}>
            {saved ? <><Icon name="check" size={18} stroke={2} />Сохранено (в прототипе — никуда)</> : num ? `Сохранить · ${kind === 'expense' ? (env === 'project' ? 'Проект' : ENVELOPES.find((x) => x.id === env)!.name) : kind === 'income' ? 'доход' : 'перевод'}` : 'Введи сумму'}
          </button>
        </div>
      </div>
    </div>
  )
}


