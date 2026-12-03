# 🌿 ECM Pflanzenpflege

Webbasierte **Home-Assistant-/IoT-Pflanzenmonitoring-Simulation** für das Büro der **ECM GmbH**
(120 m² Bürofläche, 9 Arbeitsplätze, Budgetrahmen < 15.000 €/Jahr).

Hochschulprojekt im Modul **„Grundlagen Projektmanagement“** an der HTW Berlin.

> **Stand:** Architektur-Grundgerüst (Sprint 1). Fachliche Features folgen in Sprint 2/3 –
> siehe [`docs/SPRINT-HANDOVER.md`](docs/SPRINT-HANDOVER.md).

---

## Schnellstart

Voraussetzung: **Node.js ≥ 20.19** (empfohlen: 22 LTS)

```bash
npm install
```

```bash
npm run dev
```

Danach im Browser `http://localhost:5173` öffnen.

## Scripts

| Befehl               | Zweck                                                 |
| -------------------- | ----------------------------------------------------- |
| `npm run dev`        | Dev-Server mit Hot Reload                             |
| `npm run build`      | Produktions-Build nach `dist/`                        |
| `npm run preview`    | Produktions-Build lokal ansehen                       |
| `npm test`           | Unit-Tests (Vitest) einmalig ausführen                |
| `npm run test:watch` | Tests im Watch-Modus                                  |
| `npm run lint`       | ESLint prüfen (`lint:fix` behebt automatisch)         |
| `npm run format`     | Alle Dateien mit Prettier formatieren                 |
| `npm run check`      | **Vor jedem PR:** Lint + Format-Check + Tests + Build |

## Tech-Stack

Vue 3 (Composition API, `<script setup>`) · Vite · JavaScript (ES2022, kein TypeScript) ·
Pinia · Vue Router · Vanilla CSS mit Design-Tokens · Vitest · ESLint + Prettier

## Projektstruktur

```text
src/
├── assets/          Design-Tokens (variables.css) & globale Styles (main.css)
├── models/          Domänenklassen & Konstanten – reines JS
│   ├── Plant.js         Pflanze inkl. Validierung, Immutable Updates
│   ├── solutionTiers.js 3 Lösungsansätze (basic / medium / automated), Büro-Eckdaten
│   └── status.js        Ampel-Status-Konstanten (ok / warning / critical / neutral)
├── data/            Mock-Datensätze (mockPlants.js)
├── services/        Fachlogik – reines JS, 100 % entkoppelt von Vue
│   ├── ThresholdEvaluator.js  Grenzwertprüfung (TODO-Hooks PG1-61 / PG1-65)
│   └── SimulationEngine.js    Zeit-/Wertesimulation (TODO-Hooks PG1-57)
├── stores/          Pinia-Stores (plantStore.js)
├── components/      „Dumme“ UI-Bausteine (nur Props, Emits, Slots)
│   ├── layout/AppShell.vue
│   └── common/BaseCard.vue · StatusBadge.vue · MetricBar.vue
├── views/           Seiten – verbinden Store & Komponenten
├── router/          Routen
├── App.vue
└── main.js
tests/unit/          Vitest-Tests für Models, Services, Store
docs/                Architektur, Sprint-Übergabe
```

## Dokumentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): Schichten, Datenfluss, Regeln, Design-System
- [`docs/SPRINT-HANDOVER.md`](docs/SPRINT-HANDOVER.md): Welche Hooks gehören zu welchem Ticket, wer arbeitet wo
- [`CONTRIBUTING.md`](CONTRIBUTING.md): Git-Workflow, Branches, Commits, Code-Stil, PR-Checkliste

## Empfohlenes Editor-Setup

VS Code mit den Erweiterungen aus `.vscode/extensions.json` (Vue – Official, ESLint, Prettier,
EditorConfig). Format-on-Save ist in `.vscode/settings.json` bereits aktiviert.
