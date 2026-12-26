import { useRef, useState } from "react";
import { BANDAS, getBanda, fhTxt } from "../../utils/dureza.js";

const FIN = 50; // la escala visual llega a 50 °fH; lo que pasa de ahí se queda en el borde
const fechaTxt = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("es-ES", { month: "long", year: "numeric", timeZone: "UTC" });

const campo =
  "mt-1.5 block w-full min-h-12 rounded-lg border border-ink-500 bg-white px-3 text-base text-ink " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-55";

// provincias: [{ slug, nombre, mediana }]   cortes: dureza en los percentiles 1-99
export default function HardnessLookup({ provincias, cortes }) {
  const [prov, setProv] = useState("");
  const [lista, setLista] = useState([]);
  const [muni, setMuni] = useState("");
  const [estado, setEstado] = useState("listo"); // listo | cargando | error
  const pedido = useRef(0);

  async function cargar(slug) {
    const n = ++pedido.current;
    setProv(slug);
    setMuni("");
    setLista([]);
    if (!slug) return setEstado("listo");
    setEstado("cargando");
    try {
      const r = await fetch(`/datos/dureza/${slug}.json`);
      if (!r.ok) throw new Error(r.status);
      const { municipios } = await r.json();
      if (n !== pedido.current) return; // ya ha elegido otra provincia
      setLista(municipios);
      setEstado("listo");
      if (municipios.length === 1) setMuni("0");
    } catch {
      if (n === pedido.current) setEstado("error");
    }
  }

  const p = provincias.find((x) => x.slug === prov);
  const m = muni === "" ? null : lista[Number(muni)];
  const banda = m && getBanda(m[1]);
  const masBlandos = m ? cortes.filter((c) => c < m[1]).length : 0;

  return (
    <div className="card p-5 sm:p-7">
      <h2 className="font-display font-semibold text-ink text-2xl">¿Cuánta cal lleva tu agua?</h2>
      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        <label className="block text-sm font-semibold text-ink-700">
          Provincia
          <select name="provincia" value={prov} onChange={(e) => cargar(e.target.value)} className={campo}>
            <option value="">Elige provincia</option>
            {provincias.map((x) => (
              <option key={x.slug} value={x.slug}>{x.nombre}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-ink-700">
          Municipio
          <select
            name="municipio" value={muni} onChange={(e) => setMuni(e.target.value)}
            disabled={!lista.length} className={campo}
          >
            <option value="">{estado === "cargando" ? "Cargando…" : prov ? "Elige municipio" : "Primero, la provincia"}</option>
            {lista.map(([nombre], i) => (
              <option key={nombre} value={i}>{nombre}</option>
            ))}
          </select>
        </label>
      </div>

      <div aria-live="polite">
        {estado === "error" && (
          <p className="mt-4 rounded-lg border border-honey-400 bg-honey-50 p-3 text-sm text-ink">
            No se han podido cargar los municipios. Comprueba la conexión y{" "}
            <button type="button" onClick={() => cargar(prov)} className="font-semibold text-brand-700 underline underline-offset-2">
              vuelve a intentarlo
            </button>.
          </p>
        )}

        {m && (
          <div className="mt-6 border-t border-line pt-6">
            <p className="text-sm text-ink-700">{m[0]}{p && p.nombre !== m[0] ? ` (${p.nombre})` : ""}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
              <span className="font-sans text-5xl font-semibold text-ink leading-none">{fhTxt(m[1])}</span>
              <span className="text-lg text-ink-700">°fH</span>
              <span className="font-display text-2xl font-semibold text-brand-700">Agua {banda.nombre.toLowerCase()}</span>
            </p>

            <div className="relative mt-7" aria-hidden="true">
              <span
                className="absolute -top-3 -translate-x-1/2 text-ink leading-none"
                style={{ left: `${Math.min(99, Math.max(1, (100 * m[1]) / FIN))}%` }}
              >▼</span>
              <div className="flex gap-0.5">
                {BANDAS.map((b, i) => (
                  <span
                    key={b.id}
                    className={
                      "h-3 " + ["bg-brand-200", "bg-brand-300", "bg-brand-500", "bg-brand-800"][i] +
                      (i === 0 ? " rounded-l" : i === 3 ? " rounded-r" : "")
                    }
                    style={{ width: `${(100 * (Math.min(FIN, b.hasta) - b.desde)) / FIN}%` }}
                  />
                ))}
              </div>
              <div className="relative h-5 mt-1 text-xs text-ink-500 u-data">
                <span className="absolute left-0">0</span>
                {[7, 15, 30].map((c) => (
                  <span key={c} className="absolute -translate-x-1/2" style={{ left: `${(100 * c) / FIN}%` }}>{c}</span>
                ))}
                <span className="absolute right-0">{FIN} o más</span>
              </div>
            </div>

            <dl className="grid sm:grid-cols-2 gap-4 mt-5">
              <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
                <dt className="text-sm text-ink-700">Quitar la cal a la bomba</dt>
                <dd className="font-display font-semibold text-ink text-xl mt-1">{banda.cada}</dd>
              </div>
              <div className="rounded-xl border border-line bg-paper/60 p-4">
                <dt className="text-sm text-ink-700">Comparada con España</dt>
                <dd className="font-display font-semibold text-ink text-xl mt-1">
                  {masBlandos >= 50 ? `Más dura que el ${masBlandos} %` : `Más blanda que el ${Math.min(99, 100 - masBlandos)} %`}
                </dd>
                <dd className="text-xs text-ink-500 mt-1">
                  de los municipios con dato{p?.mediana != null && lista.length > 1 ? `. Mediana de ${p.nombre}: ${fhTxt(p.mediana)} °fH` : ""}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-ink-700">{banda.texto}</p>
            <p className="mt-3 text-xs text-ink-500 leading-relaxed">
              Análisis de {fechaTxt(m[2])}. Un municipio puede tener varias redes con aguas distintas, así que en tu calle puede cambiar.
              La frecuencia es orientativa y es criterio nuestro. Origen de los datos: Ministerio de Sanidad, Consumo y Bienestar Social.
            </p>
          </div>
        )}
      </div>

      {!m && estado !== "error" && (
        <p className="mt-4 text-sm text-ink-500">
          ¿Tu municipio no sale? Hay dato de unos 6.300 de los 8.100 que tiene España. Mira la mediana de tu provincia en la tabla de más abajo.
        </p>
      )}
    </div>
  );
}
