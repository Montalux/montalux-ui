import { NavLink, Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface ShellNavItem {
  to: string
  label: string
  end?: boolean
}

export interface ShellApp {
  label: string
  href: string
  current?: boolean
}

// Navy band with app name, navigation, app switcher and user; content below.
// Renders <Outlet /> unless children are given.
export function AppShell({ appName, nav = [], apps = [], user, onLogout, children }: {
  appName: string
  nav?: ShellNavItem[]
  apps?: ShellApp[]
  user?: string | null
  onLogout?: () => void
  children?: React.ReactNode
}) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-[clamp(16px,4vw,40px)] py-3">
          <span className="text-lg font-bold">{appName}</span>
          {nav.length > 0 && (
            <nav aria-label="Hauptnavigation" className="order-last flex w-full flex-wrap gap-1 md:order-none md:w-auto">
              {nav.map(n => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) => cn(
                    'rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:bg-primary-foreground/10',
                    isActive && 'bg-primary-foreground/15',
                  )}
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
          )}
          <div className="ml-auto flex items-center gap-3 text-sm">
            {apps.length > 1 && (
              <nav aria-label="Apps" className="hidden gap-1 sm:flex">
                {apps.map(a => (
                  <a
                    key={a.href}
                    href={a.href}
                    aria-current={a.current ? 'page' : undefined}
                    className={cn('rounded-md px-2 py-1 text-primary-foreground/70 hover:text-primary-foreground', a.current && 'text-primary-foreground underline underline-offset-4')}
                  >
                    {a.label}
                  </a>
                ))}
              </nav>
            )}
            {user && <span className="hidden text-primary-foreground/70 md:inline">{user}</span>}
            {onLogout && (
              <Button size="sm" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" onClick={onLogout}>
                Abmelden
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-[clamp(16px,4vw,40px)] py-8">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}

// Page title with one primary action (ui.md: one primary action per screen)
export function PageHeader({ title, description, actions, className }: {
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-6 flex flex-wrap items-end justify-between gap-3', className)}>
      <div className="min-w-0">
        <h1 className="text-2xl font-bold">{title}</h1>
        {description && <div className="mt-1 text-sm text-muted-foreground">{description}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

// White section with title and optional actions
export function Section({ title, actions, children, className }: {
  title?: React.ReactNode
  actions?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn('rounded-lg border bg-card p-6 text-card-foreground', className)}>
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="text-base font-bold">{title}</h2>}
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
