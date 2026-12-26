// ============================================================================
// Ajustes de afiliación SIN dependencias: lo importan también las islas React
// (código que se descarga en el navegador), así que no metas aquí imports.
// ============================================================================

// Tu ID de asociado (tag). Los enlaces construidos por código (desde el ASIN)
// lo llevan siempre; nunca lo escribas a mano en las fichas.
export const AMAZON = {
  tag: "micifu-21",
  domain: "amazon.es",
};

// ── Precios ─────────────────────────────────────────────────────────────────
// Amazon Afiliados solo permite mostrar precios obtenidos de su API (PA-API),
// actualizados como mucho cada 24 h y con la hora de actualización visible.
// Los precios del data file se escriben a mano y se quedan viejos, así que NO
// se muestran (ni en la web ni en el schema). Ponlo a `true` solo cuando los
// precios vengan de la API con su fecha y hora.
export const SHOW_PRICES = false;

// ── Estrellas y número de reseñas de Amazon ─────────────────────────────────
// Misma regla que los precios: las políticas de Afiliados no permiten mostrar
// valoraciones de Amazon copiadas a mano, solo las que llegan por su API. Los
// campos `rating` y `reviews` de las fichas se conservan como referencia
// interna, pero no se pintan. La nota que ve el lector es la nuestra.
export const SHOW_AMAZON_RATINGS = false;
