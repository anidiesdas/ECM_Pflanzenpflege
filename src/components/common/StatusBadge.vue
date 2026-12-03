<script setup>
import { computed } from 'vue'
import { STATUS, STATUS_LABELS, isValidStatus } from '@/models/status.js'

/**
 * StatusBadge – Status-Pill im Ampel-Design.
 *
 * Beispiel:
 *   <StatusBadge status="warning" label="Gießen empfohlen" />
 *   <StatusBadge status="ok" />          → zeigt Standard-Label „In Ordnung“
 */
const props = defineProps({
  /** 'ok' | 'warning' | 'critical' | 'neutral' */
  status: {
    type: String,
    default: STATUS.NEUTRAL,
    validator: isValidStatus,
  },
  /** Eigener Text. Fällt auf das Standard-Label des Status zurück. */
  label: { type: String, default: '' },
  /** 'sm' | 'md' */
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
})

const displayLabel = computed(() => props.label || STATUS_LABELS[props.status])
</script>

<template>
  <span class="status-badge" :class="[`status-badge--${status}`, `status-badge--${size}`]">
    <span class="status-badge__dot" aria-hidden="true" />
    {{ displayLabel }}
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  border-radius: var(--radius-pill);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  white-space: nowrap;
}

.status-badge--md {
  padding: var(--space-2) var(--space-3);
  font-size: var(--font-size-sm);
}

.status-badge--sm {
  padding: var(--space-1) var(--space-2);
  font-size: var(--font-size-xs);
}

.status-badge__dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: currentColor;
}

.status-badge--ok {
  background: var(--color-status-ok-bg);
  color: var(--color-status-ok-text);
}

.status-badge--warning {
  background: var(--color-status-warning-bg);
  color: var(--color-status-warning-text);
}

.status-badge--critical {
  background: var(--color-status-critical-bg);
  color: var(--color-status-critical-text);
}

.status-badge--neutral {
  background: var(--color-status-neutral-bg);
  color: var(--color-status-neutral-text);
}
</style>
