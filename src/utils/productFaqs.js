// ============================================================================
// Preguntas frecuentes de producto. Regla única: una pregunta solo sale si la
// respuesta usa un dato PROPIO de esa ficha y no repite lo que ya se lee en la
// ficha técnica o en los pros y contras.
//
// Antes se generaban seis por producto a partir de plantillas (material,
// capacidad, «¿merece la pena?»…): quedaban iguales en todas las fichas y en
// los filtros no tenían sentido. Mejor dos útiles que seis de relleno. Las
// preguntas de verdad de un producto se escriben a mano en `product.faqs`.
// ============================================================================
import { PRODUCT_TAGS } from "./../data/productTags.js";
import { getFountainsForFilter } from "../data/ProductData.js";
import { getPackInfo } from "../data/filterPacks.js";
import { shortName } from "./names.js";

const lista = (xs) =>
  xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`;

// Fuentes con bomba: ruido declarado y uso sin cable, con los datos del modelo.
function fountainFaqs(product, has) {
  const out = [];
  const noise = product.specs?.noise;
  const dB = noise?.match(/[<≤]\s?\d+\s?dB/)?.[0];

  if (dB) {
    out.push({
      question: "¿Cuánto ruido hace?",
      answer: `El fabricante declara ${dB}. Es su cifra, no una medición nuestra, y vale para una bomba limpia y con agua suficiente: si baja el nivel o entra pelo en el rotor, cualquier fuente empieza a zumbar.`,
    });
  }

  if (has(PRODUCT_TAGS.WIRELESS) || has(PRODUCT_TAGS.BATTERY)) {
    const bateria = product.specs?.pump?.match(/~?\d+ días/)?.[0];
    out.push({
      question: "¿Cuánto dura la batería?",
      answer: `${bateria ? `El fabricante anuncia ${bateria.replace("~", "unos ")}` : "Depende del modo"}, contando con que el agua sale a ratos. Con varios gatos el sensor salta más veces y la carga dura menos. No lo hemos medido.`,
    });
    out.push({
      question: "¿Con batería echa agua todo el rato?",
      answer: product.conBateria || "No. Con batería el agua sale a ratos; el flujo continuo solo funciona con la fuente enchufada.",
    });
  }
  return out;
}

// Filtros: con qué fuente encajan y cuánto cunde el pack.
function filterFaqs(product) {
  const out = [];
  const fuentes = getFountainsForFilter(product).map(shortName);
  if (fuentes.length) {
    out.push({
      question: "¿Con qué fuentes encaja?",
      answer: `De las que tenemos analizadas, con ${fuentes.length > 1 ? "estas" : "esta"}: ${lista(fuentes)}. Es un formato propio de la marca, así que no des por hecho que sirva en otra aunque el tamaño se parezca: compara la referencia del modelo antes de comprar.`,
    });
  }
  const pack = getPackInfo(product.slug);
  if (pack) {
    out.push({
      question: "¿Cuánto dura el pack?",
      answer:
        pack.corto === pack.largo
          ? `El pack pequeño trae ${pack.units} filtros. La marca pide cambiarlos cada ${pack.corto} semanas, así que cubre unos ${Math.round((pack.units * pack.corto) / 4.35)} meses: son ${pack.packs} packs al año.`
          : `El pack pequeño trae ${pack.units} filtros. Cambiándolos cada ${pack.largo} semanas cubre unos ${Math.round((pack.units * pack.largo) / 4.35)} meses; cada ${pack.corto} semanas, la mitad. Son entre ${pack.packsMin} y ${pack.packsMax} packs al año. Con varios gatos o agua dura, cuenta con el plazo corto.`,
    });
  }
  return out;
}

export function getProductFaqs(product) {
  if (!product) return [];
  const has = (t) => Array.isArray(product.tags) && product.tags.includes(t);
  const manual = Array.isArray(product.faqs) ? product.faqs : [];
  const auto =
    product.subcategory === "fuentes-agua"
      ? fountainFaqs(product, has)
      : product.subcategory === "filtros-fuente"
        ? filterFaqs(product)
        : [];

  const seen = new Set();
  return [...manual, ...auto]
    .filter((f) => {
      const k = (f?.question || "").trim().toLowerCase();
      if (!f?.question || !f?.answer || seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .slice(0, 6);
}
