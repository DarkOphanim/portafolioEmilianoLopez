<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import TechStackSection from './components/TechStackSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import EducationSection from './components/EducationSection.vue'
import ContactFooter from './components/ContactFooter.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <main>
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <EducationSection />
    </main>
    <ContactFooter />
  </div>
</template>