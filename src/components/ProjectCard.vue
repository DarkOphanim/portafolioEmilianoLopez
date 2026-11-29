<script setup lang="ts">
import { ExternalLink, Github } from 'lucide-vue-next'
import type { Project } from '../types/portfolio'

defineProps<{
  project: Project
}>()

const categoryLabels: Record<Project['category'], string> = {
  web: 'Desarrollo Web',
  iot: 'IoT / Embebidos'
}
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-950/20"
  >
    <!-- Imagen del proyecto -->
    <div class="relative aspect-video w-full overflow-hidden bg-slate-800">
      <img
        :src="project.image"
        :alt="`Captura de ${project.title}`"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span
        class="absolute top-3 left-3 rounded-full border border-slate-700/80 bg-slate-950/85 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-sm"
      >
        {{ categoryLabels[project.category] }}
      </span>
    </div>

    <!-- Contenido -->
    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-xl font-bold text-white transition group-hover:text-emerald-400">
        {{ project.title }}
      </h3>

      <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        {{ project.description }}
      </p>

      <!-- Etiquetas de tecnologías -->
      <ul class="mt-5 flex flex-wrap gap-2">
        <li
          v-for="tag in project.tags"
          :key="tag"
          class="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300"
        >
          {{ tag }}
        </li>
      </ul>

      <!-- Enlaces reales (Código / Demo) -->
      <div
        v-if="project.repoUrl || project.demoUrl"
        class="mt-6 flex items-center gap-4 border-t border-slate-800 pt-4"
      >
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition hover:text-emerald-400"
        >
          <Github class="h-4 w-4" />
          Código
        </a>

        <a
          v-if="project.demoUrl"
          :href="project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition hover:text-emerald-400"
        >
          <ExternalLink class="h-4 w-4" />
          Demo en vivo
        </a>
      </div>
    </div>
  </article>
</template>