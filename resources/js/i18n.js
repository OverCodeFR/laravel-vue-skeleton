import { createI18n } from 'vue-i18n'

const messages = {
    en: require('../lang/en.json'),
    fr: require('../lang/fr.json'),
}

export const i18n = createI18n({
    legacy: false,
    locale: document.documentElement.lang || 'fr',
    fallbackLocale: 'frr',
    messages,
})
