# Architektur

Dieses Dokument beschreibt die Architektur-Entscheidungen des Grundgerüsts. Ziel: **4 Personen
arbeiten in Sprint 2/3 parallel, ohne sich gegenseitig in die Quere zu kommen.**

## 1. Schichtenmodell

```text
┌────────────────────────────────────────────────────────────┐
│ views/            Seiten: lesen Store, reichen Daten weiter │
├────────────────────────────────────────────────────────────┤
│ components/       „Dumme“ UI: nur Props / Emits / Slots     │
├────────────────────────────────────────────────────────────┤
│ stores/           Pinia: Zustand + Actions, delegiert Logik │
├────────────────────────────────────────────────────────────┤
│ services/         Fachlogik (Bewertung, Simulation) – pures JS
├────────────────────────────────────────────────────────────┤
│ models/ · data/   Domänenklassen, Konstanten, Mock-Daten    │
└────────────────────────────────────────────────────────────┘
          Abhängigkeiten zeigen immer nur NACH UNTEN.
```

| Schicht       | Darf importieren                       | Darf NICHT                                    |
| ------------- | -------------------------------------- | --------------------------------------------- |
| `views/`      | stores, components, models             | Fachlogik selbst implementieren               |
| `components/` | andere components, `models/status.js`  | Store importieren, Fachentscheidungen treffen |
| `stores/`     | services, models, data, `vue`, `pinia` | Rechnen/Bewerten (→ services), DOM anfassen   |
| `services/`   | models                                 | `vue`, `pinia`, Router, Stores, Komponenten   |
| `models/`     | andere models                          | alles Framework-spezifische                   |

Die Regel „`models/`, `services/`, `data/` sind frameworkfrei“ wird per **ESLint
(`no-restricted-imports`) erzwungen**: Ein `import { ref } from 'vue'` in einem Service lässt
`npm run lint` fehlschlagen.

**Warum so streng?** Services ohne Vue lassen sich in Millisekunden per Unit-Test prüfen, und
wer an der Simulation arbeitet, muss keine Komponente anfassen (und umgekehrt).

## 2. Datenfluss

```text
mockPlants.js ──Plant.fromJSON──▶ plantStore.plants
                                       │
             ┌─────────────────────────┼─────────────────────────────┐
             ▼                         ▼                             ▼
  SimulationEngine.tick()   ThresholdEvaluator.evaluatePlant()   views/*
  (neue Plant-Instanzen)    (→ store.evaluations, computed)      (Props an Komponenten)
             │                         │
             └──▶ store.plants         └──▶ buildNotifications() ──▶ store.notifications
                  (ersetzt)                 (ab PG1-61/65)
```

1. **Laden:** `App.vue` ruft `plantStore.loadMockPlants()` auf, Rohdaten werden zu `Plant`-Instanzen.
2. **Simulieren:** `plantStore.runSimulationTick()` gibt Pflanzen + aktiven Tier an
   `SimulationEngine.tick()` und übernimmt die **neue** Liste.
3. **Bewerten:** `plantStore.evaluations` (computed) ruft für jede Pflanze
   `ThresholdEvaluator.evaluatePlant()` auf und wird automatisch neu berechnet, sobald sich Pflanzen ändern.
4. **Anzeigen:** Views reichen `evaluations[plant.id].moisture` usw. als `status`-Prop an
   `MetricBar`/`StatusBadge` weiter. Die Komponenten kennen nur den Status-String, nicht die Regeln.

## 3. Zentrale Konventionen

### Immutable Updates

`Plant`-Instanzen werden nie direkt verändert. Stattdessen:

```js
const updated = plant.withUpdates({ moisture: 30 }) // neue Instanz
```

Im Store werden Arrays ersetzt (`plants.value = plants.value.map(...)`). Vorteil: nachvollziehbare
Änderungen, keine versteckten Seiteneffekte, einfache Tests.

### Ein Status-Vokabular

`models/status.js` definiert `STATUS.OK | WARNING | CRITICAL | NEUTRAL`. Evaluator, Store und
Komponenten nutzen **ausschließlich** diese Konstanten, nie freie Strings wie `'rot'`.
`worstStatus([...])` aggregiert mehrere Teilstatus zum Gesamtstatus.

### Service-Instanzen

Services werden im Store **einmal auf Modulebene** instanziiert und liegen nicht im reaktiven
State, weil sie Werkzeuge sind und keinen Zustand darstellen.

### TODO-Hooks

Noch nicht umgesetzte Fachlogik ist als Methode mit fertiger Signatur, JSDoc und
`TODO(PG1-xx)`-Kommentar vorhanden. Die Hooks liefern neutrale Defaults (`STATUS.NEUTRAL`, `[]`,
unveränderte Pflanze), sodass die App jederzeit lauffähig bleibt. Suche: `grep -rn "TODO(PG1" src`.

## 4. Design-System

- **Alle** Farben, Abstände, Radien, Schriftgrößen stehen als CSS-Variablen in
  `src/assets/variables.css`.
- In Komponenten **keine** Hex-Werte oder Pixel-Abstände hart codieren, sondern `var(--space-4)`,
  `var(--color-status-warning)` usw. verwenden.
- Status-Farben gibt es jeweils als Vollfarbe, Hintergrund und Text:
  `--color-status-{ok|warning|critical|neutral}[-bg|-text]`.
- Komponenten-Styles sind `scoped`. Globale Regeln (Reset, Utilities) nur in `main.css`.

## 5. Basiskomponenten

| Komponente    | Props (Auszug)                                            | Slots                                 |
| ------------- | --------------------------------------------------------- | ------------------------------------- |
| `AppShell`    | `title`, `subtitle`, `navItems[]`                         | `default`, `header-actions`, `footer` |
| `BaseCard`    | `title`, `subtitle`, `as`, `interactive`                  | `header`, `default`, `footer`         |
| `StatusBadge` | `status`, `label`, `size` (`sm`/`md`)                     | –                                     |
| `MetricBar`   | `value`, `label`, `max`, `unit`, `status`, `rangeMin/Max` | –                                     |

Neue wiederverwendbare Bausteine kommen nach `components/common/`. Feature-spezifische
Komponenten (z. B. `PlantTile.vue`, `NotificationToast.vue`) bitte in einen eigenen Unterordner,
z. B. `components/plants/` oder `components/notifications/`.

## 6. Bewusst offene Entscheidungen

- **Persistenz:** Aktuell nur In-Memory. LocalStorage o. Ä. kann später im Store ergänzt werden.
- **„Zu nass“-Bewertung:** Ob Werte über `moistureRange.max` eine Warnung erzeugen, wird in PG1-61 entschieden.
- **Kosten der Tiers:** Platzhalter, die in PG1-73 recherchiert und belegt werden.
