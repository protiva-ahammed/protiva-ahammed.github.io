<template>
    <section id="skills" class="section section-alt">
        <div class="container-page">
            <SectionHead
                eyebrow="Expertise"
                title="Focus Areas & Skills"
                lead="Building reliable backend systems for real-world logistics, with a research background in deep learning for medical imaging."
            />
            <ul v-reveal class="flex flex-wrap gap-3">
                <li v-for="f in skills.focus" :key="f" class="pill">
                    <span class="dot"></span>{{ f }}
                </li>
            </ul>

            <p v-reveal class="eyebrow mt-14">Technical Skills</p>
            <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div v-for="g in skills.groups" :key="g.title" v-reveal class="card p-5">
                    <h3 class="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">{{ g.title }}</h3>
                    <ul class="mt-4 flex flex-wrap gap-2">
                        <li v-for="s in g.items" :key="s" class="tag">{{ s }}</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import SectionHead from './SectionHead.vue'
import data from '../portfolio'

const skills = data.skills
</script>
