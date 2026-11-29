<script setup lang="ts">
import { GraduationCap } from 'lucide-vue-next'
import { educationList } from '../data/portfolioData'
</script>

<template>
  <section id="educacion" class="border-t border-slate-800/80 bg-slate-900/20 py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <span class="text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Formación académica
        </span>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Educación
        </h2>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article
          v-for="item in educationList"
          :key="item.institution"
          class="flex items-start gap-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
        >
          <div
            class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700/80 bg-white p-2"
          >
            <img
              v-if="item.logo"
              :src="item.logo"
              :alt="`Logo de ${item.institution}`"
              loading="lazy"
              class="h-full w-full object-contain"
            />
            <GraduationCap v-else class="h-8 w-8 text-slate-800" />
          </div>

          <div class="flex-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span
                class="rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-medium text-emerald-300"
              >
                {{ item.period }}
              </span>
            </div>

            <h3 class="mt-2 text-lg font-bold text-white">
              {{ item.degree }}
            </h3>
            <p class="mt-1 text-sm font-medium text-slate-300">
              {{ item.institution }}
            </p>
            <p class="mt-1 text-xs text-slate-400">
              {{ item.status }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>