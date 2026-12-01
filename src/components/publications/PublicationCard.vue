<template>
    <div class="flex flex-col flex-1 rounded-md bg-white shadow-md hover:shadow-lg hover:-translate-y-1 motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-md dark:bg-slate-800 text-left p-4 transition-all duration-300">
        <h3 class="text-xl font-extrabold">
            "{{ publication.title }}"
            <a v-if="publication.doi" :href="publication.doi" target="_blank" class="hover:text-link-color"> @{{ publication.venue }}</a>
            <a v-else-if="publication.scholarLink" :href="publication.scholarLink" target="_blank" class="hover:text-link-color"> @{{ publication.venue }}</a>
            <span v-else> @{{ publication.venue }}</span>
        </h3>
        <p class="italic">
            <template v-for="(author, i) in publication.authors.split(', ')" :key="i">
                <span :class="publication.selfAuthor && author.trim() === publication.selfAuthor ? 'underline' : ''">{{ author }}</span><span v-if="i < publication.authors.split(', ').length - 1">, </span>
            </template>
            , {{ publication.year }}
            <span class="pl-2 inline-flex items-center rounded-full px-3 py-1 text-xs sm:text-sm font-medium bg-green-500/10 dark:bg-green-400/10 border border-green-500/30 dark:border-green-400/30 text-green-700 dark:text-green-400">
                Cited by {{ publication.citations }}
            </span>
        </p>

        <div class="pt-4 text-slate-500 dark:text-slate-300">
            <!-- <ul class="list-['\2726'] pt-4"> -->
                <!-- <div v-if="publication.abstract" class="pl-2 pb-2">{{ publication.abstract }}</div> -->
                <!-- <li v-if="publication.citations" class="pl-2 pb-2">Cited {{ publication.citations }}+ times on Google Scholar.</li> -->
                
                <div v-if="publication.doi" class="pl-2 pb-2">
                    <a :href="publication.doi" target="_blank" class="hover:text-link-color underline">DOI / Paper</a>
                </div>
                <div v-if="publication.pdfLink" class="pl-2 pb-2">
                    <a :href="publication.pdfLink" target="_blank" class="hover:text-link-color underline">PDF</a>
                </div>
            <!-- </ul> -->

            <div v-if="publication.scholarLink" class="pl-2 pb-2">
                    <a :href="publication.scholarLink" target="_blank" class="hover:text-link-color">Read on Google Scholar</a>
            </div>
        </div>

       

        <div class="text-slate-600 pt-4 flex flex-wrap mt-auto">
            <p v-for="tag in publication.tags" :key="tag" class="pr-4 last:pr-0">#{{ tag }}</p>
        </div>
    </div>
</template>

<script setup>
defineProps({
    publication: Object
})
</script>
