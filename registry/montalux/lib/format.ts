// Swiss formats for all Montalux apps: CHF 1'060.00, 04.12.2026, time zone Europe/Zurich.

const ZONE = 'Europe/Zurich'

export function formatThousands(n: number): string {
  const [int, dec] = String(Math.abs(n)).split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, "'")
  return `${n < 0 ? '−' : ''}${grouped}${dec ? '.' + dec : ''}`
}

// decimals: 2 (default, CHF 1'060.00), 0 (CHF 1'060) or 'auto' (Rappen only when present: CHF 5'400, CHF 1'234.50)
export function formatCHF(value: number | null | undefined, decimals: 0 | 2 | 'auto' = 2): string {
  if (value === null || value === undefined) return ''
  const cents = Math.round(value * 100)
  const abs = Math.abs(cents)
  const francs = Math.trunc(abs / 100)
  const rappen = abs % 100
  const sign = cents < 0 ? '−' : ''
  const showRappen = decimals === 2 || (decimals === 'auto' && rappen !== 0)
  const whole = decimals === 0 ? Math.round(abs / 100) : francs
  return `CHF ${sign}${formatThousands(whole)}${showRappen ? '.' + String(rappen).padStart(2, '0') : ''}`
}

function parts(value: string | Date) {
  // Plain dates (YYYY-MM-DD) carry no time zone: take them as they are
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split('-').map(Number)
    return { y, m, d }
  }
  const p = new Intl.DateTimeFormat('de-CH', { timeZone: ZONE, year: 'numeric', month: 'numeric', day: 'numeric' })
    .formatToParts(typeof value === 'string' ? new Date(value) : value)
  const get = (t: string) => Number(p.find(x => x.type === t)?.value)
  return { y: get('year'), m: get('month'), d: get('day') }
}

// 04.12.2026
export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return ''
  const { y, m, d } = parts(value)
  return `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.${y}`
}

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

// 4. Dezember 2026
export function formatDateLong(value: string | Date | null | undefined): string {
  if (!value) return ''
  const { y, m, d } = parts(value)
  return `${d}. ${MONTHS[m - 1]} ${y}`
}

// Today as YYYY-MM-DD in Europe/Zurich
export function todayZurich(): string {
  const { y, m, d } = parts(new Date())
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}
