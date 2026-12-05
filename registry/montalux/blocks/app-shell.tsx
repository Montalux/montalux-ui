import { Link, NavLink, Outlet } from 'react-router-dom'
import { LogOut } from 'lucide-react'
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

// Outline button on the navy band (like the portfolio's top row)
const bandButton =
  'inline-flex min-h-9 items-center gap-2 rounded-[10px] border border-primary-foreground/20 px-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const gutter = 'px-[clamp(16px,4vw,40px)]'

// Navy band as in the portfolio: logo top left, account top right, app name and navigation below.
// Renders <Outlet /> unless children are given.
export function AppShell({ appName, nav = [], apps = [], user, onLogout, children }: {
  appName: string
  nav?: ShellNavItem[]
  apps?: ShellApp[]
  // Display name of the logged-in person
  user?: string | null
  onLogout?: () => void
  children?: React.ReactNode
}) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="bg-primary text-primary-foreground">
        <div className={cn('mx-auto flex max-w-7xl flex-col gap-6 pt-6 pb-8', gutter)}>
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <img src={`${import.meta.env.BASE_URL}montalux-logo-white.svg`} alt="Montalux" className="h-8 w-auto" />
            </Link>
            <div className="flex flex-wrap items-center justify-end gap-3">
              {apps.length > 1 && (
                <nav aria-label="Apps" className="hidden gap-2 sm:flex">
                  {apps.map(a => (
                    <a key={a.href} href={a.href} aria-current={a.current ? 'page' : undefined} className={cn(bandButton, a.current && 'bg-primary-foreground/10')}>
                      {a.label}
                    </a>
                  ))}
                </nav>
              )}
              {onLogout && (
                <button type="button" className={cn(bandButton, 'px-2.5')} aria-label="Abmelden" title="Abmelden" onClick={onLogout}>
                  <LogOut className="size-4" aria-hidden />
                </button>
              )}
              {user && <span className="px-1 text-sm text-primary-foreground/70">{user}</span>}
            </div>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <span className="text-[clamp(28px,5vw,36px)] leading-[1.05] font-bold">{appName}</span>
            {nav.length > 0 && (
              <nav aria-label="Hauptnavigation" className="flex flex-wrap gap-2">
                {nav.map(n => (
                  <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cn(bandButton, isActive && 'border-primary-foreground/40 bg-primary-foreground/10')}>
                    {n.label}
                  </NavLink>
                ))}
              </nav>
            )}
          </div>
        </div>
      </header>
      <main className={cn('mx-auto max-w-7xl py-8', gutter)}>
        {children ?? <Outlet />}
      </main>
    </div>
  )
}

// Login and other screens without the band: Montalux logo above a centred card
export function AuthLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 bg-background px-4 py-10 text-foreground">
      <img src={`${import.meta.env.BASE_URL}montalux-logo.svg`} alt="Montalux" className="h-9 w-auto" />
      <div className="w-full max-w-sm rounded-lg border bg-card p-8 text-card-foreground">
        <h1 className="mb-6 text-center text-2xl font-bold">{title}</h1>
        {children}
      </div>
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
