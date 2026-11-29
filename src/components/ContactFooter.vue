<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-vue-next'
import { personalInfo, socialLinks } from '../data/portfolioData'

const copied = ref(false)
const currentYear = new Date().getFullYear()

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail
}

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(personalInfo.email)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2500)
  } catch {
    // Fallback silencioso si el navegador bloquea el portapapeles
  }
}
</script>

<template>
  <footer id="contacto" class="border-t border-slate-800/80 bg-slate-950 pt-16 pb-10 sm:pt-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        class="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-900/40 p-8 sm:p-12"
      >
        <div class="max-w-2xl">
          <span class="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Contacto
          </span>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ¿Conversamos sobre una oportunidad?
          </h2>
          <p class="mt-4 text-base leading-relaxed text-slate-300">
            Estoy disponible para prácticas profesionales, proyectos colaborativos y posiciones Junior en desarrollo web o sistemas embebidos.
          </p>
        </div>

        <!-- Correo directo + botón copiar -->
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <a
            :href="`mailto:${personalInfo.email}`"
            class="inline-flex items-center gap-2.5 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            <Mail class="h-4 w-4" />
            Enviar correo
          </a>

          <button
            type="button"
            class="inline-flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-white"
            @click="copyEmail"
          >
            <Check v-if="copied" class="h-4 w-4 text-emerald-400" />
            <Copy v-else class="h-4 w-4 text-slate-400" />
            <span>{{ copied ? '¡Correo copiado!' : personalInfo.email }}</span>
          </button>
        </div>

        <!-- Redes profesionales -->
        <div class="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-8">
          <a
            v-for="link in socialLinks"
            :key="link.name"
            :href="link.url"
            :target="link.icon === 'mail' ? undefined : '_blank'"
            :rel="link.icon === 'mail' ? undefined : 'noopener noreferrer'"
            class="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
          >
            <component :is="iconMap[link.icon]" class="h-4 w-4" />
            {{ link.name }}
          </a>
        </div>
      </div>

      <!-- Barra inferior -->
      <div
        class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/60 pt-8 text-sm text-slate-500 sm:flex-row"
      >
        <p>
          © {{ currentYear }} {{ personalInfo.name }} — {{ personalInfo.location }}
        </p>
        <p>
          Construido con Vue 3, TypeScript y Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
</template>