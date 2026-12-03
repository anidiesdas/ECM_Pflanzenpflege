<script setup>
import BaseCard from '@/components/common/BaseCard.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'

/**
 * SimulationView – Platzhalter für Sprint 2/3.
 *
 * Hier entstehen u. a.:
 *  - Steuerung der Bodenfeuchte-Simulation (PG1-57) → store.runSimulationTick() / SimulationEngine
 *  - Anzeige von Pflege- & Batteriewarnungen (PG1-61, PG1-65) → store.notifications
 *  - Vergleich der 3 Lösungsansätze (PG1-73) → store.tiers
 */
const upcoming = [
  { key: 'PG1-57', title: 'Bodenfeuchte-Simulation', sprint: 'Sprint 2' },
  { key: 'PG1-61', title: 'Pflegebedarfswarnung', sprint: 'Sprint 2' },
  { key: 'PG1-65', title: 'Batteriewarnung', sprint: 'Sprint 2' },
  { key: 'PG1-69', title: 'Zentrales Pflanzen-Dashboard', sprint: 'Sprint 2/3' },
  { key: 'PG1-73', title: 'Vergleich der 3 Lösungsansätze', sprint: 'Sprint 3' },
]
</script>

<template>
  <div class="simulation">
    <h1>Simulation</h1>

    <BaseCard
      title="In Vorbereitung"
      subtitle="Diese Ansicht wird in den kommenden Sprints ausgebaut."
    >
      <ul class="simulation__list">
        <li v-for="item in upcoming" :key="item.key" class="simulation__item">
          <code>{{ item.key }}</code>
          <span>{{ item.title }}</span>
          <StatusBadge status="neutral" :label="item.sprint" size="sm" />
        </li>
      </ul>
    </BaseCard>
  </div>
</template>

<style scoped>
.simulation {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.simulation h1 {
  font-size: var(--font-size-2xl);
}

.simulation__list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: var(--space-3);
}

.simulation__item {
  display: grid;
  grid-template-columns: 5rem 1fr auto;
  align-items: center;
  gap: var(--space-3);
}

.simulation__item code {
  font-family: var(--font-family-mono);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
</style>
