<template>
    <section id="awards" class="section section-alt">
        <div class="container-page">
            <SectionHead eyebrow="Recognition" title="Awards & Honors" />
            <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <li v-for="a in data.awards" :key="a.title" v-reveal class="card card-hover flex flex-col overflow-hidden">
                    <img v-if="a.image" :src="img(a.image)" :alt="a.title" loading="lazy"
                         :class="['aspect-[16/10] w-full', a.fit === 'contain' ? 'bg-slate-100 object-contain p-2 dark:bg-slate-800' : 'object-cover']" />
                    <div v-else :aria-hidden="a.badge ? undefined : 'true'" class="grid aspect-[16/10] w-full place-items-center bg-brand-50 dark:bg-brand-500/10">
                        <div v-if="a.badge" class="flex flex-col items-center gap-3">
                            <span class="grid h-20 w-20 place-items-center rounded-full border border-brand-600/25 bg-white dark:border-brand-300/25 dark:bg-white">
                                <img v-if="a.badge.logo" :src="img(a.badge.logo)" :alt="a.badge.logoAlt" class="h-16 w-16 object-contain" />
                                <AcademicCapIcon v-else class="h-10 w-10 text-brand-600 dark:text-brand-300" />
                            </span>
                            <span class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">{{ a.badge.label }}</span>
                        </div>
                        <TrophyIcon v-else class="h-14 w-14 text-brand-600/80 dark:text-brand-300/80" />
                    </div>
                    <div class="flex flex-1 flex-col p-6">
                        <p class="font-mono text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-300">{{ a.org }}</p>
                        <h3 class="mt-2 text-lg font-bold text-slate-900 dark:text-white">{{ a.title }}</h3>
                        <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{{ a.text }}</p>
                        <p class="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-300">{{ a.year }}</p>
                    </div>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup>
import { TrophyIcon, AcademicCapIcon } from '@heroicons/vue/24/outline'
import SectionHead from './SectionHead.vue'
import data from '../portfolio'
import { img } from '../utils'
</script>
