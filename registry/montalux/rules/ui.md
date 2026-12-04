# UI.md
- Nur Komponenten aus components/ui, Farben nur aus dem Theme
- Jeder Screen folgt einem Muster: Liste, Detail, Formular, Übersicht
- Eine Primäraktion pro Screen
- Listen als Tabelle, keine Card-Raster
- Keine Verläufe, Schmuck-Icons oder KPI-Kacheln ohne Entscheidungsnutzen
- Jede Ansicht hat Leer-, Lade- und Fehlerzustand
- Schweizer Formate: 04.12.2026, CHF 1'060.00
- Optische Basis ist das Portfolio-Dashboard: Montalux Mono, DM Sans, Werte aus `portfolio-dashboard/design/tokens.json`. Umsetzung über die semantischen shadcn-Variablen aus `@montalux/theme`, nicht über `mono-*`-Klassen oder Hex-Farben
