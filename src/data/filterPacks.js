// ============================================================================
// Unidades del pack más pequeño de cada recambio y cuántos packs hacen falta al
// año cambiando el filtro una vez al mes (12 al año). Lo usan la comparativa
// principal y las fichas de fuente. Si cambias de pack, actualiza la cifra aquí.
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

export const getPackInfo = (filterSlug) => {
  const units = PACK_UNITS[filterSlug];
  return units ? { units, packsYear: Math.ceil(12 / units) } : null;
};
