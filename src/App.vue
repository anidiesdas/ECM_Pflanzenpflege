<script setup>
import AppShell from '@/components/layout/AppShell.vue'
import { routes } from '@/router/index.js'
import { usePlantStore } from '@/stores/plantStore.js'

const navItems = routes
  .filter((route) => route.meta?.nav)
  .map((route) => ({ to: { name: route.name }, label: route.meta.title }))

const plantStore = usePlantStore()

// Synchron im Setup laden, damit schon der erste Render Daten hat.
// Ab Sprint 2 ggf. durch Persistenz (LocalStorage) ersetzen/ergänzen.
plantStore.loadMockPlants()
</script>

<template>
  <AppShell title="ECM Pflanzenpflege" subtitle="IoT-Pflanzenmonitoring" :nav-items="navItems">
    <RouterView />

    <template #footer>
      HTW Berlin · Grundlagen Projektmanagement · Simulation mit Mock-Daten – keine echten Sensoren
    </template>
  </AppShell>
</template>
