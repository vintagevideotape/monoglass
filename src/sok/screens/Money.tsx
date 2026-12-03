// Баланс, платежи, конверты — экраны про деньги месяца.
import { useState } from 'react'
import { DAY_NORM, DAY_SPENDS, ENVELOPES, MONTH_DAYS, OPS, PAYMENTS, TODAY, HONEST_BALANCE } from '../data'
import type { EnvId, IconName } from '../data'
import { Crumbs, Stage } from '../Shell'
import { Cta, EnvDot, Icon, Pair, Period, Plaque, SideHead } from '../ui'
import { fmt, plural, signed } from '../format'

function Row({ lead, name, sub, amt, dim }: { lead: React.ReactNode; name: string; sub: string; amt: string; dim?: boolean }) {
  return (
    <div className="row" style={{ opacity: dim ? 0.6 : 1 }}>
      <span className="lead">{lead}</span>
      <span className="txt"><b>{name}</b><small>{sub}</small></span>
      <span className="amt">{amt}</span>
    </div>
  )
}

const ENV_NAME: Record<string, string> = { needs: 'Нужды', fun: 'Баловство', fix: 'Фикс', cushion: 'Подушка', goals: 'Цели', project: 'Проект «Съёмка 14.11»', none: 'без метки' }

/* ======================= БАЛАНС ======================= */
export function Balance() {
  const [day, setDay] = useState(TODAY)
  const spend = DAY_SPENDS[day - 1]
  const over = spend > DAY_NORM
  const overDays = DAY_SPENDS.filter((v) => v > DAY_NORM).length
  const ops = OPS.filter((o) => o.day === day)
  const left = MONTH_DAYS - TODAY
  const cells = [...Array.from({ length: 6 }, (_, i) => <span key={`b${i}`} />)]
  for (let d = 1; d <= MONTH_DAYS; d++) {
    const past = d <= TODAY
    const big = past && DAY_SPENDS[d - 1] > DAY_NORM
    const on = d === day
    cells.push(
      <button
        key={d}
        type="button"
        disabled={!past}
        aria-pressed={on}
        aria-label={past ? `${d} ноября: ${DAY_SPENDS[d - 1]} гривен${big ? ', сверх нормы' : ''}` : `${d} ноября, впереди`}
        onClick={() => setDay(d)}
        style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: past ? 'pointer' : 'default' }}
      >
        <span
          style={{
            width: past ? (big ? 22 : 12) : 14,
            height: past ? (big ? 22 : 12) : 14,
            borderRadius: '50%',
            background: past ? '#fff' : 'none',
            border: past ? 0 : '1.3px solid rgba(255,255,255,0.6)',
            boxShadow: big ? '0 0 16px rgba(255,255,255,0.75)' : undefined,
            outline: on ? '1.5px solid #fff' : undefined,
            outlineOffset: 7,
            transition: 'outline-offset 300ms var(--ease)',
          }}
        />
      </button>,
    )
  }
  return (
    <div className="screen-in">
      <Crumbs title="Баланс" period={<Period label="Ноябрь" ink="var(--ink-balance)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="balance"
        worldChildren={
          <>
            <Pair left="37" leftCap="операций за 11 дней" right={String(overDays)} rightCap="дней сверх нормы" />
            <div aria-hidden="true" style={{ margin: '22px auto 0', width: 470, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', fontSize: 13, fontWeight: 300, opacity: 0.75, textAlign: 'center' }}>
              {['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].map((w) => <span key={w}>{w}</span>)}
            </div>
            <div role="group" aria-label="Дни ноября" style={{ margin: '6px auto 0', width: 470, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gridAutoRows: 50, placeItems: 'center' }}>{cells}</div>
            <div style={{ position: 'absolute', left: 34, right: 34, bottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="light" style={{ fontSize: 14 }}>честный баланс</span>
                <span style={{ display: 'flex', alignItems: 'baseline' }}>
                  <span className="dot" style={{ fontSize: 60, lineHeight: '62px' }}>{fmt(HONEST_BALANCE)}</span>
                  <span className="dot" style={{ fontSize: 22, fontWeight: 400, opacity: 0.65 }}>,00</span>
                  <span style={{ marginLeft: 8, fontSize: 22, fontWeight: 300 }}>₴</span>
                </span>
              </div>
              <div className="light" style={{ textAlign: 'right', fontSize: 14 }}>
                до конца месяца<br />
                <span style={{ fontSize: 20, fontWeight: 400 }}>542 ₴ в день</span>
              </div>
            </div>
          </>
        }
        side={
          <>
            <SideHead title={day === TODAY ? 'Сегодня, 11 ноября' : `${day} ноября`} note={`−${fmt(spend)} за день`} />
            <Plaque ink="var(--ink-balance)" big={`−${fmt(spend)} ₴`} chip={over ? 'сверх нормы' : 'в норме'} note={over ? `на ${fmt(spend - DAY_NORM)} больше нормы ${DAY_NORM}` : `запас ${fmt(DAY_NORM - spend)} до нормы ${DAY_NORM}`} style={{ marginTop: 6 }} />
            <div className="side-scroll noscroll" style={{ marginTop: 6 }}>
              {ops.length === 0 && <p className="muted light" style={{ fontSize: 14 }}>Операции этого дня появятся после синхронизации.</p>}
              {ops.map((o, i) => (
                <Row key={i} lead={<EnvDot env={o.env} />} name={o.name} sub={`${ENV_NAME[o.env]} · ${o.time}`} amt={signed(o.amount)} dim={o.env === 'project'} />
              ))}
            </div>
            <div style={{ margin: '12px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {[[String(DAY_NORM), 'норма в день'], ['8,7К', 'гибкие траты'], [String(left), plural(left, 'день', 'дня', 'дней') + ' впереди']].map(([v, l]) => (
                <div key={l} style={{ borderRadius: 20, padding: '12px 14px', background: 'rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="dot" style={{ fontSize: 24 }}>{v}</span>
                  <span className="muted light" style={{ fontSize: 12 }}>{l}</span>
                </div>
              ))}
            </div>
            <Cta label="Внести наличные" ink="var(--ink-balance)" />
          </>
        }
      />
    </div>
  )
}

/* ======================= ПЛАТЕЖИ ======================= */
export function Payments() {
  const [sel, setSel] = useState(PAYMENTS[0].id)
  const [paid, setPaid] = useState<string[]>([])
  const p = PAYMENTS.find((x) => x.id === sel)!
  const cx = 260, cy = 230, R = 200
  const pos = (d: number) => {
    const a = ((-90 + (d / 30) * 360) * Math.PI) / 180
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)]
  }
  const date = (d: number) => {
    const abs = TODAY + d
    return abs <= MONTH_DAYS ? `${abs} ноя` : `${abs - MONTH_DAYS} дек`
  }
  const amount = (x: typeof p) => (x.amount === null ? '— ₴' : `${x.approx ? '≈ ' : ''}${fmt(x.amount)} ₴`)
  const isPaid = paid.includes(p.id)
  const marks: Record<number, IconName> = Object.fromEntries(PAYMENTS.map((x) => [x.inDays, x.icon]))
  return (
    <div className="screen-in">
      <Crumbs title="Платежи" period={<Period label="30 дней" ink="var(--ink-payments)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="payments"
        worldChildren={
          <>
            <Pair left={String(PAYMENTS.length)} leftCap="платежей за 30 дней" right={date(p.inDays).split(' ')[0]} rightCap={`${date(p.inDays).split(' ')[1]} · ${p.name}`} />
            <div style={{ position: 'absolute', left: '50%', top: 130, width: 520, height: 470, marginLeft: -260 }}>
              <span className="orbit-line" style={{ left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderColor: 'rgba(255,255,255,0.55)' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', background: `conic-gradient(rgba(255,255,255,0.24) 0deg ${(p.inDays / 30) * 360}deg, transparent ${(p.inDays / 30) * 360}deg)`, WebkitMask: `radial-gradient(circle, transparent ${R - 16}px, #000 ${R - 15}px)`, mask: `radial-gradient(circle, transparent ${R - 16}px, #000 ${R - 15}px)`, transition: 'background 400ms ease' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: cx - 4, top: cy - R - 4, width: 8, height: 8, borderRadius: 4, background: '#fff' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: cx - 100, top: cy - 100, width: 200, height: 200, borderRadius: '50%', border: '1.2px solid rgba(255,255,255,0.8)' }} />
              <span className="bub-ic" style={{ left: cx - 46, top: cy - 46, width: 92, height: 92, color: '#1f3bd6', background: '#fff' }}><Icon name={p.icon} size={38} /></span>
              {PAYMENTS.map((x) => {
                const [x0, y0] = pos(x.inDays)
                const on = x.id === sel
                const d = on ? 56 : 44
                return (
                  <button key={x.id} type="button" className={`bub-ic${on ? ' ring' : ''}`} aria-pressed={on} aria-label={`${x.name}, ${date(x.inDays)}`} onClick={() => setSel(x.id)} style={{ left: x0 - d / 2, top: y0 - d / 2, width: d, height: d, color: '#1f3bd6', background: on ? '#fff' : 'rgba(255,255,255,0.85)', opacity: paid.includes(x.id) ? 0.45 : 1 }}>
                    <Icon name={x.icon} size={Math.round(d * 0.42)} />
                  </button>
                )
              })}
            </div>
            <Plaque ink="var(--ink-payments)" big={amount(p)} chip={isPaid ? 'оплачено ✓' : p.inDays === 0 ? 'сегодня' : `через ${p.inDays} ${plural(p.inDays, 'день', 'дня', 'дней')}`} note={`${p.name} · ${p.amount === null ? 'сумма в настройках' : p.how}`} style={{ position: 'absolute', left: 34, bottom: 30, width: 320 }} />
          </>
        }
        side={
          <>
            <SideHead title="Ближайшие" note="30 дней" />
            <div className="side-scroll noscroll">
              {PAYMENTS.map((x) => (
                <button key={x.id} type="button" className="row" onClick={() => setSel(x.id)} aria-pressed={x.id === sel}>
                  <span className="lead" style={{ background: x.id === sel ? '#fff' : '#2a292f', color: x.id === sel ? '#1f3bd6' : '#fff' }}><Icon name={x.icon} size={18} /></span>
                  <span className="txt"><b>{x.name}{paid.includes(x.id) ? ' · оплачено' : ''}</b><small>{date(x.inDays)} · {x.amount === null ? 'сумма в настройках' : x.how}</small></span>
                  <span className="amt">{amount(x)}</span>
                </button>
              ))}
            </div>
            <Cta
              label={isPaid ? 'Снять отметку' : 'Отметить оплату'}
              ink="var(--ink-payments)"
              onClick={() => setPaid((list) => (list.includes(p.id) ? list.filter((x) => x !== p.id) : [...list, p.id]))}
              round={<a className="round big white" href="#payments" aria-label="Новый платёж" style={{ color: 'var(--ink-payments)' }}><Icon name="plus" size={20} stroke={1.8} /></a>}
            />
          </>
        }
        below={
          <section className="strip-panel noscroll" aria-label="Лента на 30 дней" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', minWidth: 1100 }}>
              {Array.from({ length: 30 }, (_, k) => {
                const abs = TODAY + k
                const lab = k === 0 ? 'сег' : abs <= MONTH_DAYS ? String(abs) : abs === MONTH_DAYS + 1 ? '1 дек' : String(abs - MONTH_DAYS)
                const mk = marks[k]
                const on = PAYMENTS.find((x) => x.inDays === k)?.id === sel
                return (
                  <div key={k} style={{ flex: '1 1 0', minWidth: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '10px 0', background: k === 0 ? 'rgba(255,255,255,0.08)' : undefined, borderRadius: 18 }}>
                    <span style={{ fontSize: 12, fontWeight: k === 0 || abs === MONTH_DAYS + 1 ? 500 : 300 }}>{lab}</span>
                    {mk ? (
                      <button type="button" onClick={() => setSel(PAYMENTS.find((x) => x.inDays === k)!.id)} aria-label={`Платёж ${lab}`} style={{ width: 30, height: 30, borderRadius: '50%', background: on ? '#fff' : 'rgba(255,255,255,0.18)', color: on ? '#1f3bd6' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon name={mk} size={14} />
                      </button>
                    ) : (
                      <span aria-hidden="true" style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.18)' }} />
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

/* ======================= КОНВЕРТЫ ======================= */
const PACE = TODAY / MONTH_DAYS

export function Envelopes() {
  const [sel, setSel] = useState<EnvId>('fun')
  const e = ENVELOPES.find((x) => x.id === sel)!
  const spentTotal = ENVELOPES.filter((x) => x.kind === 'spend').reduce((a, x) => a + x.used, 0)
  const saved = ENVELOPES.filter((x) => x.kind === 'save').reduce((a, x) => a + x.used, 0)
  const total = ENVELOPES.reduce((a, x) => a + x.used, 0)
  const ahead = (x: typeof e) => x.kind === 'spend' && x.paced && x.used / x.limit > PACE + 0.1
  const share = e.used / e.limit
  const diff = Math.round((share - PACE) * 100)
  let value = `${fmt(e.limit - e.used)} ₴`
  let chip = ''
  let note = ''
  if (e.kind === 'save') {
    value = `+${fmt(e.used)} ₴`
    chip = `${Math.round(share * 100)}% плана`
    note = `до плана ${fmt(e.limit - e.used)}`
  } else if (!e.paced) {
    chip = `${Math.round(share * 100)}% оплачено`
    note = 'платежи месяца почти закрыты'
  } else {
    chip = `${diff >= 0 ? '+' : '−'}${Math.abs(diff)}% к темпу ${diff > 0 ? '↗' : '↘'}`
    note = ahead(e) ? 'тратишь быстрее месяца' : 'в пределах темпа'
  }
  const others = ENVELOPES.filter((x) => x.id !== sel)
  const angles = [-140, -40, 165, 15]
  const cx = 260, cy = 220, R = 190
  const spentK = (Math.round(spentTotal / 100) / 10).toString().replace('.', ',')
  const savedK = (Math.round(saved / 100) / 10).toString().replace('.', ',')
  return (
    <div className="screen-in">
      <Crumbs title="Куда уходят" period={<Period label="Ноябрь" ink="var(--ink-envelopes)" />} />
      <div style={{ height: 22 }} />
      <Stage
        world="envelopes"
        worldChildren={
          <>
            <Pair left={String(ENVELOPES.length)} leftCap="конвертов" right={`${spentK}К`} rightCap={`потрачено · ${savedK}К отложено`} />
            <div style={{ position: 'absolute', left: '50%', top: 130, width: 520, height: 470, marginLeft: -260 }}>
              <span className="orbit-line" style={{ left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderColor: 'rgba(255,255,255,0.45)' }} />
              <span aria-hidden="true" style={{ position: 'absolute', left: cx - 95, top: cy - 95, width: 190, height: 190, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.3)', animation: 'spin 60s linear infinite' }}>
                <span style={{ position: 'absolute', left: 91, top: -4, width: 8, height: 8, borderRadius: 4, background: '#fff' }} />
              </span>
              <span className={`bub-ic${ahead(e) ? ' ring' : ''}`} style={{ left: cx - 52, top: cy - 52, width: 104, height: 104, color: 'var(--ink-envelopes)', background: '#fff', outlineOffset: 10 }}><Icon name={e.icon} size={42} /></span>
              {others.map((x, i) => {
                const d = Math.round(46 + (x.used / total) * 90)
                const a = (angles[i] * Math.PI) / 180
                return (
                  <button key={x.id} type="button" className={`bub-ic${ahead(x) ? ' ring' : ''}`} aria-label={`${x.name}, ${fmt(x.used)}`} onClick={() => setSel(x.id)} style={{ left: cx + R * Math.cos(a) - d / 2, top: cy + R * Math.sin(a) - d / 2, width: d, height: d, color: 'var(--ink-envelopes)' }}>
                    <Icon name={x.icon} size={Math.round(d * 0.42)} />
                    <span className="lbl">{x.kind === 'save' ? '+' : ''}{fmt(x.used)}</span>
                  </button>
                )
              })}
              <Plaque ink="var(--ink-envelopes)" big={value} chip={chip} note={`${e.name} · ${note}`} style={{ position: 'absolute', left: '50%', top: 330, width: 300, transform: 'translateX(-50%)' }} />
            </div>
          </>
        }
        side={
          <>
            <SideHead title="Конверты" note="пунктир — темп месяца" />
            <div className="side-scroll noscroll">
              {ENVELOPES.map((x) => {
                const c = `var(--env-${x.id})`
                return (
                  <button key={x.id} type="button" onClick={() => setSel(x.id)} aria-pressed={x.id === sel} style={{ width: '100%', textAlign: 'left', padding: '12px 10px', margin: '2px -10px', borderRadius: 18, background: x.id === sel ? 'rgba(255,255,255,0.07)' : undefined, display: 'flex', flexDirection: 'column', gap: 8, boxSizing: 'content-box' }}>
                    <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                        <span style={{ width: 10, height: 10, borderRadius: 5, background: c, boxShadow: `0 0 10px ${c}`, outline: ahead(x) ? '1.2px solid #fff' : undefined, outlineOffset: 3 }} />
                        {x.name}
                      </span>
                      <span className="light" style={{ fontSize: 14 }}>{x.kind === 'save' ? '+' : ''}{fmt(x.used)} <span className="muted">/ {fmt(x.limit)}</span></span>
                    </span>
                    <span style={{ position: 'relative', height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.1)', display: 'block' }}>
                      <span style={{ display: 'block', width: `${Math.min(100, (x.used / x.limit) * 100)}%`, height: '100%', borderRadius: 3, background: c }} />
                      {x.paced && <span style={{ position: 'absolute', left: `${PACE * 100}%`, top: -4, bottom: -4, borderLeft: '1.5px dashed #fff' }} />}
                    </span>
                  </button>
                )
              })}
            </div>
            <Cta label="Операции конверта" ink="var(--ink-envelopes)" round={<a className="round big white" href="#envelopes-setup" aria-label="Настроить конверты" style={{ color: 'var(--ink-envelopes)' }}><Icon name="sliders" size={20} stroke={1.7} /></a>} />
          </>
        }
      />
    </div>
  )
}
