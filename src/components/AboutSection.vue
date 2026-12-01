<template>
    <section id="about" class="section">
        <div class="container-page">
            <SectionHead eyebrow="About" title="Protiva" />
            <div class="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
                <div v-reveal class="space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                    <p v-for="(p, i) in about.paragraphs" :key="i">{{ p }}</p>
                </div>
                <aside v-reveal class="card h-fit border-l-4 border-l-brand-600 p-6 dark:border-l-brand-300">
                    <p class="eyebrow">
                        <span class="dot"></span>{{ about.highlight.label }}
                    </p>
                    <h3 class="mt-3 text-xl font-bold text-slate-900 dark:text-white">{{ about.highlight.title }}</h3>
                    <p class="font-medium text-slate-600 dark:text-slate-300">{{ about.highlight.org }}</p>
                    <p class="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{{ about.highlight.text }}</p>
                    <a :href="about.highlight.link.url" target="_blank" rel="noopener" class="link mt-4 inline-flex items-center gap-1 text-sm">
                        {{ about.highlight.link.label }} <ArrowUpRightIcon class="h-4 w-4" aria-hidden="true" />
                    </a>
                </aside>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ArrowUpRightIcon } from '@heroicons/vue/20/solid'
import SectionHead from './SectionHead.vue'
import data from '../portfolio'

const about = data.about
</script>
