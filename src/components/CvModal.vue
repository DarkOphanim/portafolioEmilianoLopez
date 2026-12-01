<script setup lang="ts">
import { Printer, X } from 'lucide-vue-next'
import {
  personalInfo,
  skillGroups,
  projects,
  educationList,
  languagesList
} from '../data/portfolioData'

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const handlePrint = () => {
  window.print()
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/85 p-4 backdrop-blur-sm sm:p-6 print:static print:block print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <!-- Barra superior de acciones (se oculta al imprimir) -->
      <div class="w-full max-w-4xl print:max-w-none">
        <div
          class="no-print mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-xl"
        >
          <div>
            <h2 id="cv-modal-title" class="text-sm font-semibold text-white">
              Vista previa de CV (Formato ATS / Estándar México)
            </h2>
            <p class="text-xs text-slate-400">
              Sincronizado automáticamente con los datos de tu portafolio
            </p>
          </div>

          <div class="flex items-center gap-2.5">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 cursor-pointer"
              @click="handlePrint"
            >
              <Printer class="h-4 w-4" />
              Guardar como PDF / Imprimir
            </button>

            <button
              type="button"
              aria-label="Cerrar vista previa de CV"
              class="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white cursor-pointer"
              @click="emit('close')"
            >
              <X class="h-5 w-5" />
            </button>
          </div>
        </div>

        <!-- Hoja blanca tamaño Carta (Formato ATS / Harvard limpio) -->
        <article
          class="print-only-sheet mx-auto rounded-xl bg-white p-8 text-slate-900 shadow-2xl sm:p-12 print:rounded-none print:p-0"
        >
          <!-- Encabezado -->
          <header class="border-b-2 border-slate-900 pb-3">
            <h1 class="text-2xl font-bold tracking-tight text-slate-950 uppercase">
              {{ personalInfo.fullName }}
            </h1>
            <p class="mt-0.5 text-sm font-semibold text-slate-700">
              {{ personalInfo.role }}
            </p>
            <div class="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-700">
              <span>{{ personalInfo.location }}</span>
              <span>•</span>
              <a :href="`mailto:${personalInfo.email}`" class="underline">
                {{ personalInfo.email }}
              </a>
              <span>•</span>
              <a :href="personalInfo.linkedinUrl" target="_blank" rel="noopener noreferrer" class="underline">
                LinkedIn
              </a>
              <span>•</span>
              <a :href="personalInfo.githubUrl" target="_blank" rel="noopener noreferrer" class="underline">
                GitHub (DarkOphanim)
              </a>
              <span>•</span>
              <a :href="personalInfo.portfolioUrl" target="_blank" rel="noopener noreferrer" class="underline">
                Portafolio Web
              </a>
            </div>
          </header>

          <!-- Resumen Profesional -->
          <section class="mt-4">
            <h2 class="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Perfil Profesional
            </h2>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-800">
              {{ personalInfo.cvSummary }}
            </p>
          </section>

          <!-- Habilidades Técnicas -->
          <section class="mt-4">
            <h2 class="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Habilidades Técnicas
            </h2>
            <div class="mt-1.5 space-y-1 text-xs text-slate-800">
              <p v-for="group in skillGroups" :key="group.category">
                <strong class="font-semibold text-slate-950">{{ group.category }}:</strong>
                {{ group.items.join(', ') }}.
              </p>
            </div>
          </section>

          <!-- Proyectos Relevantes -->
          <section class="mt-4">
            <h2 class="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Proyectos Técnicos Destacados
            </h2>
            <div class="mt-2 space-y-2.5">
              <div v-for="project in projects" :key="project.id">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 class="text-xs font-bold text-slate-950">
                    {{ project.title }}
                  </h3>
                  <span class="text-[11px] font-medium text-slate-600">
                    {{ project.tags.join(' | ') }}
                  </span>
                </div>

                <ul
                  v-if="project.cvBullets && project.cvBullets.length"
                  class="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-snug text-slate-800"
                >
                  <li v-for="(bullet, i) in project.cvBullets" :key="i">
                    {{ bullet }}
                  </li>
                </ul>
                <p v-else class="mt-1 text-xs leading-snug text-slate-800">
                  {{ project.description }}
                </p>
              </div>
            </div>
          </section>

          <!-- Educación -->
          <section class="mt-4">
            <h2 class="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Educación y Certificaciones
            </h2>
            <div class="mt-1.5 space-y-1.5">
              <div
                v-for="edu in educationList"
                :key="edu.institution"
                class="flex flex-wrap items-baseline justify-between gap-2 text-xs"
              >
                <div>
                  <strong class="font-bold text-slate-950">{{ edu.degree }}</strong>
                  <span class="text-slate-700"> — {{ edu.institution }}</span>
                </div>
                <span class="text-[11px] font-medium text-slate-600">
                  {{ edu.period }} ({{ edu.status }})
                </span>
              </div>
            </div>
          </section>

          <!-- Idiomas -->
          <section class="mt-4">
            <h2 class="border-b border-slate-300 pb-0.5 text-xs font-bold tracking-wider text-slate-900 uppercase">
              Idiomas
            </h2>
            <ul class="mt-1.5 space-y-0.5 text-xs text-slate-800">
              <li v-for="lang in languagesList" :key="lang.language">
                <strong class="font-semibold text-slate-950">{{ lang.language }}:</strong>
                {{ lang.level }}
              </li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  </Teleport>
</template>