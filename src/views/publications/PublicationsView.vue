<template>
    <section class="min-h-screen xl:min-h-0 w-full" ref="publicationsSection" id="publications-section">
        <div
            class="relative flex py-5 items-center"
            :class="[visible ? 'translate-y-0 opacity-1 blur-0' : 'translate-y-4 opacity-0 blur-sm', 'transition-all motion-reduce:transition-none duration-500']"
        >
            <h1 class="text-3xl font-bold pr-5">Publications</h1>
            <div class="flex-grow border-t border-black dark:border-white border-1"></div>
        </div>

        <div
            :class="['flex flex-col space-y-4 mb-36 transition-all motion-reduce:transition-none duration-500 delay-300', visible ? 'translate-y-0 opacity-1 blur-0' : 'translate-y-4 opacity-0 blur-sm']"
        >
            <PublicationCard
                v-for="(publication, index) in content"
                :key="index"
                :publication="publication"
            />
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'
import PublicationCard from '../../components/publications/PublicationCard.vue'
import { onIntersect } from '../../composables/onIntersect'

const props = defineProps({
    content: Array,
    transitions: Object
})

const publicationsSection = ref(null)

const visible = props.transitions.active && window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    ? onIntersect(publicationsSection, !!props.transitions.showOnce, { threshold: 0 })
    : true
</script>
