import { useEffect, useRef, useState } from 'react'

/** Счётчик кадров и выключатели тяжёлых эффектов — только на время проверки плавности. */
function useFps() {
  const [fps, setFps] = useState({ avg: 0, min: 0 })
  const samples = useRef<number[]>([])
  useEffect(() => {
    let raf = 0
    let frames = 0
    let last = performance.now()
    const tick = (now: number) => {
      frames += 1
      if (now - last >= 1000) {
        const value = Math.round((frames * 1000) / (now - last))
        samples.current = [...samples.current.slice(-4), value]
        const avg = Math.round(samples.current.reduce((a, b) => a + b, 0) / samples.current.length)
        setFps({ avg, min: Math.min(...samples.current) })
        frames = 0
        last = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return fps
}

type Flag = 'grain' | 'glass' | 'motion'
const FLAGS: { id: Flag; label: string; on: string; off: string }[] = [
  { id: 'grain', label: 'Зерно', on: 'on', off: 'off' },
  { id: 'glass', label: 'Стекло', on: 'blur', off: 'flat' },
  { id: 'motion', label: 'Движение', on: 'on', off: 'off' },
]

export function Perf() {
  const fps = useFps()
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<Record<Flag, boolean>>({ grain: true, glass: true, motion: true })
  useEffect(() => {
    FLAGS.forEach((f) => {
      document.documentElement.dataset[f.id] = state[f.id] ? f.on : f.off
    })
  }, [state])
  return (
    <aside className="perf" aria-label="Проверка плавности">
      <button type="button" className="perf-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="dot" style={{ fontSize: 14 }}>{fps.avg || '…'}</span>
        <span className="muted">FPS · мин {fps.min || '…'}</span>
      </button>
      {open &&
        FLAGS.map((f) => (
          <div key={f.id} className="perf-row">
            <span>{f.label}</span>
            <button type="button" aria-pressed={state[f.id]} onClick={() => setState((s) => ({ ...s, [f.id]: true }))}>вкл</button>
            <button type="button" aria-pressed={!state[f.id]} onClick={() => setState((s) => ({ ...s, [f.id]: false }))}>выкл</button>
          </div>
        ))}
    </aside>
  )
}
