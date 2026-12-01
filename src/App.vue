<template>
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">
        Skip to content
    </a>
    <SiteNav />
    <main id="main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <PublicationsSection />
        <AwardsSection />
        <ProjectsSection />
        <GallerySection />
    </main>
    <SiteFooter />
</template>

<script setup>
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import EducationSection from './components/EducationSection.vue'
import PublicationsSection from './components/PublicationsSection.vue'
import AwardsSection from './components/AwardsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import GallerySection from './components/GallerySection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>
