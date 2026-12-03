# Mitarbeit im Team

## Git-Workflow

1. Aktuellen Stand holen: `git checkout main && git pull`
2. Branch pro Ticket anlegen, mit Jira-Key im Namen:
   ```bash
   git checkout -b feature/PG1-57-bodenfeuchte-simulation
   ```
   Präfixe: `feature/`, `fix/`, `docs/`, `chore/`
3. Kleine, thematisch saubere Commits machen.
4. Vor dem Push: `npm run check`
5. Pull Request gegen `main` öffnen, mindestens 1 Review abwarten, dann mergen.
   **Nie direkt auf `main` pushen.**

## Commit-Messages

Format: `PG1-xx: <Was wurde gemacht> (Imperativ, deutsch oder englisch, aber einheitlich)`

```text
PG1-57: Verdunstung pro Tick in SimulationEngine berechnen
PG1-61: Warnschwellen für Bodenfeuchte im ThresholdEvaluator umsetzen
docs: Architektur-Diagramm ergänzen
```

## Code-Stil

- Formatierung macht **Prettier** (kein manuelles Diskutieren über Leerzeichen). In VS Code
  passiert das beim Speichern automatisch.
- **ESLint** prüft Qualität und Architekturregeln. Warnungen ernst nehmen, Fehler blockieren die CI.
- Vue-Komponenten: nur `<script setup>`, Reihenfolge `script → template → style`, Styles `scoped`.
- Imports über den Alias `@/…` statt `../../`.
- Öffentliche Funktionen/Methoden mit kurzem JSDoc (`@param`, `@returns`) versehen.
- Bezeichner auf Englisch, Kommentare und UI-Texte auf Deutsch.

## Tests

- Neue Fachlogik in `services/` oder `models/` bekommt Unit-Tests in `tests/unit/`.
- Tests laufen in Node (kein Browser nötig): `npm test` bzw. `npm run test:watch`.

## CI

GitHub Actions (`.github/workflows/ci.yml`) führt bei jedem Push/PR Lint, Format-Check, Tests
und Build aus. Ein PR wird nur gemergt, wenn die CI grün ist.
