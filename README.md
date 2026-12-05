# montalux-ui

shadcn registry `@montalux` for Montalux internal tools. Public on purpose: contains no data and no secrets.

| Item | Content |
|---|---|
| `theme` | Montalux Mono as semantic shadcn variables, status colours (`bg-status-ok` etc.), `highlight` (accent on light ground), `band-*` (navy band), DM Sans served locally |
| `format` | `formatCHF`, `formatDate`, `formatDateLong`, `todayZurich` |
| `states` | Loading, empty, error, no access |
| `status-badge` | Status as text with a coloured dot |
| `app-shell` | Navy band with navigation and user, `PageHeader`, `Section` |
| `data-table` | Table with sorting, search and states |
| `print-letter` | Print CSS for letters (Montalux Legacy) |
| `rules` | `ui.md` and `AGENTS.base.md` |

Build: `npm run build` writes `public/r/*.json`. Install in an app (published on GitHub Pages from `main`):

```json
{ "registries": { "@montalux": "https://montalux.github.io/montalux-ui/public/r/{name}.json" } }
```

```bash
npx shadcn@latest add @montalux/theme @montalux/app-shell @montalux/data-table
```

Source of the tokens: `portfolio-dashboard/design/tokens.json` (Montalux Mono). Rules: platform spec, section Design.
