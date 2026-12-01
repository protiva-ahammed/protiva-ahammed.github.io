import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

import './icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)

// v-reveal: fades an element in the first time it scrolls into view
const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                observer.unobserve(entry.target)
            }
        }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null

app.directive('reveal', {
    mounted(el) {
        el.classList.add('reveal')
        if (observer) observer.observe(el)
        else el.classList.add('is-visible')
    },
    unmounted(el) {
        if (observer) observer.unobserve(el)
    },
})

app.mount('#app')

// The browser tries to jump to a #section link before the app has rendered it,
// so jump again once the content exists.
if (location.hash.length > 1) {
    requestAnimationFrame(() => {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
        if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
    })
}
