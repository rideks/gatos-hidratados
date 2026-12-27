// ============================================================================
// Comparativas "versus" (material-vs-material o marca-vs-marca). Cada entrada
// genera sola la página /comparativas/[slug] (tabla + pros/cons + veredicto +
// FAQ + schema). Es un formato distinto al de las comparativas "mejores X".
// ============================================================================
export const ENTITIES = {
  acero: {
    type: "material",
    name: "Fuente de acero inoxidable",
    tagline: "La más fácil de mantener limpia y la que menos se raya.",
    pros: [
      "No se raya con facilidad: el biofilm se forma igual, pero se va al lavarla",
      "Muy fácil de limpiar; muchas piezas van al lavavajillas",
      "Aguanta años de uso y lavados",
    ],
    cons: ["Precio algo más alto que el plástico", "Los depósitos internos suelen seguir siendo de plástico"],
  },
  plastico: {
    type: "material",
    name: "Fuente de plástico",
    tagline: "Barata y ligera, pero exige más mantenimiento.",
    pros: ["La más económica para empezar", "Ligera y con muchos modelos disponibles"],
    cons: [
      "Se raya con el uso y el biofilm se agarra a los arañazos; se asocia al acné felino",
      "Requiere limpieza más frecuente",
      "Menos duradera",
    ],
  },
  ceramica: {
    type: "material",
    name: "Fuente de cerámica",
    tagline: "Tan fácil de limpiar como el acero y muy estable, pero frágil.",
    pros: ["Superficie esmaltada muy higiénica", "Pesada: no la vuelca el gato", "Estéticamente la más cuidada"],
    cons: ["Frágil ante golpes", "Más cara y con menos recambios genéricos"],
  },
  petkit: {
    type: "marca",
    name: "PETKIT",
    tagline: "La marca tecnológica: app, bombas inalámbricas y avisos en el móvil.",
    pros: [
      "App con avisos de agua y filtro; en la Max 2 registra también cada cuánto beben",
      "Amplia gama de bombas inalámbricas (sin cable a la vista)",
      "Bandeja de acero inoxidable en su gama alta (Eversweet 3 Pro y Max)",
      "Marca establecida, con recambios oficiales a la venta (filtro 3.0)",
    ],
    cons: [
      "Precios de medios a altos: es de las marcas más caras",
      "Algunas funciones dependen de la app y de recargar la batería",
      "Sus modelos básicos siguen teniendo el plato de plástico",
    ],
  },
  feelneedy: {
    type: "marca",
    name: "FEELNEEDY",
    tagline: "Acero y sin cable a buen precio: mucha fuente por poco, aunque marca genérica.",
    pros: [
      "Acero inoxidable en varios modelos, a precio de plástico",
      "Gama sin cable con sensor y batería sin disparar el precio",
      "Filtro transparente en la sin cable de 3,2 L: ves cuándo cambiarlo sin desmontar",
      "Varios tamaños: de 2,8 a 4 L",
    ],
    cons: [
      "Marca genérica: soporte y recambios a largo plazo, un interrogante",
      "Sin app",
      "Cada modelo usa su filtro específico (no intercambiables entre sí)",
    ],
  },
  giotohun: {
    type: "marca",
    name: "GIOTOHUN",
    tagline: "Acero inoxidable a precio bajo: lo esencial por poco dinero.",
    pros: [
      "Acero inoxidable 304 a precio de fuente de plástico",
      "Ventana de nivel de agua y menos de 25 dB declarados",
      "Tiene también una fuente de plástico más barata, con dos formas de caer el agua",
    ],
    cons: [
      "Marca genérica: el soporte y los recambios a largo plazo son un interrogante",
      "El filtro es específico (hay que buscarlo por marca)",
      "Funciona con cable; sin opción de batería",
    ],
  },
};

export const COMPARISONS = [
  {
    slug: "fuente-acero-vs-plastico-gatos",
    // Contenido de apoyo: "La diferencia clave" (HTML propio) y "Elige X si…".
    intro: [
      "Lo que cambia entre una y otra es la <strong>superficie por la que bebe el gato</strong>. El plástico se raya con el uso, y en los arañazos cuesta más quitar el biofilm, esa película viscosa de bacterias. El acero inoxidable apenas se raya, así que el biofilm (que también aparece en acero si no lo lavas) se va con agua y jabón. A cambio, el plástico es más barato y suele dejar ver el nivel del agua.",
      "Ojo con un detalle: muchas fuentes «de acero» solo tienen de acero la bandeja superior, y el depósito y la bomba siguen siendo de plástico. Es normal y no es un problema, porque para la higiene lo que cuenta es la zona en contacto con la boca del gato. Lo que sí conviene mirar es el precio del filtro, que a la larga cuesta más que la propia fuente; lo calculamos en <a href=\"/mejores-fuentes-agua-para-gatos/\">mejores fuentes de agua</a>.",
      "¿Cría menos bacterias el acero? <strong>No está demostrado.</strong> En un estudio de 2023 con 96 comederos de perro había <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC10701922/\" rel=\"noopener\" target=\"_blank\">más bacterias en los de metal que en los de plástico</a>. En otro, con cuencos de agua de seis perros, <a href=\"https://hartpuryresearchjournal.wordpress.com/2018/08/29/microbiological-assessment-of-canine-drinking-water-the-impact-of-construction-material-on-the-quantity-and-species-of-bacteria-present-in-water-bowls/\" rel=\"noopener\" target=\"_blank\">aumentaron con los días en todos los materiales</a>, sin diferencias claras. Cuenta más cada cuánto la lavas.",
    ],
    chooseA: ["Vas a usar la fuente durante años y quieres la más fácil de mantener limpia.", "Tu gato tiene o ha tenido granitos o puntos negros en la barbilla.", "Prefieres meter las piezas en el lavavajillas en lugar de frotar a mano."],
    chooseB: ["Aún no sabes si tu gato aceptará una fuente y quieres probar gastando poco.", "Quieres ver el nivel del agua de un vistazo a través del depósito.", "Te comprometes a lavarla a fondo cada semana y a cambiarla cuando se raye."],
    seo: {
      title: "Fuente de acero vs plástico para gatos: cuál elegir",
      description:
        "Comparamos fuentes de agua de acero inoxidable frente a plástico para gatos: higiene, acné felino, mantenimiento, durabilidad y precio.",
    },
    a: "acero",
    b: "plastico",
    rows: [
      { label: "Dejarla limpia", a: "Se raya poco", b: "Se raya y cuesta más", winner: "a" },
      { label: "Lavavajillas", a: "El plato, casi siempre", b: "Casi nunca", winner: "a" },
      { label: "Si tu gato tiene acné", a: "El que se suele aconsejar", b: "Mejor evitarlo", winner: "a" },
      { label: "Duración del plato", a: "Alta", b: "Media", winner: "a" },
      { label: "Averías de la bomba*", a: "25 % de opiniones", b: "22 % de opiniones", winner: null },
      { label: "Precio", a: "Medio", b: "Bajo", winner: "b" },
    ],
    verdict:
      "Si vas a usarla a diario, el acero compensa: se deja limpio antes, el plato dura más y es el material que se suele aconsejar cuando el gato tiene acné en la barbilla. El plástico tiene sentido para comprobar si tu gato acepta una fuente gastando poco, siempre que la laves a menudo y la cambies cuando se raye.",
    cta: { label: "Ver las mejores fuentes de acero", path: "/fuentes-acero-inoxidable-gatos/" },
    subcategory: "fuentes-agua",
    faqs: [
      {
        q: "¿El acero previene el acné felino?",
        a: "No está demostrado que lo prevenga: la causa del acné felino no se conoce bien y ningún factor se ha probado como responsable. Sí se sabe que algunos gatos mejoran al pasar del plástico al acero, la cerámica o el vidrio, y es un cambio sin riesgo. En cualquier material, lo que cuenta es lavarlo a menudo.",
      },
      {
        q: "¿Cada cuánto hay que cambiar una fuente de plástico?",
        a: "No hay una fecha fija: cuando la superficie por la que bebe el gato esté rayada o mate y no recupere el brillo al lavarla, es momento de cambiarla, porque en esos arañazos se refugia el biofilm. En una de acero ese desgaste apenas se produce.",
      },
      {
        q: "¿Se estropean menos las fuentes de acero?",
        a: "*En las 613 opiniones de compradores que hemos analizado, no. Menciona una avería el 25 % en modelos de acero (26 de 105) y el 22 % en los de plástico (91 de 423). Lo que falla es la bomba, que se parece mucho en unas y otras.",
      },
      {
        q: "¿Una fuente de acero hace menos ruido que una de plástico?",
        a: "El material no decide el ruido: lo deciden la bomba y que el nivel de agua no baje del mínimo. Hay fuentes silenciosas de los dos materiales; si te preocupa, busca modelos que declaren menos de 25 dB y mantén el depósito lleno.",
      },
    ],
  },
  {
    slug: "fuente-acero-vs-ceramica-gatos",
    intro: [
      "Aquí no hay un perdedor claro en higiene: <strong>tanto el acero inoxidable como la cerámica esmaltada tienen una superficie lisa</strong> que apenas se raya, así que el biofilm se quita bien en los dos. La decisión se juega en otros terrenos: la cerámica pesa más y es más estable, y el acero aguanta golpes y caídas sin romperse.",
      "En la práctica pesa otro factor: la oferta. Hay muchos más modelos de acero, con más capacidades, opciones sin cable y recambios fáciles de encontrar; por eso, de momento, no tenemos ninguna fuente de cerámica analizada. Lo que lees aquí compara los materiales, no modelos concretos. Si te encaja el acero, empieza por las <a href=\"/fuentes-acero-inoxidable-gatos/\">fuentes de acero inoxidable</a>.",
    ],
    chooseA: ["En casa hay niños, otros animales o un gato que juega con todo.", "Quieres más modelos donde elegir, incluidas fuentes sin cable.", "Te importa encontrar recambios de filtro sin complicaciones."],
    chooseB: ["Tu gato empuja o vuelca las fuentes ligeras.", "Priorizas el diseño y la vas a tener a la vista en el salón.", "La fuente va a estar en un sitio fijo, sin riesgo de golpes."],
    seo: {
      title: "Fuente de acero vs cerámica para gatos: cuál elegir",
      description:
        "Comparamos fuentes de agua de acero inoxidable frente a cerámica para gatos: higiene, durabilidad, estabilidad, estética, recambios y precio.",
    },
    a: "acero",
    b: "ceramica",
    rows: [
      { label: "Higiene / biofilm", a: "Excelente", b: "Excelente" },
      { label: "Durabilidad", a: "Muy alta", b: "Frágil ante golpes", winner: "a" },
      { label: "Estabilidad (no vuelca)", a: "Buena", b: "Excelente", winner: "b" },
      { label: "Mantenimiento", a: "Fácil (lavavajillas)", b: "Fácil", winner: "a" },
      { label: "Recambios y oferta", a: "Amplia", b: "Limitada", winner: "a" },
      { label: "Precio", a: "Medio", b: "Medio-alto", winner: "a" },
    ],
    verdict:
      "Para la mayoría de hogares, el acero inoxidable es la opción más práctica: igual de higiénico que la cerámica pero mucho más duradero y con más recambios y modelos donde elegir. La cerámica tiene sentido si priorizas la estética y una base muy estable y en casa no hay riesgo de golpes o caídas.",
    cta: { label: "Ver las mejores fuentes de acero", path: "/fuentes-acero-inoxidable-gatos/" },
    subcategory: "fuentes-agua",
    faqs: [
      {
        q: "¿Cuál es más higiénica, acero o cerámica?",
        a: "Empate: las dos tienen una superficie lisa que se limpia bien, siempre que lo hagas a menudo. La diferencia real no está en la higiene sino en la durabilidad y en la oferta de modelos y recambios.",
      },
      {
        q: "¿La cerámica se rompe con facilidad?",
        a: "Es su punto débil: ante un golpe fuerte o una caída puede astillarse o partirse, algo que al acero no le pasa. Si tienes un gato muy movido o niños en casa, el acero da menos sustos.",
      },
      {
        q: "¿Por qué casi todas las fuentes de cerámica llevan piezas de plástico dentro?",
        a: "El depósito y la bomba suelen ser de plástico incluso en fuentes de cerámica o acero, porque es donde va la electrónica. Lo importante para la higiene es la superficie por la que bebe el gato; aun así, limpia bien también esas piezas internas.",
      },
      {
        q: "¿Y si el esmalte de la cerámica se desconcha?",
        a: "Esa zona deja de ser lisa y puede acumular suciedad como un plástico rayado. Revisa la superficie de vez en cuando; si ves el esmalte dañado o grietas, es mejor sustituir la pieza.",
      },
    ],
  },
  {
    slug: "fuente-plastico-vs-ceramica-gatos",
    intro: [
      "Es la comparación con la diferencia más clara en higiene. El plástico es el material más barato y ligero, pero se raya con el uso y el biofilm se refugia en esos arañazos; la cerámica esmaltada es lisa y se mantiene limpia con menos esfuerzo. Por eso es uno de los materiales que se aconsejan para gatos con <a href=\"/acne-felino-cuencos-plastico/\">acné en la barbilla</a>.",
      "La pega de la cerámica es el precio, la fragilidad y que hay pocos modelos (en nuestro catálogo aún no hay ninguno: aquí comparamos materiales, no productos). Si dudas, existe un término medio: el <a href=\"/comparativas/fuente-acero-vs-plastico-gatos/\">acero inoxidable</a> ofrece la misma ventaja higiénica sin el riesgo de que se rompa.",
    ],
    chooseA: ["Quieres comprobar si tu gato usa una fuente antes de gastar más.", "Necesitas una fuente ligera para moverla de sitio o llevarla de viaje.", "Tienes poco presupuesto y puedes lavarla a fondo a menudo."],
    chooseB: ["Tu gato tiene tendencia al acné o a irritaciones en la barbilla.", "Quieres una fuente pesada que no se mueva ni vuelque.", "Buscas una fuente para muchos años y no hay riesgo de golpes."],
    seo: {
      title: "Fuente de plástico vs cerámica para gatos: cuál compensa",
      description:
        "Fuente de plástico o de cerámica para gatos: higiene y acné felino, precio, estabilidad, durabilidad y mantenimiento. Cuál conviene según tu caso.",
    },
    a: "plastico",
    b: "ceramica",
    rows: [
      { label: "Higiene / biofilm", a: "Regular", b: "Excelente", winner: "b" },
      { label: "Si tu gato tiene acné", a: "Mejor evitarlo", b: "Material recomendado", winner: "b" },
      { label: "Peso / estabilidad", a: "Ligera (vuelca)", b: "Pesada (estable)", winner: "b" },
      { label: "Mantenimiento", a: "Frecuente", b: "Fácil", winner: "b" },
      { label: "Durabilidad", a: "Media", b: "Alta salvo golpes", winner: "b" },
      { label: "Precio", a: "Bajo", b: "Medio-alto", winner: "a" },
    ],
    verdict:
      "La cerámica se limpia mejor, no se raya y no se mueve cuando el gato apoya las patas. El plástico tiene a su favor el precio, y por eso sirve para probar si tu gato acepta una fuente. Si ya lo sabes y no hay peligro de golpes, la cerámica es mejor compra; si lo hay, mira una de acero.",
    cta: { label: "Ver las mejores fuentes de agua", path: "/mejores-fuentes-agua-para-gatos/" },
    subcategory: "fuentes-agua",
    faqs: [
      {
        q: "¿La cerámica evita el acné felino?",
        a: "No hay prueba de que lo evite. El acné felino no tiene una causa única conocida, pero cambiar el plástico por cerámica, vidrio o acero ayuda a algunos gatos y no tiene riesgo. Lávala igual de a menudo.",
      },
      {
        q: "¿Merece la pena pagar más por cerámica frente a plástico?",
        a: "Si tu gato ya acepta beber de una fuente, sí: la mejora en higiene, estabilidad y vida útil compensa la diferencia. Si aún no sabes si la usará, una de plástico barata te sirve para probar y luego dar el salto.",
      },
      {
        q: "¿La cerámica pesa demasiado para limpiarla a diario?",
        a: "Pesa más que el plástico, y eso es precisamente lo que la hace estable y difícil de volcar. Para la limpieza diaria basta con vaciar y enjuagar; el desmontaje a fondo es igual de sencillo que en cualquier otra fuente.",
      },
    ],
  },
  {
    slug: "petkit-vs-giotohun-fuentes-gatos",
    intro: [
      "Son dos formas opuestas de entender una fuente. La <a href=\"/productos/giotohun-acero-inoxidable-22l/\">GIOTOHUN de acero</a> ofrece acero 304, ventana de nivel y menos de 25 dB declarados por una fracción del precio; las PETKIT añaden app, modelos sin cable y el respaldo de una marca grande.",
      "Pregúntate si vas a usar lo que PETKIT cobra de más. Si tu gato es joven y sano y tienes un enchufe cerca, la GIOTOHUN cubre lo esencial. Si quieres una fuente sin cable o un registro de cada cuánto se acerca a beber (lo tiene la Max 2), la diferencia de precio tiene sentido. Ojo: ninguna app de PETKIT que hayamos visto mide los mililitros.",
    ],
    chooseA: ["Te interesa ver en el móvil si tu gato cambia de costumbres al beber.", "Quieres una fuente sin cable.", "Prefieres pagar más por una marca grande, con más opciones de encontrar recambio dentro de unos años."],
    chooseB: ["Buscas acero inoxidable al mejor precio.", "Tienes un enchufe cerca y no necesitas app.", "Quieres ver el nivel del agua de un vistazo."],
    seo: {
      title: "PETKIT vs GIOTOHUN: ¿merece la pena pagar más?",
      description:
        "PETKIT o GIOTOHUN: qué pagas de más por la app y el modelo sin cable, qué te da la de acero barata y cuándo compensa cada una.",
    },
    a: "petkit",
    b: "giotohun",
    rows: [
      { label: "Precio", a: "Medio-alto", b: "Bajo", winner: "b" },
      { label: "App con avisos", a: "Sí", b: "No", winner: "a" },
      { label: "Opciones sin cable", a: "Sí (gama inalámbrica)", b: "No (con cable)", winner: "a" },
      { label: "Soporte y recambios a largo plazo", a: "Marca establecida", b: "Genérica (incierto)", winner: "a" },
      { label: "Ventana de nivel de agua", a: "Según modelo", b: "Sí", winner: "b" },
      { label: "Acero inoxidable 304", a: "En gama alta", b: "Sí", winner: "b" },
    ],
    verdict:
      "Con un enchufe cerca y sin interés por la app, compraríamos la GIOTOHUN: acero 304 y ventana de nivel por mucho menos. PETKIT se justifica por dos motivos, el funcionamiento sin cable de la Max 2 y los avisos en el móvil, y por un tercero menos visible: es más probable que dentro de tres años sigas encontrando su filtro.",
    cta: { label: "Ver las mejores fuentes de agua", path: "/mejores-fuentes-agua-para-gatos/" },
    subcategory: "fuentes-agua",
    brands: ["PETKIT", "GIOTOHUN"],
    faqs: [
      {
        q: "¿Vale la pena pagar el triple por PETKIT?",
        a: "Depende de qué busques. Si solo quieres una buena fuente de acero, la GIOTOHUN cumple por mucho menos. El sobreprecio de PETKIT se paga por la app, el funcionamiento sin cable y el respaldo de recambios de una marca grande; si nada de eso te hace falta, no lo necesitas.",
      },
      {
        q: "¿Es peor una marca genérica como GIOTOHUN?",
        a: "Sobre el papel, no: usa acero 304 y declara un ruido parecido. El riesgo está más adelante, porque una marca poco conocida puede dejar de fabricar el filtro que necesita tu modelo. Si la eliges, ten siempre un pack de reserva.",
      },
      {
        q: "¿Los filtros de PETKIT sirven en una GIOTOHUN, o al revés?",
        a: "No. Cada marca usa su propio formato de filtro, e incluso dentro de una misma marca cambia según el modelo. Compra siempre el recambio específico de tu fuente.",
      },
    ],
  },
  {
    slug: "petkit-vs-feelneedy-fuentes-gatos",
    intro: [
      "Las dos tienen fuentes sin cable con sensor, y en las dos el flujo continuo solo funciona con la fuente enchufada. La diferencia está en el resto. <strong>FEELNEEDY</strong> ofrece acero, más capacidad y un filtro transparente por bastante menos dinero, como su <a href=\"/productos/feelneedy-sin-cable-32l/\">fuente sin cable de 3,2 L</a>. <strong>PETKIT</strong> cobra más a cambio de una batería más larga, el respaldo de una marca grande y una app que registra cada cuánto beben tus gatos, como en la <a href=\"/productos/petkit-eversweet-max-2-3l/\">Eversweet Max 2</a>.",
      "Si tienes varios gatos, fíjate en la capacidad: FEELNEEDY llega a 4 L en su modelo sin cable más grande. El registro de PETKIT puede avisarte de un cambio de hábitos en un gato mayor, pero solo cuenta visitas y duración. Para saber cuánto bebe de verdad hay que <a href=\"/cuanta-agua-debe-beber-un-gato/#como-medirlo\">medirlo en casa</a>, y eso se puede hacer con cualquier fuente o cuenco.",
    ],
    chooseA: ["Quieres ver en el móvil cada cuánto se acerca a beber (Max 2).", "Valoras el soporte de una marca grande a largo plazo.", "Te encaja una fuente premium con app y sensor."],
    chooseB: ["Quieres acero y sin cable gastando menos.", "Necesitas más capacidad (hasta 4 L).", "Te gusta ver el filtro sin desmontar la fuente."],
    seo: {
      title: "PETKIT vs FEELNEEDY: qué fuente sin cable compensa",
      description:
        "PETKIT o FEELNEEDY: comparamos app, versiones sin cable, acero, capacidad, recambios y precio de sus fuentes para gatos. Cuándo compensa cada marca.",
    },
    a: "petkit",
    b: "feelneedy",
    rows: [
      { label: "Precio", a: "Medio-alto", b: "Bajo-medio", winner: "b" },
      { label: "App", a: "Sí (visitas y duración en la Max 2)", b: "No", winner: "a" },
      { label: "Sin cable con sensor", a: "Sí", b: "Sí" },
      { label: "Agua con la batería", a: "25 s cada hora (se cambia en la app)", b: "15-20 s cada cuarto de hora, o al acercarse", winner: "b" },
      { label: "Acero inoxidable accesible", a: "Solo en gama alta", b: "Sí (varios modelos)", winner: "b" },
      { label: "Capacidad máxima", a: "Hasta 3 L (Max 2)", b: "Hasta 4 L", winner: "b" },
      { label: "Ver el filtro sin desmontar", a: "Según modelo", b: "Sí, en la de 3,2 L", winner: "b" },
      { label: "Soporte y recambios a largo plazo", a: "Marca establecida", b: "Genérica (incierto)", winner: "a" },
    ],
    verdict:
      "Para la mayoría elegiríamos la FEELNEEDY sin cable de 3,2 L: acero, sensor y filtro a la vista por cerca de la mitad de lo que cuesta la Max 2. La PETKIT compensa si vas a usar la app y quieres recargar la batería lo menos posible. En una marca poco conocida, compra un pack de filtros de reserva.",
    cta: { label: "Ver las mejores fuentes de agua", path: "/mejores-fuentes-agua-para-gatos/" },
    subcategory: "fuentes-agua",
    brands: ["PETKIT", "FEELNEEDY"],
    faqs: [
      {
        q: "¿PETKIT o FEELNEEDY si busco gastar poco?",
        a: "FEELNEEDY. Te da acero inoxidable y hasta versiones sin cable por un precio al que PETKIT no suele llegar. El ahorro es real; lo que no tendrás es la app ni el respaldo de recambios de una marca grande.",
      },
      {
        q: "¿Merece la pena la app de PETKIT frente a una FEELNEEDY sin app?",
        a: "Solo si la vas a mirar. En la Max 2 ves con qué frecuencia y durante cuánto tiempo beben, y un cambio brusco puede ser una pista útil para el veterinario. No ves mililitros, y con varios gatos no consta que sepa cuál ha bebido. Para un gato joven y sano es un extra, no un motivo de compra.",
      },
      {
        q: "¿Es fiable una marca genérica como FEELNEEDY?",
        a: "No tenemos datos propios de averías, así que no podemos asegurarlo. Lo que sí vemos es que saca versiones nuevas con frecuencia (la de 2,8 L ya tiene sustituta) y que cada modelo gasta un filtro distinto. Compra recambios con margen si la eliges.",
      },
    ],
  },
];

export const getComparison = (slug) => COMPARISONS.find((c) => c.slug === slug);