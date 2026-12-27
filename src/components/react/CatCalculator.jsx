import { useState } from "react";

const CLAMP = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const kilos = (n) => String(n).replace(".", ",");

// Calorías al día de un gato adulto en su peso ideal: tabla de la WSAVA (julio de
// 2020), que llega hasta 7 kg. Por eso el peso va de 2 a 7.
const KCAL = {
  2: [160, 170], 2.5: [180, 190], 3: [200, 210], 3.5: [215, 230], 4: [225, 250],
  4.5: [240, 270], 5: [250, 290], 5.5: [260, 310], 6: [265, 330], 6.5: [275, 350], 7: [280, 370],
};

export default function CatCalculator({ linkTomas = true }) {
  const [peso, setPeso] = useState(4);
  const [dieta, setDieta] = useState("seco");
  // Calorías por 100 g de la etiqueta. Los valores iniciales son solo un ejemplo.
  const [kcalSeco, setKcalSeco] = useState("380");
  const [kcalHumeda, setKcalHumeda] = useState("90");

  const p = CLAMP(Number(peso) || 0, 2, 7);
  const aguaLow = Math.round(p * 50);
  const aguaHigh = Math.round(p * 60);
  const [kcalLow, kcalHigh] = KCAL[p];
  const parte = dieta === "mixta" ? 0.5 : 1; // en la mixta, mitad de calorías de cada comida
  const gramos = (kcal100) => {
    const k = Number(kcal100);
    if (!(k >= 30 && k <= 700)) return null;
    return [kcalLow, kcalHigh].map((x) => Math.round(((x * parte) / k) * 100));
  };
  const comidas = [
    dieta !== "humeda" && {
      id: "seco", nombre: "Pienso seco", g: gramos(kcalSeco), valor: kcalSeco, cambiar: setKcalSeco,
    },
    dieta !== "seco" && {
      id: "humeda", nombre: "Comida húmeda", g: gramos(kcalHumeda), valor: kcalHumeda, cambiar: setKcalHumeda,
    },
  ].filter(Boolean);

  // Mismas cifras que la tabla de /cuanta-agua-debe-beber-un-gato/.
  const cuencoLow = Math.round(p * 23);
  const cuencoHigh = Math.round(p * 27);
  const aviso = Math.round((p * 45) / 5) * 5;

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
        Peso de tu gato: <span className="u-data text-brand-700">{kilos(p)} kg</span>
      </label>
      <input
        id="peso"
        type="range"
        min="2"
        max="7"
        step="0.5"
        aria-valuetext={`${kilos(p)} kilos`}
        aria-describedby="peso-ayuda"
        value={p}
        onChange={(e) => setPeso(e.target.value)}
        className="w-full h-6 accent-brand-700"
      />
      <div className="flex justify-between text-sm text-ink-500 u-data">
        <span>2 kg</span>
        <span>7 kg</span>
      </div>
      <p id="peso-ayuda" className="text-sm text-ink-500 mt-1">
        Si le sobran kilos, pon el peso que debería tener.
      </p>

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

      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4 mt-5">
        {comidas.map((c) => (
          <div key={c.id}>
            <label htmlFor={`kcal-${c.id}`} className="block font-semibold text-ink mb-1">
              {c.nombre}: kcal por 100 g
            </label>
            <input
              id={`kcal-${c.id}`}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={3}
              value={c.valor}
              onChange={(e) => c.cambiar(e.target.value.replace(/\D/g, ""))}
              aria-describedby="kcal-ayuda"
              className="w-full min-h-11 rounded-lg border border-ink-400 bg-surface px-3 u-data text-ink"
            />
          </div>
        ))}
      </div>
      <p id="kcal-ayuda" className="text-sm text-ink-500 mt-2">
        Cámbialo por el dato de tu comida: suele venir en el envase o en la web de la marca. El
        número que ves es un ejemplo.
      </p>

      <dl className="grid sm:grid-cols-3 gap-x-6 gap-y-5 mt-7 border-t border-line pt-6">
        <div>
          <dt className="text-ink-700">Agua al día</dt>
          <dd className="u-data text-3xl font-semibold text-brand-700 mt-1 leading-none">
            {aguaLow}–{aguaHigh} <span className="text-base font-medium text-ink-500">ml</span>
          </dd>
          <dd className="text-sm text-ink-500 mt-2 leading-snug">Líquido total, incluyendo el que aporta la comida.</dd>
        </div>
        <div>
          <dt className="text-ink-700">Energía al día</dt>
          <dd className="u-data text-3xl font-semibold text-ink mt-1 leading-none">
            {kcalLow}–{kcalHigh} <span className="text-base font-medium text-ink-500">kcal</span>
          </dd>
          <dd className="text-sm text-ink-500 mt-2 leading-snug">Empieza por abajo si está castrado y no sale de casa.</dd>
        </div>
        <div>
          <dt className="text-ink-700">Comida al día</dt>
          {comidas.map((c) => (
            <dd key={c.id} className={comidas.length > 1 ? "mt-1 mb-3" : "mt-1"}>
              {c.g ? (
                <span
                  className={
                    "u-data font-semibold text-ink leading-none " +
                    (comidas.length > 1 ? "text-2xl" : "text-3xl")
                  }
                >
                  {c.g[0]}–{c.g[1]} <span className="text-base font-medium text-ink-500">g</span>
                </span>
              ) : (
                <span className="text-ink-700">Escribe las kcal por 100 g</span>
              )}
              {comidas.length > 1 && (
                <span className="block text-sm text-ink-500 mt-0.5">{c.nombre.toLowerCase()}</span>
              )}
            </dd>
          ))}
          <dd className="text-sm text-ink-500 mt-2 leading-snug">
            {comidas.length > 1 ? "Mitad de las calorías de cada una. " : "Ración de todo el día. "}
            {linkTomas ? (
              <a href="/cuantas-veces-come-un-gato/" className="text-brand-700 underline underline-offset-3">
                Cómo repartirla
              </a>
            ) : (
              "Repártela en varias tomas."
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
        Cifras orientativas para un gato adulto sano en su peso. No valen para gatitos, gatas preñadas o
        lactantes ni gatos enfermos. Para saber si aciertas, pésalo cada pocas semanas y ajusta.
      </p>
    </div>
  );
}