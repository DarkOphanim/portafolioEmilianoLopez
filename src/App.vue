<script setup lang="ts">
import { ref } from 'vue'
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import TechStackSection from './components/TechStackSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import EducationSection from './components/EducationSection.vue'
import ContactFooter from './components/ContactFooter.vue'
import CvModal from './components/CvModal.vue'

const isCvOpen = ref(false)
</script>

<template>
  <div class="no-print min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <main>
      <HeroSection @open-cv="isCvOpen = true" />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <EducationSection />
    </main>
    <ContactFooter />
  </div>

  <CvModal :is-open="isCvOpen" @close="isCvOpen = false" />
</template>