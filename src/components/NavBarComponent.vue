<script setup>
import { RouterLink } from 'vue-router'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/about', label: 'Quienes somos' },
  { to: '/news', label: 'Noticias' }
]

const linkClass =
  'rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy sm:px-4'

const exactActiveClass = 'bg-brand-gold/15 font-semibold text-brand-navy'
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-200 bg-white/95">
    <nav
      class="mx-auto flex max-w-5xl flex-wrap items-center gap-1 px-4 py-2 sm:gap-2"
      aria-label="Navegación principal"
    >
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        :class="linkClass"
        :exact-active-class="exactActiveClass"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
  </header>
</template>
