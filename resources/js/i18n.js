import { createI18n } from 'vue-i18n'
import en from '../lang/en.json'
import fr from '../lang/fr.json'

const messages = { en, fr }

export const i18n = createI18n({
    legacy: false,
    locale: document.documentElement.lang || 'fr',
    fallbackLocale: 'fr',
    messages,
})
