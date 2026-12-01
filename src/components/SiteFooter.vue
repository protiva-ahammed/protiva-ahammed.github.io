<template>
    <footer id="contact" class="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
        <section class="container-page py-20" aria-labelledby="contact-title">
            <div v-reveal class="card relative overflow-hidden p-8 md:p-12">
                <div aria-hidden="true" class="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-400/15 blur-3xl"></div>
                <p class="eyebrow eyebrow-line">Contact</p>
                <h2 id="contact-title" class="section-title">Want to collaborate?</h2>
                <p class="section-lead">Or have any queries? Feel free to reach out, and I will get back to you.</p>
                <div class="mt-8 flex flex-wrap gap-3">
                    <a :href="'mailto:' + p.email" class="btn-primary"><EnvelopeIcon class="h-5 w-5" aria-hidden="true" /> Send an Email</a>
                    <a v-if="p.contactForm" :href="p.contactForm" target="_blank" rel="noopener" class="btn-outline"><ChatBubbleLeftRightIcon class="h-5 w-5" aria-hidden="true" /> Contact Form</a>
                </div>
            </div>

            <div class="mt-16 grid gap-10 md:grid-cols-3">
                <div>
                    <p class="logo-text text-5xl leading-none">{{ p.initials }}</p>
                    <p class="mt-3 font-bold text-slate-900 dark:text-white">{{ p.name }}</p>
                    <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Software Engineer · {{ p.location }}</p>
                </div>
                <div>
                    <h3 class="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">Contact</h3>
                    <ul class="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                        <li class="flex items-center gap-2">
                            <EnvelopeIcon class="h-4 w-4 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                            <a :href="'mailto:' + p.email" class="break-all hover:text-brand-600 dark:hover:text-brand-300">{{ p.email }}</a>
                        </li>
                        <li class="flex items-center gap-2">
                            <MapPinIcon class="h-4 w-4 text-brand-600 dark:text-brand-300" aria-hidden="true" /> {{ p.location }}
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">Profiles</h3>
                    <ul class="mt-4 flex gap-3">
                        <li v-for="s in socials" :key="s.label">
                            <a :href="s.url" target="_blank" rel="noopener" :aria-label="s.label"
                               class="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-300 dark:hover:text-brand-300">
                                <font-awesome-icon :icon="s.icon" class="h-5 w-5" />
                            </a>
                        </li>
                    </ul>
                    <a :href="p.resume" target="_blank" rel="noopener" class="link mt-5 inline-flex items-center gap-1 text-sm">
                        Download Resume <ArrowUpRightIcon class="h-4 w-4" aria-hidden="true" />
                    </a>
                </div>
            </div>

            <p class="mt-14 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                © {{ year }} {{ p.name }}. All rights reserved.
            </p>
        </section>
    </footer>
</template>

<script setup>
import { EnvelopeIcon, MapPinIcon, ChatBubbleLeftRightIcon } from '@heroicons/vue/24/outline'
import { ArrowUpRightIcon } from '@heroicons/vue/20/solid'
import data from '../portfolio'

const p = data.profile
const year = new Date().getFullYear()
const socials = [
    { label: 'GitHub', url: p.social.github, icon: 'fa-brands fa-github' },
    { label: 'LinkedIn', url: p.social.linkedin, icon: 'fa-brands fa-linkedin' },
    { label: 'Google Scholar', url: p.social.scholar, icon: 'fa-brands fa-google-scholar' },
]
</script>
