<script setup lang="ts">
import { computed, ref } from 'vue'
import { projects } from '../data/portfolioData'
import type { ProjectCategory } from '../types/portfolio'
import ProjectCard from './ProjectCard.vue'

const selectedCategory = ref<ProjectCategory>('all')

const filters: { label: string; value: ProjectCategory }[] = [
  { label: 'Todos', value: 'all' },
  { label: 'Desarrollo Web', value: 'web' },
  { label: 'IoT / Embebidos', value: 'iot' }
]

const filteredProjects = computed(() => {
  if (selectedCategory.value === 'all') {
    return projects
  }
  return projects.filter((project) => project.category === selectedCategory.value)
})
</script>

<template>
  <section id="proyectos" class="border-t border-slate-800/80 py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Encabezado y controles de filtro -->
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span class="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Portafolio
          </span>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Proyectos Destacados
          </h2>
          <p class="mt-3 max-w-2xl text-base text-slate-400">
            Una selección de desarrollos web y prototipos de sistemas embebidos.
          </p>
        </div>

        <!-- Botones de filtro -->
        <div
          role="group"
          aria-label="Filtrar proyectos por categoría"
          class="inline-flex rounded-xl border border-slate-800 bg-slate-900/80 p-1"
        >
          <button
            v-for="filter in filters"
            :key="filter.value"
            type="button"
            class="rounded-lg px-4 py-2 text-sm font-medium transition"
            :class="
              selectedCategory === filter.value
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            "
            @click="selectedCategory = filter.value"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <!-- Grid de proyectos -->
      <div class="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>