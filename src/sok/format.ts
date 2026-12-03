// Форматирование сумм и слов для интерфейса.
export const fmt = (n: number) => String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
export const signed = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(n)
export const pctText = (x: number, digits = 0) => (Math.round(x * 100 * 10 ** digits) / 10 ** digits).toString().replace('.', ',') + '%'

export function plural(n: number, one: string, few: string, many: string) {
  const a = Math.abs(n) % 100
  const b = a % 10
  if (a > 10 && a < 20) return many
  if (b === 1) return one
  if (b >= 2 && b <= 4) return few
  return many
}
