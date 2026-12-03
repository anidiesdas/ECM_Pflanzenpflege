# Sprint-Übergabe: Wo geht es weiter?

Jedes Ticket hat eine klar abgegrenzte **„Heimat“** im Code. Wer an einem Ticket arbeitet, ändert
primär die dort genannten Dateien, damit es kaum Merge-Konflikte gibt.

Alle offenen Stellen finden: `grep -rn "TODO(PG1" src tests`

| Ticket     | Thema                          | Primäre Dateien (Heimat)                                                                                          | Andocken an                                                                     |
| ---------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **PG1-57** | Bodenfeuchte-Simulation        | `services/SimulationEngine.js` (`simulateMoistureStep`, `start`, `stop`, `isRunning`), `views/SimulationView.vue` | `plantStore.runSimulationTick()`                                                |
| **PG1-61** | Pflegebedarfswarnung           | `services/ThresholdEvaluator.js` (`evaluateMoisture`, `buildNotifications`), neu: `components/notifications/*`    | `plantStore.notifications`, `addNotification()`, AppShell-Slot `header-actions` |
| **PG1-65** | Batteriewarnung                | `services/ThresholdEvaluator.js` (`evaluateBattery`), optional `SimulationEngine.simulateBatteryStep`             | wie PG1-61                                                                      |
| **PG1-69** | Zentrales Pflanzen-Dashboard   | neu: `views/DashboardView.vue` + `components/plants/*` (oder Ausbau von `HomeView.vue`)                           | `plantStore.plants`, `plantStore.evaluations`                                   |
| **PG1-73** | Vergleich der 3 Lösungsansätze | `models/solutionTiers.js` (Werte belegen), neu: `views/ComparisonView.vue`                                        | `plantStore.tiers`, `setActiveTier()`                                           |

## Konfliktpotenzial & Absprachen

- **`ThresholdEvaluator.js`** wird von PG1-61 **und** PG1-65 genutzt. Die Methoden sind getrennt
  (`evaluateMoisture` vs. `evaluateBattery`). `buildNotifications()` gemeinsam abstimmen: Eine
  Person legt die Struktur an, die andere ergänzt ihren Typ.
- **`plantStore.js`**: Neue State-Felder/Actions bitte **am Ende des jeweiligen Abschnitts**
  einfügen und im `return` ergänzen, das minimiert Konflikte.
- **`router/index.js`**: Neue Routen einfach anhängen. Mit `meta.nav: true` erscheinen sie
  automatisch in der Navigation.
- **`variables.css`**: Neue Tokens nur ergänzen, bestehende nicht umbenennen, ohne es im Team anzukündigen.

## Definition of Done (Vorschlag)

- [ ] Akzeptanzkriterien des Jira-Tickets erfüllt
- [ ] Fachlogik liegt in `services/`/`models/`, nicht in Komponenten
- [ ] Unit-Tests für neue Fachlogik in `tests/unit/` (vorbereitete `TODO`-Blöcke nutzen)
- [ ] `npm run check` läuft grün
- [ ] Pull Request von mindestens einer weiteren Person reviewt
