<template>
    <header
        :class="[
            'sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300',
            scrolled
                ? 'border-slate-200 bg-white/85 shadow-sm dark:border-slate-800 dark:bg-slate-900/85'
                : 'border-transparent bg-white/60 dark:bg-slate-900/60',
        ]"
    >
        <nav class="container-page flex h-16 items-center justify-between gap-4" aria-label="Main">
            <a href="#home" class="flex items-center gap-3" @click="open = false">
                <span class="logo-text text-4xl leading-none drop-shadow-sm">{{ profile.initials }}</span>
                <span class="hidden whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white sm:block xl:hidden">{{ profile.name }}</span>
            </a>

            <ul class="hidden items-center gap-1 xl:flex">
                <li v-for="link in links" :key="link.id">
                    <a
                        :href="'#' + link.id"
                        :aria-current="active === link.id ? 'true' : undefined"
                        :class="[
                            'rounded-md px-2.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors',
                            active === link.id
                                ? 'text-brand-600 dark:text-brand-300'
                                : 'text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300',
                        ]"
                    >{{ link.label }}</a>
                </li>
                <li class="ml-2">
                    <a :href="profile.resume" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-lg border border-brand-600 px-3.5 py-1.5 text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-600 hover:text-white dark:border-brand-300 dark:text-brand-300 dark:hover:bg-brand-500 dark:hover:text-white">
                        <DocumentTextIcon class="h-4 w-4" aria-hidden="true" /> Resume
                    </a>
                </li>
            </ul>

            <div class="flex items-center gap-2">
                <button
                    type="button"
                    @click="toggleTheme"
                    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
                    class="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-300 dark:hover:text-brand-300"
                >
                    <SunIcon v-if="isDark" class="h-5 w-5" aria-hidden="true" />
                    <MoonIcon v-else class="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                    type="button"
                    class="grid h-10 w-10 place-items-center rounded-full text-slate-600 dark:text-slate-300 xl:hidden"
                    :aria-expanded="open"
                    aria-controls="mobile-menu"
                    :aria-label="open ? 'Close menu' : 'Open menu'"
                    @click="open = !open"
                >
                    <XMarkIcon v-if="open" class="h-6 w-6" aria-hidden="true" />
                    <Bars3Icon v-else class="h-6 w-6" aria-hidden="true" />
                </button>
            </div>
        </nav>

        <div v-show="open" id="mobile-menu" class="border-t border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95 xl:hidden">
            <ul class="container-page grid gap-1 py-4">
                <li v-for="link in links" :key="link.id">
                    <a :href="'#' + link.id" @click="open = false"
                       :class="['block rounded-md px-3 py-2.5 text-sm font-semibold', active === link.id ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300' : 'text-slate-600 dark:text-slate-300']">
                        {{ link.label }}
                    </a>
                </li>
                <li class="pt-2">
                    <a :href="profile.resume" target="_blank" rel="noopener" class="btn-primary w-full">Resume</a>
                </li>
            </ul>
        </div>
    </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import { DocumentTextIcon } from '@heroicons/vue/20/solid'
import data from '../portfolio'
import { isDark, toggleTheme } from '../theme'

const profile = data.profile
const links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'publications', label: 'Publications' },
    { id: 'awards', label: 'Awards' },
    { id: 'projects', label: 'Projects' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
]

const open = ref(false)
const scrolled = ref(false)
const active = ref('')

// Highlight the section currently in the middle of the screen
let observer
const onScroll = () => { scrolled.value = window.scrollY > 10 }

onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    observer = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) active.value = e.target.id
    }, { rootMargin: '-45% 0px -50% 0px' })
    for (const id of ['home', ...links.map(l => l.id)]) {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
    }
})
onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    observer?.disconnect()
})
</script>
