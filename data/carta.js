/* ============================================================
   CARTA — edita precios y platos aquí.
   Cada plato:  { n: "nombre", p: precio, d: {es,en} (opcional), nota: {es,en} (opcional) }
   Para quitar un plato, borra su línea. Para agregar, copia una línea.
   foto: (opcional) foto SIN fondo de la categoría en assets/img (ej. "hero/chaufa").
         Si no hay, se usa la primera de img.
   Un plato también puede tener su propia foto:  { n: "...", p: 12, img: "hero/chaufa" }
   ============================================================ */
window.CARTA = [
  {
    id: "casa",
    t: { es: "Recomendación de la casa", en: "House specials" },
    corto: { es: "De la casa", en: "House" }, // nombre corto para el botón de filtro
    zh: "招牌",
    foto: "carta/taypa-a-la-plancha",
    destacado: true,
    grupos: [{
      items: [
        { n: "Chaufa MiFan Wock", p: 37, img: "carta/chaufa-mifan-wock", d: { es: "Chaufa de la casa con filete de pollo a las finas hierbas a la parrilla, acompañado con chorizo parrillero.", en: "House fried rice with grilled herb chicken fillet and grilled sausage." } },
        { n: "Aeropuerto MiFan Wock", p: 42, img: "carta/aeropuerto-mifan-wock", d: { es: "Chaufa con tallarín, frejol chino, pimentón y holantao, acompañado de filete de pollo a las finas hierbas a la parrilla y chorizo parrillero.", en: "Fried rice with noodles, bean sprouts, bell pepper and snow peas, with grilled herb chicken fillet and grilled sausage." } },
        { n: "Taypa a la plancha", p: 29, img: "carta/taypa-a-la-plancha", d: { es: "Todas las carnes de la casa salteadas con verduras y huevo de codorniz, servido en plancha de hierro con su porción de chaufa.", en: "All house meats stir-fried with vegetables and quail eggs, served on a sizzling iron plate with fried rice." } },
        { n: "Tallarín taypa", p: 28, img: "carta/tallarin-taypa", d: { es: "Todas las carnes de la casa salteadas con verduras y huevo de codorniz, mezcladas con tallarín fino chino.", en: "All house meats stir-fried with vegetables and quail eggs, tossed with thin Chinese noodles." } },
        { n: "Chicharrón de langostino", p: 27, img: "carta/chicharron-de-langostino", d: { es: "Langostino crocante empanizado con brócoli al vapor, salsa china y su porción de chaufa.", en: "Crispy breaded prawns with steamed broccoli, Chinese sauce and fried rice." } },
        { n: "Combinado especial", p: 26, img: "carta/combinado-especial", d: { es: "Todas las carnes de la casa con verduras salteadas, tallarín chino y su porción de chaufa.", en: "All house meats with stir-fried vegetables, Chinese noodles and fried rice." } },
        { n: "Pollo 5 sabores", p: 25, img: "carta/pollo-5-sabores", d: { es: "Pollo tipakay empanizado con verduras, salsa de tamarindo, piña, durazno, salsa inglesa y su porción de chaufa.", en: "Breaded tipakay chicken with vegetables, tamarind sauce, pineapple, peach, Worcestershire sauce and fried rice." } },
        { n: "Lomo de cerdo en salsa kintu", p: 25, img: "carta/lomo-de-cerdo-en-salsa-kintu", d: { es: "Lomo de cerdo empanizado con verduras, piña, durazno, vahao, salsa de tamarindo, salsa inglesa y su porción de chaufa.", en: "Breaded pork loin with vegetables, pineapple, peach, tamarind and Worcestershire sauce, with fried rice." } },
        { n: "Tallarín loumin con carne", p: 25, img: "carta/tallarin-loumin-con-carne", d: { es: "Tallarín fino chino salteado con carne, frejol chino y champiñones.", en: "Thin Chinese noodles stir-fried with beef, bean sprouts and mushrooms." } },
        { n: "Chancho asado con verduras", p: 25, img: "carta/chancho-asado-con-verduras", d: { es: "Chancho asado al estilo oriental con verduras salteadas y su porción de chaufa.", en: "Oriental-style roast pork with stir-fried vegetables and fried rice." } },
      ],
    }],
  },
  {
    id: "chaufas",
    t: { es: "Chaufas", en: "Fried rice" },
    zh: "炒饭",
    foto: "hero/chaufa",
    grupos: [
      { t: { es: "Chaufas", en: "Fried rice" }, items: [
        { n: "Chaufa de pollo", p: 12, img: "hero/chaufa" },
        { n: "Chaufa de chancho", p: 14, img: "carta/chaufa-de-chancho" },
        { n: "Chaufa de carne", p: 14, img: "carta/chaufa-de-carne" },
        { n: "Chaufa de langostino", p: 16, img: "carta/chaufa-de-langostino" },
        { n: "Chaufa vegetariano", p: 15, img: "carta/chaufa-vegetariano" },
      ]},
      { t: { es: "Chaufas mix", en: "Mixed fried rice" }, items: [
        { n: "Chaufa pollo y chancho", p: 16, img: "carta/chaufa-pollo-y-chancho" },
        { n: "Chaufa pollo y carne", p: 16, img: "carta/chaufa-pollo-y-carne" },
        { n: "Chaufa chancho y carne", p: 17, img: "carta/chaufa-chancho-y-carne" },
        { n: "Chaufa mix", p: 18, img: "carta/chaufa-mix" },
      ]},
    ],
  },
  {
    id: "aeropuertos",
    t: { es: "Aeropuertos", en: "Aeropuertos" },
    zh: "炒饭面",
    foto: "hero/aeropuerto",
    grupos: [
      { t: { es: "Aeropuertos", en: "Rice & noodle stir-fry" }, items: [
        { n: "Aeropuerto de pollo", p: 14, img: "hero/aeropuerto" },
        { n: "Aeropuerto de chancho", p: 16, img: "carta/aeropuerto-de-chancho" },
        { n: "Aeropuerto de carne", p: 16, img: "carta/aeropuerto-de-carne" },
        { n: "Aeropuerto de langostino", p: 17, img: "carta/aeropuerto-de-langostino" },
        { n: "Aeropuerto vegetariano", p: 16, img: "carta/aeropuerto-vegetariano" },
      ]},
      { t: { es: "Aeropuertos mix", en: "Mixed aeropuertos" }, items: [
        { n: "Aeropuerto de pollo y chancho", p: 17, img: "carta/aeropuerto-de-pollo-y-chancho" },
        { n: "Aeropuerto de pollo y carne", p: 17, img: "carta/aeropuerto-de-pollo-y-carne" },
        { n: "Aeropuerto de carne y chancho", p: 18, img: "carta/aeropuerto-de-carne-y-chancho" },
        { n: "Aeropuerto mix", p: 19, img: "carta/aeropuerto-mix" },
      ]},
    ],
  },
  {
    id: "trios",
    t: { es: "Tríos", en: "Trios" },
    zh: "三拼",
    foto: "carta/tipakay-chaufa-chijaukay",
    grupos: [
      { t: { es: "Tríos MiFan", en: "MiFan trios" }, items: [
        { n: "Tipakay + Chaufa + Chijaukay", p: 25, img: "carta/tipakay-chaufa-chijaukay" },
        { n: "Limonkay + Chaufa + Carne con verduras", p: 25, img: "carta/limonkay-chaufa-carne-con-verduras" },
        { n: "Chancho con ostión + Chaufa + Pollo con piña y durazno", p: 25, img: "carta/chancho-con-ostion-chaufa-pollo-con-pina-y-durazno" },
      ]},
      { t: { es: "Tríos especiales", en: "Special trios" }, items: [
        { n: "Enrollado salado + Chaufa + Langostino piña y durazno", p: 27, img: "carta/enrollado-salado-chaufa-langostino-pina-y-durazno" },
        { n: "Chancho cruyoc + Chaufa + Pollo al ajo", p: 27, img: "carta/chancho-cruyoc-chaufa-pollo-al-ajo" },
        { n: "Frejolito con carne + Chaufa + Chancho agridulce", p: 27, img: "carta/frejolito-con-carne-chaufa-chancho-agridulce" },
      ]},
    ],
  },
  {
    id: "pollo",
    t: { es: "Pollo", en: "Chicken" },
    zh: "鸡",
    foto: "carta/pollo-con-verduras",
    grupos: [
      { t: { es: "Platos salados", en: "Savory" }, items: [
        { n: "Pollo con verduras", p: 15, img: "carta/pollo-con-verduras" },
        { n: "Pollo saltado", p: 17, img: "carta/pollo-saltado" },
        { n: "Chijaukay", p: 17, img: "hero/chijaukay" },
        { n: "Enrollado salado", p: 18, img: "carta/enrollado-salado" },
        { n: "Tortilla de pollo", p: 16, img: "carta/tortilla-de-pollo" },
        { n: "Pollo en salsa de ostión", p: 16, img: "carta/pollo-en-salsa-de-ostion" },
        { n: "Pollo trozos al ajo", p: 17, img: "carta/pollo-trozos-al-ajo" },
        { n: "Tallarín con pollo", p: 17, img: "carta/tallarin-con-pollo", nota: { es: "no lleva chaufa", en: "no fried rice" } },
        { n: "Combinado de pollo", p: 17, img: "carta/combinado-de-pollo" },
      ]},
      { t: { es: "Platos dulces", en: "Sweet & sour" }, items: [
        { n: "Tipakay", p: 17 },
        { n: "Limonkay", p: 17 },
        { n: "Kamlu wantan", p: 17, img: "hero/kamlu" },
        { n: "Enrollado dulce", p: 18 },
        { n: "Pollo con piña y durazno", p: 16 },
      ]},
    ],
  },
  {
    id: "chancho",
    t: { es: "Chancho", en: "Pork" },
    zh: "猪",
    foto: "carta/chancho-con-verduras",
    grupos: [
      { t: { es: "Platos salados", en: "Savory" }, items: [
        { n: "Chancho con verduras", p: 17, img: "carta/chancho-con-verduras" },
        { n: "Chancho en salsa de ostión", p: 17, img: "carta/chancho-en-salsa-de-ostion" },
        { n: "Chancho al ajo", p: 17, img: "carta/chancho-al-ajo" },
        { n: "Tortilla de chancho", p: 17, img: "carta/tortilla-de-chancho" },
        { n: "Frejolito con chancho", p: 17, img: "carta/frejolito-con-chancho", nota: { es: "no lleva chaufa", en: "no fried rice" } },
        { n: "Tallarín con chancho", p: 17, img: "carta/tallarin-con-chancho" },
        { n: "Combinado de chancho", p: 19, img: "carta/combinado-de-chancho" },
      ]},
      { t: { es: "Platos dulces", en: "Sweet & sour" }, items: [
        { n: "Chancho cruyoc", p: 18, img: "carta/chancho-cruyoc" },
        { n: "Chancho con piña y durazno", p: 17, img: "carta/chancho-con-pina-y-durazno" },
        { n: "Chancho en salsa agridulce", p: 18, img: "carta/chancho-en-salsa-agridulce" },
      ]},
    ],
  },
  {
    id: "langostino",
    t: { es: "Langostino", en: "Prawns" },
    zh: "虾",
    foto: "carta/langostino-con-verduras",
    grupos: [
      { t: { es: "Platos salados", en: "Savory" }, items: [
        { n: "Langostino con verduras", p: 18, img: "carta/langostino-con-verduras" },
        { n: "Langostino con salsa de ostión", p: 19, img: "carta/langostino-con-salsa-de-ostion" },
        { n: "Langostino al ajo", p: 19, img: "carta/langostino-al-ajo" },
        { n: "Tortilla de langostino", p: 19, img: "carta/tortilla-de-langostino" },
        { n: "Frejolito con langostino", p: 19, img: "carta/frejolito-con-langostino" },
        { n: "Tallarín con langostino", p: 20, img: "carta/tallarin-con-langostino", nota: { es: "no lleva chaufa", en: "no fried rice" } },
        { n: "Combinado de langostino", p: 20, img: "carta/combinado-de-langostino" },
        { n: "Chicharrón de langostino", p: 26, img: "carta/chicharron-de-langostino" },
      ]},
      { t: { es: "Platos dulces", en: "Sweet & sour" }, items: [
        { n: "Langostino con piña y durazno", p: 20, img: "carta/langostino-con-pina-y-durazno" },
        { n: "Langostino salsa agridulce", p: 20, img: "carta/langostino-salsa-agridulce" },
      ]},
    ],
  },
  {
    id: "carne",
    t: { es: "Carne", en: "Beef" },
    zh: "牛",
    foto: "carta/lomo-saltado",
    grupos: [
      { t: { es: "Platos salados", en: "Savory" }, items: [
        { n: "Lomo saltado", p: 17, img: "carta/lomo-saltado" },
        { n: "Tallarín saltado", p: 19, img: "hero/tallarin" },
        { n: "Carne con verduras", p: 16, img: "carta/carne-con-verduras" },
        { n: "Carne con salsa de ostión", p: 16, img: "carta/carne-con-salsa-de-ostion" },
        { n: "Tallarín con carne", p: 17, img: "carta/tallarin-con-carne", nota: { es: "no lleva chaufa", en: "no fried rice" } },
        { n: "Tortilla de carne", p: 16, img: "carta/tortilla-de-carne" },
        { n: "Combinado de carne", p: 19, img: "carta/combinado-de-carne" },
      ]},
      { t: { es: "Platos dulces", en: "Sweet & sour" }, items: [
        { n: "Carne con piña y durazno", p: 17, img: "carta/carne-con-pina-y-durazno" },
        { n: "Carne con salsa agridulce", p: 17, img: "carta/carne-con-salsa-agridulce" },
      ]},
    ],
  },
  {
    id: "sopas",
    t: { es: "Sopas", en: "Soups" },
    zh: "汤",
    foto: "carta/sopa-mifan",
    grupos: [{ items: [
      { n: "Sopa MiFan", p: 13, img: "carta/sopa-mifan" },
      { n: "Dieta de pollo", p: 10, img: "carta/dieta-de-pollo" },
      { n: "Sopa wantan", p: 10, img: "hero/sopa" },
      { n: "Sopa womin", p: 9, img: "carta/sopa-womin" },
      { n: "Sopa pac pow", p: 11, img: "carta/sopa-pac-pow" },
      { n: "Sopa salvaje especial", p: 13, img: "carta/sopa-salvaje-especial", nota: { es: "picante 🌶️", en: "spicy 🌶️" } },
    ]}],
  },
  {
    id: "bebidas",
    t: { es: "Bebidas", en: "Drinks" },
    zh: "饮料",
    foto: "carta/te-frutos-rojos",
    grupos: [
      { t: { es: "Bebidas", en: "Drinks" }, items: [
        { n: "Limonada clásica", p: 10, img: "carta/limonada-clasica" },
        { n: "Limonada mimosa pink", p: 13, img: "carta/limonada-mimosa-pink" },
        { n: "Limonada zakura", p: 13, img: "hero/zakura" },
        { n: "Limonada blue curaçao", p: 13, img: "carta/limonada-blue-curacao" },
        { n: "Limonada cocardo", p: 13, img: "carta/limonada-cocardo" },
        { n: "Maraculimón", p: 15, img: "carta/maraculimon" },
        { n: "Maracuyá", p: 12, img: "carta/maracuya" },
        { n: "Maracuyá mimosa pink", p: 15, img: "carta/maracuya-mimosa-pink" },
      ]},
      { t: { es: "Gaseosas artesanales", en: "Craft sodas" }, items: [
        { n: "Gaseosa curaçao blue", p: 6.5, img: "carta/gaseosa-curacao-blue" },
        { n: "Gaseosa zakura", p: 6.5, img: "carta/gaseosa-zakura" },
        { n: "Gaseosa cocardo", p: 6.5, img: "carta/gaseosa-cocardo" },
        { n: "Gaseosa manzana", p: 6.5, img: "carta/gaseosa-manzana" },
        { n: "Gaseosa menta", p: 6.5, img: "carta/gaseosa-menta" },
        { n: "Gaseosa maracuyá", p: 6.5, img: "carta/gaseosa-maracuya" },
      ]},
      { t: { es: "Infusiones", en: "Teas & infusions" }, items: [
        { n: "Té jazmín chino", p: 4, img: "carta/te-jazmin-chino", te: ["#e3c46a", "🌸"] },
        { n: "Té verde", p: 4, img: "carta/te-verde", te: ["#9bbf4a", "🍃"] },
        { n: "Té frutos rojos", p: 4, img: "carta/te-frutos-rojos", te: ["#b3202e", "🍓"] },
        { n: "Té de naranja", p: 3, img: "carta/te-de-naranja", te: ["#e0892a", "🍊"] },
        { n: "Té manzanilla", p: 3, img: "carta/te-manzanilla", te: ["#f0c43c", "🌼"] },
        { n: "Té canela y clavo", p: 3, img: "carta/te-canela-y-clavo", te: ["#a0521e", "🪵"] },
        { n: "Anís", p: 3, img: "carta/anis", te: ["#d9c48c", "⭐"] },
        { n: "Hierba luisa", p: 3, img: "carta/hierba-luisa", te: ["#c7d36a", "🌿"] },
      ]},
    ],
  },
];
