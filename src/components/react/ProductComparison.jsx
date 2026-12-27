import { useState, useMemo } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { trackAffiliateClick } from "../../utils/trackAffiliateClick.js";
import { sinCortes } from "../../utils/product.js";
import ProductDrawing from "./ProductDrawing.jsx";

const short = (v) => String(v ?? "—").split(/[(/]/)[0].trim();
const cifra = (n) => n.toFixed(1).replace(".", ",");

// Tabla de verdad (se lee por columnas). Cuando no cabe, cada fila pasa a ser una
// ficha con sus datos en una línea; los estilos están en global.css (.comparador).
export default function ProductComparison({ products = [] }) {
  // `asc`: con precios, de más barato a más caro; sin precios (SHOW_PRICES =
  // false, no llegan en los datos), de mejor a peor nota.
  const [asc, setAsc] = useState(true);
  const toNum = (v) => Number(String(v).replace(",", "."));
  const hasPrices = products.some((p) => p.price != null && p.price !== "");

  const sorted = useMemo(() => {
    const copy = [...products];
    if (hasPrices) {
      copy.sort((a, b) => (asc ? toNum(a.price) - toNum(b.price) : toNum(b.price) - toNum(a.price)));
    } else {
      const nota = (p) => p.nota ?? -1;
      copy.sort((a, b) => (asc ? nota(b) - nota(a) : nota(a) - nota(b)));
    }
    return copy;
  }, [products, asc, hasPrices]);

  // Los filtros no tienen ruido: si nadie declara un dato, su columna no sale.
  const hay = (k) => products.some((p) => p[k] && p[k] !== "—");
  const cols = [
    ["material", "Material"],
    ["noise", "Ruido"],
    ["capacity", "Capacidad"],
  ].filter(([k]) => hay(k));
  const Flecha = asc ? ArrowDown : ArrowUp;

  return (
    <div className="comparador">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <h2 className="t-apartado">Comparativa rápida</h2>
        <button
          type="button"
          onClick={() => setAsc((v) => !v)}
          className="inline-flex items-center gap-1.5 min-h-11 text-[0.9375rem] font-semibold text-brand-700 hover:underline underline-offset-4"
        >
          <Flecha size={16} aria-hidden="true" />
          {hasPrices
            ? `Precio: ${asc ? "de menos a más" : "de más a menos"}`
            : `Nota: ${asc ? "de mejor a peor" : "de peor a mejor"}`}
        </button>
      </div>

      <table role="table" aria-label="Comparativa rápida">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">Modelo</th>
            <th role="columnheader" scope="col">Nota</th>
            {cols.map(([k, t]) => <th role="columnheader" scope="col" key={k}>{t}</th>)}
            {hasPrices && <th role="columnheader" scope="col">Precio</th>}
            <th role="columnheader" scope="col"><span className="sr-only">Comprar</span></th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {sorted.map((p) => (
            <tr role="row" key={p.slug}>
              <th role="rowheader" scope="row" className="modelo">
                <span className="lamina miniatura" aria-hidden="true">
                  {p.image
                    ? <img src={p.image} alt="" width={56} height={56} loading="lazy" className="w-full h-full object-cover" />
                    : <ProductDrawing slug={p.slug} />}
                </span>
                <a href={`/productos/${p.slug}/`} className="hover:text-brand-700 hover:underline underline-offset-3">{sinCortes(p.name)}</a>
              </th>
              <td role="cell" className="puntos">
                {p.nota != null && <span className="nota">{cifra(p.nota)}<small>/5</small></span>}
              </td>
              {cols.map(([k, t]) => (
                <td role="cell" key={k} className={`dato dato-${k}`}><span className="etiqueta">{t}: </span>{short(p[k])}</td>
              ))}
              {hasPrices && (
                <td role="cell" className="dato u-data"><span className="etiqueta">Precio: </span>{p.price} €</td>
              )}
              <td role="cell" className="compra">
                {p.availability === "OutOfStock" ? (
                  <span className="btn btn-corto bg-blush text-ink-700 pointer-events-none">Agotado</span>
                ) : (
                  <a
                    href={p.affiliateUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    onClick={() => trackAffiliateClick({ location: "comparison", productName: p.name, price: p.price ?? null })}
                    className="btn btn-honey btn-corto"
                  >
                    <span>Ver<span className="sr-only"> {p.name}</span> <span className="en-amazon">en Amazon</span></span>
                  </a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
