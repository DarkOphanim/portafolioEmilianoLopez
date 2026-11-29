<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X, Code2 } from 'lucide-vue-next'

const isMenuOpen = ref(false)

const navItems = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Stack técnico', href: '#stack' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Educación', href: '#educacion' },
  { label: 'Contacto', href: '#contacto' }
]

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md"
  >
    <nav
      aria-label="Navegación principal"
      class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
    >
      <!-- Logo / Marca personal -->
      <a
        href="#"
        class="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white transition hover:text-emerald-400"
        @click="closeMenu"
      >
        <span
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30"
        >
          <Code2 class="h-5 w-5" />
        </span>
        <span>Emiliano<span class="text-emerald-400">.dev</span></span>
      </a>

      <!-- Enlaces Desktop -->
      <ul class="hidden items-center gap-8 md:flex">
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            class="text-sm font-medium text-slate-300 transition hover:text-emerald-400"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>

      <!-- Botón Menú Móvil -->
      <button
        type="button"
        class="inline-flex items-center justify-center rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white md:hidden"
        :aria-expanded="isMenuOpen"
        aria-label="Abrir menú de navegación"
        @click="isMenuOpen = !isMenuOpen"
      >
        <X v-if="isMenuOpen" class="h-6 w-6" />
        <Menu v-else class="h-6 w-6" />
      </button>
    </nav>

    <!-- Menú Desplegable Móvil -->
    <div
      v-show="isMenuOpen"
      class="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden"
    >
      <ul class="flex flex-col space-y-3">
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            class="block rounded-lg px-3 py-2 text-base font-medium text-slate-300 transition hover:bg-slate-900 hover:text-emerald-400"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </div>
  </header>
</template>