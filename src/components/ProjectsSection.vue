<template>
    <section id="projects" class="section">
        <div class="container-page">
            <SectionHead eyebrow="Builds" title="Projects" lead="Selected personal and research work." />
            <ul class="grid gap-8 lg:grid-cols-2">
                <li v-for="p in data.projects" :key="p.title" v-reveal class="card card-hover flex flex-col overflow-hidden">
                    <div class="aspect-[16/9] overflow-hidden border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                        <img :src="img(p.image)" :alt="'Screenshot of ' + p.title" loading="lazy" class="h-full w-full object-contain p-2" />
                    </div>
                    <div class="flex flex-1 flex-col p-6">
                        <p class="font-mono text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-300">{{ p.year }} · {{ p.kind }}</p>
                        <h3 class="mt-2 text-xl font-bold text-slate-900 dark:text-white">{{ p.title }}</h3>
                        <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{{ p.text }}</p>
                        <ul class="mt-4 flex flex-wrap gap-1.5">
                            <li v-for="t in p.tags" :key="t" class="tag">{{ t }}</li>
                        </ul>
                        <div class="mt-5 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                            <a v-for="l in p.links" :key="l.url" :href="l.url" target="_blank" rel="noopener"
                               class="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300">
                                <font-awesome-icon v-if="l.type === 'github'" icon="fa-brands fa-github" class="h-4 w-4" />
                                <font-awesome-icon v-else-if="l.type === 'scholar'" icon="fa-brands fa-google-scholar" class="h-4 w-4" />
                                <ArrowTopRightOnSquareIcon v-else class="h-4 w-4" aria-hidden="true" />
                                {{ labels[l.type] }}
                            </a>
                        </div>
                    </div>
                </li>
            </ul>
            <div v-reveal class="mt-10 text-center">
                <a :href="data.moreProjects" target="_blank" rel="noopener" class="btn-outline">
                    <font-awesome-icon icon="fa-brands fa-github" class="h-4 w-4" /> More on GitHub
                </a>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ArrowTopRightOnSquareIcon } from '@heroicons/vue/20/solid'
import SectionHead from './SectionHead.vue'
import data from '../portfolio'
import { img } from '../utils'

const labels = { github: 'Source code', live: 'Live demo', scholar: 'Research' }
</script>
