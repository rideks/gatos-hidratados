// ============================================================================
// Reseñas de OTRAS personas que tienen el producto. Lo pinta LoQueCuentan.astro
// en la ficha, separado de nuestra opinión.
//
// Para añadir una: tiene que contar un uso real, con modelo y tiempo; se resume
// con nuestras palabras, se enlaza y se dice si quien la firma gana algo con
// ella. Nunca reseñas de Amazon: su programa de Afiliados no permite reutilizarlas.
// ============================================================================
const LO_QUE_CUENTAN = {
  "feelneedy-sin-cable-4l": {
    titulo: "Lo que cuentan dos personas que la tienen",
    leido: "2026-12-29",
    fuentes: [
      {
        t: "Cat Mum Journal",
        url: "https://www.catmumjournal.co.uk/post/stainless-steel-cat-water-fountain-reviews-tried-and-tested",
        nota: "dos gatos; su versión tiene el cuerpo de acero, no de plástico como esta",
      },
      {
        t: "Jupiter & Dann",
        url: "https://jupiterhadley.com/feelneedy-cat-water-fountain-review/",
        nota: "tres gatos",
      },
    ],
    puntos: [
      { k: "Batería", v: "a la primera le dura cerca de los 45 días que anuncia la marca, con el temporizador. A la segunda, un mes, con el sensor." },
      { k: "Ruido", v: "la primera la encuentra más silenciosa que otra fuente que declara menos de 25 dB. Es un buen motivo para no elegir solo por esa cifra." },
      { k: "Sensor", v: "no coinciden. La primera usa el temporizador porque el sensor le parece demasiado sensible; a la segunda le funciona bien." },
      { k: "La pega", v: "según la primera, el cuenco no tiene reborde y el agua salpica por los lados. Pon algo impermeable debajo." },
    ],
    ojo: "La segunda deja la misma agua hasta dos semanas. Nosotros no lo haríamos: aunque quede depósito, renuévala cada uno o dos días.",
    interes: "La primera gana comisión con los enlaces de su reseña y dice que nadie le paga por escribirla. La segunda no aclara si compró la fuente.",
  },
};

export const getLoQueCuentan = (slug) => LO_QUE_CUENTAN[slug] ?? null;
