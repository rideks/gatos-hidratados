// ============================================================================
// Unidades del pack más pequeño de cada recambio y plazo de cambio que da la
// marca, en semanas [corto, largo]. De aquí salen los packs al año que enseñan la
// comparativa principal, las fichas y la guía de cambio de filtro.
//
// Si una marca da dos plazos, manda el más corto que hayamos leído en España.
// Si cambias de pack o de plazo, actualízalo aquí y en `specs.cats` del filtro.
// ============================================================================
export const PACK_UNITS = {
  "filtros-petkit-30": 5,
  "filtros-petkit-max": 5,
  "filtros-giotohun-acero": 6,
  "filtros-giotohun-2l": 6,
  "filtros-feelneedy-w22": 6,
  "filtros-feelneedy-w17": 6,
  "filtros-feelneedy-ypd-c004": 6,
  "filtros-nenozi": 6,
  "filtros-apauk": 8,
  "filtros-balimopet": 6,
  "filtros-pawpoll": 6,
};

// Lo habitual es de 2 a 4 semanas; aquí, solo las que piden otra cosa.
const PLAZO_HABITUAL = [2, 4];
const PLAZOS = {
  "filtros-giotohun-acero": [2, 2],
  "filtros-giotohun-2l": [2, 2],
  "filtros-nenozi": [2, 2],
};

const rango = (a, b) => (a === b ? `${a}` : `${a}-${b}`);

export const getPackInfo = (filterSlug) => {
  const units = PACK_UNITS[filterSlug];
  if (!units) return null;
  const [corto, largo] = PLAZOS[filterSlug] || PLAZO_HABITUAL;
  const filtrosMin = 52 / largo;
  const filtrosMax = 52 / corto;
  const packsMin = Math.ceil(filtrosMin / units);
  const packsMax = Math.ceil(filtrosMax / units);
  return { units, corto, largo, filtrosMin, filtrosMax, packsMin, packsMax, packs: rango(packsMin, packsMax) };
};
