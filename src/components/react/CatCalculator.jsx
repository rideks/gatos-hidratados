import { useState } from "react";

const CLAMP = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

export default function CatCalculator({ linkTomas = true }) {
  const [peso, setPeso] = useState(4);
  const [dieta, setDieta] = useState("seco");

  const p = CLAMP(Number(peso) || 0, 0.5, 12);
  const aguaLow = Math.round(p * 50);
  const aguaHigh = Math.round(p * 60);
  const comidaLow = Math.round(p * 12);
  const comidaHigh = Math.round(p * 14);

  // Mismas cifras que la tabla de /cuanta-agua-debe-beber-un-gato/.
  const cuencoLow = Math.round(p * 23);
  const cuencoHigh = Math.round(p * 27);
  const aviso = Math.round(p * 45);

  const notaDieta = {
    seco: `Con pienso seco, casi todo el líquido sale del cuenco. En los estudios con gatos sanos, uno de este peso bebía de media unos ${cuencoLow}-${cuencoHigh} ml al día, menos que la referencia: es habitual. Para subirlo, lo que mejor funciona es añadir comida húmeda.`,
    mixta: `Con dieta mixta, parte del agua llega con la comida (un sobre de 85 g aporta unos 68 ml). Del cuenco beberá menos de los ${cuencoLow}-${cuencoHigh} ml que toma de media un gato de este peso que solo come pienso.`,
    humeda: "Con comida húmeda, cubre gran parte del agua con la propia dieta (la lata es ~80 % agua), así que beberá poco del cuenco. Es normal.",
  }[dieta];

  const dietas = [
    { id: "seco", label: "Solo seco" },
    { id: "mixta", label: "Mixta" },
    { id: "humeda", label: "Solo húmeda" },
  ];

  return (
    <div className="card p-5 sm:p-6">
      <h2 className="t-apartado mb-5">
        ¿Cuánta agua y comida necesita tu gato?
      </h2>

      <label htmlFor="peso" className="block font-semibold text-ink mb-1">
        Peso de tu gato: <span className="u-data text-brand-700">{p} kg</span>
      </label>
      <input
        id="peso"
        type="range"
        min="0.5"
        max="12"
        step="0.5"
        value={p}
        onChange={(e) => setPeso(e.target.value)}
        className="w-full h-6 accent-brand-700"
      />
      <div className="flex justify-between text-sm text-ink-500 u-data">
        <span>0,5 kg</span>
        <span>12 kg</span>
      </div>

      <p className="font-semibold text-ink mt-5 mb-2">Tipo de comida</p>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Tipo de comida">
        {dietas.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDieta(d.id)}
            aria-pressed={dieta === d.id}
            className={
              "rounded-lg border min-h-11 px-2 sm:px-3 py-1.5 text-sm font-semibold transition-colors " +
              (dieta === d.id
                ? "border-brand-700 bg-brand-700 text-white"
                : "border-ink-400 bg-surface text-ink hover:border-brand-600")
            }
          >
            {d.label}
          </button>
        ))}
      </div>

      <dl className="grid sm:grid-cols-3 gap-x-6 gap-y-5 mt-7 border-t border-line pt-6">
        <div>
          <dt className="text-ink-700">Agua al día</dt>
          <dd className="u-data text-3xl font-semibold text-brand-700 mt-1 leading-none">
            {aguaLow}–{aguaHigh} <span className="text-base font-medium text-ink-500">ml</span>
          </dd>
          <dd className="text-sm text-ink-500 mt-2 leading-snug">Líquido total, incluyendo el que aporta la comida.</dd>
        </div>
        <div>
          <dt className="text-ink-700">Pienso seco al día</dt>
          <dd className="u-data text-3xl font-semibold text-ink mt-1 leading-none">
            {comidaLow}–{comidaHigh} <span className="text-base font-medium text-ink-500">g</span>
          </dd>
          <dd className="text-sm text-ink-500 mt-2 leading-snug">Orientativo. Manda la tabla del saco para su peso.</dd>
        </div>
        <div>
          <dt className="text-ink-700">Tomas al día</dt>
          <dd className="u-data text-3xl font-semibold text-ink mt-1 leading-none">2–4</dd>
          <dd className="text-sm text-ink-500 mt-2 leading-snug">
            Reparte la ración en varias tomas.
            {linkTomas && (
              <>
                {" "}
                <a href="/cuantas-veces-come-un-gato/" className="text-brand-700 underline underline-offset-3">
                  Cómo repartirlas
                </a>
                .
              </>
            )}
          </dd>
        </div>
      </dl>

      <p className="text-ink-700 leading-relaxed mt-6" aria-live="polite">{notaDieta}</p>
      <p className="aviso aviso-ojo mt-4">
        <strong>Cuándo consultar:</strong> si bebe del cuenco más de unos{" "}
        <span className="u-data">{aviso} ml</span> al día durante varios días, o
        claramente más que antes, coméntalo con tu veterinario.
      </p>

      <p className="text-sm text-ink-500 mt-4">
        Cifras orientativas para un gato adulto sano. La edad, la actividad, la
        castración o cualquier enfermedad las cambian: úsalas como guía, no como
        norma, y consúltalo con tu veterinario.
      </p>
    </div>
  );
}