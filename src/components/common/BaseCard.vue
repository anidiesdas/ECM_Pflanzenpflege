<script setup>
/**
 * BaseCard – wiederverwendbare Karten-Komponente.
 *
 * Slots:
 *  - header  : Kopfbereich (überschreibt `title`/`subtitle`)
 *  - default : Inhalt
 *  - footer  : Fußbereich (wird nur gerendert, wenn befüllt)
 *
 * Reine Präsentationskomponente: keine Store-Zugriffe, keine Fachlogik.
 */
defineProps({
  /** Überschrift, falls kein eigener header-Slot genutzt wird. */
  title: { type: String, default: '' },
  /** Unterzeile unter dem Titel. */
  subtitle: { type: String, default: '' },
  /** HTML-Tag des Wurzelelements, z. B. 'article' oder 'section'. */
  as: { type: String, default: 'article' },
  /** Hebt die Karte beim Hover leicht an (für klickbare Karten). */
  interactive: { type: Boolean, default: false },
})
</script>

<template>
  <component :is="as" class="base-card" :class="{ 'base-card--interactive': interactive }">
    <header v-if="$slots.header || title" class="base-card__header">
      <slot name="header">
        <h3 class="base-card__title">{{ title }}</h3>
        <p v-if="subtitle" class="base-card__subtitle">{{ subtitle }}</p>
      </slot>
    </header>

    <div class="base-card__body">
      <slot />
    </div>

    <footer v-if="$slots.footer" class="base-card__footer">
      <slot name="footer" />
    </footer>
  </component>
</template>

<style scoped>
.base-card {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.base-card--interactive {
  transition:
    box-shadow var(--transition-base),
    transform var(--transition-base);
}

.base-card--interactive:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.base-card__header {
  padding: var(--space-4) var(--space-4) 0;
}

.base-card__title {
  font-size: var(--font-size-lg);
}

.base-card__subtitle {
  margin-top: var(--space-1);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.base-card__body {
  flex: 1;
  padding: var(--space-4);
}

.base-card__footer {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
  font-size: var(--font-size-sm);
}
</style>
