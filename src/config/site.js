// ============================================================================
// Configuración central del sitio. Cambia estos valores y todo el sitio se
// actualiza (Layout, Header, Footer, schema, enlaces de afiliado, legales).
// ============================================================================

export const SITE = {
  name: "FelinLab",
  domain: "felinlab.com",
  url: "https://felinlab.com",
  tagline: "Fuentes de agua para gatos: análisis y guías",
  description:
    "Comparamos fuentes de agua y filtros para gatos con los mismos criterios y decimos también lo malo. Guías de hidratación con fuentes veterinarias.",
  locale: "es_ES",
  lang: "es",
  themeColor: "#ffffff",
  defaultOgImage: "/og-default.jpg",
};

export const AUTHOR = {
  name: "FelinLab",
  // Firma visible en las fichas, guías y "Quiénes somos".
  team: "Equipo FelinLab",
  editor: "Redacción",
  email: "micifu9@proton.me",
  authorPath: "/quienes-somos/#author",

  // ── Persona real que firma (E-E-A-T) ────────────────────────────────────────
  // Vacío = firma el equipo (Organization en el schema). Rellénalo SOLO con una
  // persona real que escriba y revise de verdad, con una foto suya real.
  person: {
    name: "",
    jobTitle: "",
    url: "/quienes-somos/#author",
    avatar: "",
    sameAs: [],
  },

  // ── Revisión veterinaria (opcional, muy potente en salud felina) ─────────────
  // SOLO con un veterinario REAL que revise de verdad el contenido. Si no lo hay,
  // deja `name` vacío: no se emitirá `reviewedBy` y no se mostrará la firma.
  reviewer: {
    name: "",                    // p. ej. "Dra. Nombre Apellido"
    jobTitle: "Veterinaria colegiada",
    identifier: "",              // nº de colegiado, si procede
    url: "/quienes-somos/#revision-veterinaria",
    sameAs: [],
  },
};

// ── Afiliación Amazon y precios ─────────────────────────────────────────────
// Viven en config/commerce.js (sin dependencias, para que las islas React
// puedan importarlos sin arrastrar la taxonomía). Se reexportan aquí.
export { AMAZON, SHOW_PRICES } from "./commerce.js";

export const AMAZON_AFFILIATE_DISCLOSURE =
  "Como Asociado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos.";

// ── Analítica ───────────────────────────────────────────────────────────────
// GA solo se carga TRAS consentimiento (ver CookieBanner). Déjalo vacío y no se
// cargará nada; pon tu ID "G-XXXXXXXXXX" cuando quieras activar Analytics.
export const ANALYTICS = {
  // Cloudflare Web Analytics. No se carga desde el código: se activa y se apaga en
  // el panel de Cloudflare. Esto solo decide lo que cuentan las páginas legales,
  // así que si lo apagas allí, ponlo aquí en false.
  cloudflare: true,
  gaId: "", // p. ej. "G-XXXXXXXXXX"
};

// ── Taxonomía (silos + categorías) — fuente única en data/taxonomy.js ────────
import {
  SILOS,
  CATEGORIES,
  GUIDES,
  getCategory,
  getGuideByCategory,
} from "../data/taxonomy.js";
export { SILOS };

// Menú simple heredado (por compatibilidad); la navegación real se deriva de la
// taxonomía en config/navigationData.js.
export const NAV = [
  { label: "Inicio", path: "/" },
  { label: SILOS.hidratacion.name, path: SILOS.hidratacion.path },
  { label: "Quiénes somos", path: "/quienes-somos/" },
];

// ── Enlazado interno del silo (DERIVADO de la taxonomía) ─────────────────────
// Jerarquía: Pilar (silo) > Categoría (hub) > Comparativa > Ficha. Estos mapas
// los consumen las fichas de producto para breadcrumb + "Sigue leyendo".
export const CATEGORY_BY_SUBCATEGORY = Object.fromEntries(
  CATEGORIES.filter((c) => c.hub).map((c) => [c.id, { title: c.hub.title, path: c.hub.path }]),
);

export const COMPARATIVA_BY_SUBCATEGORY = Object.fromEntries(
  CATEGORIES.filter((c) => c.comparativa).map((c) => [
    c.id,
    { title: c.comparativa.title, path: c.comparativa.path },
  ]),
);

export const GUIA_BY_SUBCATEGORY = Object.fromEntries(
  CATEGORIES.map((c) => {
    const g = getGuideByCategory(c.id);
    return g ? [c.id, { title: g.title, path: g.path }] : null;
  }).filter(Boolean),
);
