// Resolves an image file name in src/assets/images/ to its built URL.
const images = import.meta.glob('./assets/images/*', { eager: true, import: 'default' })

export const img = (name) => images[`./assets/images/${name}`]

// Turns **text** into bold. Escapes HTML first so content stays plain text.
export const bold = (text) =>
    text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-slate-700 dark:text-slate-200">$1</strong>')
