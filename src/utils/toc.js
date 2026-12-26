// ============================================================================
// Índice de una guía a partir de su HTML ya generado: pone un `id` a cada <h2>
// que no lo tenga y devuelve la lista para pintar «En esta guía». Se hace al
// construir la web, así que no añade JavaScript a la página.
// ============================================================================
const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
const texto = (html) =>
  html.replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/gi, (e) => ENT[e] ?? e).replace(/\s+/g, " ").trim();

const slug = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");

export function conIndice(html = "") {
  const items = [];
  const usados = new Set();
  // Lo que hay dentro de una isla (React) no se toca: tiene que llegar al
  // navegador igual que lo generó el componente.
  const trozos = html.split(/(<astro-island\b[\s\S]*?<\/astro-island>)/i);
  const poner = (trozo) => trozo.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (todo, attrs, dentro) => {
    const titulo = texto(dentro);
    if (!titulo || /\bdata-sin-indice\b/.test(attrs)) return todo;
    const propio = attrs.match(/\bid="([^"]+)"/)?.[1];
    let id = propio ?? (slug(titulo) || "apartado");
    for (let i = 2; !propio && usados.has(id); i++) id = `${slug(titulo)}-${i}`;
    usados.add(id);
    items.push({ id, titulo });
    return propio ? todo : `<h2 id="${id}"${attrs}>${dentro}</h2>`;
  });
  const salida = trozos.map((t) => (/^<astro-island\b/i.test(t) ? t : poner(t))).join("");
  return { html: salida, items };
}
