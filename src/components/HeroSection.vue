<script setup lang="ts">
import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from 'lucide-vue-next'
import { personalInfo, socialLinks } from '../data/portfolioData'

const emit = defineEmits<{
  openCv: []
}>()

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail
}
</script>

<template>
  <section class="relative overflow-hidden py-16 sm:py-24 lg:py-28">
    <!-- Brillo ambiental sutil -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
    />

    <div
      class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
    >
      <!-- Columna de texto -->
      <div class="lg:col-span-7">
        <!-- Badge de disponibilidad -->
        <div
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
        >
          <span class="relative flex h-2 w-2">
            <span
              class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"
            />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {{ personalInfo.availability }}
        </div>

        <h1
          class="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Hola, soy
          <span class="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            {{ personalInfo.name }}
          </span>
        </h1>

        <p class="mt-3 text-xl font-semibold text-slate-200 sm:text-2xl">
          {{ personalInfo.role }}
        </p>

        <p class="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {{ personalInfo.heroSummary }}
        </p>

        <div class="mt-4 flex items-center gap-2 text-sm text-slate-400">
          <MapPin class="h-4 w-4 text-emerald-400" />
          <span>{{ personalInfo.location }}</span>
        </div>

        <!-- Botones de acción (CTAs) -->
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#proyectos"
            class="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            Ver proyectos
            <ArrowDownRight class="h-4 w-4" />
          </a>

          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20 cursor-pointer"
            @click="emit('openCv')"
          >
            <FileText class="h-4 w-4" />
            Ver / Descargar CV
          </button>

          <a
            href="#contacto"
            class="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
          >
            Contactar
          </a>
        </div>

        <!-- Enlaces profesionales -->
        <div class="mt-8 flex items-center gap-4 border-t border-slate-800/80 pt-6">
          <span class="text-xs font-medium uppercase tracking-wider text-slate-500">
            Perfiles:
          </span>
          <div class="flex items-center gap-3">
            <a
              v-for="link in socialLinks"
              :key="link.name"
              :href="link.url"
              :target="link.icon === 'mail' ? undefined : '_blank'"
              :rel="link.icon === 'mail' ? undefined : 'noopener noreferrer'"
              :aria-label="link.name"
              class="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <component :is="iconMap[link.icon]" class="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <!-- Columna de imagen -->
      <div class="flex justify-center lg:col-span-5 lg:justify-end">
        <div class="relative">
          <div
            aria-hidden="true"
            class="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-emerald-500/40 to-cyan-500/40 blur-md"
          />
          <img
            :src="personalInfo.avatar"
            :alt="`Fotografía de ${personalInfo.name}`"
            class="relative h-64 w-64 rounded-2xl border border-slate-700/80 object-cover shadow-2xl sm:h-80 sm:w-80"
          />
        </div>
      </div>
    </div>
  </section>
</template>