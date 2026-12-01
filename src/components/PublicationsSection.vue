<template>
    <section id="publications" class="section">
        <div class="container-page">
            <SectionHead
                eyebrow="Research Output"
                title="Publications"
                lead="Peer-reviewed IEEE conference papers on transfer learning for medical image analysis."
            />

            <dl v-reveal class="mb-10 grid grid-cols-3 gap-3 sm:max-w-xl">
                <div v-for="s in summary" :key="s.label" class="card px-4 py-5 text-center">
                    <dt class="sr-only">{{ s.label }}</dt>
                    <dd class="text-3xl font-bold text-brand-600 dark:text-brand-300">{{ s.value }}</dd>
                    <dd class="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ s.label }}</dd>
                </div>
            </dl>

            <ol class="space-y-5">
                <li v-for="p in pubs" :key="p.title" v-reveal class="card card-hover p-6">
                    <div class="flex flex-wrap items-center gap-3">
                        <span class="font-mono text-sm font-semibold text-brand-600 dark:text-brand-300">{{ p.year }}</span>
                        <span class="inline-flex items-center rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-0.5 text-xs font-semibold text-brand-700 dark:border-brand-300/30 dark:bg-brand-300/10 dark:text-brand-300">
                            Cited by {{ p.citations }}
                        </span>
                    </div>
                    <h3 class="mt-3 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                        <a :href="p.link" target="_blank" rel="noopener" class="hover:text-brand-600 dark:hover:text-brand-300">{{ p.title }}</a>
                    </h3>
                    <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
                        <template v-for="(a, i) in p.authors" :key="a">
                            <strong v-if="a === data.selfAuthor" class="font-bold text-slate-900 underline decoration-brand-600/50 underline-offset-4 dark:text-white dark:decoration-brand-300/60">{{ a }}</strong>
                            <span v-else>{{ a }}</span><span v-if="i < p.authors.length - 1">, </span>
                        </template>
                    </p>
                    <p class="mt-1 text-sm italic text-slate-500 dark:text-slate-400">{{ p.venue }} · {{ p.year }}</p>
                    <ul class="mt-4 flex flex-wrap gap-1.5">
                        <li v-for="t in p.tags" :key="t" class="tag">{{ t }}</li>
                    </ul>
                </li>
            </ol>

            <div v-reveal class="mt-10 text-center">
                <a :href="data.profile.social.scholar" target="_blank" rel="noopener" class="btn-outline">
                    <font-awesome-icon icon="fa-brands fa-google-scholar" class="h-4 w-4" /> View full profile on Google Scholar
                </a>
            </div>
        </div>
    </section>
</template>

<script setup>
import SectionHead from './SectionHead.vue'
import data from '../portfolio'

const pubs = [...data.publications].sort((a, b) => b.year.localeCompare(a.year))
const summary = [
    { value: pubs.length, label: 'Papers' },
    { value: pubs.reduce((n, p) => n + (p.citations || 0), 0), label: 'Citations' },
    { value: 'IEEE', label: 'Venues' },
]
</script>
