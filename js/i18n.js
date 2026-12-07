(() => {
  const STORAGE_KEY = "gg_lang";

  const TEXT = {
    es: {
      "title.index": "GG Global Foods | Papas fritas congeladas al mayor",
      "title.nosotros": "Sobre nosotros | GG Global Foods",
      "title.producto": "Presentaciones | GG Global Foods",
      "title.comprar": "Comprar | GG Global Foods",
      "title.contacto": "Contacto | GG Global Foods",

      "skip": "Saltar al contenido",
      "nav.menu": "Menú",
      "nav.home": "Inicio",
      "nav.about": "Nosotros",
      "nav.product": "Producto",
      "nav.inspiration": "Inspiración",
      "nav.distribution": "Distribución",
      "nav.buy": "Comprar",
      "nav.intl": "International Sales",
      "nav.cta": "Contáctanos",
      "wa.float.aria": "Escríbenos por WhatsApp",

      "footer.desc": "Importación y distribución al mayor de papas fritas congeladas en Venezuela.",
      "footer.nav": "Navegación:",
      "footer.social": "Redes sociales:",
      "footer.rights": "© 2026 GG Global Foods. Todos los derechos reservados.",
      "footer.powered": "Desarrollado con 💜 por",

      "home.hero.l1": "Papas fritas",
      "home.hero.l2": "congeladas.",
      "home.hero.tag": "¡Que nunca falten las papas!",
      "home.hero.copy": "Importamos y distribuimos papas fritas congeladas para restaurantes, supermercados y negocios gastronómicos en Venezuela.",
      "home.hero.btn": "Conoce nuestras papas",

      "home.attr.1a": "Corte",
      "home.attr.1b": "uniforme",
      "home.attr.2a": "Producto",
      "home.attr.2b": "congelado",
      "home.attr.3a": "Somos",
      "home.attr.3b": "fabricantes",
      "home.attr.4a": "Importación",
      "home.attr.4b": "directa",
      "home.attr.5a": "Distribución",
      "home.attr.5b": "al mayor",

      "home.about.l1": "Mucho gusto, somos",
      "home.about.copy": "Somos una empresa venezolana especializada en la importación y distribución de papas fritas congeladas. Abastecemos a los negocios que hacen de las papas parte de su menú o de sus anaqueles.",
      "home.about.btn": "Conoce más sobre nosotros",

      "home.fries.l1": "Nuestras",
      "home.fries.l2": "papas.",
      "home.fries.copy": "Largas, doradas y crujientes. De esas que empiezas a comer antes de que llegue el resto del plato.",
      "home.fries.btn": "Consulta nuestras presentaciones",
      "home.fries.f1": "Corte largo y uniforme (10 cm)",
      "home.fries.f2": "Textura crujiente",
      "home.fries.f3": "Sabor a papa",
      "home.fries.f4": "Ideales para distintas preparaciones",

      "home.insp.eyebrow": "¿QUÉ SE TE ANTOJA HOY?",
      "home.insp.l1": "Un producto,",
      "home.insp.l2": "mil posibilidades.",
      "home.insp.copy": "Con hamburguesas, carnes, queso fundido o tu salsa favorita. Las papas las ponemos nosotros, el resto queda en manos de tu cocina.",
      "home.insp.c1": "Hamburguesas clásicas",
      "home.insp.c2": "Cortes a la parrilla",
      "home.insp.c3": "Cheddar y tocineta",
      "home.insp.c4": "Ración para compartir",
      "home.insp.c5": "Alitas y tenders",
      "home.insp.c6": "Pepitos y gourmet",
      "home.insp.c7": "Salchipapas especiales",
      "home.insp.c8": "Parmesano y hierbas",

      "home.cta.l1": "Hagamos negocios.",
      "home.cta.l2": "Tus próximas papas",
      "home.cta.l3": "pueden ser",
      "home.cta.copy": "¿Tienes un restaurante, supermercado o negocio de distribución? Consulta nuestras presentaciones, disponibilidad y precios al mayor.",
      "home.cta.btn": "Quiero distribuir GG",

      "modal.prev": "Anterior",
      "modal.next": "Siguiente",
      "modal.close": "Cerrar imagen",
      "modal.closeVideo": "Cerrar video",
      "modal.imgPrev": "Imagen anterior",
      "modal.imgNext": "Imagen siguiente",

      "about.hero.eyebrow": "Sobre nosotros",
      "about.hero.l1": "Mucho gusto,",
      "about.hero.l2": "somos",
      "about.hero.copy": "Importamos y distribuimos papas fritas congeladas para los negocios que hacen de las papas parte de su menú o de sus anaqueles.",
      "about.essence.title": "Nuestra esencia",
      "about.essence.copy": "Conectamos a restaurantes, supermercados y negocios gastronómicos de Venezuela con un producto confiable, versátil y siempre listo para servir.",
      "about.essence.p1": "Abastecimiento confiable",
      "about.essence.p2": "Alcance nacional",
      "about.essence.p3": "Un aliado para tu cocina",
      "about.work.l1": "Así",
      "about.work.l2": "trabajamos.",
      "about.work.copy": "Conoce de cerca el proceso, la planta y el cuidado detrás de nuestras papas.",
      "about.cta.l1": "¿Quieres conocer",
      "about.cta.l2": "más de nuestras papas?",
      "about.cta.copy": "Hablemos y te contamos nuestras presentaciones y condiciones comerciales.",
      "about.cta.btn": "Contáctanos ahora",

      "prod.hero.eyebrow": "Nuestro producto",
      "prod.hero.l1": "Presentaciones",
      "prod.hero.l2": "de nuestras",
      "prod.hero.l3": "papas",
      "prod.hero.copy": "El mismo sabor y textura, ahora en dos presentaciones que se adaptan a tu negocio.",
      "prod.hero.badge": "Producto congelado",
      "prod.choose.l1": "Elige la presentación",
      "prod.choose.l2": "que necesitas",
      "prod.w1": "Ideal para restaurantes, cocinas industriales y alto consumo.",
      "prod.w2": "Una opción práctica para negocios, cafés y menús más pequeños.",
      "prod.cta.l1": "¿Listo para abastecer",
      "prod.cta.l2": "tu negocio?",
      "prod.cta.copy": "Consulta disponibilidad, precios y condiciones al mayor para restaurantes, supermercados y distribuidores.",
      "prod.cta.p1": "Bolsas de 2.5 kg y 1 kg",
      "prod.cta.p2": "Distribución al mayor en Venezuela",
      "prod.cta.btn": "Quiero más información",

      "buy.hero.eyebrow": "Compra a tu medida",
      "buy.hero.l1": "Compra las papas",
      "buy.hero.l2": "que buscas.",
      "buy.hero.copy": "Desde una compra particular o para tu puesto de comida rápida hasta cortes específicos por contenedores o ventas internacionales. Arma tu solicitud en segundos y te atendemos por WhatsApp.",
      "buy.tab.nat": "Compras Venezuela",
      "buy.tab.intl": "International Sales",
      "buy.title1": "Arma tu",
      "buy.title2": "pedido",
      "buy.subtitle": "Elige lo que necesitas o escribe tu corte y volumen exacto. Aunque busques una especificación especial, la recibimos y gestionamos por WhatsApp.",
      "buy.s1": "1. ¿Para quién compras?",
      "buy.s1.ph": "Selecciona arriba o escribe (ej. particular, food truck, cadena...)",
      "buy.chip.p1": "Particular",
      "buy.chip.p1v": "Particular (compra personal)",
      "buy.chip.p2": "Perro calentero",
      "buy.chip.p2v": "Perro calentero",
      "buy.chip.p3": "Hamburguesería",
      "buy.chip.p3v": "Hamburguesería",
      "buy.chip.p4": "Comida rápida",
      "buy.chip.p4v": "Comida rápida",
      "buy.chip.p5": "Restaurante / Hotel",
      "buy.chip.p5v": "Restaurante / Hotel",
      "buy.chip.p6": "Supermercado / Distribuidor",
      "buy.chip.p6v": "Supermercado / Distribuidor",
      "buy.chip.p7": "Corporativo",
      "buy.chip.p7v": "Compra corporativa",
      "buy.s2": "2. ¿Qué tipo o corte de papa buscas?",
      "buy.s2.ph": "Especifica el corte o tipo (ej. 5 mm, rizada, 10 cm...)",
      "buy.s2.hint": "¿Buscas un corte distinto al tradicional (10 cm)? Escríbelo aquí — también cotizamos e importamos bajo pedido.",
      "buy.chip.c1": "Clásica GG (10 cm)",
      "buy.chip.c1v": "Clásica GG (10 cm uniforme)",
      "buy.chip.c2": "Delgada 5 mm",
      "buy.chip.c2v": "Corte delgado 5 mm",
      "buy.chip.c3": "Media 7 mm",
      "buy.chip.c3v": "Corte medio 7 mm",
      "buy.chip.c4": "Gruesa / Steak",
      "buy.chip.c4v": "Corte grueso / Steakhouse",
      "buy.chip.c5": "Otro corte / a pedido",
      "buy.s3": "3. ¿Qué presentación o volumen necesitas?",
      "buy.s3.ph": "Ej. 2 bolsas de 1 kg, 10 cajas, 2 contenedores al mes...",
      "buy.chip.v1": "Para probar (1 kg)",
      "buy.chip.v1v": "Para probar (1 kg)",
      "buy.chip.v2": "Bolsa 2.5 kg",
      "buy.chip.v2v": "Bolsa 2.5 kg",
      "buy.chip.v3": "Por cajas / bultos",
      "buy.chip.v3v": "Varias cajas / bultos",
      "buy.chip.v4": "Por contenedores",
      "buy.chip.v4v": "Contenedores mensuales (corporativo)",
      "buy.loc.title": "4. Tu ubicación (ciudad o GPS)",
      "buy.loc.gps": "Usar mi ubicación actual",
      "buy.loc.city": "Ciudad *",
      "buy.loc.cityPh": "Ej. Valencia, Caracas, Maracay...",
      "buy.loc.zone": "Zona o sector *",
      "buy.loc.zonePh": "Ej. El Viñedo, Las Mercedes...",
      "buy.name": "Tu nombre o local",
      "buy.namePh": "Ej. Carlos / Burger Express",
      "buy.notes": "Notas o frecuencia",
      "buy.notesPh": "Ej. Compra semanal, entrega este viernes...",
      "buy.submit": "Enviar pedido por WhatsApp",
      "buy.fb.title": "¡Solicitud lista!",
      "buy.fb.desc": "Cópiala o envíala directo a nuestro WhatsApp de compras:",
      "buy.copy": "Copiar pedido",

      "buy.aside.eyebrow": "Compra abierta y directa",
      "buy.aside.h3": "La papa que buscas, al volumen que necesites",
      "buy.aside.p": "Atendemos desde compras personales o pruebas para comida rápida hasta importaciones a medida por contenedores o exportación internacional.",
      "buy.aside.li1": "Papas largas de 10 cm o medidas especiales a pedido",
      "buy.aside.li2": "Desde 1 bolsa hasta contenedores mensuales corporativos",
      "buy.aside.li3": "Logística en Venezuela y despachos internacionales",
      "buy.aside.btn": "Ir directo a WhatsApp",

      "contact.hero.eyebrow": "Contacto",
      "contact.hero.l1": "Hablemos de",
      "contact.hero.l2": "papas.",
      "contact.hero.copy": "Cuéntanos sobre tu restaurante, supermercado o distribuidora. Nuestro equipo comercial en Venezuela está listo para atenderte.",
      "contact.form.h2a": "Solicita información",
      "contact.form.h2b": "al mayor",
      "contact.form.sub": "Completa tus datos y te responderemos con disponibilidad, presentaciones y condiciones comerciales.",
      "contact.name": "Nombre y apellido *",
      "contact.namePh": "Tu nombre",
      "contact.biz": "Nombre del negocio *",
      "contact.bizPh": "Restaurante, supermercado...",
      "contact.type": "Tipo de negocio",
      "contact.opt.1": "Comida rápida",
      "contact.opt.2": "Perro calentero",
      "contact.opt.3": "Hamburguesería",
      "contact.opt.4": "Restaurante",
      "contact.opt.5": "Supermercado / Automercado",
      "contact.opt.6": "Distribuidor / Mayorista",
      "contact.opt.7": "Hotel / Catering",
      "contact.opt.8": "Particular (compra personal)",
      "contact.opt.9": "Otro",
      "contact.pack": "Presentación de interés",
      "contact.pack.1": "Ambas (2.5 kg y 1 kg)",
      "contact.pack.2": "2.5 kg (alto consumo)",
      "contact.pack.3": "1 kg (práctica)",
      "contact.city": "Ciudad / Estado",
      "contact.cityPh": "Ej. Caracas, Valencia, Maracaibo...",
      "contact.msg": "Mensaje o volumen estimado",
      "contact.msgPh": "Cuéntanos qué necesitas para tu cocina o anaquel...",
      "contact.submit": "Enviar consulta",
      "contact.fb.title": "¡Consulta lista!",
      "contact.fb.desc": "Copia el resumen o envíalo directamente a nuestro equipo comercial:",
      "contact.copy": "Copiar mensaje",
      "contact.aside.eyebrow": "Atención directa",
      "contact.aside.h3": "¿Prefieres hablar de una vez?",
      "contact.aside.p": "Escríbenos por WhatsApp para consultar stock inmediato y condiciones de compra.",
      "contact.aside.li1": "Bolsas de 2.5 kg y 1 kg",
      "contact.aside.li2": "Cadena de frío garantizada",
      "contact.aside.li3": "Distribución al mayor en Venezuela",
      "contact.aside.btn": "Escríbenos por WhatsApp",

      "rt.copied": "¡Mensaje copiado!",
      "rt.geoUnsupported": "Tu navegador no permite detectar GPS automáticamente; escribe tu ciudad y zona abajo.",
      "rt.geoRequesting": "Solicitando permiso de ubicación...",
      "rt.geoReady": "Ubicación GPS lista ({lat}, {lng}). Se incluirá el pin de mapa al ir a WhatsApp.",
      "rt.geoDenied": "No se activó el GPS. Escribe tu ciudad y sector abajo para coordinar por WhatsApp.",
      "rt.wa.general": "¡Hola, GG Global Foods! Me gustaría recibir información sobre sus productos.",
      "rt.wa.producto": "¡Hola! Quisiera conocer las presentaciones y precios de sus papas fritas congeladas.",
      "rt.wa.distribucion": "¡Hola! Estoy interesado en comercializar las papas GG en mi negocio. Quisiera recibir información sobre las condiciones de compra al mayor.",
      "rt.wa.comprar": "¡Hola, GG Global Foods! Quiero comprar sus papas fritas congeladas y saber cómo coordinar la entrega en mi ciudad."
    },

    en: {
      "title.index": "GG Global Foods | Wholesale Frozen French Fries",
      "title.nosotros": "About Us | GG Global Foods",
      "title.producto": "Presentations | GG Global Foods",
      "title.comprar": "Buy & International Sales | GG Global Foods",
      "title.contacto": "Contact | GG Global Foods",

      "skip": "Skip to content",
      "nav.menu": "Menu",
      "nav.home": "Home",
      "nav.about": "About Us",
      "nav.product": "Product",
      "nav.inspiration": "Inspiration",
      "nav.distribution": "Distribution",
      "nav.buy": "Buy",
      "nav.intl": "International Sales",
      "nav.cta": "Contact Us",
      "wa.float.aria": "Chat with us on WhatsApp",

      "footer.desc": "Wholesale import and distribution of frozen French fries across Venezuela and international markets.",
      "footer.nav": "Navigation:",
      "footer.social": "Social Media:",
      "footer.rights": "© 2026 GG Global Foods. All rights reserved.",
      "footer.powered": "Powered with 💜 by",

      "home.hero.l1": "Frozen",
      "home.hero.l2": "French fries.",
      "home.hero.tag": "Never run out of fries!",
      "home.hero.copy": "We manufacture, import, and distribute premium 10 cm frozen French fries for restaurants, supermarkets, and foodservice businesses.",
      "home.hero.btn": "Explore our fries",

      "home.attr.1a": "Uniform",
      "home.attr.1b": "10 cm cut",
      "home.attr.2a": "Frozen",
      "home.attr.2b": "product",
      "home.attr.3a": "We are",
      "home.attr.3b": "manufacturers",
      "home.attr.4a": "Direct",
      "home.attr.4b": "import",
      "home.attr.5a": "Wholesale",
      "home.attr.5b": "distribution",

      "home.about.l1": "Nice to meet you, we're",
      "home.about.copy": "We specialize in importing and distributing frozen French fries, supplying businesses that make crisp golden fries a staple of their menu or retail shelves.",
      "home.about.btn": "Learn more about us",

      "home.fries.l1": "Our",
      "home.fries.l2": "fries.",
      "home.fries.copy": "Long 10 cm straight cut, golden, and crispy—the kind you start eating before the rest of the plate arrives.",
      "home.fries.btn": "See pack sizes",
      "home.fries.f1": "Long uniform cut (10 cm)",
      "home.fries.f2": "Crispy texture",
      "home.fries.f3": "Rich real-potato flavor",
      "home.fries.f4": "Versatile for any kitchen style",

      "home.insp.eyebrow": "WHAT ARE YOU CRAVING TODAY?",
      "home.insp.l1": "One product,",
      "home.insp.l2": "a thousand ways.",
      "home.insp.copy": "With burgers, grilled steaks, melted cheese, or your house sauce. We bring the fries; your kitchen does the rest.",
      "home.insp.c1": "Classic burgers",
      "home.insp.c2": "Steakhouse cuts",
      "home.insp.c3": "Cheddar & bacon",
      "home.insp.c4": "Sharing platters",
      "home.insp.c5": "Wings & tenders",
      "home.insp.c6": "Sub & gourmet",
      "home.insp.c7": "Loaded salchipapas",
      "home.insp.c8": "Parmesan & herbs",

      "home.cta.l1": "Let's do business.",
      "home.cta.l2": "Your next fries",
      "home.cta.l3": "can be",
      "home.cta.copy": "Own a restaurant, supermarket, or distribution business? Ask about pack sizes, stock availability, and wholesale pricing.",
      "home.cta.btn": "Distribute GG Fries",

      "modal.prev": "Previous",
      "modal.next": "Next",
      "modal.close": "Close image",
      "modal.closeVideo": "Close video",
      "modal.imgPrev": "Previous image",
      "modal.imgNext": "Next image",

      "about.hero.eyebrow": "About us",
      "about.hero.l1": "Nice to meet",
      "about.hero.l2": "you, we're",
      "about.hero.copy": "We manufacture, import, and distribute frozen French fries for restaurants, supermarkets, and commercial buyers.",
      "about.essence.title": "Our essence",
      "about.essence.copy": "We connect restaurants, supermarkets, and foodservice brands with reliable, consistent, ready-to-fry golden potatoes.",
      "about.essence.p1": "Reliable supply",
      "about.essence.p2": "Nationwide reach",
      "about.essence.p3": "A partner for your kitchen",
      "about.work.l1": "How we",
      "about.work.l2": "work.",
      "about.work.copy": "Take a closer look at our plant, sorting line, and quality control behind every batch.",
      "about.cta.l1": "Want to know",
      "about.cta.l2": "more about our fries?",
      "about.cta.copy": "Let's talk pack options, custom cuts, and wholesale terms.",
      "about.cta.btn": "Contact us now",

      "prod.hero.eyebrow": "Our product",
      "prod.hero.l1": "Pack sizes",
      "prod.hero.l2": "made for your",
      "prod.hero.l3": "fries",
      "prod.hero.copy": "The same 10 cm golden crispness, available in two practical bag weights built for any volume.",
      "prod.hero.badge": "Frozen product",
      "prod.choose.l1": "Choose the bag size",
      "prod.choose.l2": "you need",
      "prod.w1": "Ideal for restaurants, industrial kitchens, and high-volume service.",
      "prod.w2": "A practical format for smaller venues, cafes, and retail freezers.",
      "prod.cta.l1": "Ready to stock",
      "prod.cta.l2": "your business?",
      "prod.cta.copy": "Check stock availability, wholesale pricing, and container export terms.",
      "prod.cta.p1": "2.5 kg & 1 kg bags",
      "prod.cta.p2": "Wholesale & international export",
      "prod.cta.btn": "Request more info",

      "buy.hero.eyebrow": "Tailored Orders & Export",
      "buy.hero.l1": "Order the fries",
      "buy.hero.l2": "you need.",
      "buy.hero.copy": "From single sample bags and fast-food spots in Venezuela to custom cuts by the container worldwide. Build your order in seconds and send it via WhatsApp.",
      "buy.tab.nat": "Venezuela Orders",
      "buy.tab.intl": "International Sales",
      "buy.title1": "Build your",
      "buy.title2": "order",
      "buy.subtitle": "Pick a preset or type your exact cut and volume. Even if you need custom specs, we receive and quote it directly on WhatsApp.",
      "buy.s1": "1. Who is ordering?",
      "buy.s1.ph": "Select above or type (e.g. personal, food truck, chain...)",
      "buy.chip.p1": "Personal",
      "buy.chip.p1v": "Personal order",
      "buy.chip.p2": "Hot dog stand",
      "buy.chip.p2v": "Hot dog stand",
      "buy.chip.p3": "Burger joint",
      "buy.chip.p3v": "Burger joint",
      "buy.chip.p4": "Fast food",
      "buy.chip.p4v": "Fast food",
      "buy.chip.p5": "Restaurant / Hotel",
      "buy.chip.p5v": "Restaurant / Hotel",
      "buy.chip.p6": "Supermarket / Distributor",
      "buy.chip.p6v": "Supermarket / Distributor",
      "buy.chip.p7": "Corporate",
      "buy.chip.p7v": "Corporate / Container buyer",
      "buy.s2": "2. What fry cut or type are you looking for?",
      "buy.s2.ph": "Specify cut or size (e.g. 5 mm, crinkle, 10 cm...)",
      "buy.s2.hint": "Need a non-standard cut? Write it here — we quote and manufacture custom specs.",
      "buy.chip.c1": "Classic GG (10 cm)",
      "buy.chip.c1v": "Classic GG (10 cm straight cut)",
      "buy.chip.c2": "Slim 5 mm",
      "buy.chip.c2v": "Slim 5 mm shoestring",
      "buy.chip.c3": "Medium 7 mm",
      "buy.chip.c3v": "Medium 7 mm cut",
      "buy.chip.c4": "Thick / Steak",
      "buy.chip.c4v": "Thick / Steakhouse cut",
      "buy.chip.c5": "Custom cut / On request",
      "buy.s3": "3. Pack size or volume needed?",
      "buy.s3.ph": "e.g. 2 bags of 1 kg, 10 cases, 2 containers/month...",
      "buy.chip.v1": "Trial bag (1 kg)",
      "buy.chip.v1v": "Trial bag (1 kg)",
      "buy.chip.v2": "2.5 kg Bag",
      "buy.chip.v2v": "2.5 kg Bag",
      "buy.chip.v3": "Cases / Cartons",
      "buy.chip.v3v": "Multiple cases / cartons",
      "buy.chip.v4": "Containers",
      "buy.chip.v4v": "Monthly containers (corporate)",
      "buy.loc.title": "4. Your location (city or GPS)",
      "buy.loc.gps": "Use my current location",
      "buy.loc.city": "City *",
      "buy.loc.cityPh": "e.g. Valencia, Caracas, Maracay...",
      "buy.loc.zone": "Area / District *",
      "buy.loc.zonePh": "e.g. El Vinedo, Las Mercedes...",
      "buy.name": "Your name or business",
      "buy.namePh": "e.g. John / Burger Express",
      "buy.notes": "Notes or schedule",
      "buy.notesPh": "e.g. Weekly delivery starting Friday...",
      "buy.submit": "Send order via WhatsApp",
      "buy.fb.title": "Order request ready!",
      "buy.fb.desc": "Copy or send directly to our sales WhatsApp:",
      "buy.copy": "Copy order",

      "buy.aside.eyebrow": "Open & Direct Buying",
      "buy.aside.h3": "The exact cut you want, at any scale",
      "buy.aside.p": "From single-bag kitchen trials in Venezuela to monthly reefer containers and international export orders.",
      "buy.aside.li1": "10 cm long fries plus custom mm cuts on request",
      "buy.aside.li2": "From 1 trial bag up to monthly containers",
      "buy.aside.li3": "Venezuela logistics & international export quotes",
      "buy.aside.btn": "Open WhatsApp directly",

      "contact.hero.eyebrow": "Contact",
      "contact.hero.l1": "Let's talk",
      "contact.hero.l2": "fries.",
      "contact.hero.copy": "Tell us about your restaurant, supermarket, or distribution business. Our commercial team is ready to help.",
      "contact.form.h2a": "Request wholesale",
      "contact.form.h2b": "pricing",
      "contact.form.sub": "Fill out your details and we will reply with stock availability, pack options, and commercial terms.",
      "contact.name": "Full name *",
      "contact.namePh": "Your name",
      "contact.biz": "Business name *",
      "contact.bizPh": "Restaurant, supermarket...",
      "contact.type": "Business type",
      "contact.opt.1": "Fast food",
      "contact.opt.2": "Hot dog stand",
      "contact.opt.3": "Burger joint",
      "contact.opt.4": "Restaurant",
      "contact.opt.5": "Supermarket / Grocery",
      "contact.opt.6": "Distributor / Wholesaler",
      "contact.opt.7": "Hotel / Catering",
      "contact.opt.8": "Personal buyer",
      "contact.opt.9": "Other",
      "contact.pack": "Pack size of interest",
      "contact.pack.1": "Both (2.5 kg & 1 kg)",
      "contact.pack.2": "2.5 kg (high volume)",
      "contact.pack.3": "1 kg (convenient)",
      "contact.city": "City / Region",
      "contact.cityPh": "e.g. Caracas, Valencia, Miami...",
      "contact.msg": "Message or estimated volume",
      "contact.msgPh": "Tell us what your kitchen or shelf needs...",
      "contact.submit": "Send inquiry",
      "contact.fb.title": "Inquiry ready!",
      "contact.fb.desc": "Copy the summary or send it directly to our commercial team:",
      "contact.copy": "Copy message",
      "contact.aside.eyebrow": "Direct Support",
      "contact.aside.h3": "Prefer to chat right away?",
      "contact.aside.p": "Message us on WhatsApp to check live inventory and wholesale terms.",
      "contact.aside.li1": "2.5 kg & 1 kg bags",
      "contact.aside.li2": "Guaranteed cold chain",
      "contact.aside.li3": "Wholesale & export logistics",
      "contact.aside.btn": "Message us on WhatsApp",

      "rt.copied": "Message copied!",
      "rt.geoUnsupported": "Your browser cannot detect GPS automatically; enter your city and area below.",
      "rt.geoRequesting": "Requesting location permission...",
      "rt.geoReady": "GPS location ready ({lat}, {lng}). Map pin will be attached in WhatsApp.",
      "rt.geoDenied": "GPS was not enabled. Type your city and area below to coordinate via WhatsApp.",
      "rt.wa.general": "Hello GG Global Foods! I would like to receive information about your frozen French fries.",
      "rt.wa.producto": "Hello! I would like to know pack sizes and pricing for your frozen French fries.",
      "rt.wa.distribucion": "Hello! I am interested in distributing GG fries in my business. Please share wholesale terms.",
      "rt.wa.comprar": "Hello GG Global Foods! I want to order/test your frozen French fries and coordinate delivery in my city."
    }
  };

  let currentLang = "es";
  const listeners = new Set();

  function detectInitialLang() {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "en" || param === "es") return param;
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es") return saved;
    } catch (_) {}
    return "es";
  }

  function t(key, vars) {
    const dict = TEXT[currentLang] || TEXT.es;
    let str = dict[key] ?? TEXT.es[key] ?? "";
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replaceAll(`{${k}}`, String(v));
      });
    }
    return str;
  }

  function applyTranslations() {
    const dict = TEXT[currentLang] || TEXT.es;
    document.documentElement.lang = currentLang;

    const pageMatch = document.body.className.match(/page-(home|nosotros|producto|comprar|contacto)/);
    if (pageMatch) {
      const pageKey = pageMatch[1] === "home" ? "index" : pageMatch[1];
      const titleStr = dict[`title.${pageKey}`];
      if (titleStr) document.title = titleStr;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && key in dict) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && key in dict) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && key in dict) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-caption]").forEach((el) => {
      const key = el.getAttribute("data-i18n-caption");
      if (key && key in dict) el.setAttribute("data-caption", dict[key]);
    });

    document.querySelectorAll("[data-i18n-chip]").forEach((el) => {
      const key = el.getAttribute("data-i18n-chip");
      if (!key || !(key in dict)) return;
      const oldVal = el.getAttribute("data-chip-value") || "";
      const newVal = dict[key];
      el.setAttribute("data-chip-value", newVal);
      const group = el.getAttribute("data-chip-for");
      if (group) {
        const input = el.closest("form")?.querySelector(`[data-chip-target="${group}"]`);
        if (input && input.value.trim() === oldVal && oldVal !== "") {
          input.value = newVal;
        }
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    listeners.forEach((cb) => cb(currentLang));
  }

  function setLang(lang) {
    if (lang !== "es" && lang !== "en") return;
    currentLang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    applyTranslations();
  }

  function wireSwitch() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang-btn");
        if (next) setLang(next);
      });
    });
  }

  currentLang = detectInitialLang();
  window.GG_I18N = {
    getLang: () => currentLang,
    setLang,
    t,
    applyTranslations,
    onLangChange: (cb) => listeners.add(cb)
  };

  wireSwitch();
  applyTranslations();
})();
