<template>
    <section id="experience" class="section">
        <div class="container-page">
            <SectionHead eyebrow="Career" title="Experience" />
            <ol class="max-w-3xl">
                <TimelineItem v-for="item in data.experience" :key="item.title + item.period" :item="item" />
            </ol>
        </div>
    </section>
</template>

<script setup>
import SectionHead from './SectionHead.vue'
import TimelineItem from './TimelineItem.vue'
import data from '../portfolio'
</script>
