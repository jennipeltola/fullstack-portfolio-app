import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import eng from "./locales/eng/translation.json";
import fin from "./locales/fin/translation.json";

i18n.use(initReactI18next).init({
    resources: {    // Translation object
        eng: { translation: eng },
        fin: { translation: fin },
    },
    lng: "eng",  // Default language
    fallbackLng: "eng",  // Load eng if there are no translations
    interpolation: {
        escapeValue: false, // Escape values, but React does this by default
    },
});

export default i18n;
