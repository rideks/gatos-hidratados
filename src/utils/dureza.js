// ============================================================================
// Dureza del agua: escala y utilidades. Sin dependencias (lo usa también la
// isla React). Los cortes 7, 15 y 30 °fH son los de la clasificación que trae
// el propio conjunto de datos.
//
// ⚠ «cada» (cada cuánto quitar la cal) es criterio NUESTRO, no de un estudio.
// ============================================================================
export const BANDAS = [
  {
    id: "blanda", nombre: "Blanda", desde: 0, hasta: 7, rango: "Menos de 7 °fH",
    cada: "Solo si ves costra blanca",
    corto: "Si ves costra",
    texto: "Casi no deja cal. Con abrir y lavar la bomba en la limpieza a fondo, de sobra.",
  },
  {
    id: "poco-dura", nombre: "Poco dura", desde: 7, hasta: 15, rango: "De 7 a 15 °fH",
    cada: "Cada dos o tres meses",
    corto: "Cada 2-3 meses",
    texto: "Deja algo de cal con el tiempo. Un remojo de la bomba en vinagre cada dos o tres meses la mantiene a raya.",
  },
  {
    id: "dura", nombre: "Dura", desde: 15, hasta: 30, rango: "De 15 a 30 °fH",
    cada: "Una vez al mes",
    corto: "Cada mes",
    texto: "Verás cerco blanco en el plato y, si no la limpias, la bomba irá perdiendo fuerza. Ponle un remojo en vinagre al mes.",
  },
  {
    id: "muy-dura", nombre: "Muy dura", desde: 30, hasta: Infinity, rango: "30 °fH o más",
    cada: "Cada dos semanas",
    corto: "Cada 2 semanas",
    texto: "La cal es lo que antes puede parar la bomba. Haz el remojo en vinagre en cada limpieza a fondo, cada dos semanas.",
  },
];

export const getBanda = (fh) => BANDAS.find((b) => fh >= b.desde && fh < b.hasta) ?? BANDAS[0];

export const mediana = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

// 23.7 → «23,7»; 42 → «42»
export const fhTxt = (n) => String(Math.round(n * 10) / 10).replace(".", ",");
