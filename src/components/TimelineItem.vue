<template>
    <li v-reveal class="relative pb-10 pl-8 last:pb-0">
        <!-- rail + marker -->
        <span aria-hidden="true" class="absolute bottom-0 left-[7px] top-2 w-px bg-slate-200 dark:bg-slate-700"></span>
        <span
            aria-hidden="true"
            :class="[
                'absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 bg-white dark:bg-slate-900',
                item.current ? 'border-brand-600 ring-4 ring-brand-500/20 dark:border-brand-300' : 'border-brand-600 dark:border-brand-300',
            ]"
        ></span>

        <p class="font-mono text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-300">
            {{ item.period }}
            <span v-if="item.current" class="ml-2 rounded-full bg-brand-500/10 px-2 py-0.5 text-brand-700 dark:bg-brand-300/10 dark:text-brand-300">Current</span>
        </p>
        <h4 class="mt-2 text-lg font-bold text-slate-900 dark:text-white">{{ item.title }}</h4>
        <a v-if="item.link" :href="item.link" target="_blank" rel="noopener" class="text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300">
            {{ item.org }}
        </a>
        <p v-else class="text-sm font-medium text-slate-600 dark:text-slate-300">{{ item.org }}</p>

        <p v-if="item.summary" class="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{{ item.summary }}</p>

        <template v-if="item.details && item.details.length">
            <ul v-if="!item.summary || expanded" :id="detailsId" class="mt-3 space-y-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <li v-for="(d, i) in item.details" :key="i" class="flex gap-2">
                    <CheckIcon class="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                    <span v-html="bold(d)"></span>
                </li>
            </ul>
            <button
                v-if="item.summary"
                type="button"
                class="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300"
                :aria-expanded="expanded"
                :aria-controls="detailsId"
                @click="expanded = !expanded"
            >
                {{ expanded ? 'Show less' : 'Show details' }}
                <ChevronDownIcon :class="['h-4 w-4 transition-transform', expanded && 'rotate-180']" aria-hidden="true" />
            </button>
        </template>

        <ul v-if="item.tags" class="mt-4 flex flex-wrap gap-1.5">
            <li v-for="t in item.tags" :key="t" class="tag">{{ t }}</li>
        </ul>
    </li>
</template>

<script setup>
import { ref } from 'vue'
import { CheckIcon, ChevronDownIcon } from '@heroicons/vue/20/solid'
import { bold } from '../utils'

const props = defineProps({ item: Object })
const expanded = ref(false)
const detailsId = 'tl-' + props.item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + props.item.period.replace(/[^0-9]+/g, '')
</script>
