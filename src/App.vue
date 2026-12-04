<script setup>
import { RouterView } from 'vue-router'
import Footer from '@/components/FooterComponent.vue'
import NavBar from '@/components/NavBarComponent.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-slate-900">
    <NavBar />
    <main class="flex-1 bg-slate-50">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>
