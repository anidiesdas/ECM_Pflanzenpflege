<script setup>
import { computed } from 'vue'
import { STATUS, isValidStatus } from '@/models/status.js'

/**
 * MetricBar – Fortschrittsbalken für Prozentwerte (Bodenfeuchte, Batterie).
 *
 * Die Farbe kommt ausschließlich über das `status`-Prop. Die Komponente
 * entscheidet NICHT selbst, ob ein Wert gut oder schlecht ist – das ist
 * Aufgabe des ThresholdEvaluator.
 *
 * Optional kann ein Soll-Bereich (`rangeMin`/`rangeMax`) als Markierung
 * eingeblendet werden.
 */
const props = defineProps({
  /** Aktueller Wert. */
  value: { type: Number, required: true },
  /** Maximalwert (Standard 100 für Prozentwerte). */
  max: { type: Number, default: 100 },
  /** Beschriftung, z. B. „Bodenfeuchte“. */
  label: { type: String, required: true },
  /** Einheit hinter dem Wert. */
  unit: { type: String, default: '%' },
  /** Farbgebung: 'ok' | 'warning' | 'critical' | 'neutral' */
  status: { type: String, default: STATUS.NEUTRAL, validator: isValidStatus },
  /** Optionaler Soll-Bereich (gleiche Skala wie value). */
  rangeMin: { type: Number, default: null },
  rangeMax: { type: Number, default: null },
})

const toPercent = (v) => Math.min(100, Math.max(0, (v / props.max) * 100))

const fillPercent = computed(() => toPercent(props.value))

const hasRange = computed(() => props.rangeMin !== null && props.rangeMax !== null)

const rangeStyle = computed(() =>
  hasRange.value
    ? {
        left: `${toPercent(props.rangeMin)}%`,
        width: `${toPercent(props.rangeMax) - toPercent(props.rangeMin)}%`,
      }
    : {},
)
</script>

<template>
  <div class="metric-bar" :class="`metric-bar--${status}`">
    <div class="metric-bar__meta">
      <span class="metric-bar__label">{{ label }}</span>
      <span class="metric-bar__value">{{ Math.round(value) }}{{ unit }}</span>
    </div>

    <div
      class="metric-bar__track"
      role="progressbar"
      :aria-label="label"
      :aria-valuenow="value"
      aria-valuemin="0"
      :aria-valuemax="max"
    >
      <span
        v-if="hasRange"
        class="metric-bar__range"
        :style="rangeStyle"
        :title="`Soll-Bereich ${rangeMin}–${rangeMax}${unit}`"
      />
      <span class="metric-bar__fill" :style="{ width: `${fillPercent}%` }" />
    </div>
  </div>
</template>

<style scoped>
.metric-bar {
  --metric-color: var(--color-status-neutral);
}

.metric-bar--ok {
  --metric-color: var(--color-status-ok);
}

.metric-bar--warning {
  --metric-color: var(--color-status-warning);
}

.metric-bar--critical {
  --metric-color: var(--color-status-critical);
}

.metric-bar__meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--space-1);
  font-size: var(--font-size-sm);
}

.metric-bar__label {
  color: var(--color-text-muted);
}

.metric-bar__value {
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
}

.metric-bar__track {
  position: relative;
  height: 0.5rem;
  border-radius: var(--radius-pill);
  background: var(--color-surface-muted);
  overflow: hidden;
}

.metric-bar__range {
  position: absolute;
  inset-block: 0;
  background: var(--color-brand-100);
  border-inline: 1px solid var(--color-border-strong);
}

.metric-bar__fill {
  position: absolute;
  inset-block: 0;
  left: 0;
  border-radius: var(--radius-pill);
  background: var(--metric-color);
  opacity: 0.9;
  transition: width var(--transition-base);
}
</style>
