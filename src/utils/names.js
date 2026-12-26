// ============================================================================
// Nombres cortos para tablas y listas: marca + lo que distingue al modelo. Los
// del catálogo son largos porque llevan las características que busca la gente.
// ⚠ Al añadir un producto, ponle aquí su nombre corto (si falta, sale el largo).
// ============================================================================
const SHORT = {
  // Fuentes
  "petkit-eversweet-solo-2": "PETKIT Eversweet Solo 2",
  "petkit-eversweet-max-2-3l": "PETKIT Eversweet Max 2",
  "giotohun-acero-inoxidable-22l": "GIOTOHUN acero 2,2 L",
  "giotohun-plastico-2l": "GIOTOHUN plástico 2 L",
  "feelneedy-acero-inoxidable-28l": "FEELNEEDY acero 2,8 L",
  "feelneedy-sin-cable-32l": "FEELNEEDY sin cable 3,2 L",
  "feelneedy-sin-cable-4l": "FEELNEEDY sin cable 4 L",
  "apauk-acero-inoxidable-32l": "APAUK acero 3,2 L",
  "balimopet-acero-inoxidable-26l": "BalimoPet acero 2,6 L",
  "nenozi-plastico-22l": "Nenozi plástico 2,2 L",
  "pawpoll-plastico-22l": "PawPoll plástico 2,2 L",
  "amazon-basics-dispensador-gravedad-38l": "Amazon Basics por gravedad 3,8 L",
  // Filtros
  "filtros-petkit-30": "PETKIT 3.0",
  "filtros-petkit-max": "PETKIT Eversweet Max",
  "filtros-giotohun-acero": "GIOTOHUN para acero 2,2 L",
  "filtros-giotohun-2l": "GIOTOHUN H1 para 2 L",
  "filtros-feelneedy-w22": "FEELNEEDY FN-W22 para 2,8 L",
  "filtros-feelneedy-w17": "FEELNEEDY FN-W17 para 3,2 L",
  "filtros-feelneedy-ypd-c004": "FEELNEEDY YPD-C004 para 4 L",
  "filtros-nenozi": "Nenozi para 2,2 L",
  "filtros-apauk": "APAUK APFSS-3201 para 3,2 L",
  "filtros-balimopet": "BalimoPet para 2,6 L",
  "filtros-pawpoll": "PawPoll para 2,2 L",
};

// Espacio no separable antes de la última palabra: evita «3,2 / L» en móvil.
export const shortName = (p) =>
  (SHORT[p?.slug] || p?.name || "").replace(/ (?=\S+$)/, "\u00a0");

// Nota con una cifra decimal y coma: 4 → «4,0».
export const notaTxt = (rating) =>
  rating == null ? "—" : Number(rating).toFixed(1).replace(".", ",");
