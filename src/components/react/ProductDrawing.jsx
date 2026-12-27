// ============================================================================
// Dibujo esquemático PROPIO de un producto, a partir de src/data/drawings.js.
// Sin hooks: Astro lo pinta como HTML estático y las islas lo reutilizan.
//   cotas: muestra las medidas del fabricante (solo en tamaño grande).
//   alt:   "" si al lado ya está el nombre (el dibujo no añade nada al lector).
// ============================================================================
import { getDrawing } from "../../data/drawings.js";
import { PACK_UNITS } from "../../data/filterPacks.js";

const LINEA = "#33423b";
const AGUA = "#9fd0df";
const CUERPOS = {
  acero: { base: "#d5dbd8", luz: "#eef1ef", borde: "#b7c0bc" },
  oscuro: { base: "#59625f", luz: "#6f7976", borde: "#444c49" },
  blanco: { base: "#ffffff", luz: "#ffffff", borde: "#dbe2de" },
};
const t = { stroke: LINEA, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" };

function Cuerpo({ d, c }) {
  const redonda = d.planta === "redonda";
  const frente = redonda
    ? "M34 92 V148 C34 160 64 168 100 168 S166 160 166 148 V92 Z"
    : "M32 98 L40 158 Q41 168 52 168 H148 Q159 168 160 158 L168 98 Z";
  return (
    <>
      <path d={frente} fill={c.base} {...t} />
      {d.ventana === "franja" && (
        <path
          d={redonda ? "M36 118 C52 127 148 127 164 118 V146 C148 155 52 155 36 146 Z" : "M37 118 H163 L159 148 H41 Z"}
          fill={AGUA} opacity=".75"
        />
      )}
      {d.cuerpo === "acero" && (
        <path d={redonda ? "M50 106 V152" : "M50 106 L55 156"} stroke={c.luz} strokeWidth="9" strokeLinecap="round" fill="none" />
      )}
      {redonda ? (
        <>
          <ellipse cx="100" cy="92" rx="66" ry="17" fill={c.borde} {...t} />
          <ellipse cx="100" cy="92" rx="55" ry="11.5" fill={AGUA} />
        </>
      ) : (
        <>
          <path d="M50 77 H150 Q154 77 156 80 L168 95 Q170 100 164 100 H36 Q30 100 32 95 L44 80 Q46 77 50 77 Z" fill={c.borde} {...t} />
          <path d="M55 82 H145 L155 95 H45 Z" fill={AGUA} />
        </>
      )}
    </>
  );
}

function Ventana({ tipo }) {
  if (tipo === "redonda") return <circle cx="100" cy="134" r="16" fill={AGUA} {...t} />;
  if (tipo === "barra") return <rect x="94" y="116" width="12" height="38" rx="6" fill={AGUA} {...t} />;
  if (tipo === "flor")
    return (
      <path d="M100 122 C106 113 118 120 112 129 C121 135 113 147 104 141 C98 150 86 143 91 134 C82 128 90 116 100 122 Z" fill={AGUA} {...t} />
    );
  return null;
}

function Salida({ forma, planta }) {
  const y = planta === "redonda" ? 92 : 90;
  if (forma === "grifo")
    return (
      <>
        <path d={`M90 60 V${y}`} stroke="#6db4c9" strokeWidth="5" strokeLinecap="round" />
        <path d="M122 88 V52 A16 16 0 0 0 90 52 V58" fill="none" stroke={LINEA} strokeWidth="11" strokeLinecap="round" />
        <path d="M122 88 V52 A16 16 0 0 0 90 52 V58" fill="none" stroke="#c9d1cd" strokeWidth="5.5" strokeLinecap="round" />
      </>
    );
  if (forma === "flor")
    return (
      <>
        <path d={`M100 64 C78 58 66 72 62 ${y} M100 64 C90 62 85 74 83 ${y + 3} M100 64 C110 62 115 74 117 ${y + 3} M100 64 C122 58 134 72 138 ${y}`} fill="none" stroke="#6db4c9" strokeWidth="4.5" strokeLinecap="round" />
        <path d={`M94 ${y} V66 H106 V${y}`} fill="#c9d1cd" {...t} />
        <ellipse cx="100" cy="62" rx="15" ry="6" fill="#c9d1cd" {...t} />
      </>
    );
  if (forma === "sensor")
    return (
      <>
        <path d={`M100 74 V${y}`} stroke="#6db4c9" strokeWidth="7" strokeLinecap="round" />
        <rect x="80" y="40" width="40" height="36" rx="7" fill="#4c5653" {...t} />
        <circle cx="100" cy="58" r="5" fill="#ffffff" />
      </>
    );
  return (
    <>
      <ellipse cx="100" cy={y} rx="34" ry="7" fill="none" stroke="#6db4c9" strokeWidth="2.5" />
      <path d={`M88 ${y} C90 ${y - 14} 110 ${y - 14} 112 ${y} Z`} fill="#6db4c9" />
    </>
  );
}

function Energia({ tipo, planta }) {
  if (tipo === "cable")
    return <path d="M160 156 C176 156 168 172 182 172 H192" fill="none" stroke={LINEA} strokeWidth="3.5" strokeLinecap="round" />;
  if (tipo === "bateria")
    return (
      <g transform={planta === "redonda" ? "translate(-12 0)" : undefined}>
        <rect x="136" y="148" width="22" height="12" rx="2.5" fill="#2f7657" stroke="#fff" strokeWidth="2" />
        <rect x="159" y="151.5" width="3" height="5" fill="#2f7657" />
        <path d="M148 150 L143.5 155 H150 L146 159" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    );
  return null;
}

const Gravedad = () => (
  <>
    <path d="M36 168 C36 140 46 128 56 122 H110 C120 132 128 138 146 138 C168 138 178 146 178 154 C178 164 166 168 150 168 Z" fill="#ffffff" {...t} />
    <ellipse cx="142" cy="149" rx="30" ry="7.5" fill={AGUA} {...t} />
    <path d="M52 34 H114 Q119 34 119 40 V108 Q119 122 104 122 H62 Q47 122 47 108 V40 Q47 34 52 34 Z" fill="#d8ecf2" {...t} />
    <path d="M49 74 H117 V108 Q117 120 104 120 H62 Q49 120 49 108 Z" fill={AGUA} />
    <path d="M47 58 H119 M47 90 H119" {...t} strokeWidth="2" />
  </>
);

const Filtro = ({ d, uds }) => (
  <>
    {[0, 1, 2].map((i) =>
      d.planta === "redonda" ? (
        <g key={i} transform={`translate(${i * 24} ${i * 10})`}>
          <circle cx="76" cy="90" r="44" fill="#ffffff" {...t} />
          <circle cx="76" cy="90" r="9" fill="#dbe2de" {...t} />
        </g>
      ) : (
        <g key={i} transform={`translate(${i * 24} ${i * 9})`}>
          <rect x="34" y="42" width="60" height="86" rx="15" fill="#ffffff" {...t} />
          <path d="M48 62 H80 M48 77 H80 M48 92 H80 M48 107 H80" stroke="#b3beb8" strokeWidth="4" strokeLinecap="round" />
        </g>
      ),
    )}
    {d.esponja && <rect x="132" y="126" width="38" height="38" rx="5" fill="#4c5653" {...t} />}
    {/* Unidades del pack más pequeño: es lo que distingue a un recambio de otro. */}
    {uds && (
      <g>
        <circle cx="52" cy="150" r="21" fill="#2f7657" stroke="#fff" strokeWidth="3" />
        <text x="52" y="156.5" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff">×{uds}</text>
      </g>
    )}
  </>
);

const Comedero = () => (
  <>
    <path d="M62 44 H138 Q144 44 145 50 L152 142 H48 L55 50 Q56 44 62 44 Z" fill="#ffffff" {...t} />
    <path d="M58 58 H142 L146 98 H54 Z" fill="#dbe2de" stroke="none" />
    <rect x="84" y="108" width="32" height="16" rx="4" fill="#4c5653" />
    <path d="M44 146 H156 Q154 168 138 168 H62 Q46 168 44 146 Z" fill="#d5dbd8" {...t} />
  </>
);

function Cotas({ m, forma }) {
  // Hasta el borde del plato (≈95) o hasta la pieza más alta.
  const top = m.altoHasta === "borde" ? 97 : forma === "sensor" ? 39 : 33;
  const txt = { fill: LINEA, fontSize: 11, fontWeight: 600, textAnchor: "middle" };
  return (
    <g stroke={LINEA} strokeWidth="1.3" fill="none">
      <path d={`M16 ${top} V168 M12 ${top} H20 M12 168 H20`} />
      <path d="M36 180 H164 M36 176 V184 M164 176 V184" />
      <text {...txt} stroke="none" transform={`translate(9 ${(top + 168) / 2}) rotate(-90)`}>{m.alto} cm</text>
      <text {...txt} stroke="none" x="100" y="195">{m.ancho} cm</text>
    </g>
  );
}

export default function ProductDrawing({ slug, alt = "", cotas = false, className = "w-full h-full" }) {
  const d = getDrawing(slug);
  const c = CUERPOS[d.cuerpo] ?? CUERPOS.blanco;
  const esFuente = !["gravedad", "filtro", "comedero"].includes(d.forma);
  return (
    <svg viewBox="0 0 200 200" className={className} {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}>
      <ellipse cx="102" cy="169" rx="74" ry="6" fill="#17211d" opacity=".08" />
      {esFuente && (
        <>
          {d.energia === "cable" && <Energia tipo="cable" />}
          <Cuerpo d={d} c={c} />
          <Ventana tipo={d.ventana} />
          <Salida forma={d.forma} planta={d.planta} />
          {d.energia === "bateria" && <Energia tipo="bateria" planta={d.planta} />}
        </>
      )}
      {d.forma === "gravedad" && <Gravedad />}
      {d.forma === "filtro" && <Filtro d={d} uds={PACK_UNITS[slug]} />}
      {d.forma === "comedero" && <Comedero />}
      {cotas && d.medidas && <Cotas m={d.medidas} forma={d.forma} />}
    </svg>
  );
}
