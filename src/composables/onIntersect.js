/**
 * @function onIntersect
 * @param  {HTMLElement} elementToWatch elementToWatch
 * @param  {Boolean} once           if true only run once
 * @param  {Object} options        Intersection Observer API options
 * @return {type} Ref<boolean>
 */
// import { ref, onMounted, onUnmounted } from 'vue';

// export const onIntersect = (elementToWatch, once = true, options = { threshold: 0.15 }) => {
//     // toggleable visibility
//     const visible = ref(false)

//     // Initiate the observer
//     const observer = new IntersectionObserver(([entry]) => {
//         // If the element to watch is intersecting within the threshold
//         if (entry && entry.isIntersecting) {
//             // set to visible
//             visible.value = true

//             // If should only run once, unobserve the element
//             if (once) {
//                 observer.unobserve(entry.target);
//             }
//         }

//         // If the element is not intersecting, run visibility off
//         // else {
//         //     visible.value = false
//         // }
//         else if (!once) {
//             // Only hide if NOT in once mode
//             visible.value = false
//         }
//     }, options);

//     // Hook into components onMounted and onUnmounted states for setup and cleanup
//     onMounted(() => {if (elementToWatch.value) observer.observe(elementToWatch.value)})
//     onUnmounted(() => observer.disconnect())

//     return visible;
// };

// // Credit: Megan Valcour & Tim Spears - https://www.imarc.com/blog/adding-intersection-observer-to-your-vue-animation


import { ref, onMounted, onUnmounted } from 'vue';

export const onIntersect = (elementToWatch, once = true, options = { threshold: 0.15 }) => {
    const visible = ref(false)

    const observer = new IntersectionObserver(([entry]) => {
        if (entry && entry.isIntersecting) {
            visible.value = true

            if (once) {
                observer.unobserve(entry.target);
            }
        } else if (!once) {
            // Only hide if NOT in once mode
            visible.value = false
        }
    }, options);

    onMounted(() => {
        if (elementToWatch.value) {
            observer.observe(elementToWatch.value)
        }
    })
    onUnmounted(() => observer.disconnect())

    return visible;
};