<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import BaseCard from '@/components/common/BaseCard.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import MetricBar from '@/components/common/MetricBar.vue'
import { usePlantStore } from '@/stores/plantStore.js'
import { ANNUAL_BUDGET_EUR, OFFICE_PROFILE } from '@/models/solutionTiers.js'
import { STATUS } from '@/models/status.js'

/**
 * HomeView – Architektur-Demo / Startseite.
 *
 * Zeigt, wie eine View Store-Daten an „dumme“ Basiskomponenten weiterreicht.
 * Das finale Ampel-Dashboard mit Filterung & Interaktion entsteht in PG1-69.
 */
const store = usePlantStore()
const { plants, plantCount, plantsWithSensor, activeTier, notifications, evaluations } =
  storeToRefs(store)
// `tiers` ist eine statische Konstante (kein Ref) und wird daher direkt vom Store gelesen.
const { tiers } = store

const currency = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const projectFacts = computed(() => [
  { label: 'Unternehmen', value: OFFICE_PROFILE.company },
  { label: 'Bürofläche', value: `${OFFICE_PROFILE.areaSqm} m²` },
  { label: 'Arbeitsplätze', value: OFFICE_PROFILE.workstations },
  { label: 'Budgetrahmen', value: `< ${currency.format(ANNUAL_BUDGET_EUR)} / Jahr` },
])

/** Selbstauskunft der Architektur-Bausteine – hilft beim Onboarding im Team. */
const architectureChecks = computed(() => [
  {
    label: 'Pinia-Store & Mock-Daten',
    status: store.isLoaded ? STATUS.OK : STATUS.CRITICAL,
    detail: `${plantCount.value} Pflanzen geladen, ${plantsWithSensor.value.length} mit Sensor`,
  },
  {
    label: 'Lösungsansätze (Datenmodell)',
    status: tiers.length === 3 ? STATUS.OK : STATUS.WARNING,
    detail: `${tiers.length} Tiers definiert, aktiv: ${activeTier.value?.name ?? '–'}`,
  },
  {
    label: 'Grenzwert-Bewertung',
    status: STATUS.NEUTRAL,
    badge: 'Vorbereitet',
    detail: 'Schnittstelle vorbereitet – Umsetzung in PG1-61 / PG1-65',
  },
  {
    label: 'Bodenfeuchte-Simulation',
    status: STATUS.NEUTRAL,
    badge: 'Vorbereitet',
    detail: 'Hooks vorbereitet – Umsetzung in PG1-57',
  },
  {
    label: 'Benachrichtigungen',
    status: STATUS.NEUTRAL,
    badge: 'Vorbereitet',
    detail: `${notifications.value.length} aktiv – Befüllung ab PG1-61 / PG1-65`,
  },
])
</script>

<template>
  <div class="home">
    <section class="home__intro">
      <h1>Pflanzenmonitoring für das ECM-Büro</h1>
      <p class="text-muted">
        Webbasierte Simulation eines Home-Assistant-/IoT-Systems zur Überwachung der Büropflanzen.
        Diese Seite ist die Architektur-Basis für Sprint 2 und 3.
      </p>
    </section>

    <section class="home__overview" aria-label="Projekt- und Systemübersicht">
      <BaseCard title="Projektrahmen" subtitle="HTW Berlin · Grundlagen Projektmanagement">
        <dl class="facts">
          <div v-for="fact in projectFacts" :key="fact.label" class="facts__row">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>
      </BaseCard>

      <BaseCard title="Systemstatus" subtitle="Stand der Architektur-Bausteine">
        <ul class="checks">
          <li v-for="check in architectureChecks" :key="check.label" class="checks__item">
            <div>
              <p class="checks__label">{{ check.label }}</p>
              <p class="checks__detail text-muted">{{ check.detail }}</p>
            </div>
            <StatusBadge :status="check.status" :label="check.badge" size="sm" />
          </li>
        </ul>
      </BaseCard>
    </section>

    <section aria-labelledby="plants-heading">
      <div class="home__section-head">
        <h2 id="plants-heading">Geladene Pflanzen</h2>
        <p class="text-muted">
          Datenquelle: <code>data/mockPlants.js</code> · Aktiver Ansatz:
          <strong>{{ activeTier?.name }}</strong>
        </p>
      </div>

      <ul class="grid-auto plant-list">
        <li v-for="plant in plants" :key="plant.id">
          <BaseCard as="article" :title="plant.name" :subtitle="plant.botanicalName">
            <p class="plant-list__location">📍 {{ plant.locationLabel }}</p>

            <div v-if="plant.hasSensor" class="plant-list__metrics">
              <MetricBar
                label="Bodenfeuchte"
                :value="plant.moisture"
                :range-min="plant.moistureRange.min"
                :range-max="plant.moistureRange.max"
                :status="evaluations[plant.id]?.moisture"
              />
              <MetricBar
                label="Sensor-Akku"
                :value="plant.battery"
                :status="evaluations[plant.id]?.battery"
              />
            </div>
            <p v-else class="text-muted plant-list__no-sensor">Kein Sensor zugeordnet.</p>

            <template #footer>
              <div class="plant-list__footer">
                <span class="text-muted">{{ plant.sensorId ?? 'ohne Sensor' }}</span>
                <StatusBadge :status="evaluations[plant.id]?.overall" size="sm" />
              </div>
            </template>
          </BaseCard>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.home__intro h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--space-2);
}

.home__intro p {
  max-width: 65ch;
}

.home__overview {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

.home__section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.home__section-head p {
  font-size: var(--font-size-sm);
}

.facts {
  display: grid;
  gap: var(--space-3);
}

.facts__row {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 1px dashed var(--color-border);
}

.facts__row:last-child {
  border-bottom: none;
}

.facts dt {
  color: var(--color-text-muted);
}

.facts dd {
  font-weight: var(--font-weight-medium);
  text-align: right;
}

.checks {
  list-style: none;
  padding: 0;
  display: grid;
  gap: var(--space-3);
}

.checks__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.checks__label {
  font-weight: var(--font-weight-medium);
}

.checks__detail {
  font-size: var(--font-size-xs);
}

.plant-list {
  list-style: none;
  padding: 0;
}

.plant-list > li {
  display: flex;
}

.plant-list > li > * {
  flex: 1;
}

.plant-list__location {
  font-size: var(--font-size-sm);
  margin-bottom: var(--space-4);
}

.plant-list__metrics {
  display: grid;
  gap: var(--space-3);
}

.plant-list__no-sensor {
  font-size: var(--font-size-sm);
}

.plant-list__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

code {
  font-family: var(--font-family-mono);
  font-size: 0.9em;
}
</style>
