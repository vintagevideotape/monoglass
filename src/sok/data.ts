// Условные данные прототипа «Сок v2». Реальные придут из Monobank API и ручного ввода.
// Суммы аренды и коммуналки здесь не хранятся: они вводятся только в самом приложении.

export const TODAY = 11
export const MONTH_DAYS = 30
export const DAY_NORM = 633

export type EnvId = 'fix' | 'needs' | 'fun' | 'cushion' | 'goals'
export type IconName =
  | 'home'
  | 'cart'
  | 'cup'
  | 'shield'
  | 'target'
  | 'music'
  | 'cloud'
  | 'bolt'
  | 'phone'
  | 'laptop'
  | 'plane'
  | 'book'
  | 'car'
  | 'box'
  | 'apple'
  | 'arrowin'
  | 'clap'
  | 'heart'
  | 'pct'

export const ENV_COLOR: Record<EnvId, string> = {
  needs: 'var(--env-needs)',
  fun: 'var(--env-fun)',
  fix: 'var(--env-fix)',
  cushion: 'var(--env-cushion)',
  goals: 'var(--env-goals)',
}

/** Траты по дням ноября (личные), гривны. */
export const DAY_SPENDS = [650, 750, 700, 600, 800, 800, 700, 900, 1000, 900, 561]

export type Envelope = {
  id: EnvId
  name: string
  icon: IconName
  kind: 'spend' | 'save'
  limit: number
  used: number
  paced: boolean
  note: string
}

export const ENVELOPES: Envelope[] = [
  { id: 'fix', name: 'Фикс', icon: 'home', kind: 'spend', limit: 12000, used: 11500, paced: false, note: 'аренда, коммуналка, подписки' },
  { id: 'needs', name: 'Нужды', icon: 'cart', kind: 'spend', limit: 14000, used: 5600, paced: true, note: 'еда, дом, транспорт' },
  { id: 'fun', name: 'Баловство', icon: 'cup', kind: 'spend', limit: 5000, used: 3100, paced: true, note: 'кафе, бары, всё «хочу»' },
  { id: 'cushion', name: 'Подушка', icon: 'shield', kind: 'save', limit: 6000, used: 4000, paced: false, note: 'откладывается первым делом' },
  { id: 'goals', name: 'Цели', icon: 'target', kind: 'save', limit: 5000, used: 2500, paced: false, note: 'техника, поездки' },
]

export type Payment = {
  id: string
  name: string
  icon: IconName
  /** дней до списания от сегодняшнего дня */
  inDays: number
  /** null — сумма задаётся в настройках приложения */
  amount: number | null
  approx: boolean
  how: string
  group: 'Подписки' | 'Связь' | 'Дом'
}

export const PAYMENTS: Payment[] = [
  { id: 'music', name: 'Apple Music', icon: 'music', inDays: 4, amount: 300, approx: true, how: 'подписка · Mono чёрная', group: 'Подписки' },
  { id: 'icloud', name: 'iCloud', icon: 'cloud', inDays: 7, amount: 40, approx: true, how: 'подписка · Mono чёрная', group: 'Подписки' },
  { id: 'rent', name: 'Аренда', icon: 'home', inDays: 9, amount: null, approx: false, how: 'наличными', group: 'Дом' },
  { id: 'utils', name: 'Коммуналка', icon: 'bolt', inDays: 11, amount: null, approx: true, how: 'вручную', group: 'Дом' },
  { id: 'ks', name: 'Київстар', icon: 'phone', inDays: 28, amount: 250, approx: false, how: 'с карты', group: 'Связь' },
]

export type Op = {
  day: number
  time: string
  name: string
  icon: IconName
  env: EnvId | 'project' | 'none'
  amount: number
  account: string
}

export const OPS: Op[] = [
  { day: 11, time: '13:05', name: 'Aroma Kava', icon: 'cup', env: 'fun', amount: -75, account: 'Mono чёрная' },
  { day: 11, time: '11:40', name: 'Bolt', icon: 'car', env: 'project', amount: -132, account: 'Mono чёрная' },
  { day: 11, time: '09:12', name: 'Сільпо', icon: 'cart', env: 'needs', amount: -486, account: 'Mono чёрная' },
  { day: 11, time: '08:30', name: 'Перевод от человека', icon: 'arrowin', env: 'none', amount: 995, account: 'Mono чёрная' },
  { day: 10, time: '19:20', name: 'Aroma Kava', icon: 'cup', env: 'fun', amount: -95, account: 'Mono белая' },
  { day: 10, time: '17:02', name: 'АТБ', icon: 'cart', env: 'needs', amount: -310, account: 'Mono чёрная' },
  { day: 10, time: '10:15', name: 'Нова пошта', icon: 'box', env: 'needs', amount: -120, account: 'Mono чёрная' },
  { day: 9, time: '20:40', name: 'Сільпо', icon: 'cart', env: 'needs', amount: -640, account: 'Mono чёрная' },
  { day: 9, time: '14:10', name: 'Bolt', icon: 'car', env: 'project', amount: -210, account: 'Mono чёрная' },
  { day: 9, time: '09:00', name: 'Apple', icon: 'apple', env: 'fix', amount: -340, account: 'Mono чёрная' },
  { day: 8, time: '18:30', name: 'АТБ', icon: 'cart', env: 'needs', amount: -450, account: 'Наличные ₴' },
  { day: 8, time: '12:05', name: 'Aroma Kava', icon: 'cup', env: 'fun', amount: -120, account: 'Mono чёрная' },
  { day: 7, time: '19:45', name: 'Сільпо', icon: 'cart', env: 'needs', amount: -820, account: 'Mono чёрная' },
  { day: 7, time: '15:30', name: 'Bolt', icon: 'car', env: 'project', amount: -180, account: 'Mono чёрная' },
  { day: 7, time: '11:00', name: 'Перевод от человека', icon: 'arrowin', env: 'none', amount: 495, account: 'Mono белая' },
]

export type Instrument = { id: string; badge: string; name: string; value: number; share: number; meta: string }
export const PORTFOLIO = [
  { month: 'авг', value: 35300 },
  { month: 'сен', value: 35700 },
  { month: 'окт', value: 36200 },
  { month: 'ноя', value: 36800 },
]
export const INSTRUMENTS: Instrument[] = [
  { id: 'uah', badge: '₴', name: 'ОВДП в гривне', value: 20000, share: 0.54, meta: '16,5% · до 03.2027' },
  { id: 'usd', badge: '$', name: 'ОВДП в долларах', value: 12450, share: 0.34, meta: '300 $ · 4,5% · до 06.2027' },
  { id: 'dep', badge: '%', name: 'Депозит', value: 4350, share: 0.12, meta: '13% · свободный' },
]

export type Goal = { id: string; name: string; icon: IconName; saved: number; target: number; due: number; monthly: number }
/** due — индекс месяца, где 0 = декабрь 2026 */
export const GOALS: Goal[] = [
  { id: 'tech', name: 'Техника', icon: 'laptop', saved: 21000, target: 60000, due: 6, monthly: 2500 },
  { id: 'trip', name: 'Поездка', icon: 'plane', saved: 9500, target: 30000, due: 8, monthly: 1500 },
  { id: 'course', name: 'Курс', icon: 'book', saved: 6000, target: 8000, due: 2, monthly: 1000 },
]
export const MONTHS_AHEAD = ['дек', 'янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя']
export const MONTHS_TO = ['декабрю', 'январю', 'февралю', 'марту', 'апрелю', 'маю', 'июню', 'июлю', 'августу', 'сентябрю', 'октябрю', 'ноябрю']

export const ACCOUNTS = [
  { id: 'black', name: 'Mono чёрная', balance: '21 480 ₴', bank: true },
  { id: 'white', name: 'Mono белая', balance: '6 240 ₴', bank: true },
  { id: 'cash', name: 'Наличные ₴', balance: '4 100 ₴', bank: false },
  { id: 'usd', name: 'Наличные $', balance: '400 $', bank: false },
]

export const SOURCES = [
  { id: 'projects', name: 'проекты', icon: 'clap' as IconName, amount: 40000 },
  { id: 'family', name: 'семья', icon: 'heart' as IconName, amount: 2490 },
  { id: 'cashback', name: 'кешбэк', icon: 'pct' as IconName, amount: 290 },
]

export const HONEST_BALANCE = 48420
