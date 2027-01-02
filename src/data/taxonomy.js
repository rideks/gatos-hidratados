// ============================================================================
// TAXONOMÍA CENTRAL — única fuente de verdad del sitio.
// silo → categoría → (hub / comparativa / guía) → productos.
//
// Abrir un silo o añadir una categoría se hace SOLO aquí: navegación,
// breadcrumbs, enlazado interno de fichas y validación de productos derivan
// de esta estructura. Los productos referencian `silo` + `subcategory` (id).
//
// Estrategia (ver informe SEO): empezamos SOLO por "Hidratación" (fuentes de
// agua + filtros). "Higiene" (arena/areneros) y "Alimentación" quedan apagados
// hasta ganar autoridad en el primer clúster.
// ============================================================================
import { ANIO } from "../config/anio.js";
import { Droplets, Filter, Trash2, Utensils, UtensilsCrossed, Layers, ShoppingBag, Wrench, HeartPulse } from "lucide-react";

// ── Silos ───────────────────────────────────────────────────────────────────
// URLs PLANAS: el silo no va en la carpeta de la URL; se comunica con
// breadcrumbs/menús/enlaces. `path` es la página pilar del silo.
export const SILOS = {
  hidratacion: {
    id: "hidratacion",
    name: "Hidratación",
    path: "/hidratacion-felina/",
    icon: Droplets,
    active: true,
  },
  comederos: {
    id: "comederos",
    name: "Comederos",
    path: "/comederos-para-gatos/",
    icon: UtensilsCrossed,
    active: false, // APAGADO (dic 2026) para concentrar la web en hidratación. Reactivar con true, poco a poco.
  },
  higiene: {
    id: "higiene",
    name: "Higiene y areneros",
    path: "/higiene-del-gato/",
    icon: Trash2,
    active: false, // se abre tras ganar autoridad en Hidratación
  },
  alimentacion: {
    id: "alimentacion",
    name: "Alimentación",
    path: "/alimentacion-felina/",
    icon: Utensils,
    active: false,
  },
};

// ── Categorías ──────────────────────────────────────────────────────────────
// Cada categoría (= `subcategory` del producto) puede tener:
//  - hub:         página "hub" de término genérico (padre en breadcrumb)
//  - comparativa: comparativa long-tail principal
// (ambas opcionales; se rellenan a medida que publicas contenido).
export const CATEGORIES = [
  {
    id: "fuentes-agua",
    silo: "hidratacion",
    name: "Fuentes de agua",
    icon: Droplets,
    blurb: "Cómo elegirla: sitio, número de gatos, material y filtros.",
    hub: { title: "Fuentes de agua para gatos", path: "/fuentes-de-agua-para-gatos/" },
    comparativa: { title: `Mejores fuentes de agua para gatos ${ANIO}`, path: "/mejores-fuentes-agua-para-gatos/" },
  },
  {
    id: "filtros-fuente",
    silo: "hidratacion",
    name: "Filtros de recambio",
    icon: Filter,
    blurb: "Qué filtro lleva cada fuente y cada cuánto se cambia.",
    comparativa: { title: "Filtros de recambio para fuentes de gatos", path: "/filtros-recambio-fuentes-gatos/" },
  },

  // ── COMEDEROS (silo apagado) ────────────────────────────────────────────────
  {
    id: "comederos-automaticos",
    silo: "comederos",
    name: "Comederos automáticos",
    icon: UtensilsCrossed,
    blurb: "Programables, por gravedad y con app: capacidad, frescura y limpieza.",
    hub: { title: "Comederos para gatos", path: "/comederos-para-gatos/" },
    comparativa: { title: `Mejores comederos automáticos para gatos ${ANIO}`, path: "/mejores-comederos-automaticos-gatos/" },
    extras: [
      { title: "Mejores comederos automáticos con app y WiFi", path: "/mejores-comederos-automaticos-app-gatos/" },
    ],
  },
  // ── HIGIENE (silo apagado) ────────────────────────────────────────────────
  {
    id: "arena-gatos",
    silo: "higiene",
    name: "Arena para gatos",
    icon: Layers,
    blurb: "Aglomerante, sílice o vegetal: cuál es más sana, menos polvo y mejor control de olor.",
    hub: { title: "Arena para gatos", path: "/arena-para-gatos/" },
    comparativa: { title: `Mejor arena para gatos ${ANIO}`, path: "/mejor-arena-para-gatos/" },
  },
  {
    id: "areneros",
    silo: "higiene",
    name: "Areneros",
    icon: Trash2,
    blurb: "Abierto, cerrado o autolimpiable: tamaño, número por gato y ubicación.",
    hub: { title: "Areneros para gatos", path: "/areneros-para-gatos/" },
    comparativa: { title: `Mejor arenero para gatos ${ANIO}`, path: "/mejor-arenero-para-gatos/" },
  },
];

// ── Temas de las guías ──────────────────────────────────────────────────────
// Cómo se agrupan en portada y en la página de hidratación (GuideIndex.astro).
// `topic` en cada guía la mete en su grupo; sin `topic` no sale en ese índice.
export const TOPICS = [
  { id: "elegir", title: "Antes de comprar", blurb: "Qué falla, qué dura y cuándo no hace falta.", icon: ShoppingBag },
  { id: "cuidar", title: "La fuente en casa", blurb: "Limpieza, ruido, cal, filtros y gatos desconfiados.", icon: Wrench },
  { id: "beber", title: "¿Bebe lo suficiente?", blurb: "Cifras por peso y qué hacer si se pasa o no llega.", icon: Droplets },
  { id: "salud", title: "Salud", blurb: "Riñón, orina y piel, con sus estudios.", icon: HeartPulse },
];

// ── Guías informativas (registro editorial) ─────────────────────────────────
// `category` conecta la guía con su categoría (para el enlazado de fichas);
// null = guía transversal (aparece en el menú pero no cuelga de una categoría).
export const GUIDES = [
  { title: "Cómo limpiar la fuente de agua de tu gato paso a paso", short: "Cómo limpiar la fuente", path: "/como-limpiar-fuente-agua-gatos/", category: "fuentes-agua", topic: "cuidar" },
  { title: "Opiniones de fuentes para gatos: qué falla y cuánto duran", short: "Opiniones: qué falla y cuánto dura", path: "/opiniones-fuentes-agua-gatos/", category: "fuentes-agua", topic: "elegir" },
  { title: "Dureza del agua por municipio y la fuente de tu gato", short: "Dureza del agua por municipio", path: "/dureza-agua-fuente-gatos/", category: "fuentes-agua", topic: "cuidar" },
  { title: "La fuente de mi gato hace ruido: cómo silenciarla", short: "Silenciar la fuente", path: "/como-silenciar-fuente-agua-gatos/", category: "fuentes-agua", topic: "cuidar" },
  { title: "¿Cada cuánto hay que cambiar el filtro de la fuente?", short: "Cada cuánto cambiar el filtro", path: "/cada-cuanto-cambiar-filtro-fuente-gato/", category: "filtros-fuente", topic: "cuidar" },
  { title: "Mi gato no bebe de la fuente: causas y soluciones", short: "Mi gato no bebe de la fuente", path: "/mi-gato-no-bebe-de-la-fuente/", category: "fuentes-agua", topic: "cuidar" },
  { title: "¿Cuánta agua debe beber un gato al día? Tabla por peso", short: "Cuánta agua debe beber", path: "/cuanta-agua-debe-beber-un-gato/", category: "fuentes-agua", topic: "beber" },
  { title: "Fuente de agua vs cuenco: ¿bebe más tu gato?", short: "Fuente vs cuenco", path: "/fuente-de-agua-vs-cuenco-gatos/", category: "fuentes-agua", topic: "elegir" },
  { title: "¿Por qué mi gato no bebe agua? Causas y cómo animarle a beber", short: "Por qué mi gato no bebe agua", path: "/por-que-mi-gato-no-bebe-agua/", category: "fuentes-agua", topic: "beber" },
  { title: "Filtro original vs genérico para fuente de gatos", short: "Filtro original vs genérico", path: "/filtro-original-vs-generico-fuente-gatos/", category: "filtros-fuente", topic: "elegir" },
  { title: "Acné felino y cuencos de plástico: qué se sabe y qué hacer", short: "Acné felino y plástico", path: "/acne-felino-cuencos-plastico/", category: "fuentes-agua", topic: "salud" },
  {
    title: "Agua y problemas urinarios en gatos: cistitis, cristales y urgencias",
    short: "Agua y problemas urinarios",
    path: "/agua-problemas-urinarios-gatos/",
    category: null, topic: "salud",
  },
  { title: "Fuente de agua para gato renal o mayor: cuál y por qué", short: "Fuente para gato renal o mayor", path: "/fuente-agua-gato-renal-mayor/", category: "fuentes-agua", topic: "salud" },
  { title: "¿Cuántas veces al día debe comer un gato?", short: "Cuántas veces come un gato", path: "/cuantas-veces-come-un-gato/", category: "comederos-automaticos" },
  { title: "Comedero automático vs por gravedad: ¿cuál necesita tu gato?", short: "Automático vs gravedad", path: "/comedero-automatico-vs-gravedad-gatos/", category: "comederos-automaticos" },
  { title: "Tipos de arena para gatos: aglomerante, sílice o vegetal (cuál es mejor)", short: "Tipos de arena para gatos", path: "/tipos-de-arena-para-gatos/", category: "arena-gatos" },
  { title: "¿Cuántos areneros por gato? La regla n+1", short: "Cuántos areneros (n+1)", path: "/cuantos-areneros-por-gato/", category: "areneros" },
  { title: "Arenero abierto o cerrado: ¿cuál es mejor para tu gato?", short: "Arenero abierto o cerrado", path: "/arenero-abierto-o-cerrado-gatos/", category: "areneros" },
  { title: "Cristales en la orina del gato: tipos, síntomas y qué hacer", short: "Cristales en la orina", path: "/cristales-orina-gato/", category: null, topic: "salud" },
  { title: "Cómo limpiar un comedero automático para gatos paso a paso", short: "Cómo limpiar el comedero", path: "/como-limpiar-comedero-automatico-gatos/", category: "comederos-automaticos" },
  { title: "¿Merecen la pena los comederos automáticos para gatos?", short: "¿Merecen la pena?", path: "/merecen-la-pena-comederos-automaticos-gatos/", category: "comederos-automaticos" },
  { title: "¿Por qué mi gato bebe mucha agua? Cuándo preocuparse", short: "Por qué bebe mucha agua", path: "/por-que-mi-gato-bebe-mucha-agua/", category: "fuentes-agua", topic: "beber" },
  { title: "Comederos automáticos para varios gatos: cómo alimentar a 2 o más", short: "Comederos para varios gatos", path: "/comederos-automaticos-varios-gatos/", category: "comederos-automaticos" },
  { title: "¿Cuánta comida darle a un gato al día? Tabla por peso", short: "Cuánta comida al día", path: "/cuanta-comida-darle-a-un-gato/", category: "comederos-automaticos" },
  { title: "Mi gato come muy rápido y vomita: soluciones", short: "Come rápido y vomita", path: "/gato-come-rapido-vomita/", category: "comederos-automaticos" },
  { title: "Calculadora de agua y comida para gatos", short: "Calculadora de agua y comida", path: "/calculadora-agua-comida-gato/", category: null, topic: "beber" },
];

// ── Helpers de taxonomía ─────────────────────────────────────────────────────
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
export const getCategoriesBySilo = (siloId) => CATEGORIES.filter((c) => c.silo === siloId);
export const getActiveSilos = () => Object.values(SILOS).filter((s) => s.active);
export const isCategoryId = (id) => CATEGORIES.some((c) => c.id === id);
export const getGuideByCategory = (id) => GUIDES.find((g) => g.category === id);
// Guías de silos ACTIVOS (las transversales, category null, siempre entran).
// Úsala en portada/pilar para NO enlazar guías de silos apagados (noindex).
export const getGuidesByTopic = () =>
  TOPICS.map((t) => ({ ...t, guides: getActiveGuides().filter((g) => g.topic === t.id) }))
    .filter((t) => t.guides.length > 0);
export const getActiveGuides = () =>
  GUIDES.filter((g) => {
    const c = getCategory(g.category);
    return !c || Boolean(SILOS[c.silo]?.active);
  });
