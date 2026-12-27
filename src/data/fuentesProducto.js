// ============================================================================
// De dónde sale cada dato de una ficha y qué NO se ha podido confirmar.
// Lo pinta DatosContrastados.astro debajo de la ficha técnica.
//
//   fuentes: documentos que hemos leído (manual o web de la marca). Si no hay,
//            el bloque dice que los datos vienen solo del anuncio en Amazon.
//   dudas:   lo que no cuadra o no consta. Mejor decirlo que callarlo.
//
// Al revisar una ficha: actualiza `revisado` y el `updatedAt` del producto.
// ============================================================================
const PETKIT = "https://www.petkit.com";
const MANUALES = "https://instructions.petkit.com";
const FEELNEEDY = "https://feelneedy.com/products";

const REVISADO = "2026-12-27";

const DATOS = {
  "petkit-eversweet-solo-2": {
    fuentes: [
      { t: "manual de PETKIT (PDF)", url: `${MANUALES}/CT-W2_V1.2_20220729+manual%20.pdf` },
      { t: "ficha de la Solo 2", url: `${PETKIT}/products/eversweet-solo-2` },
      { t: "comparativa oficial de sus tres fuentes con cable", url: `${PETKIT}/blogs/blog/eversweet-3-pro-uvc-vs-solo-2-vs-solo-se-which-cat-water-fountain-is-right-for-you` },
    ],
    dudas: [
      "Ruido: la web de PETKIT da 25 dB en la tabla y menos de 20 en el texto. Usamos el dato más alto.",
    ],
  },
  "petkit-eversweet-max-2-3l": {
    fuentes: [
      { t: "manual de la Max 2 (PDF)", url: `${MANUALES}/App%20Manual/CTW3/CT-W3-UV-100_User%20Manual_EN_V1.0_20250910%20.pdf` },
      { t: "guía de limpieza (PDF)", url: `${MANUALES}/App%20Manual/CTW3/CT-W3-100_en_V1.0_202507.pdf` },
      { t: "ficha de la Max 2", url: `${PETKIT}/products/eversweet-max-2-uvc-pet-water-fountain` },
    ],
    dudas: [
      "Si el sensor funciona con la batería: la web anuncia el modo sensor, pero el manual no lo menciona.",
      "La luz ultravioleta: PETKIT vende una versión con UVC, y el anuncio que enlazamos no la nombra.",
    ],
  },
  "feelneedy-sin-cable-32l": {
    fuentes: [{ t: "ficha de la FN-W17", url: `${FEELNEEDY}/feelneedy-w17-pet-water-fountain` }],
    dudas: [
      "Decibelios: la marca no da ninguna cifra.",
      "Cuánto tarda en cargarse la batería: no lo indica.",
    ],
  },
  "feelneedy-sin-cable-4l": {
    fuentes: [{ t: "ficha de la fuente de 4 L", url: `${FEELNEEDY}/feelneedy-wireless-4l-cat-water-fountain-battery-operated` }],
    dudas: [
      "Ruido: 35 dB en Amazon y 25 en la web de la marca. Usamos el dato más alto.",
      "Cuánto tarda en cargarse la batería: no lo indica.",
    ],
  },
  "feelneedy-acero-inoxidable-28l": {
    fuentes: [
      {
        t: "ficha de la FN-W22",
        url: `${FEELNEEDY}/feelneedy-us-fn-w22-stainless-steel-cat-water-fountain-99oz-2-8l-auto-pet-drinking-fountain-with-20db-ultra-quiet-pump-ideal-for-timid-pets-led-water-level-window-dishwasher-safe-24-7-circulating-flow`,
      },
    ],
    dudas: [
      "Ruido: menos de 25 dB en España y menos de 20 en Estados Unidos, para el mismo modelo. Usamos el dato más alto.",
    ],
  },
  "giotohun-acero-inoxidable-22l": {
    dudas: [
      "De qué es el depósito: el anuncio solo habla de acero en el plato y el caño.",
      "Si va al lavavajillas: no lo dice.",
      "Si la bomba se para sola al quedarse sin agua: no consta. Guíate por la ventana de nivel.",
    ],
  },
  "giotohun-plastico-2l": {
    dudas: [
      "Ruido: 40, 35 o 30 dB, según el país del anuncio. Usamos el dato más alto.",
      "Si la bomba se para sola al quedarse sin agua: no consta.",
    ],
  },
  "apauk-acero-inoxidable-32l": {
    dudas: [
      "Cuánto tiempo habrá recambios: no hemos podido confirmar ningún compromiso de la marca.",
      "Si la bomba se para sola al quedarse sin agua: no consta.",
    ],
  },
  "balimopet-acero-inoxidable-26l": {
    dudas: [
      "Si la bomba se para sola al quedarse sin agua: el anuncio solo ofrece la ventana para vigilar el nivel.",
    ],
  },
  "nenozi-plastico-22l": {
    dudas: [
      "Ruido: 20 dB es una cifra muy baja para una bomba, y no hemos encontrado ninguna medición independiente.",
      "Capacidad: el título dice 2,2 L y la tabla del mismo anuncio, 2.",
    ],
  },
  "pawpoll-plastico-22l": {
    dudas: ["Si la bomba se para sola al quedarse sin agua: no consta."],
  },
  "amazon-basics-dispensador-gravedad-38l": { dudas: [] },

  // ── Filtros ────────────────────────────────────────────────────────────────
  "filtros-petkit-30": {
    fuentes: [{ t: "ficha del filtro 3.0", url: `${PETKIT}/products/filter` }],
    dudas: [
      "Cada cuánto cambiarlo: la misma página dice 30 o 60 días, según el modo, y también cada dos a cuatro semanas.",
      "Compatibilidad con modelos antiguos (2, 2S, 3 y CYBERTAIL): sale del anuncio de Amazon; la web de PETKIT ya no los nombra.",
    ],
  },
  "filtros-petkit-max": {
    fuentes: [{ t: "ficha del cartucho RECT", url: `${PETKIT}/products/petkit-filter-unit-rect` }],
    dudas: [
      "Si vale para la Max 2: la web de PETKIT solo nombra la Max. El anuncio de Amazon Italia y varias tiendas nombran las dos.",
    ],
  },
  "filtros-feelneedy-ypd-c004": {
    fuentes: [{ t: "ficha de estos filtros", url: `${FEELNEEDY}/feelneedy-10-pack-filter-replacement-for-4l-wilreless-cat-water-fountain` }],
    dudas: [
      "Capas: cinco en Amazon y cuatro en la web de la marca. Los materiales son los mismos.",
      "Esponjas: la web cuenta seis de bomba en cada pack; en Amazon Francia, el de 6 añade otras seis de prefiltro.",
    ],
  },
  "filtros-feelneedy-w22": {
    fuentes: [{ t: "ficha de estos filtros", url: `${FEELNEEDY}/feelneedy-6-pack-replacement-filters-6-pump-sponges-for-feelneedy-cat-water-fountain-fn-w22-99oz-2-8l-pet-water-fountain-filters` }],
    dudas: ["Cada cuánto cambiarlo: de dos a cuatro semanas en la ficha del filtro y de dos a tres en la de la fuente."],
  },
  "filtros-feelneedy-w17": {
    fuentes: [{ t: "ficha de la fuente FN-W17S, en alemán", url: `${FEELNEEDY}/feelneedy-de-fn-w17s-katzenbrunnen-kabellos-3-2l-trinkbrunnen-fur-katze-edelstahl-4000mah-akku-wasserbrunnen-fur-katzen-mit-bewegungsmelder-spulmaschinenfester` }],
    dudas: ["Cada cuánto cambiarlo: dos semanas en la ficha de la fuente y de dos a cuatro en la del filtro."],
  },
  "filtros-nenozi": {
    dudas: ["Cada cuánto cambiarlo: dos semanas en el anuncio de España y de dos a cuatro en los de Francia e Italia. Usamos el plazo corto."],
  },
  "filtros-giotohun-2l": {
    dudas: [
      "Cada cuánto cambiarlo: dos semanas en unas fichas de la marca y de dos a cuatro en otras. Usamos el plazo corto.",
      "Cuántas capas tiene: la marca nombra carbón, resina y esponja, sin que las fichas coincidan en el número.",
    ],
  },
  "filtros-apauk": {
    dudas: ["Cada cuánto cambiarlo: no hemos encontrado un plazo de la marca. De dos a cuatro semanas es lo que piden casi todas las demás."],
  },
  "filtros-balimopet": {
    dudas: ["Cada cuánto cambiar la espuma: no hemos encontrado un plazo de la marca. Enjuágala cada semana y cámbiala cuando se deforme."],
  },
  "filtros-pawpoll": {
    dudas: [
      "Si lleva resina contra la cal: en los anuncios que hemos leído, la marca habla de carbón activo y esponja.",
      "Cada cuánto cambiar la esponja: no hemos encontrado un plazo de la marca.",
    ],
  },
  "filtros-giotohun-acero": {
    dudas: [
      "Cuánto dura el pack de seis: de dos a seis meses, según el país del anuncio. Con el cambio cada dos semanas que pide la ficha de la fuente, unos tres.",
      "Cuánto hay que dejarlo en remojo: no lo hemos encontrado. Las marcas que lo detallan piden entre 3 y 10 minutos.",
    ],
  },
};

export const getFuentesProducto = (slug) =>
  DATOS[slug] ? { fuentes: [], ...DATOS[slug], revisado: REVISADO } : null;
