<template>
    <div v-reveal class="mb-12">
        <p class="eyebrow eyebrow-line">{{ eyebrow }}</p>
        <h2 class="section-title">{{ title }}</h2>
        <p v-if="lead" class="section-lead">{{ lead }}</p>
    </div>
</template>

<script setup>
defineProps({
    eyebrow: String,
    title: String,
    lead: String,
})
</script>
