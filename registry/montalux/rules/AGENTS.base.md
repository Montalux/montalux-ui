# Montalux: gemeinsame Regeln für interne Tools

Basis für das `AGENTS.md` jeder App. App-spezifische Regeln kommen im App-Repo dazu.

- Plattform-Spec: `~/Developer/Montalux/montalux-business-db/docs/spec-plattform-interne-tools.md`. Bei Widerspruch gilt sie.
- `ui.md` gilt für jeden Screen.
- Theme, App-Shell, Tabellen, Zustände und Formatierung nur aus der Registry `@montalux` (`npx shadcn@latest add @montalux/<name>`), nicht lokal nachbauen.
- Nur semantische Klassen (`bg-primary`, `text-muted-foreground`, `bg-status-ok`). Keine Hex-Werte, keine eigenen Farbvariablen, kein zweites UI-Kit, kein Dark Mode.
- Briefe und PDFs im Stil Montalux Legacy mit `@montalux/print-letter`.
- RLS ist die Sicherheitsgrenze, keine Berechtigungslogik nur im Frontend.
- Keine Secrets und keine echten Personendaten in Repo, Seeds oder Tests (revDSG).
- Code, IDs und Commits Englisch, 2 Leerzeichen. UI-Texte Deutsch (Schweiz): kein ß, Umlaute ä/ö/ü, Datum 04.12.2026, Beträge CHF 1'060.00, Zeitzone Europe/Zurich.
