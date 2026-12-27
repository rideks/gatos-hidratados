import { useState, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  getVariants,
  getVariantImages,
  getImages,
  getBuyInfo,
  formatEUR,
} from "../../utils/product.js";
import { trackAffiliateClick } from "../../utils/trackAffiliateClick.js";
import ProductDrawing from "./ProductDrawing.jsx";

/**
 * Isla de compra: galería + selector de variante + precio/descuento + CTA.
 *
 * Fuente de verdad ÚNICA (useState), sin store: al elegir variante cambian a la
 * vez la foto principal, las miniaturas, el precio, el descuento y el enlace de
 * afiliado. Astro renderiza el HTML inicial en servidor (SEO ok) y luego hidrata.
 *
 * La cabecera SEO (<h1>, nota, datos clave) la escribe Astro y llega en `children`:
 * es HTML fijo; aquí solo vive lo que cambia con la variante.
 *
 * Degrada bien: sin variantes oculta el selector; sin fotos propias muestra un dibujo;
 * sin amazonUrl deja el botón inactivo.
 */
export default function ProductMedia({ product, children }) {
  const variants = getVariants(product);
  const [variant, setVariant] = useState(variants[0] ?? null);
  const [active, setActive] = useState(0);

  const images = useMemo(
    () => (variant ? getVariantImages(variant, product) : getImages(product)),
    [variant, product],
  );
  const buy = useMemo(() => getBuyInfo(product, variant), [product, variant]);

  const pickVariant = (v) => {
    setVariant(v);
    setActive(0); // al cambiar de color, vuelve a la primera foto
  };

  const main = images[active] ?? images[0] ?? null;
  const saving =
    buy.discount ? formatEUR(buy.discount.original - buy.discount.price) : null;

  return (
    <div className="mt-6 grid gap-x-12 gap-y-6 lg:gap-x-16 md:grid-cols-2 items-center">
      {/* ── Galería ───────────────────────────────────────────────── */}
      <div className="space-y-3">
        <div className="lamina relative !rounded-xl aspect-[4/3] md:aspect-square lg:aspect-[5/4]">
          {buy.discount && (
            <span className="absolute top-2 left-2 z-10 inline-flex items-center rounded-md bg-ink text-white text-xs font-bold px-2 py-1 leading-none">
              −{buy.discount.pct} %
            </span>
          )}

          {main ? (
            <img
              key={main}
              src={main}
              alt={product.name}
              className="w-full h-full object-cover motion-safe:transition-opacity motion-safe:duration-300"
            />
          ) : (
            <div className="w-full h-full p-4 sm:p-6">
              <ProductDrawing slug={product.slug} cotas alt={`Dibujo esquemático de ${product.name}`} />
            </div>
          )}
        </div>

        {!main && (
          <p className="text-sm text-ink-500 leading-relaxed">
            Dibujo nuestro, orientativo: aún no tenemos fotos propias.
            {buy.amazonUrl && (
              <>
                {" "}
                <a
                  href={buy.amazonUrl}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  onClick={() => trackAffiliateClick({ location: "fotos", productName: product.name, price: buy.price })}
                  className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-3"
                >
                  Ver las fotos en Amazon
                </a>
              </>
            )}
          </p>
        )}

        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.slice(0, 4).map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Ver imagen ${i + 1}`}
                aria-pressed={active === i}
                className={`rounded-lg border overflow-hidden aspect-square bg-white motion-safe:transition ${active === i
                  ? "border-brand-600 ring-2 ring-brand-600/30"
                  : "border-line hover:border-brand-400"
                  }`}
              >
                {/* alt descriptivo: las fotos 2-4 solo aparecen aquí y así Google Imágenes sabe qué muestran */}
                <img src={src} alt={`${product.name}, imagen ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Título y datos (Astro) + variante + precio + CTA ──────── */}
      <div>
        {children}
        {variants.length > 0 && (
          <div className="mt-5">
            <p className="text-sm text-ink-500 mb-1.5">
              {variant?.color ? `Color: ${variant.color}` : "Elige una opción"}
            </p>
            <div className="flex flex-wrap gap-2">
              {variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => pickVariant(v)}
                  aria-pressed={variant?.id === v.id}
                  className={`rounded-lg border min-h-11 px-4 py-1.5 text-sm font-semibold motion-safe:transition ${variant?.id === v.id
                    ? "border-brand-700 bg-brand-700 text-white"
                    : "border-ink-400 text-ink hover:border-brand-600"
                    }`}
                >
                  {v.label ?? v.color ?? v.id}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Precio + descuento (solo con SHOW_PRICES: formatEUR devuelve null si no) */}
        {formatEUR(buy.price) && (
          <div className="mt-5 flex items-baseline flex-wrap gap-x-2 gap-y-1">
            <span className="text-3xl font-semibold text-ink">
              {formatEUR(buy.price)}
            </span>
            {buy.discount && (
              <>
                <span className="text-lg text-ink-500 line-through">
                  {formatEUR(buy.discount.original)}
                </span>
                <span className="inline-flex items-center rounded-md bg-brand-50 text-brand-700 text-sm font-semibold px-2 py-0.5">
                  Ahorras {saving}
                </span>
              </>
            )}
          </div>
        )}

        {/* CTA afiliado */}
        {/* CTA afiliado / Agotado */}
        {product.availability === "OutOfStock" ? (
          <div className="mt-4">
            <div className="btn w-full bg-blush text-ink-700 pointer-events-none">
              Agotado en Amazon
            </div>
            <p className="mt-2 text-sm text-ink-500">
              Ahora mismo sin stock. Mira las alternativas que recomendamos más abajo.
            </p>
          </div>
        ) : (
          <>
            <a
              href={buy.amazonUrl || "#"}
              target="_blank"
              rel="sponsored nofollow noopener"
              aria-disabled={!buy.amazonUrl}
              onClick={(e) => {
                if (!buy.amazonUrl) {
                  e.preventDefault();
                  return;
                }
                trackAffiliateClick({ location: "buybox", productName: product.name, price: buy.price });
              }}
              className={`btn mt-6 w-full sm:w-auto sm:min-w-64 ${buy.amazonUrl ? "btn-honey" : "bg-blush text-ink-700 pointer-events-none"}`}
            >
              Ver precio en Amazon <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="mt-2 text-sm text-ink-500">
              {formatEUR(buy.price)
                ? "Precio orientativo. El definitivo se ve en Amazon."
                : "Precio y disponibilidad actualizados en Amazon."}
            </p>
          </>
        )}

      </div>
    </div>
  );
}