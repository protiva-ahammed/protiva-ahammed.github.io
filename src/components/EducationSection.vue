<template>
    <section id="education" class="section section-alt">
        <div class="container-page">
            <SectionHead eyebrow="Academics" title="Education & Training" />
            <ol class="max-w-3xl">
                <TimelineItem v-for="item in data.education" :key="item.title + item.period" :item="item" />
            </ol>
        </div>
    </section>
</template>

<script setup>
import SectionHead from './SectionHead.vue'
import TimelineItem from './TimelineItem.vue'
import data from '../portfolio'
</script>
