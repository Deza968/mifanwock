/* ============================================================
   DATOS DEL NEGOCIO — edita aquí (todo lo marcado con ✏️)
   ============================================================ */
window.CONFIG = {
  nombre: "Chifa MiFanWock",

  // ✏️ Pedidos: true = muestra los botones "Agregar"/"Pedir" y el carrito. false = solo la carta (por ahora)
  pedidos: true,

  // ✏️ Música de fondo: archivo en assets/audio/musica.mp3 (cámbialo por otro con el mismo nombre)
  musica: { activa: true, volumen: 0.35 },   // volumen de 0 a 1

  // ✏️ WhatsApp: código de país + número, sin espacios ni "+"  (Perú = 51)
  // ✏️ Números de WhatsApp (al tocar el botón verde, el cliente elige a cuál escribir)
  whatsapp: ["927 826 081", "921 718 352", "921 625 330"],   // el primero es el principal (número de la empresa)
  // ✏️ Teléfonos (se muestran en "Visítanos" y se pueden tocar para llamar)
  telefonos: ["927 826 081", "921 718 352", "921 625 330", "998 981 289"],

  // ✏️ Dirección (se usa en el mapa y en "Cómo llegar")
  direccion: "Jr. 28 de Julio 552, esq. con Jr. San Martín, Sicuani",
  // ✏️ Texto de búsqueda para Google Maps (puede ser la misma dirección o el nombre del local)
  mapaBusqueda: "-14.2757271,-71.225412",  // coordenadas exactas del local (de Google Maps)

  // ✏️ Redes sociales (deja "" para ocultar una)
  redes: {
    facebook: "https://www.facebook.com/",
    tiktok: "https://www.tiktok.com/",
    instagram: "https://www.instagram.com/",
  },

  // ✏️ Horario: 0 = domingo … 6 = sábado.  null = cerrado.
  horario: {
    1: ["12:00", "22:00"],
    2: ["12:00", "22:00"],
    3: ["12:00", "22:00"],
    4: ["12:00", "22:00"],
    5: ["12:00", "23:00"],
    6: ["12:00", "23:00"],
    0: ["12:00", "21:00"],
  },

  // ✏️ INAUGURACIÓN
  inauguracion: {
    activa: false,                       // false = oculta la invitación
    fecha: "2026-12-28T12:00:00-05:00",  // fecha y hora de Perú (-05:00)
    duracionHoras: 10,
    // Lo que se ofrece ese día (ES / EN)
    promo: {
      es: "Ven a celebrar con nosotros: te invitamos galletitas de la fortuna 🥠 y limonadas 🍋 de cortesía.",
      en: "Come celebrate with us: complimentary fortune cookies 🥠 and lemonades 🍋.",
    },
  },

  // ✏️ PORTADA estilo "Sushi Verse": platos que pasan en el carrusel de inicio
  //   plato: nombre EXACTO como está en data/carta.js (de ahí sale el precio)
  //   img: foto del plato SIN fondo (assets/img/hero/…, sin .webp)
  //   palabra: texto gigante de atrás · color: color de fondo · frase: texto corto
  //   ing: ingredientes que flotan alrededor (assets/img/hero/ing-…)
  portada: [
    { plato: "Chaufa de pollo", zh: "炒饭", img: "hero/chaufa", color: "#d9481f",
      palabra: { es: "CHAUFA", en: "CHAUFA" },
      frase: { es: "El clásico del wok", en: "The wok classic" },
      ing: ["palitos", "arroz", "huevo", "pollo", "cebolla", "cebolla-tallo", "kion"] },
    { plato: "Aeropuerto de pollo", zh: "炒面饭", img: "hero/aeropuerto", color: "#d6951c",
      palabra: { es: "AEROPUERTO", en: "AEROPUERTO" },
      frase: { es: "Chaufa + tallarín, despegue de sabor", en: "Fried rice + noodles, flavor takeoff" },
      ing: ["palitos-fideo", "fideo", "aer-3", "aer-4", "aer-5", "aer-6", "aer-7", "aer-8"] },
    { plato: "Tallarín saltado", zh: "炒面", img: "hero/tallarin", color: "#c2601a",
      palabra: { es: "TALLARÍN", en: "TALLARÍN" },
      frase: { es: "Saltado al wok, fuego alto", en: "Wok-tossed over high flame" },
      ing: ["tal-1", "tal-2", "tal-3", "tal-4", "tal-5", "tal-6", "tal-8"] },
    { plato: "Chijaukay", zh: "豉油鸡", img: "hero/chijaukay", color: "#8c4a1f",
      palabra: { es: "CHIJAUKAY", en: "CHIJAUKAY" },
      frase: { es: "Crocante y bañado en salsa oriental", en: "Crispy, glazed in oriental sauce" },
      ing: ["chi-1", "chi-2", "chi-3", "chi-4", "chi-5", "chi-6", "chi-8"] },
    { plato: "Kamlu wantan", zh: "金卤云吞", img: "hero/kamlu", color: "#b81d2a",
      palabra: { es: "KAMLU", en: "KAMLU" },
      frase: { es: "Wantán crocante en salsa agridulce", en: "Crispy wonton, sweet & sour sauce" },
      ing: ["kam-1", "kam-2", "kam-3", "kam-4", "kam-5", "kam-7", "kam-8"] },
    { plato: "Sopa wantan", zh: "云吞汤", img: "hero/sopa", color: "#2f8a6c",
      palabra: { es: "WANTÁN", en: "WONTON" },
      frase: { es: "Calientita, como en casa", en: "Warm and comforting" },
      ing: ["sop-1", "sop-2", "sop-3", "sop-4", "sop-5", "sop-6", "sop-7"] },
    { plato: "Limonada zakura", zh: "樱花", img: "hero/zakura", color: "#e07a9b", alto: true,
      palabra: { es: "ZAKURA", en: "ZAKURA" },
      frase: { es: "Refrescante flor de cerezo", en: "Refreshing cherry blossom" },
      ing: ["zak-1", "zak-2", "zak-5", "zak-6", "zak-7", "zak-8"] },
    // Cuando tengas más fotos sin fondo, agrégalas así:
    // (alto: true = foto vertical, como un vaso)
    // { plato: "Lomo saltado", img: "hero/lomo", color: "#2f7a4f", palabra: { es: "LOMO", en: "LOMO" }, frase: {...}, ing: [...] },
  ],

  // ✏️ Platos que salen en la ventanita de invitación (foto en assets/img, sin .webp)
  ventanita: [
    { plato: "Chaufa de pollo", img: "hero/chaufa" },
    { plato: "Aeropuerto de pollo", img: "hero/aeropuerto" },
    { plato: "Taypa a la plancha", img: "carta/taypa-a-la-plancha" },
  ],

  // ✏️ Delivery: texto que se muestra en la sección
  delivery: {
    es: "Pide por WhatsApp y te lo llevamos calientito a tu casa.",
    en: "Order on WhatsApp and we'll bring it hot to your door.",
  },
};
