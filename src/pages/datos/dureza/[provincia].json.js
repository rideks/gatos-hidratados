// Un JSON pequeño por provincia para la herramienta de dureza del agua: así el
// navegador baja solo la provincia elegida (unos KB) y no los 6.338 municipios.
// Datos y condiciones de uso: /datos/dureza/LICENCIA.txt
import datos from "../../../data/dureza.json";

export const getStaticPaths = () =>
  datos.provincias.map((p) => ({ params: { provincia: p.slug }, props: { p } }));

export const GET = ({ props: { p } }) =>
  new Response(
    JSON.stringify({
      provincia: p.nombre,
      fuente: "Origen de los datos: Ministerio de Sanidad, Consumo y Bienestar Social (SINAC)",
      licencia: "/datos/dureza/LICENCIA.txt",
      // [municipio, dureza en °fH, fecha del análisis]
      municipios: p.municipios.map(([nombre, fh, fecha]) => [nombre, fh, fecha]),
    }),
    { headers: { "Content-Type": "application/json; charset=utf-8" } },
  );
