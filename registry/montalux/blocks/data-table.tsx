import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState, ErrorState, LoadingState } from '@/components/montalux/states'
import { cn } from '@/lib/utils'

export interface DataColumn<T> {
  key: string
  header: React.ReactNode
  cell: (row: T) => React.ReactNode
  // Value for sorting; column is sortable when given
  sortValue?: (row: T) => string | number | null | undefined
  align?: 'left' | 'right'
  className?: string
}

// Table with sorting, optional search and the empty, loading and error states
export function DataTable<T>({
  rows, columns, rowKey, loading, error, empty = 'Keine Einträge.', search, initialSort, toolbar, onRowClick,
}: {
  rows: T[]
  columns: DataColumn<T>[]
  rowKey: (row: T) => string | number
  loading?: boolean
  error?: string | null
  empty?: React.ReactNode
  // Text to search in; shows a search field when given
  search?: (row: T) => string
  initialSort?: { key: string; dir: 'asc' | 'desc' }
  toolbar?: React.ReactNode
  onRowClick?: (row: T) => void
}) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState(initialSort ?? null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    let out = q && search ? rows.filter(r => search(r).toLowerCase().includes(q)) : rows
    const col = sort && columns.find(c => c.key === sort.key)
    if (col?.sortValue) {
      const get = col.sortValue
      out = [...out].sort((a, b) => {
        const x = get(a), y = get(b)
        if (x === y) return 0
        if (x === null || x === undefined) return 1
        if (y === null || y === undefined) return -1
        const c = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'de-CH')
        return sort!.dir === 'asc' ? c : -c
      })
    }
    return out
  }, [rows, query, search, sort, columns])

  const toggle = (key: string) => setSort(s => s?.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })

  return (
    <div className="space-y-3">
      {(search || toolbar) && (
        <div className="flex flex-wrap items-center gap-2">
          {search && (
            <Input type="search" placeholder="Suchen" aria-label="Suchen" value={query} onChange={e => setQuery(e.target.value)} className="max-w-xs" />
          )}
          {toolbar}
        </div>
      )}
      {error ? <ErrorState message={error} /> : loading ? <LoadingState /> : visible.length === 0 ? <EmptyState>{empty}</EmptyState> : (
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map(c => (
                <TableHead key={c.key} className={cn(c.align === 'right' && 'text-right', c.className)}>
                  {c.sortValue ? (
                    <button type="button" className="inline-flex items-center gap-1 hover:text-foreground" onClick={() => toggle(c.key)}>
                      {c.header}
                      {sort?.key === c.key && (sort.dir === 'asc' ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />)}
                    </button>
                  ) : c.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map(r => (
              <TableRow key={rowKey(r)} className={cn(onRowClick && 'cursor-pointer')} onClick={onRowClick ? () => onRowClick(r) : undefined}>
                {columns.map(c => (
                  <TableCell key={c.key} className={cn(c.align === 'right' && 'text-right', c.className)}>{c.cell(r)}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}
