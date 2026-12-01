<template>
    <section id="home" class="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">

        <div class="container-page relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.35fr_1fr]">
            <div class="order-2 lg:order-1">
                <p class="hero-in eyebrow" style="--d: 0ms">
                    <span class="relative flex h-2.5 w-2.5">
                        <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60 motion-reduce:animate-none"></span>
                        <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-500"></span>
                    </span>
                    {{ profile.eyebrow }}
                </p>
                <h1 class="hero-in mt-5 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl" style="--d: 80ms">
                    {{ profile.name }}
                </h1>
                <!--
                <p class="hero-in mt-5 max-w-xl text-lg leading-relaxed text-slate-700 dark:text-slate-200" style="--d: 160ms">
                    {{ profile.role }}
                </p>
                -->
                <p class="hero-in mt-5 max-w-xl leading-relaxed text-slate-500 dark:text-slate-400" style="--d: 220ms">
                    {{ profile.tagline }}
                </p>

                <div class="hero-in mt-8 flex flex-wrap gap-3" style="--d: 300ms">
                    <a :href="profile.resume" target="_blank" rel="noopener" class="btn-primary">
                        <DocumentTextIcon class="h-5 w-5" aria-hidden="true" /> View Resume
                    </a>
                    <a :href="profile.social.scholar" target="_blank" rel="noopener" class="btn-outline">
                        <font-awesome-icon icon="fa-brands fa-google-scholar" class="h-4 w-4" /> Google Scholar
                    </a>
                    <a :href="'mailto:' + profile.email" class="btn-outline">
                        <EnvelopeIcon class="h-5 w-5" aria-hidden="true" /> Email
                    </a>
                </div>

                <dl class="hero-in mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4" style="--d: 380ms">
                    <div v-for="s in stats" :key="s.label" class="card px-4 py-5 text-center">
                        <dt class="sr-only">{{ s.label }}</dt>
                        <dd class="text-3xl font-bold text-brand-600 dark:text-brand-300">{{ s.value }}</dd>
                        <dd class="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ s.label }}</dd>
                    </div>
                </dl>
            </div>

            <div class="hero-in order-1 mx-auto w-full max-w-sm lg:order-2" style="--d: 200ms">
                <div class="relative">
                    <img
                        :src="img(profile.portrait)"
                        :alt="'Portrait of ' + profile.name"
                        class="relative aspect-square w-full rounded-full border-4 border-white object-cover shadow-xl dark:border-slate-800"
                        fetchpriority="high"
                    />
                    <component :is="profile.badge.url ? 'a' : 'div'"
                        :href="profile.badge.url" :target="profile.badge.url ? '_blank' : undefined" :rel="profile.badge.url ? 'noopener' : undefined"
                        :aria-label="profile.badge.url ? profile.badge.title + ' website (opens in new tab)' : undefined"
                        class="group absolute bottom-2 left-0 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg transition-colors hover:border-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-300 sm:-left-4">
                        <span class="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                            <BriefcaseIcon class="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span class="text-sm leading-tight">
                            <span class="flex items-center gap-1 font-bold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">
                                {{ profile.badge.title }}
                                <ArrowTopRightOnSquareIcon v-if="profile.badge.url" class="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                            </span>
                            <span class="text-slate-500 dark:text-slate-400">{{ profile.badge.subtitle }}</span>
                        </span>
                    </component>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { DocumentTextIcon, EnvelopeIcon, BriefcaseIcon, ArrowTopRightOnSquareIcon } from '@heroicons/vue/24/outline'
import data from '../portfolio'
import { img } from '../utils'

const profile = data.profile
const stats = data.stats
</script>

<style scoped>
.hero-in {
    animation: hero-in 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both;
    animation-delay: var(--d, 0ms);
}
@keyframes hero-in {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
    .hero-in { animation: none; }
}
</style>
