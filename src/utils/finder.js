// ============================================================================
// «¿Qué fuente me conviene?»: atributos de cada fuente (sacados de su ficha) y
// reglas para ordenarlas. Sin dependencias pesadas: lo usa la isla React.
//
// Reglas a la vista, sin trucos: la nota editorial es la base; cumplir lo que
// pide la persona suma, y lo imprescindible (enchufe) descarta.
// ============================================================================
export const PREGUNTAS = [
  {
    id: "motivo", texto: "¿Por qué quieres una fuente?",
    opciones: [
      ["grifo", "Bebe del grifo o le atrae el agua que se mueve"],
      ["poco", "Bebe poco, o tiene un problema de riñón o de orina"],
      ["reserva", "Quiero más reserva de agua en casa"],
    ],
  },
  {
    id: "enchufe", texto: "¿Hay enchufe donde irá?",
    opciones: [["si", "Sí"], ["no", "No, o mi gato muerde cables"]],
  },
  {
    id: "gatos", texto: "¿Cuántos gatos beberán?",
    opciones: [["1", "Uno"], ["2", "Dos"], ["3", "Tres o más"]],
  },
  {
    id: "ruido", texto: "¿Te molestaría el ruido ahí?",
    opciones: [["si", "Sí: dormitorio o salón"], ["no", "No: cocina o pasillo"]],
  },
  {
    id: "prioridad", texto: "¿Qué te importa más?",
    opciones: [
      ["lavar", "Que se lave fácil y no se raye"],
      ["barata", "Gastar poco para probar"],
      ["app", "Avisos en el móvil"],
    ],
  },
];

export const INICIAL = { motivo: "grifo", enchufe: "si", gatos: "1", ruido: "si", prioridad: "lavar" };

const num = (s) => {
  const m = String(s ?? "").match(/\d+(?:[.,]\d+)?/);
  return m ? Number(m[0].replace(",", ".")) : null;
};

// Producto del catálogo → lo justo para la isla (se ejecuta al construir la web).
export const toFinder = (p, { nota, nombre, tags: T }) => {
  const has = (t) => p.tags?.includes(t);
  const sinBomba = /gravedad/.test(p.slug);
  return {
    slug: p.slug,
    nombre,
    nota,
    energia: sinBomba ? "nada" : has(T.WIRELESS) ? "bateria" : "cable",
    acero: has(T.STAINLESS_STEEL),
    lavavajillas: has(T.DISHWASHER_SAFE),
    db: sinBomba ? 0 : num(p.specs?.noise),
    litros: num(p.specs?.capacity || p.capacity),
    app: p.brand === "PETKIT",
    gama: num(p.price) <= 21 ? "baja" : num(p.price) <= 60 ? "media" : "alta", // solo ordena; el precio no se enseña
    pegas: p.highlights?.cons ?? [],
  };
};

const lit = (n) => String(n).replace(".", ",");

// Devuelve la nota de encaje, por qué encaja y en qué no.
export const evaluar = (f, r) => {
  const si = [];
  const no = [];
  let puntos = f.nota ?? 0;
  const cumple = (ok, peso, a, b) => {
    if (ok) { puntos += peso; if (a) si.push(a); } else { puntos -= peso; if (b) no.push(b); }
  };

  if (r.enchufe === "no") {
    if (f.energia === "cable") return null;
    si.push(f.energia === "nada" ? "Funciona sin electricidad" : "Lleva batería: no necesita enchufe al lado");
  } else if (f.energia === "bateria") {
    puntos -= 0.4; // con enchufe a mano, la batería se paga y no hace falta
    no.push("Pagas una batería que con enchufe no necesitas");
  }

  if (r.gatos === "3") cumple(f.litros >= 3, 1, `${lit(f.litros)} litros, suficiente para varios`, `${lit(f.litros)} litros se quedan cortos para tres gatos`);
  else if (r.gatos === "2") cumple(f.litros >= 2.5, 0.6, `${lit(f.litros)} litros, con margen para dos`, `${lit(f.litros)} litros, justa para dos gatos`);
  else if (f.litros <= 2.5) { puntos += 0.5; si.push(`${lit(f.litros)} litros: basta para uno y tiras menos agua al cambiarla`); }
  else si.push(`${lit(f.litros)} litros, de sobra para un gato`);

  if (r.ruido === "si") {
    if (f.db === 0) { puntos += 0.8; si.push("No lleva bomba, así que no suena"); }
    else if (f.db == null) no.push("El fabricante no da los decibelios");
    else cumple(f.db <= 26, 0.8, `Declara ${lit(f.db)} dB o menos`, `Declara hasta ${lit(f.db)} dB: se puede oír de noche`);
  }

  if (r.prioridad === "lavar") {
    cumple(f.acero, 1, f.lavavajillas ? "Plato de acero, apto para lavavajillas" : "Plato de acero: cuesta más rayarlo", "Plato de plástico: se raya con el uso");
    if (f.lavavajillas) puntos += 0.2;
  }
  if (r.prioridad === "barata") {
    cumple(f.gama === "baja", 1.2, "De las más económicas que hemos analizado", f.gama === "alta" ? "Es la más cara de las que hemos analizado" : "No es de las más económicas");
    if (f.gama === "alta") puntos -= 2;
  } else if (f.gama === "alta") {
    puntos -= 0.5;
    no.push("Es la más cara de las que hemos analizado");
  }
  if (r.prioridad === "app") cumple(f.app, 2, "Tiene app con avisos de agua y filtro", "No tiene app");

  if (r.motivo === "grifo" && f.energia === "nada") { puntos -= 2; no.push("El agua no se mueve, y es lo que busca tu gato"); }
  return { ...f, puntos, si, no };
};

export const recomendar = (fuentes, r, n = 3) =>
  fuentes.map((f) => evaluar(f, r)).filter(Boolean).sort((a, b) => b.puntos - a.puntos).slice(0, n);
