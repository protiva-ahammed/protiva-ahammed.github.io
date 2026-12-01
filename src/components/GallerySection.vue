<template>
    <section id="gallery" class="section section-alt">
        <div class="container-page">
            <SectionHead eyebrow="Moments" title="Gallery" lead="Events, exhibitions and life in Japan." />
            <ul class="grid grid-cols-2 gap-4 md:grid-cols-4">
                <li v-for="(g, i) in data.gallery" :key="g.image" v-reveal :class="i === 0 ? 'col-span-2 row-span-2' : ''">
                    <button type="button" class="group relative block h-full w-full overflow-hidden rounded-xl" @click="openAt(i)" :aria-label="'Open photo: ' + g.caption">
                        <img :src="img(g.image)" :alt="g.caption" loading="lazy"
                             class="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                        <span class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-left text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                            {{ g.caption }}
                        </span>
                    </button>
                </li>
            </ul>
        </div>

        <Teleport to="body">
            <div v-if="current !== null" class="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                 role="dialog" aria-modal="true" :aria-label="data.gallery[current].caption" @click.self="close">
                <button ref="closeBtn" type="button" class="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close" @click="close">
                    <XMarkIcon class="h-6 w-6" aria-hidden="true" />
                </button>
                <button type="button" class="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous photo" @click="step(-1)">
                    <ChevronLeftIcon class="h-6 w-6" aria-hidden="true" />
                </button>
                <figure class="max-h-full max-w-5xl">
                    <img :src="img(data.gallery[current].image)" :alt="data.gallery[current].caption" class="max-h-[80vh] w-auto rounded-lg object-contain" />
                    <figcaption class="mt-3 text-center text-sm text-slate-200">{{ data.gallery[current].caption }}</figcaption>
                </figure>
                <button type="button" class="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next photo" @click="step(1)">
                    <ChevronRightIcon class="h-6 w-6" aria-hidden="true" />
                </button>
            </div>
        </Teleport>
    </section>
</template>

<script setup>
import { ref, nextTick, onBeforeUnmount } from 'vue'
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import SectionHead from './SectionHead.vue'
import data from '../portfolio'
import { img } from '../utils'

const current = ref(null)
const closeBtn = ref(null)
let opener = null

const onKey = (e) => {
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
}
const openAt = async (i) => {
    opener = document.activeElement
    current.value = i
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    await nextTick()
    closeBtn.value?.focus()
}
const close = () => {
    current.value = null
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKey)
    opener?.focus()
}
const step = (d) => {
    const n = data.gallery.length
    current.value = (current.value + d + n) % n
}
onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKey)
    document.body.style.overflow = ''
})
</script>
