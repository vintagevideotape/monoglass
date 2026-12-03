import { useCallback, useEffect, useState } from 'react'
import { Perf } from './sok/Perf'
import { TopBar } from './sok/Shell'
import type { Route } from './sok/Shell'
import { Overview } from './sok/screens/Overview'
import { Balance, Envelopes, Payments } from './sok/screens/Money'
import { Goals, Invest } from './sok/screens/Future'
import { Accounts, AddEntry, EnvelopeSetup, Settings, Sources } from './sok/screens/Rest'

type Place = { route: Route; sub: string }

function readHash(): Place {
  const [route = '', sub = ''] = window.location.hash.replace(/^#\/?/, '').split(/[-/]/)
  const known: Route[] = ['balance', 'accounts', 'sources', 'envelopes', 'payments', 'invest', 'goals', 'settings']
  return { route: known.includes(route as Route) ? (route as Route) : 'overview', sub }
}

export default function App() {
  const [place, setPlace] = useState<Place>(readHash)
  const [adding, setAdding] = useState(false)
  const [query, setQuery] = useState('')
  const [lastSync, setLastSync] = useState(() => Date.now() - 72_000)
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    const onHash = () => {
      setPlace(readHash())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // N — новая операция, ⌘K — поиск по операциям.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest('input, textarea')
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        window.location.hash = '#accounts'
      } else if (!typing && !e.metaKey && !e.ctrlKey && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        setAdding(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const sync = useCallback(() => {
    if (syncing) return
    setSyncing(true)
    window.setTimeout(() => {
      setSyncing(false)
      setLastSync(Date.now())
    }, 1200)
  }, [syncing])

  const search = (q: string) => {
    setQuery(q)
    window.location.hash = '#accounts'
  }

  const { route, sub } = place
  let screen
  if (route === 'balance') screen = <Balance />
  else if (route === 'payments') screen = <Payments />
  else if (route === 'envelopes') screen = sub === 'setup' ? <EnvelopeSetup /> : <Envelopes />
  else if (route === 'invest') screen = <Invest />
  else if (route === 'goals') screen = <Goals />
  else if (route === 'accounts') screen = <Accounts key={query} query={query} onTag={() => (window.location.hash = '#sources')} />
  else if (route === 'sources') screen = <Sources />
  else if (route === 'settings') screen = <Settings lastSync={lastSync} onSync={sync} />
  else screen = <Overview onSearch={search} />

  return (
    <div className="page">
      <div className="wrap">
        <TopBar route={route} onAdd={() => setAdding(true)} onSync={sync} syncing={syncing} />
        <main key={`${route}/${sub}`}>{screen}</main>
      </div>
      {adding && <AddEntry onClose={() => setAdding(false)} />}
      <div className="grain" aria-hidden="true" />
      <Perf />
    </div>
  )
}
