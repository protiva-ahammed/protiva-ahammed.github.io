<template>
    <section class="min-h-screen xl:min-h-0 w-full" ref="aboutSection" id="about-section">
        <div class="relative flex py-5 items-center" :class="[visible ? 'translate-y-0 opacity-1 blur-0' : 'translate-y-4 opacity-0 blur-sm', 'transition-all motion-reduce:transition-none duration-500']">
            <h1 class="text-3xl font-bold pr-5"> About Me</h1>
            <div class="flex-grow border-t border-black dark:border-white border-1"></div>
        </div>
        <div :class="['flex flex-col gap-y-4 xl:grid xl:grid-cols-2 xl:gap-x-5 xl:gap-y-0 mb-36 text-slate-500 dark:text-slate-300 transition-all motion-reduce:transition-none duration-500 delay-300', visible ? 'translate-y-0 opacity-1 blur-0' : 'translate-y-4 opacity-0 blur-sm']">
            <div class="order-2 xl:order-none">
                <p v-for="paragraph in content.autobiography">{{ paragraph }}<br/><br/></p>
                <!-- <div>
                    <p class="pb-3"> Recent Tech Stack </p>
                    <ul class="flow flow-col list-none pl-6 sm:grid sm:grid-rows-2 sm:grid-flow-col gap-x-2">
                        <li v-for="tech in content.techStack" class="pl-2">{{ tech }}</li>
                    </ul>
                </div> -->
                <div>
  <p class="pb-3"> Tech Stack </p>
  <ul class="list-none pl-5 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1">
    <li v-for="tech in content.techStack" class="pl-2 flex items-center gap-2 before:content-['▸'] before:text-green-400">
      {{ tech }}
    </li>
  </ul>
  <div>
<br>
 <p class="pb-3"> Learning </p>
    <ul class="list-none pl-5 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1">
    <li v-for="tech in content.learn" class="pl-2 flex items-center gap-2 before:content-['▹'] before:text-green-400">
      {{ tech }}
    </li>
  </ul>
  </div>
  
</div>
            </div>
            <!-- <div class="grid grid-rows-2 gap-y-4 order-1 xl:order-none">
                <div class="grid grid-cols-2 gap-x-4">
                    <div>
                        <img :src="getImageUrl(content.photo1Link)" class="shadow-md" loading="lazy"/>
                    </div>
                    <div>
                        <img :src="getImageUrl(content.photo2Link)" class="shadow-md" loading="lazy"/>
                    </div>
                </div>
                <div>
                    <img :src="getImageUrl(content.photo3Link)" class="shadow-md" loading="lazy"/>
                </div>
            </div> -->

    

    
  <div class="flex flex-col gap-y-2 order-1 xl:order-none">
    
    <!-- img2 + img3: side by side top -->
    <div class="grid grid-cols-2 gap-x-2">
        <img 
            :src="getImageUrl(content.photo2Link)" 
            class="w-full aspect-[4/3] object-cover rounded-xl shadow-md" 
            loading="lazy"
        />
        <img 
            :src="getImageUrl(content.photo3Link)" 
            class="w-full aspect-[4/3] object-cover rounded-xl shadow-md" 
            loading="lazy"
        />
    </div>

    <!-- img1: full width bottom -->
    <img 
        :src="getImageUrl(content.photo1Link)" 
        class="w-full aspect-[16/9] object-cover rounded-xl shadow-md" 
        loading="lazy"
    />
    <div class="grid grid-cols-2 gap-x-2">
        <img 
            :src="getImageUrl(content.photo4Link)" 
            class="w-full aspect-[4/3] object-cover rounded-xl shadow-md" 
            loading="lazy"
        />
        <img 
            :src="getImageUrl(content.photo5Link)" 
            class="w-full aspect-[4/3] object-cover rounded-xl shadow-md" 
            loading="lazy"
        />
    </div>

</div>
</div>
    </section>
</template>
<script setup>
import { ref } from 'vue';
import { onIntersect } from '../composables/onIntersect'

const props = defineProps({
    content: Object,
    transitions: Object
})

const aboutSection = ref({})
const visible = props.transitions.active && window.matchMedia('(prefers-reduced-motion: no-preference)').matches ? onIntersect(aboutSection, !!props.transitions.showOnce, { threshold: props.transitions.thresholdOption }) : true

// Static Images
let getImageUrl = (path) => {
  return new URL(`../assets/${path}`, import.meta.url).href
}

</script>