// ============================================================================
// SILO COMEDEROS (APAGADO) — semilla de productos (gear: comederos/cuencos).
// Se activa poniendo SILOS.comederos.active = true en data/taxonomy.js.
//
// Mismo esquema que las fuentes: image y amazonUrl en blanco para completarlos.
// Datos de modelos REALES (Amazon.es); reseñas y pros/contras propios.
// ============================================================================
import { PRODUCT_TAGS as T } from "../productTags.js";

// Fechas por defecto para productos sin fecha propia (se calculan en cada build).
const _hoy = new Date();
const _iso = (d) => d.toISOString().slice(0, 10);
const FECHA_HOY = `${_iso(_hoy)}T00:00:00.000Z`;
const FECHA_SEMANA = _iso(new Date(_hoy.getTime() - 7 * 864e5));

const P = (p) => ({
  currency: "EUR",
  ...p,
  originalPrice: p.originalPrice ?? p.price,        // ← SIEMPRE presente (= price si no hay rebaja)
  datePublished: p.datePublished ?? FECHA_SEMANA,   // ← por defecto: hace una semana
  updatedAt: p.updatedAt ?? FECHA_HOY,              // ← por defecto: hoy
  amazonUrl: p.amazonUrl ?? "",
  sku: p.sku || p.asin || undefined,
});

export const comederosProducts = [
  // ── PREMIUM / APP ───────────────────────────────────────────────────────────
  P({
    id: "petkit-fresh-element-solo-3l",
    slug: "petkit-fresh-element-solo-3l",
    editorsPick: true,
    subcategory: "comederos-automaticos",
    brand: "PETKIT",
    name: "PETKIT Fresh Element Solo Comedero automático 3 L con app (WiFi)",
    metaTitle: "Comedero automático PETKIT 3 L con app para gatos",
    price: "69,99",
    originalPrice: "69,99",
    asin: "B0CD7NRW37",
    rating: "4.4",
    reviews: "4252",
    material: "ABS alimentario + cubeta de acero inox. 304",
    capacity: "3 litros (~15 días para 1 gato)",
    color: "Blanco leche",
    amazonUrl: "https://amzn.to/4hQdmxn",
    tags: [T.STAINLESS_STEEL, T.BPA_FREE],
    bestFor: "Programar las raciones desde el móvil con cubeta de acero y respaldo a pilas por si se va la luz.",
    specs: {
      material: "ABS de calidad alimentaria + cubeta de acero inox. 304",
      capacity: "3 L (~1,33 kg de pienso, ~15 días para 1 gato)",
      flow: "Hasta 10 comidas/día · 10 g por ración, hasta 5 raciones/comida",
      power: "Cable USB + 3 pilas tipo D de respaldo (no incluidas)",
      cats: "1 gato (versión de un cuenco)",
    },
    highlights: {
      pros: [
        "Control por app (WiFi 2,4 GHz): horarios, raciones y registro de comidas desde el móvil",
        "Cubeta de acero inoxidable 304 desmontable: se raya menos que el plástico",
        "Triple sellado de frescura (desecante + tira selladora + salida autocierre) y respaldo a pilas",
      ],
      cons: [
        "Solo pienso seco (partículas < 12 mm): nada de comida húmeda",
        "El adaptador USB y las pilas de respaldo no vienen incluidos",
        "De un cuenco: en casa con varios gatos uno puede comerse la ración de otro",
      ],
    },
    features: [
      "Programación de 1 a 10 comidas al día con raciones de 10 g",
      "Cubeta de acero inoxidable 304 apta para lavavajillas",
      "Triple sistema de frescura y alimentación dual (USB + pilas de respaldo)",
    ],
    dynamicReview:
      "El Fresh Element Solo es el comedero de la gama PETKIT pensado para emparejarse con sus fuentes, y se nota: se programa cómodo desde la app, la cubeta es de acero 304 (se raya menos que el plástico) y el triple sellado con desecante mantiene el pienso crujiente. Con 3 L cubre unos quince días para un gato. Sus límites: solo va con pienso seco de grano pequeño, el adaptador y las pilas de respaldo se compran aparte, y al ser de un cuenco no distingue entre gatos. Para automatizar las raciones de un gato sin complicarte, cumple de sobra.",
    datePublished: "2026-08-20",
    updatedAt: "2026-12-27T00:00:00.000Z",
  }),

  // ── VALOR / 1 GATO ──────────────────────────────────────────────────────────
  P({
    id: "faroro-4l-comedero-acero",
    slug: "faroro-4l-comedero-acero",
    guias: ["/gato-come-rapido-vomita/"], // enlace en "Sigue leyendo" de la ficha
    bestseller: true,
    subcategory: "comederos-automaticos",
    brand: "Faroro",
    name: "Faroro 4L Comedero automático con cuenco de acero y alimentación lenta",
    metaTitle: "Comedero automático Faroro 4L de acero para gatos",
    price: "35,99",
    asin: "B0FCM9LLHV",
    rating: "4.2",
    reviews: "675",
    material: "Cuerpo ABS + cuenco de acero inoxidable",
    capacity: "4 litros",
    color: "Negro",
    amazonUrl: "https://amzn.to/4wNpfbo",
    tags: [T.STAINLESS_STEEL],
    bestFor: "Un gato que come deprisa: raciones programadas, cuenco de acero y modo de alimentación lenta.",
    specs: {
      material: "Cuerpo ABS + cuenco de acero inoxidable",
      capacity: "4 L de pienso seco",
      flow: "1-6 comidas/día · hasta 30 raciones (10 g cada una)",
      feature: "Modo de alimentación lenta (evita atracones)",
      power: "Adaptador incluido + 3 pilas tipo D de respaldo (no incluidas)",
      cats: "1-2 gatos · pienso 2-15 mm",
    },
    highlights: {
      pros: [
        "Cuenco de acero inoxidable: se raya menos que el plástico",
        "Modo de alimentación lenta: reparte la ración para evitar que coma demasiado rápido",
        "Grabación de voz de 10 s y respaldo a pilas ante cortes de luz",
      ],
      cons: [
        "La tolva es de plástico (habitual en la categoría)",
        "Solo pienso seco",
        "Las pilas de respaldo no vienen incluidas",
      ],
    },
    features: [
      "1-6 comidas al día con hasta 30 raciones de 10 g",
      "Cuenco de acero inoxidable desmontable + modo de alimentación lenta",
      "Grabación de voz de 10 s y doble fuente de energía (adaptador + pilas)",
    ],
    dynamicReview:
      "Da lo esencial sin complicarse: cuenco de acero, programación de hasta seis comidas y un modo de alimentación lenta para gatos que comen con ansia. Suma grabación de voz y respaldo a pilas. Como todos, la tolva es de plástico y solo admite pienso seco, y las pilas se compran aparte. Para automatizar a un gato sin gastar de más, es una compra muy sensata.",
    datePublished: "2026-08-20",
    updatedAt: "2026-12-27T00:00:00.000Z",
  }),
  P({
    id: "anykuu-4l-comedero-acero",
    slug: "anykuu-4l-comedero-acero",
    bestseller: true,
    subcategory: "comederos-automaticos",
    brand: "Anykuu",
    name: "Anykuu 4L Comedero automático con cuenco de acero (USB-C)",
    metaTitle: "Comedero automático Anykuu 4L de acero para gatos",
    price: "34,83",
    asin: "B0DJKV88PY",
    rating: "4.4",
    reviews: "1809",
    material: "ABS + cuenco de acero inoxidable",
    capacity: "4 litros",
    color: "Blanco",
    amazonUrl: "https://amzn.to/4ip0xKz",
    tags: [T.STAINLESS_STEEL],
    bestFor: "Quien quiere cuenco de acero, salida antiatasco y alimentación por USB-C, sin app.",
    specs: {
      material: "Cuerpo ABS + cuenco de acero inoxidable",
      capacity: "4 L de pienso seco",
      flow: "Hasta 6 comidas/día · hasta 20 raciones",
      feature: "Salida antibloqueo (croquetas 2-10 mm) + tapa hermética con desecante",
      power: "Cable USB-C + 3 pilas tipo D de respaldo (no incluidas)",
      cats: "1-2 gatos",
    },
    highlights: {
      pros: [

        "Salida antibloqueo y tapa hermética con desecante: dispensa sin atascos y mantiene el pienso seco",
        "Cuenco de acero inoxidable y carga por USB-C",
      ],
      cons: [
        "La tolva es de plástico",
        "Solo pienso seco (2-10 mm)",
        "Sin app (programación desde los botones del aparato)",
      ],
    },
    features: [
      "Hasta 6 comidas al día con porciones ajustables",
      "Salida antibloqueo para croquetas de 2-10 mm y tapa hermética con desecante",
      "Cuenco de acero inoxidable y alimentación dual (USB-C + pilas de respaldo)",
    ],
    dynamicReview:
      "Acierta en lo práctico: salida antibloqueo para que no se quede a medias, tapa hermética con desecante y cuenco de acero. Se alimenta por USB-C. No trae app, así que se programa desde los botones, y como el resto es solo para pienso seco y con tolva de plástico. Si no necesitas el móvil de por medio, es tan buena opción como cualquiera.",
    datePublished: "2026-08-20",
    updatedAt: "2026-12-27T00:00:00.000Z",
  }),

  // ── MULTIGATO ───────────────────────────────────────────────────────────────
  P({
    id: "oneisall-5l-comedero-doble",
    slug: "oneisall-5l-comedero-doble",
    guias: ["/comederos-automaticos-varios-gatos/"], // enlace en "Sigue leyendo" de la ficha
    bestseller: true,
    subcategory: "comederos-automaticos",
    brand: "oneisall",
    name: "oneisall 5L Comedero automático doble (2 cuencos de acero) para varios gatos",
    metaTitle: "Comedero automático doble oneisall 5L para varios gatos",
    price: "59,49",
    originalPrice: "69,99",
    asin: "B0C772KDKT",
    rating: "4.4",
    reviews: "196",
    material: "ABS + 2 cuencos de acero inoxidable",
    capacity: "5 litros",
    color: "Negro",
    amazonUrl: "https://amzn.to/4gr8s7Q",
    tags: [T.STAINLESS_STEEL, T.MULTI_CAT, T.LARGE_CAPACITY],
    bestFor: "Hogares con dos gatos: reparte la ración a la vez en dos cuencos de acero con un divisor giratorio.",
    specs: {
      material: "Cuerpo ABS + 2 cuencos de acero inoxidable",
      capacity: "5 L de pienso seco",
      flow: "1-6 comidas/día · hasta 30 raciones (~7 g) · divisor giratorio a 2 cuencos",
      power: "Adaptador 5V + pilas de respaldo (no incluidas)",
      warranty: "Garantía de 2 años",
      cats: "2 gatos a la vez",
    },
    highlights: {
      pros: [
        "Dos cuencos de acero: alimenta a dos gatos a la vez",
        "Divisor giratorio que reparte la comida entre ambos",
        "Grabación de voz, respaldo a pilas y 2 años de garantía (poco habitual)",
      ],
      cons: [
        "Ocupa más espacio que un comedero de un cuenco",
        "La tolva es de plástico",
        "Solo pienso seco",
      ],
    },
    features: [
      "Divisor giratorio que dispensa a dos cuencos de acero inoxidable",
      "1-6 comidas al día con hasta 30 raciones y grabación de voz",
      "Alimentación dual (adaptador + pilas) y 2 años de garantía",
    ],
    dynamicReview:
      "La solución más sensata para dos gatos: en vez de comprar dos comederos, este reparte la misma tolva en dos cuencos de acero mediante un divisor giratorio, así que cada uno tiene su plato. Los cuencos están juntos: si uno come más deprisa, puede pasarse al del otro. Suma voz, respaldo a pilas y una garantía de dos años que tranquiliza. A cambio, ocupa más y, como el resto, la tolva es de plástico y solo va con seco. Para hogares multigato, es de lo más práctico del catálogo.",
    datePublished: "2026-08-20",
    updatedAt: "2026-12-27T00:00:00.000Z",
  }),

  // ── GRAN CAPACIDAD / AUSENCIAS LARGAS ───────────────────────────────────────
  P({
    id: "faroro-7l-comedero",
    slug: "faroro-7l-comedero",
    guias: ["/comederos-automaticos-varios-gatos/"], // enlace en "Sigue leyendo" de la ficha
    bestseller: true,
    subcategory: "comederos-automaticos",
    brand: "Faroro",
    name: "Faroro 7L Comedero automático de gran capacidad",
    metaTitle: "Comedero automático Faroro 7L gran capacidad para gatos",
    price: "39,99",
    originalPrice: "39,99",
    asin: "B09CPPPPTS",
    rating: "4.4",
    reviews: "2826",
    material: "Plástico ABS",
    capacity: "7 litros",
    color: "Gris",
    amazonUrl: "https://amzn.to/4wOmM01",
    tags: [T.LARGE_CAPACITY],
    bestFor: "Rellenar pocas veces o dar de comer a varios gatos: 7 L y dos hélices para raciones grandes o pequeñas.",
    specs: {
      material: "Plástico ABS (sin cuenco de acero)",
      capacity: "7 L (~15-21 días de autonomía)",
      flow: "1-5 comidas/día · hasta 39 raciones · hélices S (5 g) y L (10 g)",
      power: "Adaptador + cable USB + 3 pilas tipo D de respaldo (no incluidas)",
      cats: "Gatos y perros pequeños/medianos",
    },
    highlights: {
      pros: [
        "7 L: la mayor capacidad del catálogo, rellenas menos a menudo",
        "Dos hélices intercambiables (S y L) para adaptar el tamaño de la ración",
        "Tapa hermética antihumedad y respaldo a pilas",
      ],
      cons: [
        "Todo de plástico: no lleva cuenco de acero como otros modelos",
        "Voluminoso por su capacidad",
        "Solo pienso seco",
      ],
    },
    features: [
      "Depósito de 7 L con tapa hermética antihumedad",
      "1-5 comidas al día con hélices S/L para raciones de 5 o 10 g",
      "Alimentación dual (adaptador/USB + pilas de respaldo)",
    ],
    dynamicReview:
      "Es el de más capacidad: con 7 L, la marca habla de dos a tres semanas de pienso. Eso te ahorra rellenos, pero no sustituye a una persona: si te vas más de un día, alguien tiene que pasar a ver al gato, cambiarle el agua y limpiarle el arenero. Las hélices intercambiables (S y L) permiten ajustar la ración según el tamaño de tu mascota, y la tapa hermética protege el pienso de la humedad. Es todo de plástico, sin cuenco de acero, y abulta.",
    datePublished: "2026-08-20",
    updatedAt: "2026-12-27T00:00:00.000Z",
  }),

  // ── SIN ELECTRICIDAD / 2 EN 1 / BARATO ──────────────────────────────────────
  P({
    id: "nobleza-2en1-comedero-bebedero",
    slug: "nobleza-2en1-comedero-bebedero",
    subcategory: "comederos-automaticos",
    brand: "Nobleza",
    name: "Nobleza 2 en 1 Comedero y bebedero por gravedad (2,2 L comida + 1 L agua)",
    metaTitle: "Comedero y bebedero por gravedad Nobleza 2 en 1",
    price: "21,99",
    availability: "OutOfStock",
    asin: "B0FM71H4PZ",
    rating: "3.8",
    reviews: "199",
    material: "Plástico PP",
    capacity: "2,2 L comida + 1 L agua",
    color: "Blanco y gris",
    amazonUrl: "https://amzn.to/4xYyciZ",
    tags: [T.ACTIVATED_CARBON, T.LARGE_CAPACITY],
    bestFor: "Quien quiere comida y agua disponibles sin electricidad ni programación, y tiene un gato que se regula solo.",
    specs: {
      material: "Plástico PP desmontable",
      capacity: "2,2 L de comida + 1 L de agua",
      flow: "Por gravedad (sin electricidad, sin programar raciones)",
      filter: "Filtro de carbón activo en el agua",
      power: "Ninguna (funciona por gravedad)",
      cats: "Gatos y perros pequeños/medianos",
    },
    highlights: {
      pros: [
        "2 en 1: comida y agua siempre disponibles sin cables ni electricidad",
        "Filtro de carbón activo en el agua para reducir impurezas y olores",
        "Muy barato y con base antideslizante antiderrames",
      ],
      cons: [
        "Por gravedad: NO controla raciones (el gato come a discreción, mal para dietas)",
        "El agua queda junto a la comida y hay que cambiarla a diario",
        "Todo de plástico, que se raya con el uso",
      ],
    },
    features: [
      "Dispensación por gravedad de comida (2,2 L) y agua (1 L)",
      "Filtro de carbón activo en el depósito de agua",
      "Totalmente desmontable, sin electricidad, con base antideslizante",
    ],
    dynamicReview:
      "Es un dispensador por gravedad, no un comedero programable. Resuelve comida y agua a la vez, sin cables y por poco dinero. Sus límites pesan: no controla raciones, así que no sirve para dietas, y pone el agua pegada a la comida, justo lo contrario de lo que aconseja International Cat Care. Para el día a día, mejor un programable y el agua aparte.",
    datePublished: "2026-08-20",
    updatedAt: "2026-12-27T00:00:00.000Z",
  }),
];