<script setup>
/**
 * AppShell – einheitliches Seitenlayout (Header, Navigation, Content, Footer).
 *
 * Bewusst „dumm“: Navigationseinträge kommen per Prop rein, der Seiteninhalt per Slot.
 *
 * Slots:
 *  - default        : Seiteninhalt (i. d. R. <RouterView />)
 *  - header-actions : rechter Bereich im Header (z. B. spätere Notification-Glocke, PG1-61)
 *  - footer         : überschreibt den Standard-Footer
 */
defineProps({
  /** Produkt-/Seitenname im Header. */
  title: { type: String, required: true },
  /** Zusatz unter dem Titel. */
  subtitle: { type: String, default: '' },
  /** @type {{ to: string|object, label: string }[]} */
  navItems: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="app-shell">
    <a class="app-shell__skip-link" href="#main-content">Zum Inhalt springen</a>

    <header class="app-shell__header">
      <div class="app-shell__inner app-shell__header-inner">
        <div class="app-shell__brand">
          <span class="app-shell__logo" aria-hidden="true">🌿</span>
          <div>
            <p class="app-shell__title">{{ title }}</p>
            <p v-if="subtitle" class="app-shell__subtitle">{{ subtitle }}</p>
          </div>
        </div>

        <nav class="app-shell__nav" aria-label="Hauptnavigation">
          <RouterLink
            v-for="item in navItems"
            :key="item.label"
            :to="item.to"
            class="app-shell__nav-link"
            active-class="app-shell__nav-link--active"
            exact-active-class="app-shell__nav-link--exact"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <div class="app-shell__actions">
          <slot name="header-actions" />
        </div>
      </div>
    </header>

    <main id="main-content" class="app-shell__main">
      <div class="app-shell__inner">
        <slot />
      </div>
    </main>

    <footer class="app-shell__footer">
      <div class="app-shell__inner">
        <slot name="footer" />
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-shell__inner {
  width: 100%;
  max-width: var(--layout-max-width);
  margin-inline: auto;
  padding-inline: var(--space-4);
}

.app-shell__skip-link {
  position: absolute;
  left: var(--space-2);
  top: -100px;
  padding: var(--space-2) var(--space-3);
  background: var(--color-surface);
  border-radius: var(--radius-md);
  z-index: 10;
}

.app-shell__skip-link:focus {
  top: var(--space-2);
}

.app-shell__header {
  position: sticky;
  top: 0;
  z-index: 5;
  background: var(--color-brand-900);
  color: var(--color-text-inverse);
}

.app-shell__header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  min-height: var(--layout-header-height);
  padding-block: var(--space-2);
}

.app-shell__brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-right: auto;
}

.app-shell__logo {
  font-size: var(--font-size-xl);
}

.app-shell__title {
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-md);
}

.app-shell__subtitle {
  font-size: var(--font-size-xs);
  opacity: 0.8;
}

.app-shell__nav {
  display: flex;
  gap: var(--space-1);
}

.app-shell__nav-link {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  color: inherit;
  text-decoration: none;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  opacity: 0.85;
  transition:
    background var(--transition-fast),
    opacity var(--transition-fast);
}

.app-shell__nav-link:hover {
  background: rgb(255 255 255 / 0.1);
  opacity: 1;
}

.app-shell__nav-link--exact {
  background: rgb(255 255 255 / 0.16);
  opacity: 1;
}

.app-shell__actions:empty {
  display: none;
}

.app-shell__main {
  flex: 1;
  padding-block: var(--space-6);
}

.app-shell__footer {
  padding-block: var(--space-4);
  border-top: 1px solid var(--color-border);
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}
</style>
