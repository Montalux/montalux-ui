import { cn } from '@/lib/utils'

export type StatusTone = 'ok' | 'warn' | 'danger' | 'none' | 'neutral'

const DOT: Record<StatusTone, string> = {
  ok: 'bg-status-ok',
  warn: 'bg-status-warn',
  danger: 'bg-status-danger',
  none: 'bg-status-none',
  neutral: 'bg-muted-foreground',
}

// Status as text with a coloured dot; the colour is never the only signal
export function StatusBadge({ tone, children, className }: { tone: StatusTone; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-card px-2 py-0.5 text-xs font-medium', className)}>
      <span className={cn('size-2 rounded-full', DOT[tone])} aria-hidden />
      {children}
    </span>
  )
}
