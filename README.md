# Portafolio Profesional — Emiliano López

Portafolio web personal desarrollado con **Vue 3**, **TypeScript** y **Tailwind CSS v4**, diseñado para presentar mis proyectos de desarrollo frontend y sistemas embebidos / IoT.

## Stack Tecnológico

- **Framework:** Vue 3 (`<script setup>` + Composition API)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Iconografía:** Lucide Vue Next
- **Build Tool & Gestor:** Vite + pnpm

## Arquitectura y Evolución (v1 -> v2)

Este repositorio documenta la evolución desde una primera versión estática (HTML/CSS/JS vanilla) hacia una arquitectura moderna basada en componentes:

- **Desacoplamiento de datos:** Tipado estricto en `src/types/` y contenido centralizado en `src/data/`.
- **Optimización de activos:** Uso exclusivo de imágenes en formato `.webp` con carga diferida (`loading="lazy"`).
- **Flujo asistido por IA:** Auditoría de código legado, refactorización a arquitectura modular y aplicación de estándares de accesibilidad y Git (Conventional Commits) mediante desarrollo asistido por IA.

## Instalación y Desarrollo Local

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Compilar para producción
pnpm build