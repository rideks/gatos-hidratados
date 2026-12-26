import { useState } from "react";
import { Check, Minus, ArrowRight } from "lucide-react";
import ProductDrawing from "./ProductDrawing.jsx";
import { INICIAL, PREGUNTAS, recomendar } from "../../utils/finder.js";

const nota = (n) => Number(n).toFixed(1).replace(".", ",");

function Pregunta({ p, i, valor, onChange }) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-semibold text-ink">
        <span className="u-data text-brand-600 mr-2" aria-hidden="true">{i + 1}</span>
        {p.texto}
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {p.opciones.map(([id, txt]) => (
          <label
            key={id}
            className={
              "inline-flex items-center min-h-11 rounded-lg border px-3.5 py-2 text-sm leading-snug cursor-pointer transition-colors " +
              "has-[:checked]:border-brand-700 has-[:checked]:bg-brand-700 has-[:checked]:text-white has-[:checked]:font-semibold " +
              "has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-600 " +
              "border-ink-400 bg-white text-ink hover:border-brand-600"
            }
          >
            <input
              type="radio" name={p.id} value={id} checked={valor === id}
              onChange={() => onChange(p.id, id)} className="sr-only"
            />
            {txt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Resultado({ f, primero, gatos }) {
  // Con un solo gato, que «se quede justa para varios» no le importa a nadie. Y si
  // ya se avisa del precio en la lista, no se repite.
  const yaCara = f.no.some((t) => /cara/.test(t));
  const pega = f.pegas.find(
    (t) => (gatos !== "1" || !/varios gatos|más de un gato|dos gatos/.test(t)) && !(yaCara && /^Precio/.test(t)),
  );
  return (
    <li className={"rounded-xl border p-4 " + (primero ? "border-brand-600 bg-surface shadow-[0_18px_40px_-28px_rgba(22,21,20,.6)]" : "border-line bg-surface")}>
      <div className="flex gap-4 items-start">
        <span className="shrink-0 w-20 h-20 rounded-lg bg-paper-200 p-1 flex items-center justify-center">
          <ProductDrawing slug={f.slug} alt="" />
        </span>
        <div className="min-w-0 flex-1">
          {primero && <p className="text-xs font-semibold text-brand-700 mb-1">La que mejor encaja</p>}
          <p className="font-display font-semibold text-ink text-lg leading-snug">
            <a href={`/productos/${f.slug}/`} className="hover:text-brand-700">{f.nombre}</a>
          </p>
          <p className="text-sm text-ink-500 mt-0.5">
            Nuestra nota: <span className="u-data font-semibold text-ink">{nota(f.nota)}</span>/5
          </p>
        </div>
      </div>
      <ul className="mt-3 space-y-1.5 text-sm text-ink-700" role="list">
        {f.si.map((t) => (
          <li key={t} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0 text-brand-600" aria-label="Encaja:" />{t}</li>
        ))}
        {f.no.map((t) => (
          <li key={t} className="flex gap-2"><Minus className="w-4 h-4 mt-0.5 shrink-0 text-honey-700" aria-label="No encaja:" />{t}</li>
        ))}
      </ul>
      {primero && pega && (
        <p className="mt-3 text-sm text-ink-700"><strong className="text-ink">Su punto débil:</strong> {pega}</p>
      )}
      <a href={`/productos/${f.slug}/`} className="mt-3 inline-flex items-center gap-1 min-h-6 text-sm font-semibold text-brand-700 hover:text-brand-800">
        Ver análisis<span className="sr-only"> de {f.nombre}</span> <ArrowRight className="w-4 h-4" />
      </a>
    </li>
  );
}

export default function FountainFinder({ fuentes }) {
  const [r, setR] = useState(INICIAL);
  const lista = recomendar(fuentes, r);
  const cambiar = (id, v) => setR((x) => ({ ...x, [id]: v }));

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-8 lg:gap-12 items-start">
      <form className="space-y-6" aria-label="Preguntas para elegir fuente" onSubmit={(e) => e.preventDefault()}>
        {PREGUNTAS.map((p, i) => (
          <Pregunta key={p.id} p={p} i={i} valor={r[p.id]} onChange={cambiar} />
        ))}
      </form>

      <section aria-label="Fuentes que encajan contigo" className="lg:sticky lg:top-24">
        <p className="sr-only" role="status">
          {`La que mejor encaja ahora: ${lista[0]?.nombre}.`}
        </p>
        {r.motivo === "poco" && (
          <div className="mb-4 rounded-xl border border-honey-400 bg-honey-50 p-4 text-sm text-ink">
            <p className="font-semibold">Antes de gastar en una fuente</p>
            <p className="mt-1">
              Para que tome más líquido, lo que mejor funciona es la{" "}
              <a href="/cuanta-agua-debe-beber-un-gato/" className="font-semibold text-brand-700 underline underline-offset-2">comida húmeda</a>.
              De media, los gatos no beben más con fuente. Y si ha cambiado de golpe lo que bebe u orina, llama al veterinario.
            </p>
          </div>
        )}
        <ol className="space-y-3" role="list">
          {lista.map((f, i) => <Resultado key={f.slug} f={f} primero={i === 0} gatos={r.gatos} />)}
        </ol>
        <p className="mt-3 text-xs text-ink-500 leading-relaxed">
          Partimos de nuestra nota y sumamos o restamos según lo que respondes. Los decibelios son los que declara cada
          marca: no los hemos medido.
        </p>
      </section>
    </div>
  );
}
