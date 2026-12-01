<template>
    <div ref="experienceSection" class="flex flex-col flex-1 rounded-md bg-white shadow-md hover:shadow-lg hover:-translate-y-1 motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-md dark:bg-slate-800 text-left p-4 transition-all duration-300">
        <h3 class="text-xl font-extrabold">{{ experience.position }} <a :href="experience.company.link" class="hover:text-link-color">@{{ experience.company.name }}</a></h3>
        <p class="italic">{{ experience.duration }}</p>
        <div v-for="section in experience.content" class="pt-4 text-slate-500 dark:text-slate-300">
            <span v-if="section.sectionHeader && section.sectionHeader.length > 0" class="flex justify-between font-extrabold">
                <h4>{{ section.sectionHeader[0] }}</h4>
                <span v-for="headerPiece in section.sectionHeader.slice(1)">{{ headerPiece }}</span>
            </span>
            <ul class="list-none pt-4 sm:pl-6">
                <li v-for="bulletPoint in section.bulletPoints" class="pb-2 flex items-start gap-2">
                    <span class="text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" aria-hidden="true">&#x2611;&#xFE0E;</span>
                    <span v-html="formatBold(bulletPoint)"></span>
                </li>
            </ul>
        </div>
        <div class="text-slate-600 pt-4 flex flex-wrap mt-auto">
            <p v-for="hashtag in experience.hashtags" class="pr-4 last:pr-0">#{{ hashtag }}</p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
    experience: Object,
})

const experienceSection = ref(null)

const formatBold = (text) => text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
</script>