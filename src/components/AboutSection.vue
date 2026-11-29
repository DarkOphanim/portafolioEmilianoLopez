<script setup lang="ts">
import { Cpu, Globe, Users } from 'lucide-vue-next'
import { personalInfo } from '../data/portfolioData'

const highlights = [
  {
    icon: Globe,
    title: 'Desarrollo Web Moderno',
    description: 'Interfaces reactivas, tipadas y responsivas con Vue 3, TypeScript y Tailwind CSS.'
  },
  {
    icon: Cpu,
    title: 'Sistemas Embebidos & IoT',
    description: 'Prototipado con ESP32, C++, MicroPython, sensores digitales y comunicación MQTT.'
  },
  {
    icon: Users,
    title: 'Colaboración & Metodología',
    description: 'Control de versiones con Git, código limpio y trabajo disciplinado en equipos multidisciplinarios.'
  }
]
</script>

<template>
  <section id="sobre-mi" class="border-t border-slate-800/80 py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl">
        <span class="text-sm font-semibold uppercase tracking-wider text-emerald-400">
          Perfil profesional
        </span>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Sobre mí
        </h2>

        <div class="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          <p v-for="(paragraph, index) in personalInfo.aboutParagraphs" :key="index">
            {{ paragraph }}
          </p>
        </div>
      </div>

      <!-- Pilares clave -->
      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <article
          v-for="item in highlights"
          :key="item.title"
          class="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700"
        >
          <div
            class="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20"
          >
            <component :is="item.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-semibold text-white">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>