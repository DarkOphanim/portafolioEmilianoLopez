<script setup lang="ts">
import { Layers } from 'lucide-vue-next'
import { skillGroups } from '../data/portfolioData'
</script>

<template>
  <section id="stack" class="border-t border-slate-800/80 bg-slate-900/20 py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <span class="text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Herramientas y lenguajes
        </span>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Stack Técnico
        </h2>
        <p class="mt-3 text-base text-slate-400">
          Tecnologías con las que construyo aplicaciones web y sistemas embebidos.
        </p>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div
          v-for="group in skillGroups"
          :key="group.category"
          class="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <div class="flex items-center gap-2.5 border-b border-slate-800 pb-4">
            <Layers class="h-5 w-5 text-emerald-400" />
            <h3 class="text-base font-semibold text-white">
              {{ group.category }}
            </h3>
          </div>

          <ul class="mt-5 flex flex-wrap gap-2.5">
            <li
              v-for="skill in group.items"
              :key="skill"
              class="rounded-lg border border-slate-700/80 bg-slate-800/70 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-emerald-500/40 hover:text-emerald-300"
            >
              {{ skill }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>