// Инвестиции и цели — экраны про будущее.
import { useState } from 'react'
import { GOALS, INSTRUMENTS, MONTHS_AHEAD, MONTHS_TO, PORTFOLIO } from '../data'
import { Crumbs, Stage } from '../Shell'
import { Cta, Icon, Pair, Period, Plaque, SideHead, Slider } from '../ui'
import { fmt } from '../format'

/* ======================= ИНВЕСТИЦИИ ======================= */
export function Invest() {
  const [m, setM] = useState(3)
  const W = 700, H = 380
  const xs = PORTFOLIO.map((_, i) => 60 + i * 190)
  const ys = PORTFOLIO.map((p) => 330 - ((p.value - 35000) / 2000) * 240)
  const path = xs.map((x, i) => (i === 0 ? `M${x},${ys[i]}` : `C${xs[i - 1] + 95},${ys[i - 1]} ${x - 95},${ys[i]} ${x},${ys[i]}`)).join(' ')
  const cur = PORTFOLIO[m]
  const growth = ((cur.value - PORTFOLIO[0].value) / PORTFOLIO[0].value) * 100
  return (
    <div className="screen-in">
      <Crumbs title="Инвестиции" period={<Period label="4 месяца" ink="var(--ink-invest)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="invest"
        worldChildren={
          <>
            <Pair left={fmt(cur.value)} leftCap={`портфель, ₴ · ${cur.month}`} right={`+${growth.toFixed(1).replace('.', ',')}%`} rightCap="с августа" />
            <div style={{ position: 'relative', marginTop: 24 }}>
              <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} preserveAspectRatio="none" role="img" aria-label="Стоимость портфеля по месяцам" style={{ display: 'block' }}>
                <defs>
                  <linearGradient id="invFillMac" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.26" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1={ys[m]} x2={W} y2={ys[m]} stroke="rgba(255,255,255,0.45)" strokeDasharray="3 6" style={{ transition: 'all 400ms var(--ease)' }} />
                <path d={`${path} L${xs[3]},370 L${xs[0]},370 Z`} fill="url(#invFillMac)" />
                <path d={path} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                <line x1={xs[m]} y1={ys[m]} x2={xs[m]} y2="370" stroke="rgba(255,255,255,0.75)" strokeDasharray="3 4" />
              </svg>
              <span aria-hidden="true" style={{ position: 'absolute', left: `calc(${(xs[m] / W) * 100}% - 20px)`, top: ys[m] - 20, width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 400ms var(--ease)' }}>
                <span style={{ width: 8, height: 8, borderRadius: 4, background: '#fff' }} />
              </span>
            </div>
            <div role="radiogroup" aria-label="Месяц" style={{ position: 'absolute', left: 34, right: 34, bottom: 30, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', justifyItems: 'center' }}>
              {PORTFOLIO.map((p, i) => (
                <button key={p.month} type="button" role="radio" aria-checked={i === m} onClick={() => setM(i)} style={{ width: 52, height: 52, borderRadius: '50%', border: i === m ? 0 : '1px solid rgba(255,255,255,0.4)', background: i === m ? '#fff' : 'none', color: i === m ? 'var(--ink-invest)' : '#fff', fontSize: 13, fontWeight: i === m ? 500 : 300, transition: 'all 300ms ease' }}>
                  {p.month}
                </button>
              ))}
            </div>
          </>
        }
        side={
          <>
            <SideHead title="Инструменты" note="условные" />
            <div className="side-scroll noscroll">
              {INSTRUMENTS.map((x) => (
                <div key={x.id} className="row" style={{ minHeight: 76 }}>
                  <span className="lead" style={{ width: 44, height: 44, background: x.id === 'uah' ? '#fff' : x.id === 'usd' ? '#d7f26a' : 'rgba(255,255,255,0.14)', color: x.id === 'dep' ? '#fff' : 'var(--ink-invest)', fontWeight: 500 }}>{x.badge}</span>
                  <span className="txt" style={{ gap: 6 }}>
                    <span style={{ display: 'flex', justifyContent: 'space-between' }}><b>{x.name}</b><span className="light" style={{ fontSize: 17 }}>{x.id === 'usd' ? '≈ ' : ''}{fmt(x.value)}</span></span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ flexGrow: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.12)' }}><span style={{ display: 'block', width: `${x.share * 100}%`, height: 4, borderRadius: 2, background: '#d7f26a' }} /></span>
                      <small>{x.meta}</small>
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <Plaque ink="var(--ink-invest)" big={`+${fmt(cur.value - PORTFOLIO[0].value)} ₴`} chip="с августа ↗" note="рост портфеля без новых пополнений" style={{ margin: '12px 0' }} />
            <Cta label="Обновить стоимость" ink="var(--ink-invest)" round={<button type="button" className="round big white" aria-label="Новый инструмент" style={{ color: 'var(--ink-invest)' }}><Icon name="plus" size={20} stroke={1.8} /></button>} />
          </>
        }
      />
    </div>
  )
}

/* ======================= ЦЕЛИ ======================= */
export function Goals() {
  const [sel, setSel] = useState(GOALS[0].id)
  const [monthly, setMonthly] = useState<Record<string, number>>(Object.fromEntries(GOALS.map((g) => [g.id, g.monthly])))
  const g = GOALS.find((x) => x.id === sel)!
  const sumMonthly = Object.values(monthly).reduce((a, b) => a + b, 0)
  const eta = (x: (typeof GOALS)[number]) => {
    const rem = x.target - x.saved
    const per = monthly[x.id]
    return per <= 0 ? 99 : Math.ceil(rem / per) - 1
  }
  const need = (x: (typeof GOALS)[number]) => Math.ceil((x.target - x.saved) / (x.due + 1) / 100) * 100
  const status = (x: (typeof GOALS)[number]) => {
    const late = eta(x) - x.due
    return late <= 0 ? `успеваешь к ${MONTHS_TO[x.due]} ✓` : `опоздаешь на ${eta(x) > 11 ? '12+' : late} мес`
  }
  const saved = GOALS.reduce((a, x) => a + x.saved, 0)
  const target = GOALS.reduce((a, x) => a + x.target, 0)
  const needAll = GOALS.reduce((a, x) => a + need(x), 0)
  const cx = 230, cy = 230
  const radii = [200, 160, 120]
  const e = eta(g)
  return (
    <div className="screen-in">
      <Crumbs title="Цели" period={<Period label="Год вперёд" ink="var(--ink-goals)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="goals"
        worldChildren={
          <>
            <Pair left={`${(Math.round(saved / 100) / 10).toString().replace('.', ',')}К`} leftCap={`накоплено из ${Math.round(target / 1000)}К`} right={fmt(sumMonthly)} rightCap={sumMonthly > 5000 ? 'в месяц · больше конверта' : 'в месяц из конверта Цели'} />
            <div style={{ position: 'absolute', left: '50%', top: 110, width: 460, height: 460, marginLeft: -230 }}>
              <svg viewBox="0 0 460 460" width="460" height="460" role="img" aria-label="Кольца целей" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
                {GOALS.map((x, i) => {
                  const L = 2 * Math.PI * radii[i]
                  return (
                    <g key={x.id}>
                      <circle cx={cx} cy={cy} r={radii[i]} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="20" />
                      <circle cx={cx} cy={cy} r={radii[i]} fill="none" stroke={x.id === sel ? '#fff' : 'rgba(255,255,255,0.45)'} strokeWidth="20" strokeLinecap="round" strokeDasharray={`${(L * x.saved) / x.target} ${L}`} style={{ transition: 'stroke 300ms ease' }} />
                    </g>
                  )
                })}
              </svg>
              <span aria-hidden="true" style={{ position: 'absolute', left: 170, top: 196, width: 120, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="dot" style={{ fontSize: 44, lineHeight: '46px' }}>{Math.round((g.saved / g.target) * 100)}%</span>
                <span className="light" style={{ fontSize: 13 }}>{g.name}</span>
              </span>
              {GOALS.map((x, i) => {
                const a = ((-90 + (x.saved / x.target) * 360) * Math.PI) / 180
                const on = x.id === sel
                const d = on ? 48 : 40
                return (
                  <button key={x.id} type="button" aria-pressed={on} aria-label={`${x.name}, выбрать`} onClick={() => setSel(x.id)} className="bub-ic" style={{ left: cx + radii[i] * Math.cos(a) - d / 2, top: cy + radii[i] * Math.sin(a) - d / 2, width: d, height: d, background: on ? '#fff' : 'rgba(60,16,32,0.8)', color: on ? 'var(--ink-goals)' : '#fff', boxShadow: on ? '0 0 0 8px rgba(255,255,255,0.16)' : 'inset 0 0 0 1px rgba(255,255,255,0.5)' }}>
                    <Icon name={x.icon} size={Math.round(d * 0.42)} />
                  </button>
                )
              })}
            </div>
            <Plaque ink="var(--ink-goals)" big={`${fmt(g.target - g.saved)} ₴`} chip={status(g)} note={`осталось · ${eta(g) - g.due <= 0 ? `при ${fmt(monthly[g.id])} в месяц готово к ${MONTHS_TO[Math.max(e, 0)]}` : `к ${MONTHS_TO[g.due]} нужно ${fmt(need(g))}/мес`}`} style={{ position: 'absolute', right: 34, bottom: 30, width: 340 }} />
          </>
        }
        side={
          <>
            <SideHead title="Цели" note={`${GOALS.length} · условные`} />
            <div className="side-scroll noscroll">
              {GOALS.map((x) => (
                <button key={x.id} type="button" className="row" onClick={() => setSel(x.id)} aria-pressed={x.id === sel} style={{ padding: '12px 0' }}>
                  <span className="lead" style={{ background: x.id === sel ? '#fff' : '#2a292f', color: x.id === sel ? 'var(--ink-goals)' : '#fff' }}><Icon name={x.icon} size={18} /></span>
                  <span className="txt" style={{ gap: 6 }}>
                    <span style={{ display: 'flex', justifyContent: 'space-between' }}><b>{x.name} <small>· к {MONTHS_AHEAD[x.due]}</small></b><span className="light" style={{ fontSize: 14 }}>{fmt(x.saved)} <span className="muted">/ {fmt(x.target)}</span></span></span>
                    <span style={{ height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.1)', display: 'block' }}><span style={{ display: 'block', width: `${(x.saved / x.target) * 100}%`, height: 5, borderRadius: 3, background: '#ffb36b' }} /></span>
                    <small>{status(x)} · {fmt(monthly[x.id])}/мес</small>
                  </span>
                </button>
              ))}
              <div style={{ marginTop: 16 }}>
                <span className="muted light" style={{ fontSize: 12 }}>{g.name}: откладывать в месяц</span>
                <Slider value={monthly[g.id]} max={10000} bubble={`${fmt(monthly[g.id])} / мес`} pace={Math.min(1, need(g) / 10000)} paceLabel="к сроку" ink="var(--ink-goals)" label={`${g.name}: ${monthly[g.id]} в месяц`} onDown={() => setMonthly((s) => ({ ...s, [g.id]: Math.max(0, s[g.id] - 500) }))} onUp={() => setMonthly((s) => ({ ...s, [g.id]: Math.min(10000, s[g.id] + 500) }))} />
              </div>
            </div>
            <Plaque ink="var(--ink-goals)" big={`${fmt(needAll)} ₴`} chip="в месяц, чтобы успеть всё" note={`конверт Цели — 5 000 · ${needAll > 5000 ? `не хватает ${fmt(needAll - 5000)}` : 'хватает'}`} style={{ margin: '12px 0' }} />
            <Cta label={`Пополнить · ${g.name}`} ink="var(--ink-goals)" round={<button type="button" className="round big white" aria-label="Новая цель" style={{ color: 'var(--ink-goals)' }}><Icon name="plus" size={20} stroke={1.8} /></button>} />
          </>
        }
        below={
          <section className="strip-panel noscroll" aria-label="Сроки целей на год" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', minWidth: 800 }}>
              {MONTHS_AHEAD.map((mn, i) => {
                const dueG = GOALS.find((x) => x.due === i)
                const isEta = i === Math.min(e, 11)
                return (
                  <div key={mn} style={{ flex: '1 1 0', minWidth: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '10px 0', borderRadius: 18, background: isEta ? 'rgba(255,255,255,0.08)' : undefined }}>
                    <span style={{ fontSize: 12, fontWeight: dueG || isEta ? 500 : 300 }}>{i === 11 && e > 11 ? 'позже' : mn}</span>
                    {dueG ? (
                      <button type="button" onClick={() => setSel(dueG.id)} aria-label={`${dueG.name}: срок`} style={{ width: 34, height: 34, borderRadius: '50%', background: dueG.id === sel ? '#fff' : 'rgba(255,255,255,0.18)', color: dueG.id === sel ? 'var(--ink-goals)' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: isEta ? '1.5px dashed #fff' : undefined, outlineOffset: 4 }}>
                        <Icon name={dueG.icon} size={16} />
                      </button>
                    ) : isEta ? (
                      <span aria-label="когда цель будет готова" style={{ width: 34, height: 34, borderRadius: '50%', border: '1.5px dashed #fff' }} />
                    ) : (
                      <span aria-hidden="true" style={{ width: 1, height: 34, background: 'rgba(255,255,255,0.18)' }} />
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        }
      />
    </div>
  )
}
