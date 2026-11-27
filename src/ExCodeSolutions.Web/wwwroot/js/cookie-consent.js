const KEY = "excode.analytics-consent.v1";

// null: no hay decisión; true: acepta; false: rechaza.
export function readAnalyticsConsent() {
    try {
        const value = window.localStorage.getItem(KEY);
        return value === "accepted" ? true : value === "rejected" ? false : null;
    } catch {
        return null;
    }
}

export function saveAnalyticsConsent(allowed) {
    try {
        window.localStorage.setItem(KEY, allowed ? "accepted" : "rejected");
    } catch {
        // Si el navegador bloquea almacenamiento, no asumimos consentimiento persistente.
    }
}

// IMPORTANTE: este módulo no carga Google Analytics ni envía datos.
// La futura integración GA4 comprobará el consentimiento ANTES de cargar gtag.js.
