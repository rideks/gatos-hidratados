// ============================================================================
// Estudio propio: opiniones de compradores publicadas en zooplus.es sobre diez
// fuentes eléctricas. Lo usan /opiniones-fuentes-agua-gatos/, la portada y las
// guías, para que la misma cifra salga siempre igual en toda la web.
//
// ⚠ Son recuentos (cuántas opiniones mencionan cada tema), nunca textos ni
//   nombres de quien escribe. Y NUNCA metas aquí reseñas de Amazon: su programa
//   de Afiliados no permite reutilizarlas.
// Una opinión puede contar en varios temas. Recogidas el 26/12/2026.
// ============================================================================
export const ESTUDIO = {
  path: "/opiniones-fuentes-agua-gatos/",
  total: 613, // 619 menos 6 repetidas por la misma persona
  repetidas: 6,
  modelos: 10,
  desde: "octubre de 2013",
  hasta: "noviembre de 2026",
  recogidas: "26 de diciembre de 2026",
  bajas: 173, // opiniones de una o dos estrellas
  bajasConAveria: 78,
};

// De qué se quejan
export const QUEJAS = [
  { id: "averia", label: "La bomba o el enchufe falló", n: 128 },
  { id: "recambios", label: "No encuentra filtros o bomba de recambio", n: 61 },
  { id: "ruido", label: "Hace más ruido del que esperaba", n: 61 },
  { id: "limpieza", label: "Cuesta limpiarla, o aparece moho o baba", n: 42 },
  { id: "desmonta", label: "El gato la desmonta, juega o tira el agua", n: 35 },
  { id: "rechazo", label: "Algún gato de la casa no la usó nunca", n: 29 },
  { id: "filtro", label: "El filtro suelta carbón o no sirve", n: 15 },
  { id: "fuga", label: "Pierde agua o salpica el suelo", n: 7 },
];

// Qué valoran (recuento aproximado: ver «Cómo lo hemos hecho»)
export const ELOGIOS = [
  { id: "silenciosa", label: "Es silenciosa o casi", n: 165 },
  { id: "facil", label: "Es fácil de limpiar", n: 98 },
  { id: "bebe", label: "Le parece que su gato bebe más", n: 77 },
];

// De las que fallaron, cuándo: solo las 86 opiniones que dan un plazo.
export const PLAZOS = [
  { label: "En los primeros 6 meses", n: 45 },
  { label: "Entre 7 meses y 1 año", n: 26 },
  { label: "Después del año, hasta los 3", n: 11 },
  { label: "Pasados los 3 años", n: 4 },
];
export const CON_PLAZO = PLAZOS.reduce((s, p) => s + p.n, 0);
export const PRIMER_ANO = PLAZOS[0].n + PLAZOS[1].n;

export const LARGA_VIDA = { total: 42, limpian: 22 }; // dos años o más con la misma fuente
export const REVIVIDAS = 11; // bomba parada o floja que volvió a ir al limpiarla
export const NIVEL_BAJO = 48; // ruido o chorro flojo cuando baja el agua
export const CORTE_LUZ = 14; // comentan qué pasa si se va la luz
export const ADAPTACION = 35; // el gato tardó horas o días en usarla

// Por modelo: solo los que tienen 30 opiniones o más.
const Z = "https://www.zooplus.es/feedback/shop/tienda_gatos/bebederos_comedores_gatos/fuentes/";
export const POR_MODELO = [
  { modelo: "Catit Design Fresh & Clear", material: "plástico", n: 158, averia: 27, ruido: 15, recambios: 2, url: `${Z}catit/274702` },
  { modelo: "Cat Mate 2 litros", material: "plástico", n: 155, averia: 52, ruido: 9, recambios: 17, url: `${Z}pet_mate/139116` },
  { modelo: "Catit Flower Fountain", material: "plástico", n: 94, averia: 8, ruido: 25, recambios: 9, url: `${Z}catit/623838` },
  { modelo: "Trixie Vital Flow", material: "cerámica", n: 85, averia: 11, ruido: 8, recambios: 19, url: `${Z}trixie/626572` },
  { modelo: "Drinkwell Seaside", material: "acero", n: 39, averia: 8, ruido: 0, recambios: 5, url: `${Z}drinkwell/1005719` },
  { modelo: "Catit Pixi de acero", material: "plato de acero", n: 30, averia: 12, ruido: 2, recambios: 2, url: `${Z}catit/1205993` },
];
export const OTROS_MODELOS = [
  { modelo: "Catit Pixi blanca", n: 16, url: `${Z}catit/1103701` },
  { modelo: "Catit Flower de acero", n: 15, url: `${Z}catit/1016459` },
  { modelo: "Tiaki de acero", n: 14, url: `${Z}otras_marcas/2422761` },
  { modelo: "Tiaki Starfish", n: 7, url: `${Z}tiaki/1965899` },
];

// 128 de 613 → 21 (entero, para el texto)
export const pct = (n, total = ESTUDIO.total) => Math.round((100 * n) / total);
