// ============================================================================
// Cómo se dibuja cada producto mientras no hay FOTO PROPIA (ProductDrawing.jsx).
//
// ⚠ No uses fotos copiadas de Amazon: su licencia de Afiliados no permite
//   guardarlas. Para poner fotos tuyas, guárdalas en /public/images/propias/ y
//   añade a la ficha:  images: ["/images/propias/nombre-1.webp"].
//   En cuanto hay foto, sustituye al dibujo en toda la web.
//
// forma:    grifo | flor | sensor | manantial | gravedad | filtro | comedero
// planta:   redonda | cuadrada              cuerpo: acero | oscuro | blanco
// ventana:  redonda | flor | barra | franja (depósito translúcido)
// energia:  cable | bateria
// medidas:  cm que publica el fabricante. `altoHasta`: "borde" del plato o "total".
// ============================================================================
export const DRAWINGS = {
  "petkit-eversweet-solo-2": { forma: "manantial", planta: "redonda", cuerpo: "blanco", ventana: "barra", energia: "cable" },
  "petkit-eversweet-max-2-3l": { forma: "sensor", planta: "cuadrada", cuerpo: "blanco", energia: "bateria" },
  "giotohun-acero-inoxidable-22l": { forma: "grifo", planta: "redonda", cuerpo: "acero", ventana: "redonda", energia: "cable" },
  "giotohun-plastico-2l": { forma: "grifo", planta: "redonda", cuerpo: "oscuro", ventana: "franja", energia: "cable" },
  "feelneedy-acero-inoxidable-28l": { forma: "flor", planta: "cuadrada", cuerpo: "acero", ventana: "redonda", energia: "cable" },
  "feelneedy-sin-cable-32l": { forma: "sensor", planta: "cuadrada", cuerpo: "acero", ventana: "flor", energia: "bateria", medidas: { ancho: "21,8", alto: "17", altoHasta: "total" } },
  "feelneedy-sin-cable-4l": { forma: "sensor", planta: "redonda", cuerpo: "blanco", ventana: "barra", energia: "bateria" },
  "apauk-acero-inoxidable-32l": { forma: "grifo", planta: "cuadrada", cuerpo: "acero", ventana: "redonda", energia: "cable", medidas: { ancho: "25", alto: "18,2", altoHasta: "total" } },
  "balimopet-acero-inoxidable-26l": { forma: "grifo", planta: "cuadrada", cuerpo: "acero", ventana: "redonda", energia: "cable" },
  "nenozi-plastico-22l": { forma: "flor", planta: "redonda", cuerpo: "oscuro", ventana: "franja", energia: "cable" },
  "pawpoll-plastico-22l": { forma: "grifo", planta: "cuadrada", cuerpo: "oscuro", ventana: "franja", energia: "cable", medidas: { ancho: "19", alto: "11", altoHasta: "borde" } },
  "amazon-basics-dispensador-gravedad-38l": { forma: "gravedad", medidas: { ancho: "31,5", alto: "30,5", altoHasta: "total" } },
  "filtros-petkit-30": { forma: "filtro", planta: "redonda", esponja: false },
  "filtros-petkit-max": { forma: "filtro", esponja: false },
  "nobleza-2en1-comedero-bebedero": { forma: "gravedad" },
};

export const getDrawing = (slug = "") =>
  DRAWINGS[slug] ??
  (slug.startsWith("filtros-")
    ? { forma: "filtro", esponja: true }
    : /comedero|fresh-element/.test(slug)
      ? { forma: "comedero" }
      : { forma: "manantial", planta: "redonda", cuerpo: "blanco" });
