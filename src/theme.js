import { ref } from 'vue'

// The initial class is set by an inline script in index.html (avoids a flash).
export const isDark = ref(document.documentElement.classList.contains('dark'))

export const toggleTheme = () => {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
    try {
        localStorage.theme = isDark.value ? 'dark' : 'light'
    } catch (e) { /* storage unavailable: theme still switches for this visit */ }
}
