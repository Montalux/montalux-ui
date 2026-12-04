import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

// Empty, loading, error and no-access states: every view has them (ui.md)

export function LoadingState({ className, label = 'Wird geladen' }: { className?: string; label?: string }) {
  return (
    <div role="status" className={cn('flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground', className)}>
      <Loader2 className="size-4 animate-spin" aria-hidden />
      <span>{label}</span>
    </div>
  )
}

export function EmptyState({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('py-6 text-sm text-muted-foreground', className)}>{children}</p>
}

export function ErrorState({ message, className }: { message: string; className?: string }) {
  return (
    <div role="alert" className={cn('rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive', className)}>
      {message}
    </div>
  )
}

export function NoAccessState({ email, contact = 'Pascal', className }: { email?: string | null; contact?: string; className?: string }) {
  return (
    <div className={cn('rounded-md border bg-card px-4 py-6 text-sm', className)}>
      <p className="font-medium">Kein Zugriff</p>
      <p className="mt-1 text-muted-foreground">
        {email ? <>Der Benutzer {email} ist für diese App nicht freigeschaltet. </> : null}
        Bitte bei {contact} melden.
      </p>
    </div>
  )
}
