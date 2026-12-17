/* LA NAVE · corte de campaña — EDITAR AQUÍ Y SOLO AQUÍ.
   Al actualizar el corte semanal: cambia `tomados` y `fechaCorte`, guarda y publica.
   Todo lo demás (disponibles, días, ritmo, %, muro, cuenta regresiva) se calcula solo. */

window.LANAVE = {
  // — Corte de avance (actualizar con cada corte real) —
  tomados: 84,
  fechaCorte: "2026-09-01",

  // — Constantes de campaña —
  // OJO: la meta define la fachada del Muro. Si cambia, hay que rearmar la
  // geometría en muro.js (hoy suma exactamente 250: hastial 4·8·12 +
  // 12 filas de 18 + puerta 5+5).
  meta: 250,

  // — La casa: dónde y cuándo nos reunimos —
  // Lo lee la sala de llegada del hero Y la sección Ubicación: una sola fuente.
  // La dirección es la de Comunidad Más Alto y La Nave está en ese mismo predio
  // (confirmado por Ed, 16·dic·2026).
  casa: {
    // El ritmo normal, el de todos los domingos después del estreno.
    domingos: ["10:00", "12:00"],
    // El día del estreno es distinto: UNA sola reunión. Mientras no llegue esa fecha
    // (y ese mismo día), la sala de llegada muestra ESTE horario, no el de arriba.
    // Vacío = el estreno no cambia el horario.
    horarioEstreno: { horas: ["18:00"], nota: "Una sola reunión: la presentación de La Nave." },
    lugar: "Comunidad Más Alto",
    direccion: "Calle 10 entre 1 y 1A, Montecarlo, Vista Alegre Nte, 97130 Mérida, Yuc.",
    maps: "https://www.google.com/maps/place/Comunidad+M%C3%A1s+Alto/@21.027521,-89.5768332,17z"
  },

  // — La foto de la carpa, cuando exista —
  // VACÍO = el velo de la línea de tiempo sigue puesto («aún no se revela»).
  // Al poner aquí el nombre de un archivo de assets/, el velo CAE solo: ese hito
  // pasa a mostrar la foto real. No se toca HTML, no se toca copy.
  // La pieza del culto usa su propio archivo fijo: assets/carpa-nueva.jpg
  carpa: "",

  // — Estreno de La Nave (el día que la comunidad entra) —
  // VACÍO = no se anuncia nada. Con fecha "AAAA-MM-DD", la pantalla del culto
  // dice "El <día> <n> entramos a La Nave" y, ese mismo día, "Hoy entramos".
  estreno: "2026-12-20",   // presentacion y primer domingo en La Nave (Ed, 16·dic). Antes decia 2026-11-22

  // — Cierre de la causa —
  // VACÍO = la causa sigue abierta y NO se muestra plazo en ningún lado
  // (ni cuenta regresiva, ni "días", ni "ritmo", ni la barra de zarpe).
  // Para reabrir un plazo basta poner una fecha "AAAA-MM-DD" aquí.
  cierre: "",

  // — Precio por ladrillo (se muestra en el sitio; editar aquí) —
  precio: 3850,

  // — Conversión —
  // Número de WhatsApp del equipo en formato internacional, solo dígitos.
  // MX móvil: 52 + 10 dígitos, con el "1" de móvil → 521XXXXXXXXXX.
  // Si al probar el botón NO abre el chat, quita el "1" (deja 52 + 10 dígitos).
  whatsapp: "5219991300726", // Rodrigo Cedeño · líder de la causa · +52 999 130 0726
  mensajeWhatsApp: "Hola, quiero tomar mi lugar en La Nave.",

  // — URL que se muestra como referencia en la página —
  urlDisplay: "lanave.comunidadmasalto.org",

  // — Texto del botón «Compártelo» (WhatsApp / hoja de compartir del teléfono) —
  compartir: "Más Alto: La Nave es el primer lugar que es nuestro — para nuestras familias y para estar con Dios. La levantamos entre todos, 250 ladrillos. Toma el tuyo en lanave.comunidadmasalto.org",

  // — Avance automático (opcional) —
  // URL de un JSON público con el corte vivo: {"tomados": 37, "fechaCorte": "2026-07-11"}
  // (Cloudflare Worker, Google Sheet publicado como JSON, etc.)
  // Vacío = manda el corte de arriba. Si la URL falla, también manda el de arriba.
  estadoRemoto: "",

  // — Medición (opcional) —
  // URL de un endpoint que reciba eventos anónimos del embudo (POST JSON).
  // Vacío = medición apagada. Nunca se envían datos personales.
  medicion: "",

  // — Galería viva (opcional) —
  // Pozo de fotos en Cloudinary: subes una foto con el tag y aparece sola en
  // la galería (~60s), sin tocar código ni publicar. Los videos siguen en
  // assets/galeria.json. Vacío = manda assets/galeria.json y nada cambia.
  //
  // El pozo es "realidades": lo comparten todas las marcas del portafolio.
  // Por eso el tag lleva el código de la entidad — CMA (Comunidad Más Alto)
  // en el Registro de Entidades — y así no se cruza con kids, arka o un
  // cliente. Convención del pozo: carpeta [cod]/[proyecto]/ + tag [cod]-[proyecto].
  //
  // Para ENCENDERLO, pon cloud: "realidades" cuando ya estén las dos cosas:
  //   1) en Settings > Security, "Resource list" DESTILDADO (viene restringido:
  //      si sigue tildado el endpoint da 401 y la galería cae a galeria.json),
  //   2) las fotos subidas con el tag de abajo.
  // Al subir, opcionales: context "caption" (pie), "alt" (accesible),
  // "orden" (posición); tag "destacada" = celda grande en el bento.
  galeria: {
    cloud: "",
    tag: "cma-lanave"
  }
};
