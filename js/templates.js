// Catálogo oficial de las 24 Plantillas Exclusivas de EvaMakeR (Motor Universal v2)
window.EVAMAKER_CATEGORIES = [
  { id: 'all', label: 'Todas (24)' },
  { id: 'comida', label: '1. Comidas y Locales (5)' },
  { id: 'comercio', label: '2. Comercios Especializados (6)' },
  { id: 'servicios', label: '3. Servicios y Oficios (5)' },
  { id: 'blogs', label: '4. Blogs y Educación (4)' },
  { id: 'marca', label: '5. Marca, Comunidad y Libre (4)' }
];

function mkItem(id, menu, submenu, title, desc, price, btnText, url, fullContent) {
  return {
    id: id,
    menu: menu || '',
    submenu: submenu || '',
    title: title,
    desc: desc,
    fullContent: fullContent || '',
    price: price || '',
    btnText: btnText || 'Pedir',
    url: url || '',
    image: ''
  };
}

function mkTpl(cfg) {
  return {
    id: cfg.id,
    num: cfg.num,
    cat: cfg.cat,
    name: cfg.name,
    shortDesc: cfg.shortDesc,
    paletteId: cfg.paletteId,
    headerStyle: cfg.headerStyle || 'classic',
    menuLayout: cfg.menuLayout || 'horizontal',
    cardStyle: cfg.cardStyle || 'square',
    showCarousel: !!cfg.showCarousel,
    cinematicCarousel: !!cfg.cinematicCarousel,
    bgPreset: cfg.bgPreset || 'none',
    pageTransition: cfg.pageTransition || 'wipe_h',
    scrollReveal: cfg.scrollReveal !== undefined ? !!cfg.scrollReveal : true,
    menuCascade: cfg.menuCascade !== undefined ? !!cfg.menuCascade : true,
    glassCards: !!cfg.glassCards,
    marqueeEnabled: !!cfg.marqueeEnabled,
    marqueeText: cfg.marqueeText || ('🔥 ' + cfg.siteTitle + ' • Atención rápida desde tu celular • Pregunta por promociones de hoy'),
    showSearch: !!cfg.showSearch,
    showCookieBanner: !!cfg.showCookieBanner,
    cookieText: cfg.cookieText || 'Este sitio utiliza cookies locales para recordar tus preferencias y mejorar tu experiencia.',
    whatsappCart: cfg.whatsappCart !== undefined ? cfg.whatsappCart : true,
    affiliateNotice: !!cfg.affiliateNotice,
    imageHoverZoom: cfg.imageHoverZoom !== undefined ? !!cfg.imageHoverZoom : true,
    openLinksInNewTab: !!cfg.openLinksInNewTab,
    showThemeToggle: !!cfg.showThemeToggle,
    showReadingProgress: !!cfg.showReadingProgress,
    payments: Object.assign({
      paypalMe: '',
      paypalCurrency: 'USD',
      paypalLinkUrl: '',
      paypalLinkLabel: 'Dejar anticipo con PayPal / Tarjeta',
      altPayName: '',
      altPayUrl: '',
      bankInfo: ''
    }, cfg.payments || {}),
    data: {
      siteTitle: cfg.siteTitle !== undefined ? cfg.siteTitle : 'Mi Sitio Web',
      tagline: cfg.tagline !== undefined ? cfg.tagline : '',
      welcomeText: cfg.welcomeText !== undefined ? cfg.welcomeText : '',
      ctaText: cfg.ctaText !== undefined ? cfg.ctaText : 'Pedir por WhatsApp',
      ctaUrl: cfg.ctaUrl || '',
      whatsapp: cfg.whatsapp !== undefined ? cfg.whatsapp : '50370000000',
      phone: cfg.phone !== undefined ? cfg.phone : '+503 7000-0000',
      email: cfg.email !== undefined ? cfg.email : 'contacto@minegocio.com',
      location: cfg.location !== undefined ? cfg.location : 'San Salvador, El Salvador',
      hours: cfg.hours !== undefined ? cfg.hours : 'Lun a Sáb: 8:00 AM - 7:00 PM',
      copyright: cfg.copyright !== undefined ? cfg.copyright : ('© 2026 ' + cfg.siteTitle),
      socials: cfg.socials !== undefined ? cfg.socials : { facebook: 'https://facebook.com', instagram: 'https://instagram.com', tiktok: '', youtube: '' },
      menus: cfg.menus || [],
      carouselSlides: cfg.carouselSlides !== undefined ? cfg.carouselSlides : [
        { title: cfg.siteTitle, subtitle: cfg.tagline, image: '' },
        { title: 'Atención rápida y garantizada', subtitle: 'Haz tu consulta o pedido directo desde tu celular', image: '' }
      ],
      items: cfg.items || []
    }
  };
}

window.EVAMAKER_TEMPLATES = [
  // === CATEGORÍA 1: COMIDAS Y NEGOCIOS LOCALES (5) ===
  mkTpl({
    id: 'sabor_tradicional', num: 1, cat: 'comida',
    name: 'Sabor Tradicional',
    shortDesc: 'Pupuserías, comedores, atol y antojitos con pedido directo a WhatsApp y pagos.',
    paletteId: 'terracota', cardStyle: 'square', menuLayout: 'horizontal', whatsappCart: true,
    marqueeEnabled: true,
    marqueeText: '🔥 Pupusas recién hechas de maíz y arroz • Pedidos para llevar y a domicilio • Aceptamos pedidos anticipados',
    siteTitle: 'Pupusería La Bendición',
    tagline: 'Sabor tradicional salvadoreño hecho al momento',
    welcomeText: 'Preparamos pupusas de maíz y arroz con ingredientes frescos cada día. Explora nuestras secciones y arma tu pedido directo a WhatsApp.',
    menus: [
      { name: 'Pupusas', submenus: ['Maíz', 'Arroz', 'Especiales'] },
      { name: 'Bebidas', submenus: ['Frías', 'Calientes'] },
      { name: 'Promociones', submenus: ['Combos'] }
    ],
    items: [
      mkItem('i1', 'Pupusas', 'Maíz', 'Pupusa Revuelta Tradicional', 'Chicharrón artesanal, frijoles molidos y quesillo fresco con curtido casero y salsa de tomate.', '$1.00', 'Pedir'),
      mkItem('i2', 'Pupusas', 'Arroz', 'Pupusa de Queso con Loroco', 'Masa suave de arroz con abundante quesillo derretido y flor de loroco fresca.', '$1.15', 'Pedir'),
      mkItem('i3', 'Pupusas', 'Especiales', 'Pupusa Loca Familiar', 'Mezcla generosa de chicharrón, pollo, ayote, loroco, frijol y doble quesillo.', '$2.50', 'Pedir'),
      mkItem('i4', 'Bebidas', 'Frías', 'Horchata de Morro Artesanal', 'Receta tradicional preparada en casa con canela, morro y semillas tostadas.', '$1.50', 'Agregar'),
      mkItem('i5', 'Promociones', 'Combos', 'Combo Familiar (12 + Litro)', '12 pupusas a elección más 1 litro de horchata o chocolate caliente.', '$12.50', 'Quiero el combo')
    ]
  }),
  mkTpl({
    id: 'cafe_panaderia', num: 2, cat: 'comida',
    name: 'Café & Panadería',
    shortDesc: 'Cafeterías, reposterías y pan dulce artesanal con paleta Pistacho y carrusel.',
    paletteId: 'pistacho', cardStyle: 'vertical', showCarousel: true, whatsappCart: true,
    marqueeEnabled: true,
    marqueeText: '☕ Café de altura recién molido • Semita alta horneada hoy • Reserva tu pastel con anticipo en línea',
    siteTitle: 'Café & Semita Artesanal',
    tagline: 'Café de altura recién molido y horneado cada mañana',
    welcomeText: 'Disfruta nuestra selección de café salvadoreño, semita alta, quesadillas y postres de temporada listos para llevar.',
    menus: [
      { name: 'Café', submenus: ['Caliente', 'Frío'] },
      { name: 'Panadería', submenus: ['Dulce', 'Salado'] },
      { name: 'Postres', submenus: ['Pasteles'] }
    ],
    items: [
      mkItem('c1', 'Café', 'Caliente', 'Capuchino de Altura', 'Espresso doble con leche vaporizada y cacao orgánico.', '$2.75', 'Pedir'),
      mkItem('c2', 'Panadería', 'Dulce', 'Semita Alta de Piña', 'Receta casera con mermelada natural de piña y capa crujiente.', '$3.50', 'Pedir'),
      mkItem('c3', 'Postres', 'Pasteles', 'Cheesecake de Pistacho', 'Cremoso pastel frío con cobertura artesanal de pistacho tostado.', '$4.25', 'Pedir')
    ]
  }),
  mkTpl({
    id: 'parrilla_nocturna', num: 3, cat: 'comida',
    name: 'Parrilla Nocturna',
    shortDesc: 'Hamburguesas caseras, asados y comida rápida en estética oscura de alto impacto.',
    paletteId: 'parrilla_oscura', cardStyle: 'square', whatsappCart: true,
    siteTitle: 'Brasa & Burger House',
    tagline: 'Carne molida al día, carbón vivo y salsas de la casa',
    welcomeText: 'Hamburguesas artesanales sazonadas con especias naturales y cortes a la parrilla recién salidos del fuego.',
    menus: [
      { name: 'Hamburguesas', submenus: ['Clásicas', 'Dobles'] },
      { name: 'Parrilladas', submenus: ['Res', 'Pollo'] },
      { name: 'Extras', submenus: ['Papas', 'Bebidas'] }
    ],
    items: [
      mkItem('p1', 'Hamburguesas', 'Clásicas', 'Burger Artesanal de la Casa', 'Carne de res fresca con cilantro, cebolla caramelizada, queso cheddar y toque de chiltepe.', '$5.50', 'Pedir'),
      mkItem('p2', 'Parrilladas', 'Res', 'Churrasco Especial', '8 oz de carne a la brasa con casamiento, chirmol, aguacate y tortillas.', '$8.95', 'Pedir')
    ]
  }),
  mkTpl({
    id: 'mercado_fresco', num: 4, cat: 'comida',
    name: 'Mercado Fresco',
    shortDesc: 'Tiendas de barrio, fruterías y abarroterías con tarjetas en formato lista.',
    paletteId: 'esmeralda', cardStyle: 'horizontal', whatsappCart: true, showSearch: true,
    siteTitle: 'Abarrotería & Frutas El Sol',
    tagline: 'Productos frescos del día directo hasta tu casa',
    welcomeText: 'Haz tu lista de mercado desde el celular y te la preparamos para retirar o enviar a domicilio.',
    menus: [
      { name: 'Frutas y Verduras', submenus: ['Temporada', 'Canastas'] },
      { name: 'Abarrotes', submenus: ['Granos', 'Lácteos'] }
    ],
    items: [
      mkItem('m1', 'Frutas y Verduras', 'Temporada', 'Jocote Corona Fresco (Libra)', 'Seleccionado a mano, dulce y fresco del día.', '$1.75', 'Agregar'),
      mkItem('m2', 'Abarrotes', 'Granos', 'Frijol Rojo de Seda (2 lb)', 'Cosecha nueva, suave para cocinar.', '$2.60', 'Agregar')
    ]
  }),
  mkTpl({
    id: 'boutique_telas', num: 5, cat: 'comida',
    name: 'Boutique & Telas (Editorial)',
    shortDesc: 'Venta de telas, ropa y moda con diseño Editorial de impacto y cinta promocional.',
    paletteId: 'rosa_editorial', headerStyle: 'editorial', menuLayout: 'dock', cardStyle: 'vertical',
    showCarousel: true, marqueeEnabled: true,
    marqueeText: '✨ Nueva colección de lino y algodón • Envíos a todo el país • Descuento en compras por rollo',
    whatsappCart: true,
    siteTitle: 'Telas & Moda Elegance',
    tagline: 'Textiles finos, cortes por yarda y prendas exclusivas',
    welcomeText: 'Descubre nuestra colección de telas importadas, lino fresco, algodón estampado y asesoría para tus confecciones.',
    menus: [
      { name: 'Telas', submenus: ['Lino', 'Algodón', 'Gala'] },
      { name: 'Prendas', submenus: ['Dama', 'Caballero'] },
      { name: 'Accesorios', submenus: ['Hilos y Botones'] }
    ],
    items: [
      mkItem('b1', 'Telas', 'Lino', 'Lino Natural Fresco (Yarda)', 'Caída ligera ideal para camisas, vestidos y guayaberas.', '$4.50', 'Pedir'),
      mkItem('b2', 'Telas', 'Algodón', 'Popelina Estampada Floral', 'Ancho 1.50 m, colores firmes al lavado.', '$3.25', 'Pedir')
    ]
  }),

  // === CATEGORÍA 2: COMERCIOS ESPECIALIZADOS Y CATÁLOGOS (6) ===
  mkTpl({
    id: 'ferreteria_pro', num: 6, cat: 'comercio',
    name: 'Ferretería Pro',
    shortDesc: 'Ferreterías y repuestos con submenús precisos por medida y buscador rápido.',
    paletteId: 'industrial', cardStyle: 'square', menuLayout: 'horizontal', whatsappCart: true, showSearch: true,
    siteTitle: 'Ferretería El Constructor',
    tagline: 'Herramientas, electricidad, plomería y materiales con stock real',
    welcomeText: 'Encuentra la medida exacta que necesitas navegando por nuestros menús y submenús técnicos. Cotiza o pide directo por WhatsApp.',
    menus: [
      { name: 'Destornilladores', submenus: ['Estrella', 'Planos', 'Precisión'] },
      { name: 'Electricidad', submenus: ['Cables', 'Breakers', 'Iluminación'] },
      { name: 'Plomería', submenus: ['Tubos PVC', 'Pegamentos'] },
      { name: 'Pinturas', submenus: ['Interiores', 'Impermeabilizantes'] }
    ],
    items: [
      mkItem('f1', 'Destornilladores', 'Estrella', 'Destornillador Estrella 1/16"', 'Punta imantada de acero cromo-vanadio y mango ergonómico antideslizante para electrónica y precisión.', '$3.25', 'Agregar'),
      mkItem('f2', 'Destornilladores', 'Planos', 'Destornillador Plano 1/4" x 6"', 'Barra reforzada con aislamiento dieléctrico hasta 1000V.', '$4.50', 'Agregar'),
      mkItem('f3', 'Electricidad', 'Cables', 'Cable THHN #12 (Rollo 100m)', 'Cobre 100% certificado para instalaciones residenciales.', '$48.00', 'Cotizar'),
      mkItem('f4', 'Plomería', 'Tubos PVC', 'Tubo PVC 1/2" Presión (6m)', 'Alta resistencia para agua potable residencial.', '$4.80', 'Agregar')
    ]
  }),
  mkTpl({
    id: 'agroservicio_campo', num: 7, cat: 'comercio',
    name: 'Agroservicio & Campo',
    shortDesc: 'Granos, semillas, insumos químicos, herramientas manuales y maquinaria agrícola.',
    paletteId: 'esmeralda', cardStyle: 'square', menuLayout: 'horizontal', whatsappCart: true, showSearch: true,
    siteTitle: 'Agroservicio Tierra Fértil',
    tagline: 'Semillas certificadas, insumos agrícolas y maquinaria para el productor',
    welcomeText: 'Todo para tu cosecha: granos básicos, fertilizantes, control de plagas, bombas de mochila y equipo manual con asesoría técnica.',
    menus: [
      { name: 'Granos y Semillas', submenus: ['Maíz', 'Frijol', 'Hortalizas'] },
      { name: 'Insumos Químicos', submenus: ['Fertilizantes', 'Fungicidas', 'Herbicidas'] },
      { name: 'Herramientas Manuales', submenus: ['Machetes', 'Azadones', 'Bombas'] },
      { name: 'Maquinaria', submenus: ['Motoguadañas', 'Bombas de Agua'] }
    ],
    items: [
      mkItem('a1', 'Granos y Semillas', 'Maíz', 'Semilla de Maíz Híbrido H-59 (Bolsa)', 'Alto rendimiento y resistencia a sequía, lista para siembra.', '$34.00', 'Pedir'),
      mkItem('a2', 'Insumos Químicos', 'Fertilizantes', 'Fórmula Triple 15 (Quintal)', 'Nutrición balanceada de nitrógeno, fósforo y potasio para arranque.', '$38.50', 'Pedir'),
      mkItem('a3', 'Herramientas Manuales', 'Bombas', 'Bomba de Mochila 20 Litros', 'Tanque reforzado con boquilla regulable y correas acolchadas.', '$42.00', 'Pedir'),
      mkItem('a4', 'Maquinaria', 'Motoguadañas', 'Motoguadaña 2 Tiempos 52cc', 'Incluye disco metálico, cabezal de nylon y arnés profesional.', '$165.00', 'Cotizar')
    ]
  }),
  mkTpl({
    id: 'farmacia_bienestar', num: 8, cat: 'comercio',
    name: 'Farmacia & Bienestar',
    shortDesc: 'Farmacias, boticas y productos naturales con horario visible y consulta rápida.',
    paletteId: 'zafiro', cardStyle: 'horizontal', whatsappCart: true, showSearch: true,
    siteTitle: 'Farmacia Salud Total',
    tagline: 'Medicamentos, vitaminas y cuidado familiar a domicilio',
    welcomeText: 'Consulta disponibilidad de tu receta o pide productos de cuidado personal con entrega rápida.',
    menus: [
      { name: 'Vitaminas', submenus: ['Adultos', 'Niños'] },
      { name: 'Cuidado Personal', submenus: ['Piel', 'Higiene'] },
      { name: 'Botiquín', submenus: ['Primeros Auxilios'] }
    ],
    items: [
      mkItem('fa1', 'Vitaminas', 'Adultos', 'Complejo B + Vitamina C (60 cáps)', 'Fórmula diaria para energía y defensas.', '$9.50', 'Pedir'),
      mkItem('fa2', 'Botiquín', 'Primeros Auxilios', 'Kit Botiquín Familiar Completo', 'Gasas, alcohol en gel, curitas, termómetro digital y vendas.', '$14.90', 'Pedir')
    ]
  }),
  mkTpl({
    id: 'zona_tech', num: 9, cat: 'comercio',
    name: 'Zona Tech',
    shortDesc: 'Venta de celulares, PC, repuestos y gadgets en estética oscura futurista.',
    paletteId: 'carbon_neon', cardStyle: 'vertical', showCarousel: true, whatsappCart: true, showSearch: true,
    siteTitle: 'NexTech Store',
    tagline: 'Smartphones, componentes PC y accesorios inteligentes',
    welcomeText: 'Equipos garantizados, periféricos gamer y soporte técnico especializado.',
    menus: [
      { name: 'Smartphones', submenus: ['Android', 'Accesorios'] },
      { name: 'Computación', submenus: ['SSD y RAM', 'Periféricos'] }
    ],
    items: [
      mkItem('t1', 'Computación', 'SSD y RAM', 'SSD SATA 1TB Alta Velocidad', 'Acelera tu PC o laptop hasta 5x con garantía de 1 año.', '$68.00', 'Pedir'),
      mkItem('t2', 'Smartphones', 'Accesorios', 'Cargador Rápido USB-C 33W', 'Incluye cable trenzado de 1.5 metros con protección de voltaje.', '$14.00', 'Pedir')
    ]
  }),
  mkTpl({
    id: 'catalogo_afiliados', num: 10, cat: 'comercio',
    name: 'Catálogo Afiliados (Estilo Evaalon)',
    shortDesc: 'Multi-menú (hasta 10), buscador, enlaces de afiliado y aviso legal automático.',
    paletteId: 'carbon_neon', cardStyle: 'vertical', menuLayout: 'horizontal', whatsappCart: false, affiliateNotice: true, showSearch: true,
    siteTitle: 'Mi Tienda Recomendada',
    tagline: 'Selección curada de tecnología, hogar y ofertas destacadas',
    welcomeText: 'Explora nuestras categorías y accede directo a las mejores ofertas verificadas. Cada enlace abre el producto en una pestaña segura.',
    ctaText: 'Ver Ofertas del Día',
    menus: [
      { name: 'Tips Tecnológicos', submenus: ['Gadgets', 'Audio'] },
      { name: 'Hogar y Cocina', submenus: ['Utensilios', 'Organización'] },
      { name: 'Estilo Hombre', submenus: ['Relojes', 'Accesorios'] },
      { name: 'Femenina', submenus: ['Moda', 'Belleza'] },
      { name: 'zonaRetro', submenus: ['Consolas', 'Colección'] }
    ],
    items: [
      mkItem('e1', 'Hogar y Cocina', 'Utensilios', 'Espumador de Leche Recargable USB', 'Diseño compacto negro mate con 3 velocidades para café espumoso en segundos.', '', 'Ver en Amazon', 'https://www.amazon.com'),
      mkItem('e2', 'Tips Tecnológicos', 'Gadgets', 'Mini Consola Retro Portátil', 'Pantalla IPS nítida y batería de larga duración para clásicos de los 80 y 90.', '', 'Ver oferta', 'https://www.amazon.com'),
      mkItem('e3', 'Estilo Hombre', 'Relojes', 'Reloj Deportivo Resistente al Agua', 'Correa cómoda de silicona, cronómetro y luz nocturna.', '', 'Consultar precio', 'https://www.amazon.com')
    ]
  }),
  mkTpl({
    id: 'taller_artesanal', num: 11, cat: 'comercio',
    name: 'Taller Artesanal',
    shortDesc: 'Manualidades, sublimación, tazas, llaveros y regalos hechos a mano.',
    paletteId: 'espresso', cardStyle: 'square', whatsappCart: true,
    siteTitle: 'Creaciones del Taller',
    tagline: 'Regalos personalizados, tazas, camisetas y arte hecho a mano',
    welcomeText: 'Personalizamos cada pieza con tu nombre, foto o logotipo ideal para cumpleaños y recuerdos.',
    menus: [
      { name: 'Tazas', submenus: ['Mágicas', 'Clásicas'] },
      { name: 'Camisetas', submenus: ['Estampadas'] },
      { name: 'Llaveros', submenus: ['Madera', 'Acrílico'] }
    ],
    items: [
      mkItem('ar1', 'Tazas', 'Mágicas', 'Taza Mágica Personalizada 11 oz', 'Revela tu fotografía o mensaje al servir café caliente.', '$7.50', 'Personalizar'),
      mkItem('ar2', 'Llaveros', 'Madera', 'Llavero Grabado Láser', 'Madera natural barnizada con diseño personalizado.', '$3.00', 'Pedir')
    ]
  }),

  // === CATEGORÍA 3: SERVICIOS PROFESIONALES Y OFICIOS (5) ===
  mkTpl({
    id: 'clinica_consultorio', num: 12, cat: 'servicios',
    name: 'Clínica & Consultorio',
    shortDesc: 'Odontólogos, médicos y laboratorios con menú vertical desplegable y citas.',
    paletteId: 'zafiro', cardStyle: 'horizontal', menuLayout: 'vertical', whatsappCart: false,
    siteTitle: 'Clínica Dental Sonrisa Sana',
    tagline: 'Atención odontológica integral con calidez y tecnología',
    welcomeText: 'Cuidamos la salud bucal de toda tu familia con diagnósticos claros, limpieza ultrasónica y planes de tratamiento a tu medida.',
    ctaText: 'Agendar Cita por WhatsApp',
    menus: [
      { name: 'Odontología General', submenus: ['Limpieza', 'Rellenos'] },
      { name: 'Estética Dental', submenus: ['Blanqueamiento', 'Ortodoncia'] },
      { name: 'Horarios y Ubicación', submenus: [] }
    ],
    items: [
      mkItem('cl1', 'Odontología General', 'Limpieza', 'Evaluación + Limpieza Ultrasónica', 'Incluye diagnóstico completo y pulido dental indoloro.', '$25.00', 'Agendar cita'),
      mkItem('cl2', 'Estética Dental', 'Blanqueamiento', 'Blanqueamiento LED Profesional', 'Resultados visibles desde la primera sesión con gel protector.', '$85.00', 'Consultar')
    ]
  }),
  mkTpl({
    id: 'tecnico_express', num: 13, cat: 'servicios',
    name: 'Técnico Express',
    shortDesc: 'Electricistas, plomeros, A/C y reparación de computadoras con atención rápida.',
    paletteId: 'industrial', cardStyle: 'horizontal', whatsappCart: true,
    siteTitle: 'Soluciones Técnicas Express',
    tagline: 'Electricidad residencial, aire acondicionado y soporte PC a domicilio',
    welcomeText: 'Diagnóstico honesto, trabajo garantizado y atención el mismo día en el área metropolitana.',
    ctaText: 'Solicitar Visita Técnica',
    menus: [
      { name: 'Electricidad', submenus: ['Instalaciones', 'Cortocircuitos'] },
      { name: 'Aire Acondicionado', submenus: ['Mantenimiento', 'Reparación'] },
      { name: 'Soporte PC', submenus: ['Mantenimiento'] }
    ],
    items: [
      mkItem('te1', 'Electricidad', 'Instalaciones', 'Revisión de Tablero y Breakers', 'Balanceo de cargas, cambio de tomacorrientes y detección de fugas.', '$20.00', 'Solicitar'),
      mkItem('te2', 'Aire Acondicionado', 'Mantenimiento', 'Limpieza Preventiva Mini Split', 'Lavado de filtros, serpentín y revisión de condensador y soportes.', '$30.00', 'Agendar')
    ]
  }),
  mkTpl({
    id: 'estetica_barberia', num: 14, cat: 'servicios',
    name: 'Estética & Barbería',
    shortDesc: 'Barberías, salones de belleza, uñas y spa en elegante negro y dorado.',
    paletteId: 'carbon_oro', cardStyle: 'vertical', whatsappCart: true,
    siteTitle: 'Studio Elegance & Barber',
    tagline: 'Estilo impecable, cortes clásicos y cuidado personal premium',
    welcomeText: 'Reserva tu espacio sin esperas. Atención personalizada con productos de primera línea.',
    ctaText: 'Reservar Cita',
    menus: [
      { name: 'Barbería', submenus: ['Cortes', 'Barba'] },
      { name: 'Salón', submenus: ['Color', 'Uñas'] }
    ],
    items: [
      mkItem('es1', 'Barbería', 'Cortes', 'Corte Ejecutivo + Perfilado de Barba', 'Incluye toalla caliente y lavado refrescante.', '$10.00', 'Reservar'),
      mkItem('es2', 'Salón', 'Uñas', 'Manicure Gel Profesional', 'Acabado brillante de larga duración en tonos de temporada.', '$14.00', 'Reservar')
    ]
  }),
  mkTpl({
    id: 'despacho_profesional', num: 15, cat: 'servicios',
    name: 'Despacho Profesional',
    shortDesc: 'Abogados, contadores, seguros y bienes raíces con estética sobria y confiable.',
    paletteId: 'blanco_grafito', cardStyle: 'horizontal', menuLayout: 'vertical', whatsappCart: false,
    siteTitle: 'Asesoría Legal & Contable',
    tagline: 'Respaldo jurídico, trámites notariales y contabilidad para emprendedores',
    welcomeText: 'Acompañamos la formalización de tu negocio, declaraciones fiscales y escrituras con total transparencia.',
    ctaText: 'Solicitar Asesoría',
    menus: [
      { name: 'Servicios Legales', submenus: ['Notariado', 'Empresas'] },
      { name: 'Contabilidad', submenus: ['Impuestos', 'Pymes'] }
    ],
    items: [
      mkItem('dp1', 'Servicios Legales', 'Empresas', 'Constitución de Microempresa', 'Asesoría paso a paso en registro de marca y trámites legales.', 'Consultar', 'Escribir'),
      mkItem('dp2', 'Contabilidad', 'Pymes', 'Plan Mensual de Contabilidad', 'Declaraciones de IVA, renta y estados financieros al día.', '$45.00', 'Solicitar')
    ]
  }),
  mkTpl({
    id: 'rutas_envios', num: 16, cat: 'servicios',
    bgPreset: 'scene_volcan_tropical', glassCards: true, cinematicCarousel: true, pageTransition: 'wipe_h',
    name: 'Rutas & Envíos',
    shortDesc: 'Turismo local, excursiones, encomiendas y transporte con enfoque en destinos.',
    paletteId: 'pistacho', cardStyle: 'vertical', showCarousel: true, whatsappCart: true,
    siteTitle: '¡A Chotiar! Tours & Rutas',
    tagline: 'Excursiones seguras a playas, volcanes y pueblos vivos',
    welcomeText: 'Viaja cómodo con transporte con aire acondicionado, guías locales y salidas cada fin de semana.',
    ctaText: 'Reservar Cupo',
    menus: [
      { name: 'Montaña y Volcanes', submenus: ['El Boquerón', 'Ruta de las Flores'] },
      { name: 'Playas', submenus: ['La Libertad', 'Oriente'] },
      { name: 'Pueblos Vivos', submenus: ['Suchitoto'] }
    ],
    items: [
      mkItem('ru1', 'Montaña y Volcanes', 'Ruta de las Flores', 'Tour Ruta de las Flores (Full Day)', 'Visita a Juayúa, Apaneca y Ataco con transporte ida y vuelta.', '$22.00', 'Reservar'),
      mkItem('ru2', 'Pueblos Vivos', 'Suchitoto', 'Escapada Cultural a Suchitoto', 'Recorrido por calles empedradas, lago y talleres de añil.', '$18.00', 'Reservar')
    ]
  }),

  // === CATEGORÍA 4: BLOGS, NOTICIAS Y EDUCACIÓN (4) ===
  mkTpl({
    id: 'revista_noticias', num: 17, cat: 'blogs',
    name: 'Revista & Noticias',
    shortDesc: 'Medios locales, tecnoticias y blogs informativos con barra de categorías limpia.',
    paletteId: 'blanco_grafito', cardStyle: 'horizontal', whatsappCart: false, showSearch: true,
    siteTitle: 'Pulso Digital & Noticias',
    tagline: 'Actualidad tecnológica, cultura y reportajes locales al día',
    welcomeText: 'Artículos claros y directos sobre innovación, emprendimiento y temas que importan a nuestra comunidad.',
    ctaText: 'Suscribirme por WhatsApp',
    menus: [
      { name: 'Tecnoticias', submenus: ['IA', 'Apps'] },
      { name: 'Cultura', submenus: ['Historia', 'Turismo'] },
      { name: 'Opinión', submenus: [] }
    ],
    items: [
      mkItem('rn1', 'Tecnoticias', 'Apps', 'Cómo crear tu primera web gratis desde el celular', 'Guía práctica para emprendedores que quieren presencia digital sin pagar mensualidades.', '', 'Leer artículo'),
      mkItem('rn2', 'Cultura', 'Turismo', '5 miradores imperdibles cerca de la capital', 'Recorrido fotográfico con horarios recomendados y consejos de visita.', '', 'Leer artículo')
    ]
  }),
  mkTpl({
    id: 'academia_cursos', num: 18, cat: 'blogs',
    bgPreset: 'anim_aurora', glassCards: true, pageTransition: 'fade_zoom',
    name: 'Academia & Cursos',
    shortDesc: 'Clases de inglés, tutorías, robótica, programación y talleres presenciales u online.',
    paletteId: 'morado', cardStyle: 'square', whatsappCart: true,
    siteTitle: 'Academia Futuro Digital',
    tagline: 'Inglés práctico, programación y robótica desde cero',
    welcomeText: 'Aprende con proyectos reales, grupos reducidos y material descargable paso a paso.',
    ctaText: 'Inscribirme Ahora',
    menus: [
      { name: 'Inglés', submenus: ['Básico', 'Conversacional'] },
      { name: 'Tecnología', submenus: ['HTML y Web', 'Python'] }
    ],
    items: [
      mkItem('ac1', 'Inglés', 'Conversacional', 'Curso de Inglés Práctico (Mensual)', 'Clases dinámicas enfocadas en pronunciación y situaciones reales.', '$25.00', 'Inscribirme'),
      mkItem('ac2', 'Tecnología', 'HTML y Web', 'Taller: Crea tu Web con HTML y CSS', '4 semanas prácticas construyendo tu propio portafolio desde cero.', '$20.00', 'Inscribirme')
    ]
  }),
  mkTpl({
    id: 'recetas_cocina', num: 19, cat: 'blogs',
    name: 'Recetas & Cocina',
    shortDesc: 'Blogs gastronómicos, recetarios tradicionales y guías de cocina casera.',
    paletteId: 'pistacho', cardStyle: 'vertical', whatsappCart: false,
    siteTitle: 'Fogón & Recetas Caseras',
    tagline: 'Tips gastronómicos, recetas paso a paso y sazón tradicional',
    welcomeText: 'Compartimos recetas probadas en casa con ingredientes accesibles y secretos de cocina.',
    ctaText: 'Pedir Recetario',
    menus: [
      { name: 'Sopas y Caldos', submenus: ['Frijoles', 'Res'] },
      { name: 'Antojitos', submenus: ['Salados', 'Dulces'] }
    ],
    items: [
      mkItem('rc1', 'Sopas y Caldos', 'Frijoles', 'Sopa de Frijoles Nuevos con Aguacate', 'El secreto del ajo, cilantro y chile verde para un caldo inolvidable servido con huevo duro y queso.', '', 'Ver receta'),
      mkItem('rc2', 'Antojitos', 'Dulces', 'Empanadas de Plátano con Poleada', 'Masa suave de plátano maduro rellena de poleada cremosa y canela.', '', 'Ver receta')
    ]
  }),
  mkTpl({
    id: 'zona_retro', num: 20, cat: 'blogs',
    bgPreset: 'anim_stars', glassCards: true, cinematicCarousel: true, pageTransition: 'wipe_h',
    name: 'Zona Retro & Gaming',
    shortDesc: 'Coleccionistas, arcade años 80, relatos sci-fi y canales gamer con vibra neón y Dock.',
    paletteId: 'carbon_neon', menuLayout: 'dock', cardStyle: 'square', showCarousel: true, whatsappCart: false,
    siteTitle: 'ZonaRetro Arcade & Relatos',
    tagline: 'Clásicos de los 80, historietas y aventuras retro-futuristas',
    welcomeText: 'Un espacio dedicado a la nostalgia de las maquinitas, el pixel art, los juegos tradicionales y la ciencia ficción.',
    ctaText: 'Unirme a la Comunidad',
    menus: [
      { name: 'Arcade 80s', submenus: ['Pac-Man', 'Galaga'] },
      { name: 'Relatos', submenus: ['Sci-Fi', 'Cómics'] }
    ],
    items: [
      mkItem('zr1', 'Arcade 80s', 'Galaga', 'Especial: La era dorada de los salones arcade', 'Repasamos los trucos y sonidos que marcaron toda una generación.', '', 'Explorar'),
      mkItem('zr2', 'Relatos', 'Sci-Fi', 'Crónicas Retro-Futuristas — Capítulo 1', 'Una odisea entre circuitos antiguos y mundos por descubrir.', '', 'Leer capítulo')
    ]
  }),

  // === CATEGORÍA 5: MARCA PERSONAL, EVENTOS Y COMUNIDAD (3) ===
  mkTpl({
    id: 'enlace_bio', num: 21, cat: 'marca',
    name: 'Enlace Rápido (Bio)',
    shortDesc: 'Página vertical ultrarrápida sin menús para creadores de TikTok, Instagram o YouTube.',
    paletteId: 'morado', cardStyle: 'horizontal', whatsappCart: false,
    siteTitle: '@TuMarcaCreativa',
    tagline: 'Creador de contenido, proyectos y recomendaciones en un solo lugar',
    welcomeText: '¡Gracias por visitar mi perfil! Aquí tienes todos mis enlaces oficiales, tienda y contacto directo.',
    ctaText: 'Escríbeme Directo',
    menus: [],
    items: [
      mkItem('eb1', '', '', '🌐 Mi Sitio Web Principal', 'Conoce todos mis artículos, guías y novedades.', '', 'Visitar', 'https://example.com'),
      mkItem('eb2', '', '', '🎬 Último Video en YouTube', 'Mira el estreno de esta semana.', '', 'Ver video', 'https://youtube.com'),
      mkItem('eb3', '', '', '☕ Apoyar mi Proyecto', 'Colabora para seguir creando herramientas gratuitas.', '', 'Apoyar')
    ]
  }),
  mkTpl({
    id: 'portafolio_cv', num: 22, cat: 'marca',
    name: 'Portafolio Editorial (Awwwards)',
    shortDesc: 'Estilo agencia con título gigante Editorial, Dock flotante oscuro y aviso de cookies.',
    paletteId: 'blanco_grafito', headerStyle: 'editorial', menuLayout: 'dock', cardStyle: 'vertical',
    marqueeEnabled: true,
    marqueeText: '★ Disponible para nuevos proyectos web y apps móviles • Diseño minimalista de alto impacto • Cotiza hoy',
    showCookieBanner: true,
    whatsappCart: false,
    siteTitle: 'CREATIVE STUDIO',
    tagline: 'Diseño Web Editorial, Apps Móviles y Experiencias Digitales',
    welcomeText: 'Construimos aplicaciones ligeras, sitios web ultrarrápidos y productos digitales enfocados en claridad y resultados.',
    ctaText: 'Iniciar un Proyecto',
    menus: [
      { name: 'Proyectos', submenus: ['Web', 'Apps'] },
      { name: 'Estudio', submenus: ['Habilidades'] }
    ],
    items: [
      mkItem('po1', 'Proyectos', 'Apps', 'App Web Progresiva Offline', 'Diseño adaptable para Android y escritorio con exportación directa sin mensualidades.', '', 'Ver caso'),
      mkItem('po2', 'Proyectos', 'Web', 'Catálogo Digital de Alto Impacto', 'Carga ultrarrápida, navegación limpia y estructura SEO amigable.', '', 'Ver proyecto')
    ]
  }),
  mkTpl({
    id: 'eventos_comunidad', num: 23, cat: 'marca',
    bgPreset: 'scene_sakura_anime', glassCards: true, cinematicCarousel: true, pageTransition: 'wipe_v',
    name: 'Eventos & Comunidad',
    shortDesc: 'Invitaciones (bodas, cumpleaños), iglesias, fundaciones y grupos vecinales.',
    paletteId: 'rosa_editorial', cardStyle: 'square', showCarousel: true, whatsappCart: false,
    siteTitle: 'Celebración & Comunidad Viva',
    tagline: 'Invitaciones digitales, avisos semanales y confirmación rápida',
    welcomeText: 'Comparte la fecha, lugar, programa y actividades especiales con familiares, invitados o miembros de tu comunidad.',
    ctaText: 'Confirmar Asistencia',
    menus: [
      { name: 'Programa', submenus: ['Horarios', 'Actividades'] },
      { name: 'Avisos', submenus: ['Esta Semana'] }
    ],
    items: [
      mkItem('ev1', 'Programa', 'Horarios', 'Encuentro Principal — Sábado 4:00 PM', 'Recepción, música en vivo y compartir comunitario en el salón central.', '', 'Confirmar'),
      mkItem('ev2', 'Avisos', 'Esta Semana', 'Jornada de Voluntariado Familiar', 'Inscríbete por WhatsApp para sumarte a la actividad del domingo.', '', 'Participar')
    ]
  }),
  mkTpl({
    id: 'creacion_libre', num: 24, cat: 'marca',
    name: 'Creación Libre (Lienzo en Blanco)',
    shortDesc: 'Empieza desde cero sin contenido de relleno: agrega tus propios menús, artículos completos, fondo, redes y estilo libremente.',
    paletteId: 'blanco_grafito',
    headerStyle: 'classic',
    menuLayout: 'horizontal',
    cardStyle: 'square',
    showCarousel: false,
    whatsappCart: false,
    showSearch: true,
    showThemeToggle: true,
    showReadingProgress: true,
    imageHoverZoom: true,
    openLinksInNewTab: false,
    siteTitle: 'Mi Sitio Web',
    tagline: 'Escribe tu eslogan o presentación aquí',
    welcomeText: '',
    ctaText: '',
    whatsapp: '',
    phone: '',
    email: '',
    location: '',
    hours: '',
    copyright: '© 2026 Mi Sitio Web',
    socials: { facebook: '', instagram: '', tiktok: '', youtube: '' },
    carouselSlides: [],
    menus: [],
    items: []
  })
];
