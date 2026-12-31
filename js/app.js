// Controlador Principal de EvaMakeR (v3.9.6 Modular para VS Code)
(function() {
  var STORAGE_KEY = 'evamaker_vscode_state_v5';
  var PREV_STORAGE_KEY = 'evamaker_vscode_state_v4';
  var currentStep = 1;
  var activeTplCat = 'all';
  var activeManualTab = 'netlify';
  var EVAMAKER_BUTTON_STYLES = [
    { id: 'sony', name: 'Línea Central (Sony)', badge: 'Expande del centro' },
    { id: 'pill', name: 'Cápsula Clásica', badge: 'Redondeado suave' },
    { id: 'underline', name: 'Subrayado Deslizante', badge: 'Izquierda a derecha' },
    { id: 'double_line', name: 'Doble Línea', badge: 'Marco arriba/abajo' },
    { id: 'minimal', name: 'Rectángulo Minimal', badge: 'Esquinas rectas' },
    { id: 'fill_sweep', name: 'Barrido de Color', badge: 'Cortina al pasar' },
    { id: 'neon', name: 'Borde Neón (Glow)', badge: 'Resplandor activo' },
    { id: 'retro3d', name: 'Retro 3D', badge: 'Sombra sólida' },
    { id: 'glass', name: 'Botón Cristal', badge: 'Translúcido blur' },
    { id: 'float', name: 'Elevación Suave', badge: 'Flota al tocar' },
    { id: 'brackets', name: 'Corchetes [ Menú ]', badge: 'Estilo editorial' },
    { id: 'outline', name: 'Contorno Fantasma', badge: 'Borde y relleno' },
    { id: 'magnetic', name: '🧲 Botón Magnético', badge: 'Sigue el cursor' },
    { id: 'shimmer', name: '✨ Borde Shimmer 1px', badge: 'Haz de luz continuo' }
  ];

  var EVAMAKER_FONT_STYLES = [
    { id: 'modern', family: 'system-ui, sans-serif' },
    { id: 'editorial', family: 'Georgia, serif' },
    { id: 'friendly', family: '"Trebuchet MS", Verdana, sans-serif' },
    { id: 'boutique', family: 'Didot, "Palatino Linotype", Georgia, serif' },
    { id: 'tech', family: '"Segoe UI", Ubuntu, sans-serif' },
    { id: 'impact', family: 'Impact, "Arial Black", sans-serif' },
    { id: 'retro', family: 'ui-monospace, "Courier New", monospace' },
    { id: 'classic', family: '"Palatino Linotype", "Book Antiqua", serif' }
  ];

  var lastBlobUrl = null;
  var previewBlobUrl = null;

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function t(k, fb) { return window.EvaI18n ? window.EvaI18n.t(k, fb) : (fb !== undefined ? fb : k); }
  function isPremUnlocked() { return !!(window.EvaPremium && window.EvaPremium.isUnlocked()); }
  function isPlusUnlocked() { return !!(window.EvaPremium && window.EvaPremium.isPlusUnlocked()); }
  function isMasterUnlocked() { return !!(window.EvaPremium && window.EvaPremium.isPremiumUnlocked()); }
  function getRenderState() { return window.EvaPremium ? window.EvaPremium.sanitizeState(state) : state; }

  function defaultPayments() {
    return {
      paypalMe: '',
      paypalCurrency: 'USD',
      paypalLinkUrl: '',
      paypalLinkLabel: 'Dejar anticipo con PayPal / Tarjeta',
      altPayName: '',
      altPayUrl: '',
      bankInfo: ''
    };
  }

  function stateFromTemplate(tpl) {
    var pal = window.getPaletteById(tpl.paletteId);
    return {
      templateId: tpl.id,
      paletteId: pal.id,
      colors: {
        headerBg: pal.headerBg,
        headerText: pal.headerText,
        pageBg: pal.pageBg,
        cardBg: pal.cardBg,
        accent: pal.accent,
        textColor: pal.textColor,
        mutedColor: pal.mutedColor,
        isDark: !!pal.isDark
      },
      headerStyle: tpl.headerStyle || 'classic',
      menuLayout: tpl.menuLayout || 'horizontal',
      cardStyle: tpl.cardStyle || 'square',
      showCarousel: !!tpl.showCarousel,
      cinematicCarousel: !!tpl.cinematicCarousel,
      carouselShape: tpl.carouselShape || 'panoramic',
      carouselEffect: tpl.carouselEffect || 'fade',
      buttonStyle: tpl.buttonStyle || 'pill',
      shapeDivider: tpl.shapeDivider || 'none',
      fontStyle: tpl.fontStyle || 'modern',
      showTestimonials: false,
      testimonials: [
        { author: 'María González', role: 'Cliente frecuente', rating: 5, text: 'Excelente atención y entrega puntual. Muy recomendado.' },
        { author: 'Carlos Méndez', role: 'San Salvador', rating: 5, text: 'Super fácil hacer el pedido desde el celular y calidad garantizada.' }
      ],
      showFaq: false,
      faqs: [
        { q: '¿Cómo realizo mi pedido o consulta?', a: 'Elige tus productos o servicios en el catálogo y pulsa el botón de WhatsApp para confirmarlo al instante.' },
        { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos efectivo, transferencia bancaria y pagos en línea seguros con tarjeta o PayPal.' }
      ],
      showWaFloat: false,
      waFloatText: '',
      horizontalScrollCatalog: false,
      showScrollytelling: false,
      categoryBoxStyle: 'classic',
      showNetworkBar: false,
      networkBarBrand: 'Davidbom Apps',
      networkLinks: [
        { icon: '⚙️', label: 'EvaMakeR', url: 'https://appevamaker.blogspot.com', image: '' },
        { icon: '🎨', label: 'Priscolor', url: 'https://priscolor.blogspot.com', image: '' },
        { icon: '⚡', label: 'VoltcodE', url: 'https://voltcodeapp.blogspot.com', image: '' },
        { icon: '🐻', label: 'Evaalon', url: 'https://www.evaalon.com', image: '' }
      ],
      showPromoBanner: false,
      promoBannerLabel: 'DESTACADO',
      promoBannerTitle: 'Descubre nuestras ofertas y lanzamientos de hoy',
      promoBannerUrl: '',
      promoBannerImage: '',
      showFeaturedHero: false,
      featuredHeroBadge: 'NOVEDAD',
      featuredHeroTitle: tpl.data.siteTitle + ': conoce lo más destacado',
      featuredHeroSubtitle: tpl.data.tagline || 'Explora nuestras guías, productos y novedades en un solo lugar.',
      featuredHeroUrl: '',
      featuredHeroImage: '',
      showThemeToggle: !!tpl.showThemeToggle,
      showReadingProgress: !!tpl.showReadingProgress,
      imageHoverZoom: tpl.imageHoverZoom !== undefined ? !!tpl.imageHoverZoom : true,
      openLinksInNewTab: !!tpl.openLinksInNewTab,
      cursorStyle: 'none',
      kineticText: false,
      parallaxScroll: false,
      skeletonRise: false,
      showGuidedSearch: false,
      showSideShareTab: false,
      sideShareBubbleText: '',
      scrollySteps: [
        { badge: '01 · DISEÑO', title: 'Pensado al detalle para tu marca', desc: 'Cada bloque se adapta con fluidez mientras tus visitantes recorren tu propuesta.', image: '' },
        { badge: '02 · EXPERIENCIA', title: 'Movimiento suave al ritmo del scroll', desc: 'La escena se inclina en perspectiva 3D y destaca tus mejores productos o historias.', image: '' },
        { badge: '03 · ACCIÓN', title: 'Pedidos y reservas sin fricción', desc: 'Listo para recibir mensajes por WhatsApp o pagos directos en segundos.', image: '' }
      ],
      marqueeEnabled: !!tpl.marqueeEnabled,
      marqueeText: tpl.marqueeText || '',
      showSearch: !!tpl.showSearch,
      showCookieBanner: !!tpl.showCookieBanner,
      showLangWidget: false,
      cookieText: tpl.cookieText || 'Este sitio utiliza cookies locales para mejorar tu experiencia.',
      bgPreset: tpl.bgPreset || 'none',
      pageTransition: tpl.pageTransition || 'wipe_h',
      scrollReveal: tpl.scrollReveal !== undefined ? !!tpl.scrollReveal : true,
      menuCascade: tpl.menuCascade !== undefined ? !!tpl.menuCascade : true,
      glassCards: !!tpl.glassCards,
      whatsappCart: !!tpl.whatsappCart,
      affiliateNotice: !!tpl.affiliateNotice,
      payments: Object.assign(defaultPayments(), clone(tpl.payments || {})),
      bgImage: '',
      bgOpacity: tpl.bgPreset && tpl.bgPreset !== 'none' ? 0.55 : 0.78,
      bgScope: 'full',
      logoImage: '',
      siteTitle: tpl.data.siteTitle,
      tagline: tpl.data.tagline,
      welcomeText: tpl.data.welcomeText,
      ctaText: tpl.data.ctaText,
      ctaUrl: tpl.data.ctaUrl,
      whatsapp: tpl.data.whatsapp,
      phone: tpl.data.phone,
      email: tpl.data.email,
      location: tpl.data.location,
      hours: tpl.data.hours,
      copyright: tpl.data.copyright,
      socials: clone(tpl.data.socials),
      menus: clone(tpl.data.menus),
      carouselSlides: clone(tpl.data.carouselSlides),
      items: clone(tpl.data.items)
    };
  }

  function ensureNewFields(st) {
    if (!st.headerStyle) st.headerStyle = 'classic';
    if (st.marqueeEnabled === undefined) st.marqueeEnabled = false;
    if (!st.marqueeText) st.marqueeText = '🔥 Promociones especiales hoy • Pedidos rápidos desde tu celular';
    if (st.showSearch === undefined) st.showSearch = false;
    if (st.showCookieBanner === undefined) st.showCookieBanner = false;
    if (st.showLangWidget === undefined) st.showLangWidget = false;
    if (!st.cookieText) st.cookieText = 'Este sitio utiliza cookies locales para mejorar tu experiencia.';
    if (!st.bgPreset) st.bgPreset = 'none';
    if (!st.pageTransition) st.pageTransition = 'wipe_h';
    if (st.scrollReveal === undefined) st.scrollReveal = true;
    if (st.menuCascade === undefined) st.menuCascade = true;
    if (st.glassCards === undefined) st.glassCards = false;
    if (st.cinematicCarousel === undefined) st.cinematicCarousel = false;
    if (!st.carouselShape) st.carouselShape = 'panoramic';
    if (!st.carouselEffect) st.carouselEffect = 'fade';
    if (!st.buttonStyle) st.buttonStyle = 'pill';
    if (!st.shapeDivider) st.shapeDivider = 'none';
    if (!st.fontStyle) st.fontStyle = 'modern';
    if (st.showTestimonials === undefined) st.showTestimonials = false;
    if (!Array.isArray(st.testimonials)) st.testimonials = [
      { author: 'María González', role: 'Cliente frecuente', rating: 5, text: 'Excelente atención y entrega puntual. Muy recomendado.' },
      { author: 'Carlos Méndez', role: 'San Salvador', rating: 5, text: 'Super fácil hacer el pedido desde el celular y calidad garantizada.' }
    ];
    if (st.showFaq === undefined) st.showFaq = false;
    if (!Array.isArray(st.faqs)) st.faqs = [
      { q: '¿Cómo realizo mi pedido o consulta?', a: 'Elige tus productos o servicios en el catálogo y pulsa el botón de WhatsApp para confirmarlo al instante.' },
      { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos efectivo, transferencia bancaria y pagos en línea seguros con tarjeta o PayPal.' }
    ];
    if (st.showWaFloat === undefined) st.showWaFloat = false;
    if (st.waFloatText === undefined) st.waFloatText = '';
    if (st.horizontalScrollCatalog === undefined) st.horizontalScrollCatalog = false;
    if (st.showScrollytelling === undefined) st.showScrollytelling = false;
    if (!st.categoryBoxStyle) st.categoryBoxStyle = 'classic';
    if (st.showNetworkBar === undefined) st.showNetworkBar = false;
    if (st.networkBarBrand === undefined) st.networkBarBrand = 'Davidbom Apps';
    if (!Array.isArray(st.networkLinks)) st.networkLinks = [
        { icon: '⚙️', label: 'EvaMakeR', url: 'https://appevamaker.blogspot.com', image: '' },
        { icon: '🎨', label: 'Priscolor', url: 'https://priscolor.blogspot.com', image: '' },
        { icon: '⚡', label: 'VoltcodE', url: 'https://voltcodeapp.blogspot.com', image: '' },
        { icon: '🐻', label: 'Evaalon', url: 'https://www.evaalon.com', image: '' }
      ];
    if (st.showPromoBanner === undefined) st.showPromoBanner = false;
    if (st.promoBannerLabel === undefined) st.promoBannerLabel = 'DESTACADO';
    if (st.promoBannerTitle === undefined) st.promoBannerTitle = 'Descubre nuestras ofertas y lanzamientos de hoy';
    if (st.promoBannerUrl === undefined) st.promoBannerUrl = '';
    if (st.promoBannerImage === undefined) st.promoBannerImage = '';
    if (st.showFeaturedHero === undefined) st.showFeaturedHero = false;
    if (st.featuredHeroBadge === undefined) st.featuredHeroBadge = 'NOVEDAD';
    if (st.featuredHeroTitle === undefined) st.featuredHeroTitle = (st.siteTitle || 'Portada') + ': lo más destacado';
    if (st.featuredHeroSubtitle === undefined) st.featuredHeroSubtitle = st.tagline || '';
    if (st.featuredHeroUrl === undefined) st.featuredHeroUrl = '';
    if (st.featuredHeroImage === undefined) st.featuredHeroImage = '';
    if (st.showThemeToggle === undefined) st.showThemeToggle = false;
    if (st.showReadingProgress === undefined) st.showReadingProgress = false;
    if (!st.cursorStyle) st.cursorStyle = 'none';
    if (st.kineticText === undefined) st.kineticText = false;
    if (st.parallaxScroll === undefined) st.parallaxScroll = false;
    if (st.imageHoverZoom === undefined) st.imageHoverZoom = true;
    if (st.openLinksInNewTab === undefined) st.openLinksInNewTab = false;
    if (st.skeletonRise === undefined) st.skeletonRise = false;
    if (st.showGuidedSearch === undefined) st.showGuidedSearch = false;
    if (st.showSideShareTab === undefined) st.showSideShareTab = false;
    if (st.sideShareBubbleText === undefined) st.sideShareBubbleText = '';
    if (Array.isArray(st.items)) st.items.forEach(function(it) { if (it && it.fullContent === undefined) it.fullContent = ''; });
    if (!Array.isArray(st.scrollySteps)) st.scrollySteps = [
      { badge: '01 · DISEÑO', title: 'Pensado al detalle para tu marca', desc: 'Cada bloque se adapta con fluidez mientras tus visitantes recorren tu propuesta.', image: '' },
      { badge: '02 · EXPERIENCIA', title: 'Movimiento suave al ritmo del scroll', desc: 'La escena se inclina en perspectiva 3D y destaca tus mejores productos o historias.', image: '' },
      { badge: '03 · ACCIÓN', title: 'Pedidos y reservas sin fricción', desc: 'Listo para recibir mensajes por WhatsApp o pagos directos en segundos.', image: '' }
    ];
    st.payments = Object.assign(defaultPayments(), st.payments || {});
    return st;
  }

  function loadInitialState() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(PREV_STORAGE_KEY);
      if (saved) return ensureNewFields(JSON.parse(saved));
    } catch (e) {}
    return stateFromTemplate(window.EVAMAKER_TEMPLATES[0]);
  }

  var state = loadInitialState();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  var previewTimer = null;
  function updatePreview() {
    saveState();
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function() {
      state.siteLang = window.EvaI18n ? window.EvaI18n.getLang() : 'es';
      var html = window.EvaExporter.buildStandaloneHTML(getRenderState());
      var frame = document.getElementById('previewFrame');
      if (frame) {
        if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
        previewBlobUrl = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
        frame.removeAttribute('srcdoc');
        frame.src = previewBlobUrl;
      }
      var codeArea = document.getElementById('exportCodeArea');
      var kbSpan = document.getElementById('exportSizeKb');
      if (codeArea) codeArea.value = html;
      if (kbSpan) kbSpan.textContent = (new Blob([html]).size / 1024).toFixed(1) + ' KB';
    }, 60);
  }


  function checkProjectSafety() {
    if (!window.EvaSafety) return { allowed: true };
    return window.EvaSafety.scanProject(state);
  }

  function updateExportSafetyUI() {
    var banner = document.getElementById('exportSafetyBanner');
    var dlBtn = document.getElementById('btnDownloadHtml');
    var cpBtn = document.getElementById('btnCopyHtml');
    var codeArea = document.getElementById('exportCodeArea');
    if (!banner) return;
    var res = checkProjectSafety();
    if (res.allowed) {
      banner.className = 'safety-banner ok';
      banner.textContent = t('safety_ok');
      if (dlBtn) dlBtn.disabled = false;
      if (cpBtn) cpBtn.disabled = false;
    } else {
      banner.className = 'safety-banner error';
      banner.textContent = '🚫 ' + res.message;
      if (dlBtn) dlBtn.disabled = true;
      if (cpBtn) cpBtn.disabled = true;
      if (codeArea) codeArea.value = '/* EXPORTACIÓN BLOQUEADA POR LA POLÍTICA DE USO DE EVAMAKER:\n   ' + res.message + ' */';
    }
  }

  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function readFileAsDataUrl(file, cb) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(e) { cb(e.target.result); };
    reader.readAsDataURL(file);
  }

  // === RENDER FORM BY STEP ===
  function renderStep() {
    document.querySelectorAll('.step-tab').forEach(function(b) {
      b.classList.toggle('active', parseInt(b.getAttribute('data-step'), 10) === currentStep);
    });
    document.getElementById('btnPrevStep').disabled = (currentStep === 1);
    document.getElementById('btnNextStep').textContent = (currentStep === 3) ? t('btn_finish') : t('btn_next');

    var host = document.getElementById('formScroll');
    if (currentStep === 1) renderStep1(host);
    else if (currentStep === 2) renderStep2(host);
    else renderStep3(host);
  }

  function renderStep1(host) {
    var palettesHtml = window.EVAMAKER_PALETTES.map(function(p) {
      var act = state.paletteId === p.id ? 'active' : '';
      return '<button type="button" class="palette-btn ' + act + '" data-pal="' + p.id + '">'
        + '<div class="swatches">'
        + '<span class="swatch" style="background:' + p.headerBg + '"></span>'
        + '<span class="swatch" style="background:' + p.pageBg + '"></span>'
        + '<span class="swatch" style="background:' + p.accent + '"></span>'
        + '</div>'
        + '<div class="p-meta"><strong>' + esc(t('pal_' + p.id + '_n', p.name)) + '</strong><span>' + esc(t('pal_' + p.id + '_b', p.badge)) + '</span></div>'
        + '</button>';
    }).join('');

    var premOn = isPremUnlocked();
    var plusOn = isPlusUnlocked();
    var masterOn = isMasterUnlocked();
    var effHeaderStyle = (window.EvaPremium && window.EvaPremium.isHeaderStyleLocked(state.headerStyle)) ? 'classic' : (state.headerStyle || 'classic');
    var effCursor = (window.EvaPremium && window.EvaPremium.isCursorLocked(state.cursorStyle)) ? 'none' : (state.cursorStyle || 'none');
    var effKinetic = masterOn && !!state.kineticText;
    var effParallax = masterOn && !!state.parallaxScroll;
    var effBtnStyle = (window.EvaPremium && window.EvaPremium.isButtonLocked(state.buttonStyle)) ? 'pill' : (state.buttonStyle || 'pill');
    var effMenuLayout = (window.EvaPremium && window.EvaPremium.isMenuLayoutLocked(state.menuLayout)) ? 'horizontal' : (state.menuLayout || 'horizontal');
    var effCardStyle = (window.EvaPremium && window.EvaPremium.isCardStyleLocked(state.cardStyle)) ? 'square' : (state.cardStyle || 'square');
    var effCatBox = (window.EvaPremium && window.EvaPremium.isCatBoxLocked(state.categoryBoxStyle)) ? 'classic' : (state.categoryBoxStyle || 'classic');
    var effNetBar = premOn && !!state.showNetworkBar;
    var effFHero = plusOn && !!state.showFeaturedHero;
    var effSkeletonRise = masterOn && !!state.skeletonRise;
    var effGuidedSearch = plusOn && !!state.showGuidedSearch;
    var effSideShare = premOn && !!state.showSideShareTab;

    var netBarEditorHtml = '';
    if (effNetBar) {
      netBarEditorHtml = '<div class="slide-editor-wrap">'
        + '<div class="field"><label>' + esc(t('s1_netbar_brand')) + '</label><input id="fNetBrand" type="text" value="' + esc(state.networkBarBrand) + '"></div>'
        + '<div class="inline-head"><strong style="font-size:0.78rem;color:#bae6fd;">' + esc(t('s1_netbar_title')) + ' (' + state.networkLinks.length + ')</strong><button type="button" class="btn btn-sm btn-primary" id="btnAddNetLink">' + esc(t('s1_netbar_add')) + '</button></div>'
        + state.networkLinks.map(function(nl, nIdx) {
            return '<div class="net-row-card">'
              + '<div class="net-row-top">'
              + '  <input type="text" data-nl-field="icon" data-nidx="' + nIdx + '" value="' + esc(nl.icon) + '" placeholder="🌐" title="' + esc(t('s1_netbar_ico')) + '">'
              + '  <input type="text" data-nl-field="label" data-nidx="' + nIdx + '" value="' + esc(nl.label) + '" placeholder="' + esc(t('s1_netbar_lbl')) + '">'
              + '  <button type="button" class="btn btn-sm btn-danger" data-del-net="' + nIdx + '">🗑</button>'
              + '</div>'
              + '<input type="url" data-nl-field="url" data-nidx="' + nIdx + '" value="' + esc(nl.url) + '" placeholder="https://...">'
              + '</div>';
          }).join('')
        + '</div>';
    }

    var promoEditorHtml = '';
    if (state.showPromoBanner) {
      promoEditorHtml = '<div class="slide-editor-wrap">'
        + '<div class="row-2">'
        + '  <div class="field"><label>' + esc(t('s1_promo_lbl')) + '</label><input id="fPromoLbl" type="text" value="' + esc(state.promoBannerLabel) + '"></div>'
        + '  <div class="field"><label>' + esc(t('s1_promo_url')) + '</label><input id="fPromoUrl" type="url" value="' + esc(state.promoBannerUrl) + '" placeholder="https://..."></div>'
        + '</div>'
        + '<div class="field"><label>' + esc(t('s1_promo_txt')) + '</label><input id="fPromoTitle" type="text" value="' + esc(state.promoBannerTitle) + '"></div>'
        + '<div class="field"><label>' + esc(t('s1_promo_img')) + '</label>'
        + '  <div style="display:flex;gap:6px;align-items:center;">'
        + '    <input id="fPromoImg" type="file" accept="image/*" style="font-size:0.75rem;flex:1;">'
        + (state.promoBannerImage ? '<button type="button" class="btn btn-sm btn-danger" id="btnClearPromoImg">' + esc(t('s1_remove')) + '</button>' : '')
        + '  </div>'
        + '</div>'
        + '</div>';
    }

    var fHeroEditorHtml = '';
    if (effFHero) {
      fHeroEditorHtml = '<div class="slide-editor-wrap">'
        + '<div class="row-2">'
        + '  <div class="field"><label>' + esc(t('s1_fhero_badge')) + '</label><input id="fHeroBadge" type="text" value="' + esc(state.featuredHeroBadge) + '"></div>'
        + '  <div class="field"><label>' + esc(t('s1_fhero_url')) + '</label><input id="fHeroUrl" type="url" value="' + esc(state.featuredHeroUrl) + '" placeholder="https://..."></div>'
        + '</div>'
        + '<div class="field"><label>' + esc(t('s1_fhero_title')) + '</label><input id="fHeroTitle" type="text" value="' + esc(state.featuredHeroTitle) + '"></div>'
        + '<div class="field"><label>' + esc(t('s1_fhero_sub')) + '</label><input id="fHeroSub" type="text" value="' + esc(state.featuredHeroSubtitle) + '"></div>'
        + '<div class="field"><label>' + esc(t('s1_fhero_img')) + '</label>'
        + '  <div style="display:flex;gap:6px;align-items:center;">'
        + '    <input id="fHeroImg" type="file" accept="image/*" style="font-size:0.75rem;flex:1;">'
        + (state.featuredHeroImage ? '<button type="button" class="btn btn-sm btn-danger" id="btnClearHeroImg">' + esc(t('s1_remove')) + '</button>' : '')
        + '  </div>'
        + '</div>'
        + '</div>';
    }
    var effBgPreset = (window.EvaPremium && window.EvaPremium.isBackgroundLocked(state.bgPreset)) ? 'none' : (state.bgPreset || 'none');
    var effPageTrans = (window.EvaPremium && window.EvaPremium.isTransitionLocked(state.pageTransition)) ? 'fade_zoom' : (state.pageTransition || 'fade_zoom');
    var effGlass = premOn && !!state.glassCards;
    var effDivider = (window.EvaPremium && window.EvaPremium.isDividerLocked(state.shapeDivider)) ? 'none' : (state.shapeDivider || 'none');
    var effFont = (window.EvaPremium && window.EvaPremium.isFontLocked(state.fontStyle)) ? 'modern' : (state.fontStyle || 'modern');

    var fontCardsHtml = EVAMAKER_FONT_STYLES.map(function(fn) {
      var locked = window.EvaPremium && window.EvaPremium.isFontLocked(fn.id);
      var act = (!locked && effFont === fn.id) ? 'active' : '';
      var badgeHtml = locked ? '<span class="pro-tag">' + esc(t('prem_pro_badge')) + '</span>' : '';
      return '<button type="button" class="font-card ' + act + (locked ? ' locked' : '') + '" data-fontstyle="' + fn.id + '">'
        + '<div class="card-head-pro"><strong style="font-family:' + fn.family + ';">' + esc(t('fnt_' + fn.id + '_n')) + '</strong>' + badgeHtml + '</div>'
        + '<span>' + esc(t('fnt_' + fn.id + '_b')) + '</span>'
        + '</button>';
    }).join('');

    var btnFxHtml = EVAMAKER_BUTTON_STYLES.map(function(fx) {
      var reqTier = window.EvaPremium ? window.EvaPremium.getButtonTier(fx.id) : 'free';
      var locked = window.EvaPremium && window.EvaPremium.isButtonLocked(fx.id);
      var act = (!locked && effBtnStyle === fx.id) ? 'active' : '';
      var isPlusReq = reqTier === 'plus';
      var badgeHtml = locked
        ? ('<span class="' + (isPlusReq ? 'plus-tag' : 'pro-tag') + '">' + esc(t(isPlusReq ? 'prem_plus_badge' : 'prem_pro_badge')) + '</span>')
        : '';
      var lockCls = locked ? (isPlusReq ? ' locked-plus' : ' locked') : '';
      return '<button type="button" class="btn-fx-card ' + act + lockCls + '" data-btnfx="' + fx.id + '">'
        + '<div class="card-head-pro"><strong>' + esc(t('bfx_' + fx.id + '_n', fx.name)) + '</strong>' + badgeHtml + '</div>'
        + '<span>' + esc(t('bfx_' + fx.id + '_b', fx.badge)) + '</span>'
        + '</button>';
    }).join('');

    var renderBgCard = function(b) {
      var bgTier = window.EvaPremium ? window.EvaPremium.getBackgroundTier(b.id) : 'free';
      var locked = window.EvaPremium && window.EvaPremium.isBackgroundLocked(b.id);
      var act = (!locked && !state.bgImage && effBgPreset === b.id) ? 'active' : '';
      var isMasterReq = bgTier === 'premium';
      var tagHtml = locked ? (isMasterReq ? ' 🏆' : ' 🔒') : '';
      var lockCls = locked ? (isMasterReq ? ' locked-master' : ' locked') : '';
      return '<button type="button" class="bg-card-btn ' + act + lockCls + '" data-bgpreset="' + b.id + '">'
        + '<span class="bg-thumb" style="' + b.previewStyle + '"></span>'
        + '<div class="p-meta"><strong>' + esc(t('bg_' + b.id + '_n', b.name)) + tagHtml + '</strong><span>' + esc(t('bg_' + b.id + '_b', b.badge)) + '</span></div>'
        + '</button>';
    };
    var allBgs = window.EVAMAKER_BACKGROUNDS || [];
    var freeBgs = allBgs.filter(function(b) { return (window.EvaPremium ? window.EvaPremium.getBackgroundTier(b.id) : 'free') === 'free'; });
    var proBgs = allBgs.filter(function(b) { return (window.EvaPremium ? window.EvaPremium.getBackgroundTier(b.id) : 'free') === 'pro'; });
    var premBgs = allBgs.filter(function(b) { return (window.EvaPremium ? window.EvaPremium.getBackgroundTier(b.id) : 'free') === 'premium'; });
    var bgsHtml = '<div class="bg-group-label free">' + esc(t('bg_grp_free')) + '</div>'
      + '<div class="bg-gallery-grid">' + freeBgs.map(renderBgCard).join('') + '</div>'
      + '<div class="bg-group-label pro">' + esc(t('bg_grp_pro')) + '</div>'
      + '<div class="bg-gallery-grid">' + proBgs.map(renderBgCard).join('') + '</div>'
      + '<div class="bg-group-label master">' + esc(t('bg_grp_prem')) + '</div>'
      + '<div class="bg-gallery-grid">' + premBgs.map(renderBgCard).join('') + '</div>';

    host.innerHTML = ''
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s1_g1')) + '</span></div>'
      + '  <div class="field"><label>' + esc(t('s1_title')) + '</label><input id="fTitle" type="text" value="' + esc(state.siteTitle) + '"></div>'
      + '  <div class="field"><label>' + esc(t('s1_tagline')) + '</label><input id="fTagline" type="text" value="' + esc(state.tagline) + '"></div>'
      + '  <div class="field"><label>' + esc(t('s1_logo')) + '</label>'
      + '    <div style="display:flex;gap:6px;align-items:center;">'
      + '      <input id="fLogoFile" type="file" accept="image/*" style="font-size:0.78rem;flex:1;">'
      + (state.logoImage ? '<button type="button" class="btn btn-sm btn-danger" id="btnClearLogo">' + esc(t('s1_remove')) + '</button>' : '')
      + '    </div>'
      + '  </div>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s1_g2')) + '</span></div>'
      + '  <div class="field"><label>' + esc(t('s1_header_style')) + '</label>'
      + '    <select id="fHeaderStyle">'
      + '      <option value="classic" ' + (effHeaderStyle==='classic'?'selected':'') + '>' + esc(t('opt_hdr_classic')) + '</option>'
      + '      <option value="editorial" ' + (effHeaderStyle==='editorial'?'selected':'') + '>' + esc(t('opt_hdr_editorial')) + '</option>'
      + '      <option value="portal" ' + (effHeaderStyle==='portal'?'selected':'') + '>' + esc(t('opt_hdr_portal')) + '</option>'
      + '      <option value="pleca_ribbon" ' + (effHeaderStyle==='pleca_ribbon'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_hdr_pleca_ribbon')) + (!premOn ? ' (PRO $1.50)' : '') + '</option>'
      + '      <option value="pleca_split" ' + (effHeaderStyle==='pleca_split'?'selected':'') + '>' + (!masterOn ? '🏆 ' : '') + esc(t('opt_hdr_pleca_split')) + (!masterOn ? ' (PREMIUM $5)' : '') + '</option>'
      + '    </select>'
      + '  </div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s1_menu_layout')) + '</label>'
      + '      <select id="fMenuLayout">'
      + '        <option value="horizontal" ' + (effMenuLayout==='horizontal'?'selected':'') + '>' + esc(t('opt_menu_horiz')) + '</option>'
      + '        <option value="vertical" ' + (effMenuLayout==='vertical'?'selected':'') + '>' + esc(t('opt_menu_vert')) + '</option>'
      + '        <option value="dock" ' + (effMenuLayout==='dock'?'selected':'') + '>' + esc(t('opt_menu_dock')) + '</option>'
      + '        <option value="sidebar" ' + (effMenuLayout==='sidebar'?'selected':'') + '>' + esc(t('opt_menu_sidebar')) + '</option>'
      + '        <option value="curtain" ' + (effMenuLayout==='curtain'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_menu_curtain')) + (!premOn ? ' (PRO)' : '') + '</option>'
      + '        <option value="megamenu" ' + (effMenuLayout==='megamenu'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_menu_megamenu')) + (!premOn ? ' (PRO)' : '') + '</option>'
      + '        <option value="glass_float" ' + (effMenuLayout==='glass_float'?'selected':'') + '>' + (!plusOn ? '💎 ' : '') + esc(t('opt_menu_glass_float')) + (!plusOn ? ' (PLUS $3)' : '') + '</option>'
      + '        <option value="curtain_glass" ' + (effMenuLayout==='curtain_glass'?'selected':'') + '>' + (!plusOn ? '💎 ' : '') + esc(t('opt_menu_curtain_glass')) + (!plusOn ? ' (PLUS $3)' : '') + '</option>'
      + '      </select>'
      + '    </div>'
      + '    <div class="field"><label>' + esc(t('s1_card_style')) + '</label>'
      + '      <select id="fCardStyle">'
      + '        <option value="square" ' + (effCardStyle==='square'?'selected':'') + '>' + esc(t('opt_card_sq')) + '</option>'
      + '        <option value="vertical" ' + (effCardStyle==='vertical'?'selected':'') + '>' + esc(t('opt_card_vert')) + '</option>'
      + '        <option value="horizontal" ' + (effCardStyle==='horizontal'?'selected':'') + '>' + esc(t('opt_card_horiz')) + '</option>'
      + '        <option value="bento" ' + (effCardStyle==='bento'?'selected':'') + '>' + (!plusOn ? '💎 ' : '') + esc(t('opt_card_bento')) + (!plusOn ? ' (PLUS $3)' : '') + '</option>'
      + '      </select>'
      + '    </div>'
      + '  </div>'
      + '  <div class="field"><label>' + esc(t('s1_catbox_style')) + '</label>'
      + '    <select id="fCatBoxStyle">'
      + '      <option value="classic" ' + (effCatBox==='classic'?'selected':'') + '>' + esc(t('opt_catbox_classic')) + '</option>'
      + '      <option value="icons" ' + (effCatBox==='icons'?'selected':'') + '>' + esc(t('opt_catbox_icons')) + '</option>'
      + '      <option value="tabs" ' + (effCatBox==='tabs'?'selected':'') + '>' + esc(t('opt_catbox_tabs')) + '</option>'
      + '      <option value="photo" ' + (effCatBox==='photo'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_catbox_photo')) + (!premOn ? ' (PRO)' : '') + '</option>'
      + '      <option value="neon" ' + (effCatBox==='neon'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_catbox_neon')) + (!premOn ? ' (PRO)' : '') + '</option>'
      + '    </select>'
      + '  </div>'
      + '  <div class="field"><label>' + esc(t('s1_page_trans')) + '</label>'
      + '    <select id="fPageTrans">'
      + '      <option value="view_morph" ' + (effPageTrans==='view_morph'?'selected':'') + '>' + (!masterOn ? '🏆 ' : '') + esc(t('opt_tr_view_morph')) + (!masterOn ? ' (PREMIUM $5)' : '') + '</option>'
      + '      <option value="wipe_h" ' + (effPageTrans==='wipe_h'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_tr_wipe_h')) + (!premOn ? ' (PRO $1.50)' : '') + '</option>'
      + '      <option value="wipe_v" ' + (effPageTrans==='wipe_v'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_tr_wipe_v')) + (!premOn ? ' (PRO $1.50)' : '') + '</option>'
      + '      <option value="fade_zoom" ' + (effPageTrans==='fade_zoom'?'selected':'') + '>' + esc(t('opt_tr_fade')) + '</option>'
      + '      <option value="none" ' + (effPageTrans==='none'?'selected':'') + '>' + esc(t('opt_tr_none')) + '</option>'
      + '    </select>'
      + '  </div>'
      + '  <div class="field"><label>' + esc(t('s1_open_mode')) + '</label>'
      + '    <select id="fOpenNewTab">'
      + '      <option value="same" ' + (!state.openLinksInNewTab ? 'selected' : '') + '>' + esc(t('opt_open_same')) + '</option>'
      + '      <option value="new_tab" ' + (state.openLinksInNewTab ? 'selected' : '') + '>' + esc(t('opt_open_tab')) + '</option>'
      + '    </select>'
      + '  </div>'
      + '  <label class="switch-row' + (!premOn ? ' locked' : '') + '"><span>' + esc(t('s1_glass')) + (!premOn ? ' <span class="pro-tag">' + esc(t('prem_pro_badge')) + '</span>' : '') + '</span><input id="fGlassCards" type="checkbox" ' + (effGlass ? 'checked' : '') + '></label>'
      + '  <label class="switch-row"><span>' + esc(t('s1_reveal')) + '</span><input id="fScrollReveal" type="checkbox" ' + (state.scrollReveal ? 'checked' : '') + '></label>'
      + '  <label class="switch-row"><span>' + esc(t('s1_img_zoom')) + '</span><input id="fImageHoverZoom" type="checkbox" ' + (state.imageHoverZoom !== false ? 'checked' : '') + '></label>'
      + '  <div class="field"><label>' + esc(t('s1_divider')) + '</label>'
      + '    <select id="fShapeDivider">'
      + '      <option value="none" ' + (effDivider==='none'?'selected':'') + '>' + esc(t('opt_div_none')) + '</option>'
      + '      <option value="wave" ' + (effDivider==='wave'?'selected':'') + '>' + esc(t('opt_div_wave')) + '</option>'
      + '      <option value="curve" ' + (effDivider==='curve'?'selected':'') + '>' + esc(t('opt_div_curve')) + '</option>'
      + '      <option value="diagonal" ' + (effDivider==='diagonal'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_div_diagonal')) + (!premOn ? ' (PRO)' : '') + '</option>'
      + '      <option value="peaks" ' + (effDivider==='peaks'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_div_peaks')) + (!premOn ? ' (PRO)' : '') + '</option>'
      + '      <option value="clouds" ' + (effDivider==='clouds'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_div_clouds')) + (!premOn ? ' (PRO)' : '') + '</option>'
      + '    </select>'
      + '  </div>'
      + '  <div class="field"><label>' + esc(t('s1_fonts_title')) + '</label><p style="font-size:0.73rem;color:var(--muted);margin-bottom:4px;">' + esc(t('s1_fonts_desc')) + '</p><div class="font-grid">' + fontCardsHtml + '</div></div>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s1_g3')) + '</span></div>'
      + '  <p style="font-size:0.75rem;color:var(--muted);">' + esc(t('s1_g3_desc')) + '</p>'
      + '  <div class="btn-fx-grid">' + btnFxHtml + '</div>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s1_g_prem_title')) + '</span></div>'
      + '  <div class="field"><label>' + esc(t('s1_cursor_label')) + '</label>'
      + '    <select id="fCursorStyle">'
      + '      <option value="none" ' + (effCursor==='none'?'selected':'') + '>' + esc(t('opt_cur_none')) + '</option>'
      + '      <option value="dot_ring" ' + (effCursor==='dot_ring'?'selected':'') + '>' + (!masterOn ? '🏆 ' : '') + esc(t('opt_cur_dot_ring')) + (!masterOn ? ' (PREMIUM $5)' : '') + '</option>'
      + '      <option value="magnet_cta" ' + (effCursor==='magnet_cta'?'selected':'') + '>' + (!masterOn ? '🏆 ' : '') + esc(t('opt_cur_magnet_cta')) + (!masterOn ? ' (PREMIUM $5)' : '') + '</option>'
      + '      <option value="context_tag" ' + (effCursor==='context_tag'?'selected':'') + '>' + (!masterOn ? '🏆 ' : '') + esc(t('opt_cur_context_tag')) + (!masterOn ? ' (PREMIUM $5)' : '') + '</option>'
      + '      <option value="reading_halo" ' + (effCursor==='reading_halo'?'selected':'') + '>' + (!masterOn ? '🏆 ' : '') + esc(t('opt_cur_reading_halo')) + (!masterOn ? ' (PREMIUM $5)' : '') + '</option>'
      + '    </select>'
      + '  </div>'
      + '  <label class="switch-row' + (!masterOn ? ' locked-master' : '') + '"><span>' + esc(t('s1_kinetic_on')) + (!masterOn ? ' <span class="master-tag">' + esc(t('prem_master_badge')) + '</span>' : '') + '</span><input id="fKineticText" type="checkbox" ' + (effKinetic ? 'checked' : '') + '></label>'
      + '  <label class="switch-row' + (!masterOn ? ' locked-master' : '') + '"><span>' + esc(t('s1_parallax_on')) + (!masterOn ? ' <span class="master-tag">' + esc(t('prem_master_badge')) + '</span>' : '') + '</span><input id="fParallaxScroll" type="checkbox" ' + (effParallax ? 'checked' : '') + '></label>'
      + '  <label class="switch-row' + (!masterOn ? ' locked-master' : '') + '"><span>' + esc(t('s1_skeleton_rise')) + (!masterOn ? ' <span class="master-tag">' + esc(t('prem_master_badge')) + '</span>' : '') + '</span><input id="fSkeletonRise" type="checkbox" ' + (effSkeletonRise ? 'checked' : '') + '></label>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s1_g4')) + '</span></div>'
      + '  <p style="font-size:0.75rem;color:var(--muted);">' + esc(t('s1_g4_desc')) + '</p>'
      + '  <div class="bg-gallery-sections">' + bgsHtml + '</div>'
      + '  <div class="field"><label>' + esc(t('s1_bg_upload')) + '</label>'
      + '    <div style="display:flex;gap:6px;align-items:center;">'
      + '      <input id="fBgFile" type="file" accept="image/*" style="font-size:0.78rem;flex:1;">'
      + (state.bgImage ? '<button type="button" class="btn btn-sm btn-danger" id="btnClearBg">' + esc(t('s1_bg_remove')) + '</button>' : '')
      + '    </div>'
      + '  </div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s1_bg_veil')) + ' (<span id="fBgOpacityVal">' + Math.round(state.bgOpacity * 100) + '%</span>)</label><input id="fBgOpacity" type="range" min="0.05" max="0.95" step="0.05" value="' + state.bgOpacity + '"></div>'
      + '    <div class="field"><label>' + esc(t('s1_bg_scope')) + '</label>'
      + '      <select id="fBgScope">'
      + '        <option value="full" ' + (state.bgScope==='full'?'selected':'') + '>' + esc(t('s1_scope_full')) + '</option>'
      + '        <option value="container" ' + (state.bgScope==='container'?'selected':'') + '>' + esc(t('s1_scope_center')) + '</option>'
      + '      </select>'
      + '    </div>'
      + '  </div>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s1_g5')) + '</span></div>'
      + '  <label class="switch-row"><span>' + esc(t('s1_marquee_on')) + '</span><input id="fMarqueeOn" type="checkbox" ' + (state.marqueeEnabled ? 'checked' : '') + '></label>'
      + (state.marqueeEnabled ? '<div class="field"><label>' + esc(t('s1_marquee_txt')) + '</label><input id="fMarqueeText" type="text" value="' + esc(state.marqueeText) + '" placeholder="' + esc(t('s1_ph_marquee')) + '"></div>' : '')
      + '  <label class="switch-row"><span>' + esc(t('s1_search_on')) + '</span><input id="fShowSearch" type="checkbox" ' + (state.showSearch ? 'checked' : '') + '></label>'
      + '  <label class="switch-row' + (!plusOn ? ' locked-plus' : '') + '"><span>' + esc(t('s1_guided_search')) + (!plusOn ? ' <span class="plus-tag">' + esc(t('prem_plus_badge')) + '</span>' : '') + '</span><input id="fGuidedSearch" type="checkbox" ' + (effGuidedSearch ? 'checked' : '') + '></label>'
      + '  <label class="switch-row"><span>' + esc(t('s1_cookie_on')) + '</span><input id="fShowCookie" type="checkbox" ' + (state.showCookieBanner ? 'checked' : '') + '></label>'
      + (state.showCookieBanner ? '<div class="field"><label>' + esc(t('s1_cookie_txt')) + '</label><input id="fCookieText" type="text" value="' + esc(state.cookieText) + '"></div>' : '')
      + '  <label class="switch-row"><span>' + esc(t('s1_lang_widget')) + '</span><input id="fLangWidget" type="checkbox" ' + (state.showLangWidget ? 'checked' : '') + '></label>'
      + '  <label class="switch-row"><span>' + esc(t('s1_theme_toggle')) + '</span><input id="fThemeToggle" type="checkbox" ' + (state.showThemeToggle ? 'checked' : '') + '></label>'
      + '  <label class="switch-row"><span>' + esc(t('s1_read_prog')) + '</span><input id="fReadProg" type="checkbox" ' + (state.showReadingProgress ? 'checked' : '') + '></label>'
      + '  <label class="switch-row' + (!premOn ? ' locked' : '') + '"><span>' + esc(t('s1_netbar_on')) + (!premOn ? ' <span class="pro-tag">' + esc(t('prem_pro_badge')) + '</span>' : '') + '</span><input id="fNetBarOn" type="checkbox" ' + (effNetBar ? 'checked' : '') + '></label>'
      + netBarEditorHtml
      + '  <label class="switch-row' + (!premOn ? ' locked' : '') + '"><span>' + esc(t('s1_side_share_on')) + (!premOn ? ' <span class="pro-tag">' + esc(t('prem_pro_badge')) + '</span>' : '') + '</span><input id="fSideShareOn" type="checkbox" ' + (effSideShare ? 'checked' : '') + '></label>'
      + (effSideShare ? '<div class="field"><label>' + esc(t('s1_side_bubble_txt')) + '</label><input id="fSideShareBubble" type="text" value="' + esc(state.sideShareBubbleText) + '" placeholder="' + esc(t('s1_side_bubble_ph')) + '"></div>' : '')
      + '  <label class="switch-row"><span>' + esc(t('s1_promo_on')) + '</span><input id="fPromoOn" type="checkbox" ' + (state.showPromoBanner ? 'checked' : '') + '></label>'
      + promoEditorHtml
      + '  <label class="switch-row' + (!plusOn ? ' locked-plus' : '') + '"><span>' + esc(t('s1_fhero_on')) + (!plusOn ? ' <span class="plus-tag">' + esc(t('prem_plus_badge')) + '</span>' : '') + '</span><input id="fHeroOn" type="checkbox" ' + (effFHero ? 'checked' : '') + '></label>'
      + fHeroEditorHtml
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s1_g6')) + '</span></div>'
      + '  <div class="theme-quick-row">'
      + '    <button type="button" class="btn btn-sm ' + (!state.colors.isDark ? 'btn-primary' : '') + '" id="btnModeLight" style="justify-content:center;">' + esc(t('s1_light')) + '</button>'
      + '    <button type="button" class="btn btn-sm ' + (state.colors.isDark ? 'btn-primary' : '') + '" id="btnModeDark" style="justify-content:center;">' + esc(t('s1_dark')) + '</button>'
      + '  </div>'
      + '  <div class="palette-grid">' + palettesHtml + '</div>'
      + '  <div class="color-pickers-5">'
      + '    <label class="cp-box"><input id="cHeader" type="color" value="' + state.colors.headerBg + '">' + esc(t('s1_c_head')) + '</label>'
      + '    <label class="cp-box"><input id="cPage" type="color" value="' + state.colors.pageBg + '">' + esc(t('s1_c_bg')) + '</label>'
      + '    <label class="cp-box"><input id="cCard" type="color" value="' + state.colors.cardBg + '">' + esc(t('s1_c_card')) + '</label>'
      + '    <label class="cp-box"><input id="cAccent" type="color" value="' + state.colors.accent + '">' + esc(t('s1_c_btn')) + '</label>'
      + '    <label class="cp-box"><input id="cText" type="color" value="' + state.colors.textColor + '">' + esc(t('s1_c_txt')) + '</label>'
      + '  </div>'
      + '</div>';

    document.getElementById('fTitle').oninput = function(e) { state.siteTitle = e.target.value; updatePreview(); };
    document.getElementById('fTagline').oninput = function(e) { state.tagline = e.target.value; updatePreview(); };
    document.getElementById('fLogoFile').onchange = function(e) {
      readFileAsDataUrl(e.target.files[0], function(url) { state.logoImage = url; renderStep(); updatePreview(); });
    };
    var clLogo = document.getElementById('btnClearLogo');
    if (clLogo) clLogo.onclick = function() { state.logoImage = ''; renderStep(); updatePreview(); };

    document.getElementById('fHeaderStyle').onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isHeaderStyleLocked(val)) {
        e.target.value = effHeaderStyle;
        openPremiumModal(t('opt_hdr_' + val, val), window.EvaPremium.getHeaderStyleTier(val));
        return;
      }
      state.headerStyle = val; updatePreview();
    };
    document.getElementById('fMenuLayout').onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isMenuLayoutLocked(val)) {
        e.target.value = effMenuLayout;
        var reqT = window.EvaPremium.getMenuLayoutTier(val);
        openPremiumModal(t('opt_menu_' + val, val), reqT);
        return;
      }
      state.menuLayout = val; updatePreview();
    };
    document.getElementById('fCatBoxStyle').onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isCatBoxLocked(val)) {
        e.target.value = effCatBox;
        openPremiumModal(t('opt_catbox_' + val, val), 'pro');
        return;
      }
      state.categoryBoxStyle = val; updatePreview();
    };
    document.getElementById('fCardStyle').onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isCardStyleLocked(val)) {
        e.target.value = effCardStyle;
        openPremiumModal(t('opt_card_bento'), 'plus');
        return;
      }
      state.cardStyle = val; updatePreview();
    };
    document.getElementById('fPageTrans').onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isTransitionLocked(val)) {
        e.target.value = effPageTrans;
        openPremiumModal(t('opt_tr_' + val, val), window.EvaPremium.getTransitionTier(val));
        return;
      }
      state.pageTransition = val; updatePreview();
    };
    document.getElementById('fGlassCards').onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isGlassLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_glass'));
        return;
      }
      state.glassCards = e.target.checked; updatePreview();
    };
    document.getElementById('fScrollReveal').onchange = function(e) { state.scrollReveal = e.target.checked; updatePreview(); };
    var openTabEl = document.getElementById('fOpenNewTab');
    if (openTabEl) openTabEl.onchange = function(e) { state.openLinksInNewTab = (e.target.value === 'new_tab'); updatePreview(); };
    var imgZoomEl = document.getElementById('fImageHoverZoom');
    if (imgZoomEl) imgZoomEl.onchange = function(e) { state.imageHoverZoom = e.target.checked; updatePreview(); };
    var curEl = document.getElementById('fCursorStyle');
    if (curEl) curEl.onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isCursorLocked(val)) {
        e.target.value = effCursor;
        openPremiumModal(t('opt_cur_' + val, val), 'premium');
        return;
      }
      state.cursorStyle = val; updatePreview();
    };
    var kinEl = document.getElementById('fKineticText');
    if (kinEl) kinEl.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isKineticTextLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_kinetic_on'), 'premium');
        return;
      }
      state.kineticText = e.target.checked; updatePreview();
    };
    var parEl = document.getElementById('fParallaxScroll');
    if (parEl) parEl.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isParallaxLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_parallax_on'), 'premium');
        return;
      }
      state.parallaxScroll = e.target.checked; updatePreview();
    };
    var skEl = document.getElementById('fSkeletonRise');
    if (skEl) skEl.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isSkeletonRiseLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_skeleton_rise'), 'premium');
        return;
      }
      state.skeletonRise = e.target.checked; updatePreview();
    };
    document.getElementById('fShapeDivider').onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isDividerLocked(val)) {
        e.target.value = effDivider;
        openPremiumModal(t('opt_div_' + val, val));
        return;
      }
      state.shapeDivider = val; updatePreview();
    };
    host.querySelectorAll('[data-fontstyle]').forEach(function(b) {
      b.onclick = function() {
        var fId = b.getAttribute('data-fontstyle');
        if (window.EvaPremium && window.EvaPremium.isFontLocked(fId)) {
          openPremiumModal(t('fnt_' + fId + '_n', fId));
          return;
        }
        state.fontStyle = fId; renderStep(); updatePreview();
      };
    });

    host.querySelectorAll('[data-btnfx]').forEach(function(b) {
      b.onclick = function() {
        var fxId = b.getAttribute('data-btnfx');
        if (window.EvaPremium && window.EvaPremium.isButtonLocked(fxId)) {
          openPremiumModal(t('bfx_' + fxId + '_n', fxId), window.EvaPremium.getButtonTier(fxId));
          return;
        }
        state.buttonStyle = fxId;
        renderStep();
        updatePreview();
      };
    });

    host.querySelectorAll('[data-bgpreset]').forEach(function(b) {
      b.onclick = function() {
        var id = b.getAttribute('data-bgpreset');
        if (window.EvaPremium && window.EvaPremium.isBackgroundLocked(id)) {
          openPremiumModal(t('bg_' + id + '_n', id), window.EvaPremium.getBackgroundTier(id));
          return;
        }
        state.bgPreset = id;
        state.bgImage = '';
        if (id !== 'none' && state.bgOpacity > 0.7) state.bgOpacity = 0.50;
        renderStep();
        updatePreview();
      };
    });

    document.getElementById('fBgFile').onchange = function(e) {
      readFileAsDataUrl(e.target.files[0], function(url) { state.bgImage = url; state.bgPreset = 'none'; renderStep(); updatePreview(); });
    };
    var clBg = document.getElementById('btnClearBg');
    if (clBg) clBg.onclick = function() { state.bgImage = ''; renderStep(); updatePreview(); };
    var fBgOpEl = document.getElementById('fBgOpacity');
    var handleBgOpacity = function(e) {
      state.bgOpacity = parseFloat(e.target.value);
      var lbl = document.getElementById('fBgOpacityVal');
      if (lbl) lbl.textContent = Math.round(state.bgOpacity * 100) + '%';
      updatePreview();
    };
    fBgOpEl.oninput = handleBgOpacity;
    fBgOpEl.onchange = handleBgOpacity;
    document.getElementById('fBgScope').onchange = function(e) { state.bgScope = e.target.value; updatePreview(); };

    document.getElementById('fMarqueeOn').onchange = function(e) { state.marqueeEnabled = e.target.checked; renderStep(); updatePreview(); };
    var mqInp = document.getElementById('fMarqueeText');
    if (mqInp) mqInp.oninput = function(e) { state.marqueeText = e.target.value; updatePreview(); };
    document.getElementById('fShowSearch').onchange = function(e) { state.showSearch = e.target.checked; updatePreview(); };
    var gsEl = document.getElementById('fGuidedSearch');
    if (gsEl) gsEl.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isGuidedSearchLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_guided_search'), 'plus');
        return;
      }
      state.showGuidedSearch = e.target.checked; updatePreview();
    };
    document.getElementById('fShowCookie').onchange = function(e) { state.showCookieBanner = e.target.checked; renderStep(); updatePreview(); };
    var ckInp = document.getElementById('fCookieText');
    if (ckInp) ckInp.oninput = function(e) { state.cookieText = e.target.value; updatePreview(); };
    document.getElementById('fLangWidget').onchange = function(e) { state.showLangWidget = e.target.checked; updatePreview(); };
    document.getElementById('fThemeToggle').onchange = function(e) { state.showThemeToggle = e.target.checked; updatePreview(); };
    document.getElementById('fReadProg').onchange = function(e) { state.showReadingProgress = e.target.checked; updatePreview(); };
    document.getElementById('fNetBarOn').onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isNetworkBarLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_netbar_title'), 'pro');
        return;
      }
      state.showNetworkBar = e.target.checked; renderStep(); updatePreview();
    };
    var ssEl = document.getElementById('fSideShareOn');
    if (ssEl) ssEl.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isSideShareLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_side_share_on'), 'pro');
        return;
      }
      state.showSideShareTab = e.target.checked; renderStep(); updatePreview();
    };
    var ssbInp = document.getElementById('fSideShareBubble');
    if (ssbInp) ssbInp.oninput = function(e) { state.sideShareBubbleText = e.target.value; updatePreview(); };
    var fNetB = document.getElementById('fNetBrand');
    if (fNetB) fNetB.oninput = function(e) { state.networkBarBrand = e.target.value; updatePreview(); };
    var addNetBtn = document.getElementById('btnAddNetLink');
    if (addNetBtn) addNetBtn.onclick = function() {
      state.networkLinks.push({ icon: '🔗', label: 'Nuevo Sitio', url: 'https://', image: '' });
      renderStep(); updatePreview();
    };
    host.querySelectorAll('[data-del-net]').forEach(function(b) {
      b.onclick = function() { state.networkLinks.splice(parseInt(b.getAttribute('data-del-net'), 10), 1); renderStep(); updatePreview(); };
    });
    host.querySelectorAll('[data-nl-field]').forEach(function(inp) {
      inp.oninput = function() {
        var idx = parseInt(inp.getAttribute('data-nidx'), 10);
        state.networkLinks[idx][inp.getAttribute('data-nl-field')] = inp.value;
        updatePreview();
      };
    });
    document.getElementById('fPromoOn').onchange = function(e) { state.showPromoBanner = e.target.checked; renderStep(); updatePreview(); };
    var pLbl = document.getElementById('fPromoLbl'); if (pLbl) pLbl.oninput = function(e) { state.promoBannerLabel = e.target.value; updatePreview(); };
    var pUrl = document.getElementById('fPromoUrl'); if (pUrl) pUrl.oninput = function(e) { state.promoBannerUrl = e.target.value; updatePreview(); };
    var pTit = document.getElementById('fPromoTitle'); if (pTit) pTit.oninput = function(e) { state.promoBannerTitle = e.target.value; updatePreview(); };
    var pImg = document.getElementById('fPromoImg');
    if (pImg) pImg.onchange = function(e) { readFileAsDataUrl(e.target.files[0], function(url) { state.promoBannerImage = url; renderStep(); updatePreview(); }); };
    var clPImg = document.getElementById('btnClearPromoImg');
    if (clPImg) clPImg.onclick = function() { state.promoBannerImage = ''; renderStep(); updatePreview(); };
    document.getElementById('fHeroOn').onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isFeaturedHeroLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s1_fhero_on'), 'plus');
        return;
      }
      state.showFeaturedHero = e.target.checked; renderStep(); updatePreview();
    };
    var hBdg = document.getElementById('fHeroBadge'); if (hBdg) hBdg.oninput = function(e) { state.featuredHeroBadge = e.target.value; updatePreview(); };
    var hUrl = document.getElementById('fHeroUrl'); if (hUrl) hUrl.oninput = function(e) { state.featuredHeroUrl = e.target.value; updatePreview(); };
    var hTit = document.getElementById('fHeroTitle'); if (hTit) hTit.oninput = function(e) { state.featuredHeroTitle = e.target.value; updatePreview(); };
    var hSub = document.getElementById('fHeroSub'); if (hSub) hSub.oninput = function(e) { state.featuredHeroSubtitle = e.target.value; updatePreview(); };
    var hImg = document.getElementById('fHeroImg');
    if (hImg) hImg.onchange = function(e) { readFileAsDataUrl(e.target.files[0], function(url) { state.featuredHeroImage = url; renderStep(); updatePreview(); }); };
    var clHImg = document.getElementById('btnClearHeroImg');
    if (clHImg) clHImg.onclick = function() { state.featuredHeroImage = ''; renderStep(); updatePreview(); };

    document.getElementById('btnModeLight').onclick = function() {
      state.colors.isDark = false;
      state.colors.pageBg = '#f8fafc';
      state.colors.cardBg = '#ffffff';
      state.colors.textColor = '#0f172a';
      state.colors.mutedColor = '#475569';
      state.paletteId = 'custom';
      renderStep(); updatePreview();
    };
    document.getElementById('btnModeDark').onclick = function() {
      state.colors.isDark = true;
      state.colors.pageBg = '#0b1120';
      state.colors.cardBg = '#151e32';
      state.colors.textColor = '#f1f5f9';
      state.colors.mutedColor = '#94a3b8';
      state.paletteId = 'custom';
      renderStep(); updatePreview();
    };

    host.querySelectorAll('[data-pal]').forEach(function(b) {
      b.onclick = function() {
        var pal = window.getPaletteById(b.getAttribute('data-pal'));
        state.paletteId = pal.id;
        state.colors = {
          headerBg: pal.headerBg, headerText: pal.headerText, pageBg: pal.pageBg,
          cardBg: pal.cardBg, accent: pal.accent, textColor: pal.textColor,
          mutedColor: pal.mutedColor, isDark: !!pal.isDark
        };
        renderStep();
        updatePreview();
      };
    });

    document.getElementById('cHeader').oninput = function(e) { state.colors.headerBg = e.target.value; state.paletteId = 'custom'; updatePreview(); };
    document.getElementById('cPage').oninput = function(e) { state.colors.pageBg = e.target.value; state.paletteId = 'custom'; updatePreview(); };
    document.getElementById('cCard').oninput = function(e) { state.colors.cardBg = e.target.value; state.paletteId = 'custom'; updatePreview(); };
    document.getElementById('cAccent').oninput = function(e) { state.colors.accent = e.target.value; state.paletteId = 'custom'; updatePreview(); };
    document.getElementById('cText').oninput = function(e) { state.colors.textColor = e.target.value; state.paletteId = 'custom'; updatePreview(); };
  }

  function renderStep2(host) {
    var premOn = isPremUnlocked();
    var plusOn = isPlusUnlocked();
    var effHScroll = plusOn && !!state.horizontalScrollCatalog;
    var effScrolly = plusOn && !!state.showScrollytelling;
    var effCarFx = (window.EvaPremium && window.EvaPremium.isCarouselFxLocked(state.carouselEffect)) ? 'fade' : (state.carouselEffect || 'fade');
    var effCine = premOn && !!state.cinematicCarousel;
    var slidesHtml = '';
    if (state.showCarousel) {
      slidesHtml = '<div class="slide-editor-wrap">'
        + '<div class="row-2">'
        + '  <div class="field"><label>' + esc(t('s2_car_shape')) + '</label>'
        + '    <select id="fCarShape">'
        + '      <option value="panoramic" ' + (state.carouselShape==='panoramic'?'selected':'') + '>' + esc(t('opt_car_pan')) + '</option>'
        + '      <option value="square" ' + (state.carouselShape==='square'?'selected':'') + '>' + esc(t('opt_car_sq')) + '</option>'
        + '      <option value="compact" ' + (state.carouselShape==='compact'?'selected':'') + '>' + esc(t('opt_car_comp')) + '</option>'
        + '      <option value="vertical" ' + (state.carouselShape==='vertical'?'selected':'') + '>' + esc(t('opt_car_vert')) + '</option>'
        + '    </select>'
        + '  </div>'
        + '  <div class="field"><label>' + esc(t('s2_car_fx')) + '</label>'
        + '    <select id="fCarFx">'
        + '      <option value="fade" ' + (effCarFx==='fade'?'selected':'') + '>' + esc(t('opt_cfx_fade')) + '</option>'
        + '      <option value="slide" ' + (effCarFx==='slide'?'selected':'') + '>' + esc(t('opt_cfx_slide')) + '</option>'
        + '      <option value="zoom" ' + (effCarFx==='zoom'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_cfx_zoom')) + (!premOn ? ' (PRO)' : '') + '</option>'
        + '      <option value="wipe" ' + (effCarFx==='wipe'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_cfx_wipe')) + (!premOn ? ' (PRO)' : '') + '</option>'
        + '      <option value="flip" ' + (effCarFx==='flip'?'selected':'') + '>' + (!premOn ? '🔒 ' : '') + esc(t('opt_cfx_flip')) + (!premOn ? ' (PRO)' : '') + '</option>'
        + '    </select>'
        + '  </div>'
        + '</div>'
        + '<div class="inline-head"><strong style="font-size:0.8rem;color:#bae6fd;">' + esc(t('s2_slides')) + ' (' + state.carouselSlides.length + ')</strong><button type="button" class="btn btn-sm btn-primary" id="btnAddSlide">' + esc(t('s2_add_slide')) + '</button></div>'
        + state.carouselSlides.map(function(sl, sIdx) {
            return '<div class="slide-editor-card">'
              + '<div class="inline-head">'
              + '  <strong style="font-size:0.78rem;">' + esc(t('s2_slide_num')) + '' + (sIdx + 1) + '</strong>'
              + '  <div class="slide-order-btns">'
              + '    <button type="button" class="btn btn-sm" data-sl-up="' + sIdx + '" ' + (sIdx===0?'disabled':'') + ' title="Subir">↑</button>'
              + '    <button type="button" class="btn btn-sm" data-sl-down="' + sIdx + '" ' + (sIdx===state.carouselSlides.length-1?'disabled':'') + ' title="Bajar">↓</button>'
              + '    <button type="button" class="btn btn-sm btn-danger" data-sl-del="' + sIdx + '" title="Eliminar">🗑</button>'
              + '  </div>'
              + '</div>'
              + '<div class="field"><label>' + esc(t('s2_slide_title')) + '</label><input type="text" data-sl-field="title" data-sidx="' + sIdx + '" value="' + esc(sl.title) + '"></div>'
              + '<div class="field"><label>' + esc(t('s2_slide_sub')) + '</label><input type="text" data-sl-field="subtitle" data-sidx="' + sIdx + '" value="' + esc(sl.subtitle) + '"></div>'
              + '<div class="field"><label>' + esc(t('s2_slide_img')) + '</label>'
              + '  <div style="display:flex;gap:6px;align-items:center;">'
              + (sl.image ? '<img class="slide-thumb-mini" src="' + sl.image + '" alt="Slide">' : '')
              + '    <input type="file" accept="image/*" data-sl-img="' + sIdx + '" style="font-size:0.75rem;flex:1;">'
              + (sl.image ? '<button type="button" class="btn btn-sm btn-danger" data-sl-clearimg="' + sIdx + '">' + esc(t('s1_remove')) + '</button>' : '')
              + '  </div>'
              + '</div>'
              + '</div>';
          }).join('')
        + '</div>';
    }

    var menusHtml = state.menus.map(function(m, idx) {
      var subsHtml = (m.submenus || []).map(function(s, sIdx) {
        return '<span class="sub-tag">' + esc(s) + '<button type="button" data-del-sub="' + idx + ':' + sIdx + '">×</button></span>';
      }).join('');
      return '<div class="menu-editor-card">'
        + '<div class="inline-head">'
        + '  <input type="text" data-menu-name="' + idx + '" value="' + esc(m.name) + '" placeholder="' + esc(t('s2_ph_menu')) + '">'
        + '  <button type="button" class="btn btn-sm btn-green" data-add-item-in="' + idx + '" title="Crear entrada directamente en este menú">' + esc(t('s2_add_item_in')) + '</button>'
        + '  <button type="button" class="btn btn-sm btn-danger" data-del-menu="' + idx + '">🗑</button>'
        + '</div>'
        + '<div class="sub-tags">' + subsHtml + '</div>'
        + '<div style="display:flex;gap:6px;">'
        + '  <input type="text" id="newSub_' + idx + '" placeholder="' + esc(t('s2_ph_sub')) + '" style="flex:1;">'
        + '  <button type="button" class="btn btn-sm" data-add-sub="' + idx + '">' + esc(t('s2_add_sub')) + '</button>'
        + '</div>'
        + '</div>';
    }).join('');

    var itemsHtml = state.items.map(function(it, idx) {
      var menuOptions = '<option value="">' + esc(t('s2_no_menu_opt')) + '</option>' + state.menus.map(function(m) {
        return '<option value="' + esc(m.name) + '" ' + (it.menu === m.name ? 'selected' : '') + '>' + esc(m.name) + '</option>';
      }).join('');
      var selectedMenuObj = state.menus.find(function(m) { return m.name === it.menu; });
      var subOptions = '<option value="">' + esc(t('s2_no_sub_opt')) + '</option>' + (selectedMenuObj ? selectedMenuObj.submenus : []).map(function(s) {
        return '<option value="' + esc(s) + '" ' + (it.submenu === s ? 'selected' : '') + '>' + esc(s) + '</option>';
      }).join('');

      return '<div class="item-editor-card">'
        + '<div class="inline-head"><strong>' + esc(t('s2_item_num')) + '' + (idx + 1) + '</strong><button type="button" class="btn btn-sm btn-danger" data-del-item="' + idx + '">' + esc(t('s2_del')) + '</button></div>'
        + '<div class="row-2">'
        + '  <div class="field"><label>' + esc(t('s2_menu')) + '</label><select data-it-field="menu" data-idx="' + idx + '">' + menuOptions + '</select></div>'
        + '  <div class="field"><label>' + esc(t('s2_submenu')) + '</label><select data-it-field="submenu" data-idx="' + idx + '">' + subOptions + '</select></div>'
        + '</div>'
        + '<div class="row-2">'
        + '  <div class="field"><label>' + esc(t('s2_item_title')) + '</label><input type="text" data-it-field="title" data-idx="' + idx + '" value="' + esc(it.title) + '"></div>'
        + '  <div class="field"><label>' + esc(t('s2_item_price')) + '</label><input type="text" data-it-field="price" data-idx="' + idx + '" value="' + esc(it.price) + '" placeholder="$1.50"></div>'
        + '</div>'
        + '<div class="field"><label>' + esc(t('s2_item_desc')) + '</label><textarea data-it-field="desc" data-idx="' + idx + '">' + esc(it.desc) + '</textarea></div>'
        + '<div class="field"><label>' + esc(t('s2_item_full')) + '</label><textarea data-it-field="fullContent" data-idx="' + idx + '" rows="4" placeholder="' + esc(t('s2_item_full_ph')) + '">' + esc(it.fullContent || '') + '</textarea></div>'
        + '<div class="row-2">'
        + '  <div class="field"><label>' + esc(t('s2_item_btn')) + '</label><input type="text" data-it-field="btnText" data-idx="' + idx + '" value="' + esc(it.btnText) + '"></div>'
        + '  <div class="field"><label>' + esc(t('s2_item_url')) + '</label><input type="url" data-it-field="url" data-idx="' + idx + '" value="' + esc(it.url) + '" placeholder="https://..."></div>'
        + '</div>'
        + '<div class="field"><label>' + esc(t('s2_item_img')) + '</label>'
        + '  <div style="display:flex;gap:6px;align-items:center;">'
        + '    <input type="file" accept="image/*" data-it-img="' + idx + '" style="font-size:0.76rem;flex:1;">'
        + (it.image ? '<button type="button" class="btn btn-sm btn-danger" data-it-clearimg="' + idx + '">' + esc(t('s1_bg_remove')) + '</button>' : '')
        + '  </div>'
        + '</div>'
        + '</div>';
    }).join('');

    var testiEditorHtml = '';
    if (state.showTestimonials) {
      testiEditorHtml = '<div class="slide-editor-wrap">'
        + '<div class="inline-head"><strong style="font-size:0.8rem;color:#bae6fd;">' + esc(t('s2_g4')) + ' (' + state.testimonials.length + ')</strong><button type="button" class="btn btn-sm btn-primary" id="btnAddTesti">' + esc(t('s2_add_testi')) + '</button></div>'
        + state.testimonials.map(function(tm, tIdx) {
            return '<div class="slide-editor-card">'
              + '<div class="inline-head"><strong style="font-size:0.78rem;">' + esc(t('s2_testi_num')) + (tIdx + 1) + '</strong><button type="button" class="btn btn-sm btn-danger" data-del-testi="' + tIdx + '">🗑</button></div>'
              + '<div class="row-2">'
              + '  <div class="field"><label>' + esc(t('s2_testi_author')) + '</label><input type="text" data-tm-field="author" data-tidx="' + tIdx + '" value="' + esc(tm.author) + '"></div>'
              + '  <div class="field"><label>' + esc(t('s2_testi_role')) + '</label><input type="text" data-tm-field="role" data-tidx="' + tIdx + '" value="' + esc(tm.role) + '"></div>'
              + '</div>'
              + '<div class="field"><label>' + esc(t('s2_testi_rating')) + '</label>'
              + '  <select data-tm-field="rating" data-tidx="' + tIdx + '">'
              + [5,4,3,2,1].map(function(n){ return '<option value="' + n + '" ' + ((parseInt(tm.rating,10)||5)===n?'selected':'') + '>' + '⭐'.repeat(n) + ' (' + n + '/5)</option>'; }).join('')
              + '  </select>'
              + '</div>'
              + '<div class="field"><label>' + esc(t('s2_testi_text')) + '</label><textarea data-tm-field="text" data-tidx="' + tIdx + '">' + esc(tm.text) + '</textarea></div>'
              + '</div>';
          }).join('')
        + '</div>';
    }

    var faqEditorHtml = '';
    if (state.showFaq) {
      faqEditorHtml = '<div class="slide-editor-wrap">'
        + '<div class="inline-head"><strong style="font-size:0.8rem;color:#bae6fd;">' + esc(t('s2_g5')) + ' (' + state.faqs.length + ')</strong><button type="button" class="btn btn-sm btn-primary" id="btnAddFaq">' + esc(t('s2_add_faq')) + '</button></div>'
        + state.faqs.map(function(fq, fIdx) {
            return '<div class="slide-editor-card">'
              + '<div class="inline-head"><strong style="font-size:0.78rem;">' + esc(t('s2_faq_num')) + (fIdx + 1) + '</strong><button type="button" class="btn btn-sm btn-danger" data-del-faq="' + fIdx + '">🗑</button></div>'
              + '<div class="field"><label>' + esc(t('s2_faq_q')) + '</label><input type="text" data-fq-field="q" data-fidx="' + fIdx + '" value="' + esc(fq.q) + '"></div>'
              + '<div class="field"><label>' + esc(t('s2_faq_a')) + '</label><textarea data-fq-field="a" data-fidx="' + fIdx + '">' + esc(fq.a) + '</textarea></div>'
              + '</div>';
          }).join('')
        + '</div>';
    }

    var scrollyEditorHtml = '';
    if (effScrolly) {
      scrollyEditorHtml = '<div class="slide-editor-wrap">'
        + '<div class="inline-head"><strong style="font-size:0.8rem;color:#ddd6fe;">' + esc(t('s2_g6')) + ' (' + state.scrollySteps.length + ')</strong><button type="button" class="btn btn-sm btn-primary" id="btnAddScrolly">' + esc(t('s2_add_scrolly')) + '</button></div>'
        + state.scrollySteps.map(function(sc, scIdx) {
            return '<div class="slide-editor-card">'
              + '<div class="inline-head"><strong style="font-size:0.78rem;">' + esc(t('s2_scrolly_num')) + (scIdx + 1) + '</strong><button type="button" class="btn btn-sm btn-danger" data-del-scrolly="' + scIdx + '">🗑</button></div>'
              + '<div class="row-2">'
              + '  <div class="field"><label>' + esc(t('s2_scrolly_badge')) + '</label><input type="text" data-sc-field="badge" data-scidx="' + scIdx + '" value="' + esc(sc.badge) + '"></div>'
              + '  <div class="field"><label>' + esc(t('s2_scrolly_title')) + '</label><input type="text" data-sc-field="title" data-scidx="' + scIdx + '" value="' + esc(sc.title) + '"></div>'
              + '</div>'
              + '<div class="field"><label>' + esc(t('s2_scrolly_desc')) + '</label><textarea data-sc-field="desc" data-scidx="' + scIdx + '">' + esc(sc.desc) + '</textarea></div>'
              + '<div class="field"><label>' + esc(t('s2_scrolly_vid')) + '</label><input type="url" data-sc-field="videoUrl" data-scidx="' + scIdx + '" value="' + esc(sc.videoUrl || '') + '" placeholder="https://youtube.com/watch?v=... o .mp4"></div>'
              + '<div class="field"><label>' + esc(t('s2_scrolly_img')) + '</label>'
              + '  <div style="display:flex;gap:6px;align-items:center;">'
              + (sc.image ? '<img class="slide-thumb-mini" src="' + sc.image + '" alt="Chapter">' : '')
              + '    <input type="file" accept="image/*" data-sc-img="' + scIdx + '" style="font-size:0.75rem;flex:1;">'
              + (sc.image ? '<button type="button" class="btn btn-sm btn-danger" data-sc-clearimg="' + scIdx + '">' + esc(t('s1_remove')) + '</button>' : '')
              + '  </div>'
              + '</div>'
              + '</div>';
          }).join('')
        + '</div>';
    }

    host.innerHTML = ''
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s2_g1')) + '</span></div>'
      + '  <div class="field"><label>' + esc(t('s2_welcome')) + '</label><textarea id="fWelcome">' + esc(state.welcomeText) + '</textarea></div>'
      + '  <label class="switch-row"><span>' + esc(t('s2_wacart')) + '</span><input id="fWaCart" type="checkbox" ' + (state.whatsappCart ? 'checked' : '') + '></label>'
      + '  <label class="switch-row"><span>' + esc(t('s2_carousel')) + '</span><input id="fCarousel" type="checkbox" ' + (state.showCarousel ? 'checked' : '') + '></label>'
      + (state.showCarousel ? '<label class="switch-row' + (!premOn ? ' locked' : '') + '"><span>' + esc(t('s2_cine')) + (!premOn ? ' <span class="pro-tag">' + esc(t('prem_pro_badge')) + '</span>' : '') + '</span><input id="fCineCarousel" type="checkbox" ' + (effCine ? 'checked' : '') + '></label>' : '')
      + slidesHtml
      + '  <label class="switch-row"><span>' + esc(t('s2_cascade')) + '</span><input id="fMenuCascade" type="checkbox" ' + (state.menuCascade ? 'checked' : '') + '></label>'
      + '  <label class="switch-row' + (!plusOn ? ' locked-plus' : '') + '"><span>' + esc(t('s2_hscroll_on')) + (!plusOn ? ' <span class="plus-tag">' + esc(t('prem_plus_badge')) + '</span>' : '') + '</span><input id="fHScroll" type="checkbox" ' + (effHScroll ? 'checked' : '') + '></label>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s2_g2')) + ' (' + state.menus.length + ' / 10)</span><button type="button" class="btn btn-sm btn-primary" id="btnAddMenu" ' + (state.menus.length >= 10 ? 'disabled' : '') + '>' + esc(t('s2_add_menu')) + '</button></div>'
      + '  <p style="font-size:0.76rem;color:var(--muted);">' + esc(t('s2_g2_desc')) + '</p>'
      + (menusHtml || '<p style="font-size:0.8rem;color:var(--muted);">' + esc(t('s2_no_menus_msg')) + '</p>')
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s2_g3')) + ' (' + state.items.length + ')</span><button type="button" class="btn btn-sm btn-green" id="btnAddItem">' + esc(t('s2_add_item')) + '</button></div>'
      + (itemsHtml || '<p style="font-size:0.8rem;color:var(--muted);">' + esc(t('s2_no_items_msg')) + '</p>')
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s2_g4')) + '</span></div>'
      + '  <label class="switch-row"><span>' + esc(t('s2_testi_on')) + '</span><input id="fShowTesti" type="checkbox" ' + (state.showTestimonials ? 'checked' : '') + '></label>'
      + testiEditorHtml
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s2_g5')) + '</span></div>'
      + '  <label class="switch-row"><span>' + esc(t('s2_faq_on')) + '</span><input id="fShowFaq" type="checkbox" ' + (state.showFaq ? 'checked' : '') + '></label>'
      + faqEditorHtml
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s2_g6')) + '</span></div>'
      + '  <label class="switch-row' + (!plusOn ? ' locked-plus' : '') + '"><span>' + esc(t('s2_scrolly_on')) + (!plusOn ? ' <span class="plus-tag">' + esc(t('prem_plus_badge')) + '</span>' : '') + '</span><input id="fShowScrolly" type="checkbox" ' + (effScrolly ? 'checked' : '') + '></label>'
      + scrollyEditorHtml
      + '</div>';

    document.getElementById('fWelcome').oninput = function(e) { state.welcomeText = e.target.value; updatePreview(); };
    document.getElementById('fWaCart').onchange = function(e) { state.whatsappCart = e.target.checked; updatePreview(); };
    document.getElementById('fCarousel').onchange = function(e) { state.showCarousel = e.target.checked; renderStep(); updatePreview(); };
    var cineEl = document.getElementById('fCineCarousel');
    if (cineEl) cineEl.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isCinematicLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s2_cine'));
        return;
      }
      state.cinematicCarousel = e.target.checked; updatePreview();
    };
    var carShapeEl = document.getElementById('fCarShape');
    if (carShapeEl) carShapeEl.onchange = function(e) { state.carouselShape = e.target.value; updatePreview(); };
    var carFxEl = document.getElementById('fCarFx');
    if (carFxEl) carFxEl.onchange = function(e) {
      var val = e.target.value;
      if (window.EvaPremium && window.EvaPremium.isCarouselFxLocked(val)) {
        e.target.value = effCarFx;
        openPremiumModal(t('opt_cfx_' + val, val));
        return;
      }
      state.carouselEffect = val; updatePreview();
    };
    var addSlideBtn = document.getElementById('btnAddSlide');
    if (addSlideBtn) addSlideBtn.onclick = function() {
      state.carouselSlides.push({ title: t('s2_new_slide_title') + (state.carouselSlides.length + 1), subtitle: t('s2_new_slide_sub'), image: '' });
      renderStep(); updatePreview();
    };
    host.querySelectorAll('[data-sl-field]').forEach(function(inp) {
      inp.oninput = function() {
        var idx = parseInt(inp.getAttribute('data-sidx'), 10);
        var field = inp.getAttribute('data-sl-field');
        state.carouselSlides[idx][field] = inp.value;
        updatePreview();
      };
    });
    host.querySelectorAll('[data-sl-img]').forEach(function(inp) {
      inp.onchange = function(e) {
        var idx = parseInt(inp.getAttribute('data-sl-img'), 10);
        readFileAsDataUrl(e.target.files[0], function(url) { state.carouselSlides[idx].image = url; renderStep(); updatePreview(); });
      };
    });
    host.querySelectorAll('[data-sl-clearimg]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-sl-clearimg'), 10);
        state.carouselSlides[idx].image = ''; renderStep(); updatePreview();
      };
    });
    host.querySelectorAll('[data-sl-del]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-sl-del'), 10);
        state.carouselSlides.splice(idx, 1);
        renderStep(); updatePreview();
      };
    });
    host.querySelectorAll('[data-sl-up]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-sl-up'), 10);
        if (idx <= 0) return;
        var tmp = state.carouselSlides[idx - 1];
        state.carouselSlides[idx - 1] = state.carouselSlides[idx];
        state.carouselSlides[idx] = tmp;
        renderStep(); updatePreview();
      };
    });
    host.querySelectorAll('[data-sl-down]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-sl-down'), 10);
        if (idx >= state.carouselSlides.length - 1) return;
        var tmp = state.carouselSlides[idx + 1];
        state.carouselSlides[idx + 1] = state.carouselSlides[idx];
        state.carouselSlides[idx] = tmp;
        renderStep(); updatePreview();
      };
    });
    document.getElementById('fMenuCascade').onchange = function(e) { state.menuCascade = e.target.checked; updatePreview(); };
    var hsEl = document.getElementById('fHScroll');
    if (hsEl) hsEl.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isHScrollLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s2_hscroll_on'), 'plus');
        return;
      }
      state.horizontalScrollCatalog = e.target.checked; updatePreview();
    };

    document.getElementById('btnAddMenu').onclick = function() {
      if (state.menus.length >= 10) return;
      state.menus.push({ name: t('s2_new_menu') + (state.menus.length + 1), submenus: [] });
      renderStep(); updatePreview();
    };
    document.getElementById('btnAddItem').onclick = function() {
      var defMenu = state.menus[0] ? state.menus[0].name : '';
      state.items.push({ id: 'it_' + Date.now(), menu: defMenu, submenu: '', title: t('s2_new_item_title'), desc: t('s2_new_item_desc'), fullContent: '', price: state.whatsappCart ? '$0.00' : '', btnText: state.whatsappCart ? t('s2_btn_order') : t('s2_btn_more'), url: '', image: '' });
      renderStep(); updatePreview();
    };

    host.querySelectorAll('[data-menu-name]').forEach(function(inp) {
      inp.oninput = function() {
        var idx = parseInt(inp.getAttribute('data-menu-name'), 10);
        var oldName = state.menus[idx].name;
        var newName = inp.value;
        state.menus[idx].name = newName;
        state.items.forEach(function(it) { if (it.menu === oldName) it.menu = newName; });
        updatePreview();
      };
    });
    host.querySelectorAll('[data-del-menu]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-del-menu'), 10);
        state.menus.splice(idx, 1);
        renderStep(); updatePreview();
      };
    });
    host.querySelectorAll('[data-add-sub]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-add-sub'), 10);
        var inp = document.getElementById('newSub_' + idx);
        var val = (inp.value || '').trim();
        if (!val) return;
        state.menus[idx].submenus.push(val);
        renderStep(); updatePreview();
      };
    });
    host.querySelectorAll('[data-del-sub]').forEach(function(b) {
      b.onclick = function() {
        var p = b.getAttribute('data-del-sub').split(':');
        state.menus[parseInt(p[0],10)].submenus.splice(parseInt(p[1],10), 1);
        renderStep(); updatePreview();
      };
    });
    host.querySelectorAll('[data-add-item-in]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-add-item-in'), 10);
        var m = state.menus[idx];
        state.items.push({
          id: 'it_' + Date.now(),
          menu: m.name,
          submenu: m.submenus[0] || '',
          title: t('s2_new_item_in') + m.name,
          fullContent: '', desc: t('s2_new_item_desc'),
          price: '$1.00',
          btnText: state.whatsappCart ? t('s2_btn_order') : t('s2_btn_more'),
          url: '',
          image: ''
        });
        renderStep(); updatePreview();
        host.scrollTop = host.scrollHeight;
      };
    });
    host.querySelectorAll('[data-del-item]').forEach(function(b) {
      b.onclick = function() {
        state.items.splice(parseInt(b.getAttribute('data-del-item'), 10), 1);
        renderStep(); updatePreview();
      };
    });
    host.querySelectorAll('[data-it-field]').forEach(function(el) {
      var handler = function() {
        var idx = parseInt(el.getAttribute('data-idx'), 10);
        var field = el.getAttribute('data-it-field');
        state.items[idx][field] = el.value;
        if (field === 'menu') { state.items[idx].submenu = ''; renderStep(); }
        updatePreview();
      };
      el.oninput = handler;
      el.onchange = handler;
    });
    host.querySelectorAll('[data-it-img]').forEach(function(inp) {
      inp.onchange = function(e) {
        var idx = parseInt(inp.getAttribute('data-it-img'), 10);
        readFileAsDataUrl(e.target.files[0], function(url) { state.items[idx].image = url; renderStep(); updatePreview(); });
      };
    });
    host.querySelectorAll('[data-it-clearimg]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-it-clearimg'), 10);
        state.items[idx].image = ''; renderStep(); updatePreview();
      };
    });
    var testiToggle = document.getElementById('fShowTesti');
    if (testiToggle) testiToggle.onchange = function(e) { state.showTestimonials = e.target.checked; renderStep(); updatePreview(); };
    var addTestiBtn = document.getElementById('btnAddTesti');
    if (addTestiBtn) addTestiBtn.onclick = function() {
      state.testimonials.push({ author: 'Cliente Nuevo', role: '', rating: 5, text: 'Excelente servicio y muy buena atención.' });
      renderStep(); updatePreview();
    };
    host.querySelectorAll('[data-del-testi]').forEach(function(b) {
      b.onclick = function() { state.testimonials.splice(parseInt(b.getAttribute('data-del-testi'), 10), 1); renderStep(); updatePreview(); };
    });
    host.querySelectorAll('[data-tm-field]').forEach(function(el) {
      var h = function() {
        var idx = parseInt(el.getAttribute('data-tidx'), 10);
        var f = el.getAttribute('data-tm-field');
        state.testimonials[idx][f] = f === 'rating' ? parseInt(el.value, 10) : el.value;
        updatePreview();
      };
      el.oninput = h; el.onchange = h;
    });
    var faqToggle = document.getElementById('fShowFaq');
    if (faqToggle) faqToggle.onchange = function(e) { state.showFaq = e.target.checked; renderStep(); updatePreview(); };
    var addFaqBtn = document.getElementById('btnAddFaq');
    if (addFaqBtn) addFaqBtn.onclick = function() {
      state.faqs.push({ q: '¿Cuál es el horario o tiempo de entrega?', a: 'Respondemos rápidamente por WhatsApp y coordinamos tu entrega el mismo día.' });
      renderStep(); updatePreview();
    };
    host.querySelectorAll('[data-del-faq]').forEach(function(b) {
      b.onclick = function() { state.faqs.splice(parseInt(b.getAttribute('data-del-faq'), 10), 1); renderStep(); updatePreview(); };
    });
    host.querySelectorAll('[data-fq-field]').forEach(function(el) {
      el.oninput = function() {
        var idx = parseInt(el.getAttribute('data-fidx'), 10);
        state.faqs[idx][el.getAttribute('data-fq-field')] = el.value;
        updatePreview();
      };
    });
    var scToggle = document.getElementById('fShowScrolly');
    if (scToggle) scToggle.onchange = function(e) {
      if (e.target.checked && window.EvaPremium && window.EvaPremium.isScrollyLocked()) {
        e.target.checked = false;
        openPremiumModal(t('s2_scrolly_on'), 'plus');
        return;
      }
      state.showScrollytelling = e.target.checked; renderStep(); updatePreview();
    };
    var addScBtn = document.getElementById('btnAddScrolly');
    if (addScBtn) addScBtn.onclick = function() {
      var n = state.scrollySteps.length + 1;
      state.scrollySteps.push({ badge: '0' + n + ' · PASO', title: 'Nuevo Capítulo ' + n, desc: 'Describe el beneficio o detalle visual de esta escena.', image: '' });
      renderStep(); updatePreview();
    };
    host.querySelectorAll('[data-del-scrolly]').forEach(function(b) {
      b.onclick = function() { state.scrollySteps.splice(parseInt(b.getAttribute('data-del-scrolly'), 10), 1); renderStep(); updatePreview(); };
    });
    host.querySelectorAll('[data-sc-field]').forEach(function(el) {
      el.oninput = function() {
        var idx = parseInt(el.getAttribute('data-scidx'), 10);
        state.scrollySteps[idx][el.getAttribute('data-sc-field')] = el.value;
        updatePreview();
      };
    });
    host.querySelectorAll('[data-sc-img]').forEach(function(inp) {
      inp.onchange = function(e) {
        var idx = parseInt(inp.getAttribute('data-sc-img'), 10);
        readFileAsDataUrl(e.target.files[0], function(url) { state.scrollySteps[idx].image = url; renderStep(); updatePreview(); });
      };
    });
    host.querySelectorAll('[data-sc-clearimg]').forEach(function(b) {
      b.onclick = function() {
        var idx = parseInt(b.getAttribute('data-sc-clearimg'), 10);
        state.scrollySteps[idx].image = ''; renderStep(); updatePreview();
      };
    });
  }

  function renderStep3(host) {
    var pay = state.payments;
    host.innerHTML = ''
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s3_g1')) + '</span></div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s3_wa')) + '</label><input id="fWa" type="text" value="' + esc(state.whatsapp) + '"></div>'
      + '    <div class="field"><label>' + esc(t('s3_cta_txt')) + '</label><input id="fCtaText" type="text" value="' + esc(state.ctaText) + '"></div>'
      + '  </div>'
      + '  <div class="field"><label>' + esc(t('s3_cta_url')) + '</label><input id="fCtaUrl" type="url" value="' + esc(state.ctaUrl) + '" placeholder="https://..."></div>'
      + '  <label class="switch-row"><span>' + esc(t('s3_wa_float_on')) + '</span><input id="fWaFloat" type="checkbox" ' + (state.showWaFloat ? 'checked' : '') + '></label>'
      + (state.showWaFloat ? '<div class="field"><label>' + esc(t('s3_wa_float_txt')) + '</label><input id="fWaFloatTxt" type="text" value="' + esc(state.waFloatText) + '" placeholder="' + esc(t('s3_wa_float_ph')) + '"></div>' : '')
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s3_g2')) + '</span></div>'
      + '  <p style="font-size:0.75rem;color:var(--muted);">' + esc(t('s3_g2_desc')) + '</p>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s3_pp_me')) + '</label><input id="pPpMe" type="text" value="' + esc(pay.paypalMe) + '" placeholder="' + esc(t('s3_ph_ppme')) + '"></div>'
      + '    <div class="field"><label>' + esc(t('s3_pp_cur')) + '</label>'
      + '      <select id="pCurrency">'
      + '        <option value="USD" ' + (pay.paypalCurrency==='USD'?'selected':'') + '>' + esc(t('opt_cur_usd')) + '</option>'
      + '        <option value="EUR" ' + (pay.paypalCurrency==='EUR'?'selected':'') + '>' + esc(t('opt_cur_eur')) + '</option>'
      + '        <option value="MXN" ' + (pay.paypalCurrency==='MXN'?'selected':'') + '>' + esc(t('opt_cur_mxn')) + '</option>'
      + '      </select>'
      + '    </div>'
      + '  </div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s3_pp_link')) + '</label><input id="pPpLink" type="url" value="' + esc(pay.paypalLinkUrl) + '" placeholder="https://www.paypal.com/ncp/payment/..."></div>'
      + '    <div class="field"><label>' + esc(t('s3_pp_lbl')) + '</label><input id="pPpLabel" type="text" value="' + esc(pay.paypalLinkLabel) + '"></div>'
      + '  </div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s3_alt_name')) + '</label><input id="pAltName" type="text" value="' + esc(pay.altPayName) + '" placeholder="' + esc(t('s3_ph_altname')) + '"></div>'
      + '    <div class="field"><label>' + esc(t('s3_alt_url')) + '</label><input id="pAltUrl" type="url" value="' + esc(pay.altPayUrl) + '" placeholder="https://..."></div>'
      + '  </div>'
      + '  <div class="field"><label>' + esc(t('s3_bank')) + '</label><textarea id="pBank" placeholder="' + esc(t('s3_ph_bank')) + '">' + esc(pay.bankInfo) + '</textarea></div>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s3_g3')) + '</span></div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s3_phone')) + '</label><input id="fPhone" type="text" value="' + esc(state.phone) + '"></div>'
      + '    <div class="field"><label>' + esc(t('s3_email')) + '</label><input id="fEmail" type="email" value="' + esc(state.email) + '"></div>'
      + '  </div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>' + esc(t('s3_loc')) + '</label><input id="fLoc" type="text" value="' + esc(state.location) + '"></div>'
      + '    <div class="field"><label>' + esc(t('s3_hours')) + '</label><input id="fHours" type="text" value="' + esc(state.hours) + '"></div>'
      + '  </div>'
      + '  <div class="field"><label>' + esc(t('s3_copy')) + '</label><input id="fCopy" type="text" value="' + esc(state.copyright) + '"></div>'
      + '</div>'
      + '<div class="group-card">'
      + '  <div class="group-title"><span>' + esc(t('s3_g4')) + '</span></div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>Facebook URL</label><input id="sFb" type="url" value="' + esc(state.socials.facebook) + '"></div>'
      + '    <div class="field"><label>Instagram URL</label><input id="sIg" type="url" value="' + esc(state.socials.instagram) + '"></div>'
      + '  </div>'
      + '  <div class="row-2">'
      + '    <div class="field"><label>TikTok URL</label><input id="sTk" type="url" value="' + esc(state.socials.tiktok) + '"></div>'
      + '    <div class="field"><label>YouTube URL</label><input id="sYt" type="url" value="' + esc(state.socials.youtube) + '"></div>'
      + '  </div>'
      + '  <label class="switch-row"><span>' + esc(t('s3_aff')) + '</span><input id="fAff" type="checkbox" ' + (state.affiliateNotice ? 'checked' : '') + '></label>'
      + '</div>';

    var bind = function(id, fn) {
      var el = document.getElementById(id);
      if (!el) return;
      el.oninput = function(e) { fn(e.target.value); updatePreview(); };
      el.onchange = function(e) { fn(e.target.value); updatePreview(); };
    };
    bind('fWa', function(v) { state.whatsapp = v; });
    bind('fCtaText', function(v) { state.ctaText = v; });
    bind('fCtaUrl', function(v) { state.ctaUrl = v; });
    document.getElementById('fWaFloat').onchange = function(e) { state.showWaFloat = e.target.checked; renderStep(); updatePreview(); };
    bind('fWaFloatTxt', function(v) { state.waFloatText = v; });
    bind('pPpMe', function(v) { state.payments.paypalMe = v; });
    bind('pCurrency', function(v) { state.payments.paypalCurrency = v; });
    bind('pPpLink', function(v) { state.payments.paypalLinkUrl = v; });
    bind('pPpLabel', function(v) { state.payments.paypalLinkLabel = v; });
    bind('pAltName', function(v) { state.payments.altPayName = v; });
    bind('pAltUrl', function(v) { state.payments.altPayUrl = v; });
    bind('pBank', function(v) { state.payments.bankInfo = v; });
    bind('fPhone', function(v) { state.phone = v; });
    bind('fEmail', function(v) { state.email = v; });
    bind('fLoc', function(v) { state.location = v; });
    bind('fHours', function(v) { state.hours = v; });
    bind('fCopy', function(v) { state.copyright = v; });
    bind('sFb', function(v) { state.socials.facebook = v; });
    bind('sIg', function(v) { state.socials.instagram = v; });
    bind('sTk', function(v) { state.socials.tiktok = v; });
    bind('sYt', function(v) { state.socials.youtube = v; });
    document.getElementById('fAff').onchange = function(e) { state.affiliateNotice = e.target.checked; updatePreview(); };
  }

  // === TEMPLATES MODAL (24 EXCLUSIVAS) ===
  function renderTemplatesModal() {
    var catHost = document.getElementById('tplCatFilters');
    catHost.innerHTML = window.EVAMAKER_CATEGORIES.map(function(c) {
      return '<button type="button" class="btn btn-sm ' + (activeTplCat===c.id?'btn-primary':'') + '" data-cat="' + c.id + '">' + esc(t('cat_' + c.id, c.label)) + '</button>';
    }).join('');
    catHost.querySelectorAll('[data-cat]').forEach(function(b) {
      b.onclick = function() { activeTplCat = b.getAttribute('data-cat'); renderTemplatesModal(); };
    });

    var list = window.EVAMAKER_TEMPLATES.filter(function(item) { return activeTplCat === 'all' || item.cat === activeTplCat; });
    var grid = document.getElementById('tplGrid');
    grid.innerHTML = list.map(function(tplItem) {
      var pal = window.getPaletteById(tplItem.paletteId);
      var act = state.templateId === tplItem.id ? 'active' : '';
      var isTplPrem = window.EvaPremium && window.EvaPremium.getTemplateTier(tplItem.id) === 'premium';
      var isTplLocked = window.EvaPremium && window.EvaPremium.isTemplateLocked(tplItem.id);
      var badgeHtml = isTplLocked
        ? '<span class="master-tag">' + esc(t('prem_master_badge')) + '</span>'
        : (isTplPrem ? '<span class="master-tag" style="background:rgba(16,185,129,0.2);border-color:#34d399;color:#a7f3d0;">✅ PREMIUM</span>' : '');
      return '<button type="button" class="tpl-card ' + act + (isTplLocked ? ' locked-master' : '') + '"' + (isTplLocked ? ' style="border-style:dashed;border-color:rgba(244,114,182,0.62);background:rgba(236,72,153,0.07);"' : '') + ' data-pick-tpl="' + tplItem.id + '">'
        + '<div class="tpl-head"><span class="tpl-num">#' + tplItem.num + '</span>' + badgeHtml + '<div class="swatches">'
        + '<span class="swatch" style="background:' + pal.headerBg + '"></span>'
        + '<span class="swatch" style="background:' + pal.pageBg + '"></span>'
        + '<span class="swatch" style="background:' + pal.accent + '"></span>'
        + '</div></div>'
        + '<strong>' + esc(tplItem.name) + '</strong>'
        + '<span class="tpl-desc">' + esc(tplItem.shortDesc) + '</span>'
        + '</button>';
    }).join('');

    grid.querySelectorAll('[data-pick-tpl]').forEach(function(b) {
      b.onclick = function() {
        var tpl = window.EVAMAKER_TEMPLATES.find(function(x) { return x.id === b.getAttribute('data-pick-tpl'); });
        if (!tpl) return;
        if (window.EvaPremium && window.EvaPremium.isTemplateLocked(tpl.id)) {
          closeModal('modalTemplates');
          openPremiumModal(tpl.name, 'premium');
          return;
        }
        state = stateFromTemplate(tpl);
        closeModal('modalTemplates');
        renderStep();
        updatePreview();
      };
    });
  }

  // === MANUAL RÁPIDO DE PUBLICACIÓN (7 IDIOMAS) ===
  function renderManualTab() {
    var tabs = [
      { id: 'netlify', label: t('man_tab_netlify') },
      { id: 'github', label: t('man_tab_github') },
      { id: 'hosting', label: t('man_tab_hosting') },
      { id: 'blogs', label: t('man_tab_blogs') }
    ];
    var th = document.getElementById('manualTabs');
    th.innerHTML = tabs.map(function(tb) {
      return '<button type="button" class="btn btn-sm ' + (activeManualTab===tb.id?'btn-primary':'') + '" data-mtab="' + tb.id + '">' + esc(tb.label) + '</button>';
    }).join('');
    th.querySelectorAll('[data-mtab]').forEach(function(b) {
      b.onclick = function() { activeManualTab = b.getAttribute('data-mtab'); renderManualTab(); };
    });

    var tipKey = 'man_net_tip', stepsKey = 'man_net_steps', extraBtn = '';
    if (activeManualTab === 'netlify') {
      extraBtn = '<p style="margin-top:8px;"><a class="btn btn-sm btn-primary" href="https://app.netlify.com/drop" target="_blank" rel="noopener noreferrer">app.netlify.com/drop ↗</a></p>';
    } else if (activeManualTab === 'github') {
      tipKey = 'man_gh_tip'; stepsKey = 'man_gh_steps';
      extraBtn = '<p style="margin-top:8px;"><a class="btn btn-sm btn-primary" href="https://github.com" target="_blank" rel="noopener noreferrer">github.com ↗</a></p>';
    } else if (activeManualTab === 'hosting') {
      tipKey = 'man_host_tip'; stepsKey = 'man_host_steps';
    } else {
      tipKey = 'man_blog_tip'; stepsKey = 'man_blog_steps';
    }

    var stepsList = t(stepsKey).split('||').map(function(st) {
      return '<li>' + esc(st.replace(/^\d+\.\s*/, '')) + '</li>';
    }).join('');

    var content = document.getElementById('manualContent');
    content.innerHTML = '<div class="tip-box"><strong>' + esc(t(tipKey)) + '</strong></div><ol>' + stepsList + '</ol>' + extraBtn;
  }

  // === MODALS HELPERS ===
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    if (id === 'modalTemplates') renderTemplatesModal();
    if (id === 'modalExport') { updatePreview(); renderManualTab(); setTimeout(updateExportSafetyUI, 80); }
    if (id === 'modalProfile') renderProfileModal();
  }
  function closeModal(id) { document.getElementById(id).classList.remove('open'); }

  // === INIT EVENTS ===
  document.getElementById('btnLogoModal').onclick = function() { openModal('modalLogo'); };
  document.getElementById('btnOpenTemplates').onclick = function() { openModal('modalTemplates'); };
  document.getElementById('btnOpenExport').onclick = function() { openModal('modalExport'); };

  document.querySelectorAll('[data-close]').forEach(function(b) {
    b.onclick = function() { closeModal(b.getAttribute('data-close')); };
  });
  document.querySelectorAll('.modal-backdrop').forEach(function(m) {
    m.onclick = function(e) {
      if (e.target === m && m.id !== 'modalRegister') m.classList.remove('open');
    };
  });

  document.querySelectorAll('.step-tab').forEach(function(b) {
    b.onclick = function() { currentStep = parseInt(b.getAttribute('data-step'), 10); renderStep(); };
  });
  document.getElementById('btnPrevStep').onclick = function() {
    if (currentStep > 1) { currentStep--; renderStep(); }
  };
  document.getElementById('btnNextStep').onclick = function() {
    if (currentStep < 3) { currentStep++; renderStep(); }
    else { openModal('modalExport'); }
  };

  document.getElementById('btnDeviceDesktop').onclick = function() {
    document.getElementById('previewFrame').classList.remove('mobile');
    this.classList.add('btn-primary');
    document.getElementById('btnDeviceMobile').classList.remove('btn-primary');
  };
  document.getElementById('btnDeviceMobile').onclick = function() {
    document.getElementById('previewFrame').classList.add('mobile');
    this.classList.add('btn-primary');
    document.getElementById('btnDeviceDesktop').classList.remove('btn-primary');
  };

  document.getElementById('btnRealTab').onclick = function() {
    var sRes = checkProjectSafety();
    if (!sRes.allowed) { alert('🚫 ' + sRes.message); return; }
    var html = window.EvaExporter.buildStandaloneHTML(getRenderState());
    if (lastBlobUrl) URL.revokeObjectURL(lastBlobUrl);
    lastBlobUrl = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    window.open(lastBlobUrl, '_blank');
  };

  document.getElementById('btnDownloadHtml').onclick = function() {
    var sRes = checkProjectSafety();
    if (!sRes.allowed) { updateExportSafetyUI(); alert('🚫 ' + sRes.message); return; }
    var html = window.EvaExporter.buildStandaloneHTML(getRenderState());
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    if (typeof gtag === 'function') gtag('event', 'evamaker_export_html', { method: 'download' });
    a.remove();
  };

  document.getElementById('btnCopyHtml').onclick = function() {
    var sRes = checkProjectSafety();
    if (!sRes.allowed) { updateExportSafetyUI(); alert('🚫 ' + sRes.message); return; }
    var html = window.EvaExporter.buildStandaloneHTML(getRenderState());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(html).then(function() {
        var b = document.getElementById('btnCopyHtml');
        b.textContent = t('btn_copied_html');
        setTimeout(function() { b.textContent = t('btn_copy_html'); }, 2000);
      });
    } else {
      var ta = document.getElementById('exportCodeArea');
      ta.select();
      document.execCommand('copy');
    }
  };

  document.getElementById('btnResetProject').onclick = function() {
    if (!confirm(t('confirm_reset'))) return;
    state = stateFromTemplate(window.EVAMAKER_TEMPLATES[0]);
    state.siteTitle = 'Mi Nuevo Sitio Web';
    state.tagline = 'Describe en una frase qué ofreces';
    state.welcomeText = 'Bienvenido a mi sitio web creado con EvaMakeR.';
    state.copyright = '© 2026 Mi Nuevo Sitio Web';
    state.carouselSlides = [
      { title: 'Mi Nuevo Sitio Web', subtitle: 'Describe en una frase qué ofreces', image: '' },
      { title: 'Atención rápida y garantizada', subtitle: 'Haz tu consulta o pedido directo desde tu celular', image: '' }
    ];
    state.marqueeEnabled = false;
    state.bgPreset = 'none';
    state.bgImage = '';
    state.glassCards = false;
    state.menus = [];
    state.items = [];
    closeModal('modalTemplates');
    renderStep();
    updatePreview();
  };

  var btnSaveJson = document.getElementById('btnSaveJson');
  if (btnSaveJson) {
    btnSaveJson.onclick = function() {
      var payload = { app: 'EvaMakeR', version: '3.9', savedAt: new Date().toISOString(), state: state };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      var slug = String(state.siteTitle || 'proyecto').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'proyecto';
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'evamaker-' + slug + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
    };
  }

  var loadJsonInp = document.getElementById('loadJsonFile');
  if (loadJsonInp) {
    loadJsonInp.onchange = function(e) {
      var f = e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function(ev) {
        try {
          var parsed = JSON.parse(ev.target.result);
          var loaded = (parsed && parsed.state && typeof parsed.state === 'object') ? parsed.state : parsed;
          if (!loaded || typeof loaded !== 'object' || !loaded.colors) throw new Error('bad');
          state = ensureNewFields(loaded);
          closeModal('modalTemplates');
          renderStep();
          updatePreview();
          alert(t('alert_json_loaded'));
        } catch (err) {
          alert(t('alert_json_error'));
        }
        loadJsonInp.value = '';
      };
      r.readAsText(f);
    };
  }

  document.getElementById('customThemeFile').onchange = function(e) {
    var f = e.target.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function(ev) {
      var frame = document.getElementById('previewFrame');
      if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
      previewBlobUrl = URL.createObjectURL(new Blob([ev.target.result], { type: 'text/html;charset=utf-8' }));
      frame.removeAttribute('srcdoc');
      frame.src = previewBlobUrl;
      closeModal('modalTemplates');
      alert(t('alert_custom_loaded'));
    };
    r.readAsText(f);
  };


  // === REGISTRO INICIAL 18+ Y PERFIL LOCAL ===
  function populateCountriesSelect(selectedVal) {
    var sel = document.getElementById('regCountry');
    if (!sel || !window.EvaSafety) return;
    sel.innerHTML = '<option value="">' + esc(t('reg_select_country')) + '</option>' + window.EvaSafety.COUNTRIES.map(function(c) {
      return '<option value="' + esc(c) + '" ' + (selectedVal === c ? 'selected' : '') + '>' + esc(c) + '</option>';
    }).join('');
  }

  function updateProfileButtonUI() {
    var btn = document.getElementById('btnUserProfile');
    if (!btn || !window.EvaSafety) return;
    var p = window.EvaSafety.getProfile();
    if (p) {
      btn.textContent = '👤 ' + p.firstName + ' (' + p.country + ')';
    } else {
      btn.textContent = t('top_reg18');
    }
  }

  function openRegistrationGate(prefill) {
    var modal = document.getElementById('modalRegister');
    if (!modal) return;
    populateCountriesSelect(prefill ? prefill.country : '');
    if (prefill) {
      document.getElementById('regFirst').value = prefill.firstName || '';
      document.getElementById('regLast').value = prefill.lastName || '';
      document.getElementById('regEmail').value = prefill.email || '';
      document.getElementById('regAge').value = prefill.age || '';
      document.getElementById('regTerms').checked = !!prefill.acceptedTerms;
    } else {
      document.getElementById('regFirst').value = '';
      document.getElementById('regLast').value = '';
      document.getElementById('regEmail').value = '';
      document.getElementById('regAge').value = '';
      document.getElementById('regTerms').checked = false;
    }
    var errBox = document.getElementById('regErrorBox');
    if (errBox) { errBox.style.display = 'none'; errBox.textContent = ''; }
    modal.classList.add('open');
  }

  function renderProfileModal() {
    var body = document.getElementById('profileModalBody');
    if (!body || !window.EvaSafety) return;
    var p = window.EvaSafety.getProfile();
    if (!p) {
      closeModal('modalProfile');
      openRegistrationGate(null);
      return;
    }
    body.innerHTML = ''
      + '<div class="profile-card">'
      + '  <div><span>' + esc(t('prof_fullname')) + '</span><strong>' + esc(p.firstName + ' ' + p.lastName) + '</strong></div>'
      + '  <div><span>' + esc(t('prof_email')) + '</span><strong>' + esc(p.email) + '</strong></div>'
      + '  <div><span>' + esc(t('prof_country')) + '</span><strong>' + esc(p.country) + '</strong></div>'
      + '  <div><span>' + esc(t('prof_age')) + '</span><strong>' + esc(p.age) + ' ' + esc(t('prof_years')) + '</strong></div>'
      + '  <div><span>' + esc(t('prof_policy')) + '</span><strong style="color:#34d399;">' + esc(t('prof_accepted')) + '</strong></div>'
      + '</div>'
      + '<div class="legal-notice-box">'
      + '  <strong>' + esc(t('prof_reminder_title')) + '</strong>'
      + '  <p style="margin-top:4px;">' + esc(t('prof_reminder_body')) + '</p>'
      + '</div>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;">'
      + '  <button type="button" class="btn btn-primary" id="btnEditProfile" style="flex:1;justify-content:center;">' + esc(t('prof_btn_edit')) + '</button>'
      + '  <button type="button" class="btn btn-danger" id="btnLogoutProfile" style="flex:1;justify-content:center;">' + esc(t('prof_btn_logout')) + '</button>'
      + '</div>';

    document.getElementById('btnEditProfile').onclick = function() {
      closeModal('modalProfile');
      openRegistrationGate(p);
    };
    document.getElementById('btnLogoutProfile').onclick = function() {
      if (!confirm(t('confirm_logout'))) return;
      window.EvaSafety.clearProfile();
      closeModal('modalProfile');
      updateProfileButtonUI();
      openRegistrationGate(null);
    };
  }

  var btnProf = document.getElementById('btnUserProfile');
  if (btnProf) btnProf.onclick = function() { openModal('modalProfile'); };

  var regForm = document.getElementById('registerForm');
  if (regForm) {
    regForm.onsubmit = function(e) {
      e.preventDefault();
      var errBox = document.getElementById('regErrorBox');
      var res = window.EvaSafety.validateAndSaveProfile({
        firstName: document.getElementById('regFirst').value,
        lastName: document.getElementById('regLast').value,
        email: document.getElementById('regEmail').value,
        country: document.getElementById('regCountry').value,
        age: document.getElementById('regAge').value,
        acceptedTerms: document.getElementById('regTerms').checked
      });
      if (!res.ok) {
        errBox.textContent = (res.isUnderage ? '⛔ ' : '⚠️ ') + res.error;
        errBox.style.display = 'block';
        return;
      }
      errBox.style.display = 'none';
      closeModal('modalRegister');
      updateProfileButtonUI();
    };
  }


  // === MODAL ACUMULATIVO: PRO ($1.50) · PLUS ($3.00) · PREMIUM ($5.00) + DONATIVO LIBRE (v3.9.3) ===
  var lastLockedFeatureName = '';
  var lastLockedTier = 'pro';
  var lastActivatedTier = '';

  function updatePremiumButtonUI() {
    var btn = document.getElementById('btnOpenPremium');
    if (!btn) return;
    var mods = window.EvaPremium ? window.EvaPremium.getUnlockedModules() : { pro: false, plus: false, premium: false };
    btn.classList.remove('unlocked', 'plus-unlocked', 'master-unlocked');
    var active = [];
    if (mods.pro) active.push('PRO');
    if (mods.plus) active.push('PLUS');
    if (mods.premium) active.push('PREM');
    if (active.length === 3) {
      btn.textContent = t('top_all_on', '🏆 Todo Activo');
      btn.classList.add('master-unlocked');
    } else if (active.length === 2) {
      btn.textContent = '✅ ' + active.join(' + ');
      btn.classList.add(mods.premium ? 'master-unlocked' : 'plus-unlocked');
    } else if (mods.premium) {
      btn.textContent = t('top_master_on');
      btn.classList.add('master-unlocked');
    } else if (mods.plus) {
      btn.textContent = t('top_plus_on');
      btn.classList.add('plus-unlocked');
    } else if (mods.pro) {
      btn.textContent = t('top_premium_on');
      btn.classList.add('unlocked');
    } else {
      btn.textContent = t('top_premium');
    }
  }

  function openPremiumModal(featureLabel, reqTier) {
    lastLockedFeatureName = featureLabel || '';
    lastLockedTier = reqTier || 'pro';
    lastActivatedTier = '';
    renderPremiumModal();
    document.getElementById('modalPremium').classList.add('open');
  }

  function renderPremiumModal() {
    var body = document.getElementById('premiumModalBody');
    if (!body || !window.EvaPremium) return;
    var mods = window.EvaPremium.getUnlockedModules();
    var tier = window.EvaPremium.getTier();

    var statusRow = '<div class="group-card" style="padding:10px 12px;gap:4px;">'
      + '  <span style="font-size:0.76rem;color:var(--muted);font-weight:700;">' + esc(t('prem_status_row')) + '</span>'
      + '  <div class="tier-status-pills">'
      + '    <span class="tstat-pill ' + (mods.pro ? 'on-pro' : '') + '">' + (mods.pro ? '✅' : '🔒') + ' PRO ($1.50)</span>'
      + '    <span class="tstat-pill ' + (mods.plus ? 'on-plus' : '') + '">' + (mods.plus ? '✅' : '🔒') + ' PLUS ($3.00)</span>'
      + '    <span class="tstat-pill ' + (mods.premium ? 'on-master' : '') + '">' + (mods.premium ? '✅' : '🔒') + ' PREMIUM ($5.00)</span>'
      + '  </div>'
      + '</div>';

    var allUnlocked = !!(mods.pro && mods.plus && mods.premium);
    var anyUnlocked = !!(mods.pro || mods.plus || mods.premium);

    function handleRelock() {
      if (!confirm(t('prem_confirm_relock'))) return;
      window.EvaPremium.lockAgain();
      lastActivatedTier = '';
      if (state.templateId === 'creacion_libre' && window.EVAMAKER_TEMPLATES && window.EVAMAKER_TEMPLATES.length) {
        state = stateFromTemplate(window.EVAMAKER_TEMPLATES[0]);
      }
      updatePremiumButtonUI();
      renderPremiumModal();
      renderStep();
      updatePreview();
    }

    if (allUnlocked) {
      body.innerHTML = ''
        + '<div class="safety-banner ok" style="background:rgba(236,72,153,0.18);border-color:rgba(244,114,182,0.58);color:#fce7f3;">' + esc(t('prem_master_unlocked_banner')) + '</div>'
        + statusRow
        + '<div class="prem-master-box">'
        + '  <strong style="color:#fbcfe8;">' + esc(t('prem_master_tier_title')) + '</strong>'
        + '  <ul>'
        + '    <li>' + esc(t('prem_master_1')) + '</li>'
        + '    <li>' + esc(t('prem_master_2')) + '</li>'
        + '    <li>' + esc(t('prem_master_3')) + '</li>'
        + '    <li>' + esc(t('prem_master_4')) + '</li>'
        + '  </ul>'
        + '</div>'
        + '<a class="donate-main-btn" href="' + esc(window.EvaPremium.getDonateUrl(0, 'free_support')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_free_donate')) + '</a>'
        + '<button type="button" class="btn btn-sm" id="btnRelockPremium" style="justify-content:center;">' + esc(t('prem_btn_relock')) + '</button>';

      var relockBtn = document.getElementById('btnRelockPremium');
      if (relockBtn) relockBtn.onclick = handleRelock;
      return;
    }

    var lockedBanner = '';
    if (lastLockedFeatureName) {
      if (lastLockedTier === 'premium') {
        lockedBanner = '<div class="safety-banner error" style="background:rgba(236,72,153,0.16);border-color:rgba(244,114,182,0.58);color:#fbcfe8;">' + esc(t('prem_master_feature_locked')) + ' (' + esc(lastLockedFeatureName) + ')</div>';
      } else if (lastLockedTier === 'plus') {
        lockedBanner = '<div class="safety-banner error" style="background:rgba(139,92,246,0.16);border-color:rgba(167,139,250,0.55);color:#ddd6fe;">' + esc(t('prem_plus_feature_locked')) + ' (' + esc(lastLockedFeatureName) + ')</div>';
      } else {
        lockedBanner = '<div class="safety-banner error" style="background:rgba(245,158,11,0.14);border-color:rgba(245,158,11,0.48);color:#fde68a;">' + esc(t('prem_feature_locked')) + ' (' + esc(lastLockedFeatureName) + ')</div>';
      }
    }

    var proBoxHtml = !mods.pro
      ? '<div class="prem-perks-box">'
        + '  <strong style="color:#fde68a;">' + esc(t('prem_pro_tier_title')) + '</strong>'
        + '  <ul>'
        + '    <li>' + esc(t('prem_item_1')) + '</li>'
        + '    <li>' + esc(t('prem_item_2')) + '</li>'
        + '    <li>' + esc(t('prem_item_3')) + '</li>'
        + '    <li>' + esc(t('prem_item_4')) + '</li>'
        + '    <li>' + esc(t('prem_item_5')) + '</li>'
        + '    <li>' + esc(t('prem_item_6')) + '</li>'
        + '  </ul>'
        + '</div>'
      : '';

    var plusBoxHtml = !mods.plus
      ? '<div class="prem-plus-box">'
        + '  <strong style="color:#ddd6fe;">' + esc(t('prem_plus_tier_title')) + '</strong>'
        + '  <ul>'
        + '    <li>' + esc(t('prem_plus_1')) + '</li>'
        + '    <li>' + esc(t('prem_plus_2')) + '</li>'
        + '    <li>' + esc(t('prem_plus_3')) + '</li>'
        + '    <li>' + esc(t('prem_plus_4')) + '</li>'
        + '    <li>' + esc(t('prem_plus_5')) + '</li>'
        + '  </ul>'
        + '</div>'
      : '';

    var masterBoxHtml = !mods.premium
      ? '<div class="prem-master-box">'
        + '  <strong style="color:#fbcfe8;">' + esc(t('prem_master_tier_title')) + '</strong>'
        + '  <ul>'
        + '    <li>' + esc(t('prem_master_1')) + '</li>'
        + '    <li>' + esc(t('prem_master_2')) + '</li>'
        + '    <li>' + esc(t('prem_master_3')) + '</li>'
        + '    <li>' + esc(t('prem_master_4')) + '</li>'
        + '  </ul>'
        + '</div>'
      : '';

    var activatedBanner = '';
    if (lastActivatedTier) {
      activatedBanner = '<div class="safety-banner ok">✅ ' + esc(t('prem_activated_ok').replace('{TIER}', lastActivatedTier.toUpperCase())) + '</div>';
    }

    var primaryCtaHtml = '';
    if (lastLockedTier === 'pro' && !mods.pro) {
      primaryCtaHtml = '  <a class="donate-pro-btn" href="' + esc(window.EvaPremium.getDonateUrl(1.5, 'pro')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_pro_150')) + '</a>';
    } else if (lastLockedTier === 'plus' && !mods.plus) {
      primaryCtaHtml = '  <a class="donate-plus-btn" href="' + esc(window.EvaPremium.getDonateUrl(3, 'plus')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_plus_3')) + '</a>';
    } else if (lastLockedTier === 'premium' && !mods.premium) {
      primaryCtaHtml = '  <a class="donate-master-btn" href="' + esc(window.EvaPremium.getDonateUrl(5, 'premium')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_master_5')) + '</a>';
    } else if (!mods.pro) {
      primaryCtaHtml = '  <a class="donate-pro-btn" href="' + esc(window.EvaPremium.getDonateUrl(1.5, 'pro')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_pro_150')) + '</a>';
    } else if (!mods.plus) {
      primaryCtaHtml = '  <a class="donate-plus-btn" href="' + esc(window.EvaPremium.getDonateUrl(3, 'plus')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_plus_3')) + '</a>';
    } else if (!mods.premium) {
      primaryCtaHtml = '  <a class="donate-master-btn" href="' + esc(window.EvaPremium.getDonateUrl(5, 'premium')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_master_5')) + '</a>';
    }

    body.innerHTML = ''
      + activatedBanner
      + lockedBanner
      + statusRow
      + proBoxHtml
      + plusBoxHtml
      + masterBoxHtml
      + '<div class="group-card" style="gap:9px;">'
      + '  <div class="group-title"><span>' + esc(t('prem_step1_title')) + '</span></div>'
      + '  <p class="prem-indep-note">' + esc(t('prem_indep_note')) + '</p>'
      + '  <div class="donate-presets-4">'
      + '    <a class="donate-chip" href="' + esc(window.EvaPremium.getDonateUrl(1.5, 'pro')) + '" target="_blank" rel="noopener noreferrer">👑 $1.50 PRO</a>'
      + '    <a class="donate-chip" style="background:rgba(139,92,246,0.2);border-color:rgba(167,139,250,0.6);color:#ede9fe;" href="' + esc(window.EvaPremium.getDonateUrl(3, 'plus')) + '" target="_blank" rel="noopener noreferrer">💎 $3 PLUS</a>'
      + '    <a class="donate-chip" style="background:rgba(236,72,153,0.22);border-color:rgba(244,114,182,0.65);color:#fce7f3;" href="' + esc(window.EvaPremium.getDonateUrl(5, 'premium')) + '" target="_blank" rel="noopener noreferrer">🏆 $5 PREM</a>'
      + '    <a class="donate-chip" href="' + esc(window.EvaPremium.getDonateUrl(0, 'free_support')) + '" target="_blank" rel="noopener noreferrer">💚 Libre</a>'
      + '  </div>'
      + primaryCtaHtml
      + '  <a class="donate-main-btn" href="' + esc(window.EvaPremium.getDonateUrl(0, 'free_support')) + '" target="_blank" rel="noopener noreferrer">' + esc(t('prem_btn_free_donate')) + '</a>'
      + '  <p style="font-size:0.74rem;color:var(--muted);text-align:center;">' + esc(t('prem_card_note')) + '</p>'
      + '</div>'
      + '<div class="group-card" style="gap:8px;">'
      + '  <div class="group-title"><span>' + esc(t('prem_step2_title')) + '</span></div>'
      + '  <p style="font-size:0.77rem;color:var(--muted);line-height:1.45;">' + esc(t('prem_step2_desc')) + '</p>'
      + '  <div class="key-row">'
      + '    <input id="premKeyInput" type="text" placeholder="' + esc(t('prem_key_ph_v393')) + '" autocomplete="off">'
      + '    <button type="button" class="btn btn-premium" id="btnActivatePremKey">' + esc(t('prem_btn_activate')) + '</button>'
      + '  </div>'
      + '  <div id="premKeyFeedback" class="safety-banner error" style="display:none;"></div>'
      + '</div>'
      + (anyUnlocked ? '<button type="button" class="btn btn-sm" id="btnRelockPremium" style="justify-content:center;">' + esc(t('prem_btn_relock')) + '</button>' : '');

    var actBtn = document.getElementById('btnActivatePremKey');
    var keyInp = document.getElementById('premKeyInput');
    var fb = document.getElementById('premKeyFeedback');
    var tryActivate = function() {
      var res = window.EvaPremium.activateWithKey(keyInp.value);
      if (!res.ok) {
        fb.textContent = '⚠️ ' + t(res.reason === 'empty' ? 'prem_err_empty' : 'prem_err_invalid');
        fb.style.display = 'block';
        return;
      }
      fb.style.display = 'none';
      lastLockedFeatureName = '';
      lastActivatedTier = res.tier || '';
      updatePremiumButtonUI();
      renderPremiumModal();
      renderStep();
      updatePreview();
    };
    if (actBtn) actBtn.onclick = tryActivate;
    if (keyInp) keyInp.onkeydown = function(ev) { if (ev.key === 'Enter') { ev.preventDefault(); tryActivate(); } };
    var relockBtn2 = document.getElementById('btnRelockPremium');
    if (relockBtn2) relockBtn2.onclick = handleRelock;
    body.querySelectorAll('a[href*="paypal"]').forEach(function(lk) {
    lk.addEventListener('click', function() {
      if (typeof gtag === 'function') gtag('event', 'evamaker_donate_click', { tier: lastLockedTier || 'general' });
    });
  });
  }

  var btnPremTop = document.getElementById('btnOpenPremium');
  if (btnPremTop) btnPremTop.onclick = function() { openPremiumModal('', 'pro'); };

  // === SELECTOR DE 7 IDIOMAS OFFLINE (v3.9.3) ===
  function handleLangChange(newCode) {
    if (!window.EvaI18n) return;
    window.EvaI18n.setLang(newCode);
    updateProfileButtonUI();
    var regSel = document.getElementById('regCountry');
    if (regSel) populateCountriesSelect(regSel.value);
    renderStep();
    if (document.getElementById('modalProfile').classList.contains('open')) renderProfileModal();
    if (document.getElementById('modalTemplates').classList.contains('open')) renderTemplatesModal();
    if (document.getElementById('modalExport').classList.contains('open')) { renderManualTab(); updateExportSafetyUI(); }
    updatePremiumButtonUI();
    if (document.getElementById('modalPremium').classList.contains('open')) renderPremiumModal();
    updatePreview();
  }

  if (window.EvaI18n) {
    window.EvaI18n.applyDom();
    ['langSwitcher', 'regLangSwitcher'].forEach(function(id) {
      var sel = document.getElementById(id);
      if (sel) {
        sel.onchange = function(e) { handleLangChange(e.target.value); };
      }
    });
  }

  updatePremiumButtonUI();
  updateProfileButtonUI();
  if (window.EvaSafety && !window.EvaSafety.getProfile()) {
    openRegistrationGate(null);
  }

  renderStep();
  updatePreview();
  if (window.EvaMakeRFX) {
    var esPrem = typeof isPremiumUnlocked === 'function'
      ? !!isPremiumUnlocked('premium')
      : !!(window.EvaPremium && typeof window.EvaPremium.isUnlocked === 'function' && window.EvaPremium.isUnlocked('premium'));
    EvaMakeRFX.mountPanel('#evamaker-fx-panel', {
      isPremium: esPrem,
      onChange: function () { updatePreview(); }
    });
  }
})();
