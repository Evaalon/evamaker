// Motor Exportador de EvaMakeR v3.9.6: genera un archivo index.html 100% autónomo (offline/online)
window.EvaExporter = (function() {

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'seccion';
  }

  function safeJsonForScript(obj) {
    return JSON.stringify(obj)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  }

  function hexToRgb(hex) {
    var h = (hex || '#ffffff').replace('#', '');
    if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    var num = parseInt(h, 16);
    if (isNaN(num)) return '255,255,255';
    return ((num >> 16) & 255) + ',' + ((num >> 8) & 255) + ',' + (num & 255);
  }

  function buildStandaloneHTML(state) {
    var langCode = (state && state.siteLang) || (window.EvaI18n ? window.EvaI18n.getLang() : 'es');
    var ui = (window.EvaI18n ? window.EvaI18n.getSiteStrings(langCode) : {"home": "Inicio", "searchPh": "🔍 Buscar producto, medida o artículo...", "catalog": "Catálogo y Entradas", "showing": "Mostrando", "detail": "Ver ficha →", "backHome": "← Volver al inicio", "backTo": "← Volver a ", "allIn": "Todos en ", "results": "resultado(s)", "itemsLabel": "ítem(s)", "menuSections": "☰ Menú de Secciones", "notFound": "Elemento no encontrado.", "emptySection": "No se encontraron entradas en esta sección.", "emptyResults": "No hay resultados para mostrar.", "payTitle": "💳 Pagos y Anticipos en Línea", "paySub": "Paga de forma segura o reserva tu pedido anticipadamente:", "bankTitle": "🏦 Transferencia / Depósito", "payWith": "🏦 Pagar con ", "payPpAmt": "🅿️ Pagar ", "payPpWith": " con PayPal", "payPpDef": "🅿️ Pagar / Enviar con PayPal.me", "copy": "📋 Copiar", "copied": "✅ Copiado", "yourOrder": "🛒 Tu Pedido", "estTotal": "Total estimado", "viewOrder": "Ver y Pedir →", "clear": "Vaciar", "sendWa": "📲 Enviar pedido por WhatsApp", "cookieOk": "ENTENDIDO", "inCart": "en pedido", "prodCount": "producto(s)", "toConfirm": " + por confirmar", "payBefore": "💳 Pagar o dejar anticipo antes de enviar (opcional):", "custNamePh": "Tu nombre (opcional)", "custNotePh": "Dirección o nota (ej. adjunto comprobante de pago)", "optTakeout": "Para llevar / Retirar", "optDelivery": "Envío a domicilio", "optDineIn": "En tienda / Reserva", "openLink": "Ver enlace", "consult": "Consultar", "viewDetail": "Ver detalle", "addCart": "Agregar", "testiTitle": "⭐ Lo que dicen nuestros clientes", "faqTitle": "❓ Preguntas Frecuentes", "waFloatDef": "WhatsApp", "hscrollHint": "Desliza hacia abajo para recorrer el catálogo →", "scrollyTitle": "🎬 Historia y Detalles en Movimiento", "allTabs": "Todos", "sectionsBtn": "Secciones", "menuBtn": "Menú", "closeMenu": "Cerrar", "backTop": "Volver arriba", "toggleTheme": "Cambiar tema claro/oscuro", "readMore": "Leer más →", "curView": "Ver", "curOpen": "Abrir", "curOrder": "Pedir", "readArticle": "Leer artículo completo →", "emptyCanvas": "✨ Lienzo libre listo. Agrega tus menús, artículos o productos en la Etapa 2.", "shareTab": "COMPARTIR", "shareTitle": "Compartir este sitio", "shareWa": "💬 WhatsApp", "shareCopy": "🔗 Copiar enlace", "shareNative": "📤 Más opciones", "convBubbleDef": "¿Tienes preguntas?", "gsTitle": "🧭 Haz aquí tu búsqueda personalizada", "gsAllMenus": "Todas las secciones", "gsAllSubs": "Todas las subsecciones", "gsSortDef": "Orden: Destacados", "gsSortAsc": "Menor precio primero", "gsSortDesc": "Mayor precio primero", "gsSortAz": "Alfabético (A → Z)", "gsSortArt": "Con artículo completo", "gsBtn": "Mostrar selección →"});
    var pay = state.payments || {};
    var bgPresetId = state.bgPreset || 'none';
    var bgPresetObj = (window.getBackgroundById ? window.getBackgroundById(bgPresetId) : { id: 'none', group: 'base' });
    var effectiveBgImage = state.bgImage || ((bgPresetObj.group === 'scene' || bgPresetObj.group === 'fixed') ? bgPresetObj.dataUri : '');
    var isAnimatedBg = !state.bgImage && bgPresetObj.group === 'animated';

    var payload = {
      siteTitle: state.siteTitle || 'Mi Página Web',
      tagline: state.tagline || '',
      welcomeText: state.welcomeText || '',
      logoImage: state.logoImage || '',
      ctaText: state.ctaText || 'Pedir por WhatsApp',
      ctaUrl: state.ctaUrl || '',
      whatsapp: (state.whatsapp || '').replace(/[^0-9]/g, ''),
      phone: state.phone || '',
      email: state.email || '',
      location: state.location || '',
      hours: state.hours || '',
      copyright: state.copyright || ('© 2026 ' + (state.siteTitle || 'Mi Negocio')),
      socials: state.socials || {},
      affiliateNotice: !!state.affiliateNotice,
      whatsappCart: !!state.whatsappCart,
      headerStyle: state.headerStyle || 'classic',
      menuLayout: state.menuLayout || 'horizontal',
      cardStyle: state.cardStyle || 'square',
      showCarousel: !!state.showCarousel,
      cinematicCarousel: !!state.cinematicCarousel,
      carouselShape: state.carouselShape || 'panoramic',
      carouselEffect: state.carouselEffect || 'fade',
      buttonStyle: state.buttonStyle || 'pill',
      shapeDivider: state.shapeDivider || 'none',
      fontStyle: state.fontStyle || 'modern',
      showTestimonials: !!state.showTestimonials,
      testimonials: (state.testimonials || []).map(function(tm) {
        return { author: tm.author || 'Cliente', role: tm.role || '', rating: Math.max(1, Math.min(5, parseInt(tm.rating, 10) || 5)), text: tm.text || '' };
      }),
      showFaq: !!state.showFaq,
      faqs: (state.faqs || []).map(function(fq) {
        return { q: fq.q || '', a: fq.a || '' };
      }).filter(function(fq) { return fq.q.trim() || fq.a.trim(); }),
      showWaFloat: !!state.showWaFloat,
      waFloatText: (state.waFloatText || '').trim(),
      horizontalScrollCatalog: !!state.horizontalScrollCatalog,
      showScrollytelling: !!state.showScrollytelling,
      scrollySteps: (state.scrollySteps || []).map(function(sc, idx) {
        return {
          badge: sc.badge || ('0' + (idx + 1)),
          title: sc.title || ('Capítulo ' + (idx + 1)),
          desc: sc.desc || '',
          image: sc.image || '',
          videoUrl: (sc.videoUrl || '').trim()
        };
      }),
      categoryBoxStyle: state.categoryBoxStyle || 'classic',
      showNetworkBar: !!state.showNetworkBar,
      networkBarBrand: (state.networkBarBrand || 'Davidbom Apps').trim(),
      networkLinks: (state.networkLinks || []).map(function(nl) {
        return { icon: (nl.icon || '🌐').trim(), label: (nl.label || 'Sitio').trim(), url: (nl.url || '#').trim(), image: nl.image || '' };
      }).filter(function(nl) { return nl.label || nl.icon; }),
      showPromoBanner: !!state.showPromoBanner,
      promoBannerLabel: (state.promoBannerLabel || 'DESTACADO').trim(),
      promoBannerTitle: (state.promoBannerTitle || '').trim(),
      promoBannerUrl: (state.promoBannerUrl || '').trim(),
      promoBannerImage: state.promoBannerImage || '',
      showFeaturedHero: !!state.showFeaturedHero,
      featuredHeroBadge: (state.featuredHeroBadge || 'DESTACADO').trim(),
      featuredHeroTitle: (state.featuredHeroTitle || '').trim(),
      featuredHeroSubtitle: (state.featuredHeroSubtitle || '').trim(),
      featuredHeroUrl: (state.featuredHeroUrl || '').trim(),
      featuredHeroImage: state.featuredHeroImage || '',
      showThemeToggle: !!state.showThemeToggle,
      showReadingProgress: !!state.showReadingProgress,
      cursorStyle: state.cursorStyle || 'none',
      kineticText: !!state.kineticText,
      parallaxScroll: !!state.parallaxScroll,
      imageHoverZoom: state.imageHoverZoom !== false,
      openLinksInNewTab: !!state.openLinksInNewTab,
      skeletonRise: !!state.skeletonRise,
      showGuidedSearch: !!state.showGuidedSearch,
      showSideShareTab: !!state.showSideShareTab,
      sideShareBubbleText: (state.sideShareBubbleText || '').trim(),
      carouselSlides: state.carouselSlides || [],
      marqueeEnabled: !!state.marqueeEnabled,
      marqueeText: (state.marqueeText || '').trim(),
      showSearch: !!state.showSearch,
      showCookieBanner: !!state.showCookieBanner,
      showLangWidget: !!state.showLangWidget,
      siteLang: langCode,
      ui: ui,
      cookieText: state.cookieText || 'Este sitio utiliza cookies locales para mejorar tu experiencia.',
      pageTransition: state.pageTransition || 'wipe_h',
      scrollReveal: state.scrollReveal !== undefined ? !!state.scrollReveal : true,
      menuCascade: state.menuCascade !== undefined ? !!state.menuCascade : true,
      glassCards: !!state.glassCards,
      bgPreset: bgPresetId,
      payments: {
        paypalMe: (pay.paypalMe || '').trim(),
        paypalCurrency: (pay.paypalCurrency || 'USD').trim().toUpperCase(),
        paypalLinkUrl: (pay.paypalLinkUrl || '').trim(),
        paypalLinkLabel: (pay.paypalLinkLabel || 'Dejar anticipo con PayPal / Tarjeta').trim(),
        altPayName: (pay.altPayName || '').trim(),
        altPayUrl: (pay.altPayUrl || '').trim(),
        bankInfo: (pay.bankInfo || '').trim()
      },
      menus: (state.menus || []).filter(function(m) { return m && m.name && m.name.trim(); }).map(function(m) {
        return {
          name: m.name.trim(),
          slug: slugify(m.name),
          submenus: (m.submenus || []).filter(function(s) { return s && s.trim(); }).map(function(s) {
            return { name: s.trim(), slug: slugify(s) };
          })
        };
      }),
      items: (state.items || []).map(function(it, idx) {
        return {
          id: it.id || ('item-' + idx),
          slug: 'item-' + idx + '-' + slugify(it.title || ('producto-' + idx)),
          menu: (it.menu || '').trim(),
          menuSlug: it.menu ? slugify(it.menu) : '',
          submenu: (it.submenu || '').trim(),
          submenuSlug: it.submenu ? slugify(it.submenu) : '',
          title: it.title || 'Producto / Artículo',
          desc: it.desc || '',
          fullContent: it.fullContent || '',
          price: it.price || '',
          btnText: it.btnText || (state.whatsappCart ? 'Agregar' : 'Ver más'),
          url: it.url || '',
          image: it.image || ''
        };
      }),
      colors: {
        headerBg: state.colors.headerBg || '#9a3412',
        headerText: state.colors.headerText || '#ffffff',
        pageBg: state.colors.pageBg || '#fdf6ef',
        cardBg: state.colors.cardBg || '#ffffff',
        accent: state.colors.accent || '#ea580c',
        textColor: state.colors.textColor || '#291811',
        mutedColor: state.colors.mutedColor || '#6b4c3b',
        isDark: !!state.colors.isDark
      },
      bgImage: effectiveBgImage,
      bgOpacity: typeof state.bgOpacity === 'number' ? state.bgOpacity : 0.72,
      bgScope: state.bgScope || 'full'
    };

    var c = payload.colors;
    var isEditorial = payload.headerStyle === 'editorial';
    var isDock = payload.menuLayout === 'dock';
    var borderCol = c.isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.11)';
    var softBg = c.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.045)';
    var bgOverlayAlpha = Math.max(0.05, Math.min(0.95, payload.bgOpacity));
    var pageBgRgb = hexToRgb(c.pageBg);
    var cardBgRgb = hexToRgb(c.cardBg);
    var accentRgb = hexToRgb(c.accent);
    var headerBgRgb = hexToRgb(c.headerBg);

    // Background image rules (Uploaded photo OR Scene SVG)
    var bgRuleBody = (effectiveBgImage && payload.bgScope === 'full')
      ? 'background-image: linear-gradient(rgba(' + pageBgRgb + ',' + bgOverlayAlpha + '), rgba(' + pageBgRgb + ',' + bgOverlayAlpha + ')), url("' + effectiveBgImage + '"); background-size: cover; background-attachment: fixed; background-position: center;'
      : '';
    var bgRuleMain = (effectiveBgImage && payload.bgScope === 'container')
      ? 'background-image: linear-gradient(rgba(' + pageBgRgb + ',' + bgOverlayAlpha + '), rgba(' + pageBgRgb + ',' + bgOverlayAlpha + ')), url("' + effectiveBgImage + '"); background-size: cover; background-position: center; border-radius: 18px;'
      : '';

    // Animated background layer HTML & CSS (zero heavy files!)
    var animBgHtml = '';
    var animBgCss = '';
    if (isAnimatedBg) {
      var veilOpacity = Math.max(0.08, Math.min(0.88, bgOverlayAlpha * 0.78)).toFixed(2);
      var animBaseHtml = '<div class="eva-anim-base" aria-hidden="true"></div>';
      var animBaseCss = 'html{background:var(--page-bg);}body.has-anim-bg{background:transparent!important;}.eva-anim-base{position:fixed;inset:0;z-index:-3;pointer-events:none;background:var(--page-bg);}';
      if (bgPresetId === 'anim_aurora') {
        animBgHtml = '<div class="eva-anim-bg eva-bg-aurora" aria-hidden="true"></div><div class="eva-anim-veil" aria-hidden="true"></div>\n';
        animBgCss = '.eva-anim-bg{position:fixed;inset:0;z-index:-2;pointer-events:none;}'
          + '.eva-anim-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(' + pageBgRgb + ',' + veilOpacity + ');}'
          + '.eva-bg-aurora{background:linear-gradient(-45deg, rgba(' + accentRgb + ',0.9), rgba(' + headerBgRgb + ',0.95), #7c3aed, #06b6d4, #10b981);background-size:320% 320%;animation:evaAuroraMove 14s ease infinite;}'
          + '@keyframes evaAuroraMove{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}\n';
      } else if (bgPresetId === 'anim_waves') {
        animBgHtml = '<div class="eva-anim-bg eva-bg-waves" aria-hidden="true"><svg viewBox="0 0 1440 320" preserveAspectRatio="none" class="wave-svg w1"><path d="M0,192L60,181.3C120,171,240,149,360,160C480,171,600,213,720,218.7C840,224,960,192,1080,170.7C1200,149,1320,139,1380,133.3L1440,128L1440,320L0,320Z"/></svg><svg viewBox="0 0 1440 320" preserveAspectRatio="none" class="wave-svg w2"><path d="M0,256L80,240C160,224,320,192,480,197.3C640,203,800,245,960,250.7C1120,256,1280,224,1360,208L1440,192L1440,320L0,320Z"/></svg></div><div class="eva-anim-veil" aria-hidden="true"></div>\n';
        animBgCss = '.eva-anim-bg{position:fixed;inset:0;z-index:-2;pointer-events:none;overflow:hidden;}'
          + '.eva-anim-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(' + pageBgRgb + ',' + (veilOpacity * 0.65).toFixed(2) + ');}'
          + '.eva-bg-waves{background:linear-gradient(180deg, rgba(' + headerBgRgb + ',0.25), rgba(' + accentRgb + ',0.22));}'
          + '.wave-svg{position:absolute;bottom:0;left:0;width:200%;height:54vh;fill:rgba(' + accentRgb + ',0.35);}'
          + '.wave-svg.w1{animation:evaWaveDrift 14s linear infinite;}'
          + '.wave-svg.w2{height:42vh;fill:rgba(' + headerBgRgb + ',0.35);animation:evaWaveDrift 20s linear infinite reverse;}'
          + '@keyframes evaWaveDrift{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}\n';
      } else if (bgPresetId === 'anim_stars') {
        animBgHtml = '<div class="eva-anim-bg eva-bg-stars" aria-hidden="true"><div class="stars-l1"></div><div class="stars-l2"></div><div class="retro-grid-bg"></div></div><div class="eva-anim-veil" aria-hidden="true"></div>\n';
        animBgCss = '.eva-anim-bg{position:fixed;inset:0;z-index:-2;pointer-events:none;overflow:hidden;background:radial-gradient(circle at 50% 25%, #1e1342, #070614 75%);}'
          + '.eva-anim-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(' + pageBgRgb + ',' + (veilOpacity * 0.52).toFixed(2) + ');}'
          + '.stars-l1,.stars-l2{position:absolute;inset:-50%;background-image:radial-gradient(2px 2px at 20px 30px,#fff,transparent),radial-gradient(2px 2px at 90px 140px,#7dd3fc,transparent),radial-gradient(1.5px 1.5px at 160px 80px,#f0abfc,transparent),radial-gradient(2px 2px at 240px 200px,#fde047,transparent);background-size:280px 280px;opacity:.75;animation:evaStarDrift 48s linear infinite;}'
          + '.stars-l2{background-size:190px 190px;opacity:.45;animation-duration:32s;animation-direction:reverse;}'
          + '.retro-grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(' + accentRgb + ',0.09) 1px,transparent 1px),linear-gradient(90deg,rgba(' + accentRgb + ',0.09) 1px,transparent 1px);background-size:48px 48px;}'
          + '@keyframes evaStarDrift{0%{transform:translate3d(0,0,0);}100%{transform:translate3d(140px,140px,0);}}\n';
      } else if (bgPresetId === 'anim_neon_pulse') {
        animBgHtml = '<div class="eva-anim-bg eva-bg-orbs" aria-hidden="true"><span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span></div><div class="eva-anim-veil" aria-hidden="true"></div>\n';
        animBgCss = '.eva-anim-bg{position:fixed;inset:0;z-index:-2;pointer-events:none;overflow:hidden;background:var(--page-bg);}'
          + '.eva-anim-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(' + pageBgRgb + ',' + (veilOpacity * 0.48).toFixed(2) + ');}'
          + '.orb{position:absolute;border-radius:50%;filter:blur(70px);opacity:.48;animation:evaOrbFloat 16s ease-in-out infinite;}'
          + '.orb.o1{width:380px;height:380px;background:var(--accent);top:-80px;left:-60px;}'
          + '.orb.o2{width:420px;height:420px;background:#ec4899;bottom:-120px;right:-80px;animation-delay:-5s;}'
          + '.orb.o3{width:320px;height:320px;background:#22d3ee;top:40%;left:45%;animation-delay:-10s;}'
          + '@keyframes evaOrbFloat{0%,100%{transform:translate(0,0) scale(1);}50%{transform:translate(45px,-35px) scale(1.15);}}\n';
      } else if (bgPresetId === 'prem_neon_mesh') {
        animBgHtml = '<div class="eva-anim-bg eva-bg-neon-mesh" aria-hidden="true"></div><div class="eva-anim-veil" aria-hidden="true"></div>\n';
        animBgCss = '.eva-anim-bg{position:fixed;inset:0;z-index:-2;pointer-events:none;}'
          + '.eva-anim-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(' + pageBgRgb + ',' + (veilOpacity * 0.55).toFixed(2) + ');}'
          + '.eva-bg-neon-mesh{background:radial-gradient(circle at 18% 22%, rgba(' + accentRgb + ',0.52), transparent 46%),radial-gradient(circle at 82% 28%, rgba(168,85,247,0.48), transparent 50%),radial-gradient(circle at 50% 82%, rgba(16,185,129,0.40), transparent 50%),#070b14;background-size:140% 140%;animation:evaMeshDrift 20s ease-in-out infinite alternate;}'
          + '@keyframes evaMeshDrift{0%{background-position:0% 0%;}100%{background-position:100% 100%;}}\n';
      } else if (bgPresetId === 'prem_low_aurora') {
        animBgHtml = '<div class="eva-anim-bg eva-bg-low-aurora" aria-hidden="true"></div><div class="eva-anim-veil" aria-hidden="true"></div>\n';
        animBgCss = '.eva-anim-bg{position:fixed;inset:0;z-index:-2;pointer-events:none;}'
          + '.eva-anim-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(' + pageBgRgb + ',' + (veilOpacity * 0.62).toFixed(2) + ');}'
          + '.eva-bg-low-aurora{background:linear-gradient(135deg, #0b1120, #162238, #164e63, #1e1b4b, #0f172a);background-size:300% 300%;animation:evaAuroraMove 24s ease infinite;}\n'
          + '@keyframes evaAuroraMove{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}\n';
      } else if (bgPresetId === 'prem_tech_grid') {
        animBgHtml = '<div class="eva-anim-bg eva-bg-tech-grid" aria-hidden="true"></div><div class="eva-anim-veil" aria-hidden="true"></div>\n';
        animBgCss = '.eva-anim-bg{position:fixed;inset:0;z-index:-2;pointer-events:none;background:var(--page-bg);}'
          + '.eva-anim-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:rgba(' + pageBgRgb + ',' + (veilOpacity * 0.35).toFixed(2) + ');}'
          + '.eva-bg-tech-grid::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(' + accentRgb + ',0.16) 1px,transparent 1px),linear-gradient(90deg,rgba(' + accentRgb + ',0.16) 1px,transparent 1px);background-size:36px 36px;mask-image:radial-gradient(circle at 50% 35%, #000 35%, transparent 82%);-webkit-mask-image:radial-gradient(circle at 50% 35%, #000 35%, transparent 82%);}\n';
      }
      if (animBgHtml) { animBgHtml = animBaseHtml + animBgHtml; animBgCss = animBaseCss + animBgCss; }
    }

    var marqueeHtml = '';
    if (payload.marqueeEnabled && payload.marqueeText) {
      var chunk = '<span>' + escHtml(payload.marqueeText) + '</span><span class="mq-sep">•</span>';
      marqueeHtml = '<div class="marquee-bar" role="region" aria-label="Anuncio promocional"><div class="marquee-track">'
        + chunk + chunk + chunk + chunk + chunk + chunk
        + '</div></div>\n';
    }

    var clientData = {
      siteTitle: payload.siteTitle,
      welcomeText: payload.welcomeText,
      ctaText: payload.ctaText,
      ctaUrl: payload.ctaUrl,
      whatsapp: payload.whatsapp,
      whatsappCart: payload.whatsappCart,
      menuLayout: payload.menuLayout,
      cardStyle: payload.cardStyle,
      showCarousel: payload.showCarousel,
      cinematicCarousel: payload.cinematicCarousel,
      carouselShape: payload.carouselShape,
      carouselEffect: payload.carouselEffect,
      buttonStyle: payload.buttonStyle,
      showTestimonials: payload.showTestimonials,
      testimonials: payload.testimonials,
      showFaq: payload.showFaq,
      faqs: payload.faqs,
      horizontalScrollCatalog: payload.horizontalScrollCatalog,
      showScrollytelling: payload.showScrollytelling,
      scrollySteps: payload.scrollySteps,
      headerStyle: payload.headerStyle,
      categoryBoxStyle: payload.categoryBoxStyle,
      showFeaturedHero: payload.showFeaturedHero,
      featuredHeroBadge: payload.featuredHeroBadge,
      featuredHeroTitle: payload.featuredHeroTitle,
      featuredHeroSubtitle: payload.featuredHeroSubtitle,
      featuredHeroUrl: payload.featuredHeroUrl,
      featuredHeroImage: payload.featuredHeroImage,
      showThemeToggle: payload.showThemeToggle,
      showReadingProgress: payload.showReadingProgress,
      cursorStyle: payload.cursorStyle,
      kineticText: payload.kineticText,
      parallaxScroll: payload.parallaxScroll,
      imageHoverZoom: payload.imageHoverZoom,
      openLinksInNewTab: payload.openLinksInNewTab,
      skeletonRise: payload.skeletonRise,
      showGuidedSearch: payload.showGuidedSearch,
      showSideShareTab: payload.showSideShareTab,
      sideShareBubbleText: payload.sideShareBubbleText,
      socials: payload.socials,
      carouselSlides: payload.carouselSlides,
      showSearch: payload.showSearch,
      showCookieBanner: payload.showCookieBanner,
      ui: payload.ui,
      cookieText: payload.cookieText,
      pageTransition: payload.pageTransition,
      scrollReveal: payload.scrollReveal,
      menuCascade: payload.menuCascade,
      payments: payload.payments,
      menus: payload.menus,
      items: payload.items
    };

    var clientScript = [
      '(function(){',
      '  var DATA = ' + safeJsonForScript(clientData) + ';',
      '  var cart = {};',
      '  var slideIdx = 0;',
      '  var drawerOpen = false;',
      '  var custDraft = { name: "", type: "Para llevar / Retirar", note: "" };',
      '  var searchQuery = "";',
      '  var activeTabSlug = "";',
      '  var carouselTimer = null;',
      '  var revealObserver = null;',
      '  var riseObserver = null;',
      '  var riseScrollHandler = null;',
      '  var skeletonTimer = null;',
      '  var guidedState = { menu: "", sub: "", sort: "default" };',
      '  function esc(s){ return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/\'/g,"&#39;"); }',
      '  function parsePrice(str){',
      '    if(!str) return null;',
      '    var cleaned = String(str).replace(/[^0-9.,]/g,"").replace(",",".");',
      '    var n = parseFloat(cleaned);',
      '    return isNaN(n) ? null : n;',
      '  }',
      '  function formatMoney(n){ return "$" + n.toFixed(2); }',
      '  function buildPaypalMeUrl(raw, amount, currency){',
      '    if(!raw) return "";',
      '    var handle = String(raw).trim().replace(/^https?:\\/\\/(www\\.)?paypal\\.me\\//i,"").replace(/^@/,"").replace(/\\/+$/,"");',
      '    if(!handle) return "";',
      '    var base = "https://paypal.me/" + handle;',
      '    if(amount && amount > 0){ return base + "/" + amount.toFixed(2) + (currency || "USD"); }',
      '    return base;',
      '  }',
      '  function hasAnyPayment(){',
      '    var p = DATA.payments || {};',
      '    return !!(p.paypalMe || p.paypalLinkUrl || p.altPayUrl || p.bankInfo);',
      '  }',
      '  function renderPaymentButtonsHtml(amount){',
      '    var p = DATA.payments || {};',
      '    if(!hasAnyPayment()) return "";',
      '    var out = "";',
      '    if(p.paypalMe){',
      '      var ppUrl = buildPaypalMeUrl(p.paypalMe, amount, p.paypalCurrency);',
      '      var ppLabel = (amount && amount > 0) ? (DATA.ui.payPpAmt + formatMoney(amount) + DATA.ui.payPpWith) : DATA.ui.payPpDef;',
      '      out += \'<a class="pay-btn pay-paypal" href="\'+esc(ppUrl)+\'" target="_blank" rel="noopener noreferrer">\'+esc(ppLabel)+\' ↗</a>\';',
      '    }',
      '    if(p.paypalLinkUrl){',
      '      out += \'<a class="pay-btn pay-paypal-alt" href="\'+esc(p.paypalLinkUrl)+\'" target="_blank" rel="noopener noreferrer">💳 \'+esc(p.paypalLinkLabel || "Anticipo con PayPal / Tarjeta")+\' ↗</a>\';',
      '    }',
      '    if(p.altPayUrl){',
      '      var gName = p.altPayName || "Pasarela de Pago";',
      '      out += \'<a class="pay-btn pay-alt" href="\'+esc(p.altPayUrl)+\'" target="_blank" rel="noopener noreferrer">\'+esc(DATA.ui.payWith)+esc(gName)+\' ↗</a>\';',
      '    }',
      '    if(p.bankInfo){',
      '      out += \'<div class="bank-box"><div class="bank-head"><strong>\'+esc(DATA.ui.bankTitle)+\'</strong><button type="button" class="bank-copy-btn" data-copy-bank="1">\'+esc(DATA.ui.copy)+\'</button></div><p>\'+esc(p.bankInfo).replace(/\\n/g,"<br>")+\'</p></div>\';',
      '    }',
      '    return out;',
      '  }',
      '  function getRoute(){',
      '    var raw = (window.location.hash || "").replace(/^#/, "");',
      '    if(!raw || raw === "inicio") return { type: "home" };',
      '    if(raw.indexOf("item/") === 0){ return { type: "item", slug: decodeURIComponent(raw.slice(5)) }; }',
      '    if(raw.indexOf("menu/") === 0){',
      '      var parts = raw.slice(5).split("/");',
      '      return { type: "menu", menuSlug: decodeURIComponent(parts[0]||""), subSlug: decodeURIComponent(parts[1]||"") };',
      '    }',
      '    return { type: "home" };',
      '  }',
      '  function triggerViewTransition(el){',
      '    if(!el || !DATA.pageTransition || DATA.pageTransition === "none") return;',
      '    el.classList.remove("fx-wipe_h","fx-wipe_v","fx-fade_zoom","fx-view_morph");',
      '    void el.offsetWidth;',
      '    el.classList.add("fx-" + DATA.pageTransition);',
      '  }',
      '  function applyScrollReveal(){',
      '    document.querySelectorAll("#hscrollTrack .card").forEach(function(hc){ hc.classList.remove("reveal-target","revealed","cascade-item","sk-rise-unit","sk-risen"); });',
      '    applySkeletonRise();',
      '    if(!DATA.scrollReveal) return;',
      '    var nodes = document.querySelectorAll(".reveal-target");',
      '    if(!nodes.length) return;',
      '    if(typeof IntersectionObserver === "undefined"){',
      '      nodes.forEach(function(n){ n.classList.add("revealed"); });',
      '      return;',
      '    }',
      '    if(revealObserver) revealObserver.disconnect();',
      '    revealObserver = new IntersectionObserver(function(entries){',
      '      entries.forEach(function(en){',
      '        if(en.isIntersecting){ en.target.classList.add("revealed"); revealObserver.unobserve(en.target); }',
      '      });',
      '    }, { threshold: 0.08 });',
      '    nodes.forEach(function(n){ revealObserver.observe(n); });',
      '  }',
      '  function applySkeletonRise(){',
      '    if(riseScrollHandler){ window.removeEventListener("scroll", riseScrollHandler); riseScrollHandler = null; }',
      '    if(riseObserver){ riseObserver.disconnect(); riseObserver = null; }',
      '    if(!DATA.skeletonRise) return;',
      '    var allUnits = document.querySelectorAll("#mainView .card, #mainView .qcat-card, #mainView .fhero-card, #mainView .welcome-card, #mainView .detail-card, #mainView .detail-article, #mainView .testi-card, #mainView .faq-item, #mainView .guided-search-box, #mainView .section-header");',
      '    var units = Array.prototype.slice.call(allUnits).filter(function(u){ return !(u.closest && u.closest("#hscrollTrack")); });',
      '    if(!units.length) return;',
      '    units.forEach(function(u){',
      '      u.classList.remove("reveal-target","revealed","cascade-item","sk-risen");',
      '      u.style.animationDelay = "";',
      '      u.classList.add("sk-rise-unit");',
      '    });',
      '    if(typeof IntersectionObserver === "undefined"){',
      '      units.forEach(function(u){ u.classList.add("sk-risen"); });',
      '      return;',
      '    }',
      '    riseObserver = new IntersectionObserver(function(entries){',
      '      var entering = [];',
      '      entries.forEach(function(en){',
      '        if(en.isIntersecting){',
      '          if(!en.target.classList.contains("sk-risen")) entering.push(en.target);',
      '        } else if(en.boundingClientRect.top > window.innerHeight + 30){',
      '          en.target.classList.remove("sk-risen");',
      '        }',
      '      });',
      '      entering.forEach(function(el, bIdx){',
      '        el.style.setProperty("--sk-delay", Math.min(bIdx, 4) * 75 + "ms");',
      '        el.classList.add("sk-risen");',
      '      });',
      '    }, { threshold: 0.10, rootMargin: "0px 0px -45px 0px" });',
      '    units.forEach(function(u){',
      '      var r = u.getBoundingClientRect();',
      '      if(r.top < window.innerHeight * 0.92 && r.bottom > 0){',
      '        u.style.setProperty("--sk-delay", "0ms");',
      '        u.classList.add("sk-risen");',
      '      }',
      '      riseObserver.observe(u);',
      '    });',
      '    riseScrollHandler = function(){',
      '      var nearBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 56);',
      '      if(!nearBottom) return;',
      '      var pend = document.querySelectorAll("#mainView .sk-rise-unit:not(.sk-risen)");',
      '      pend.forEach(function(el, idx){',
      '        el.style.setProperty("--sk-delay", Math.min(idx, 3) * 75 + "ms");',
      '        el.classList.add("sk-risen");',
      '      });',
      '    };',
      '    window.addEventListener("scroll", riseScrollHandler, { passive: true });',
      '  }',
      '  function openCurtainNav(){ var ov = document.getElementById("curtainOverlay"); if(ov){ ov.classList.add("open"); document.body.style.overflow = "hidden"; } }',
      '  function closeCurtainNav(){ var ov = document.getElementById("curtainOverlay"); if(ov){ ov.classList.remove("open"); document.body.style.overflow = ""; } }',
      '  function renderCurtainOverlay(route){',
      '    var ov = document.getElementById("curtainOverlay");',
      '    if(!ov) return;',
      '    var isGlassC = DATA.menuLayout === "curtain_glass";',
      '    ov.classList.toggle("curtain-glass", isGlassC);',
      '    var itemsHtml = \'<div class="curtain-item"><div class="curtain-row"><a class="curtain-link \'+(route.type==="home"?"active":"")+\'" href="#inicio">🏠 \'+esc(DATA.ui.home)+\'</a></div></div>\';',
      '    DATA.menus.forEach(function(m, idx){',
      '      var act = (route.type==="menu" && route.menuSlug===m.slug) ? "active" : "";',
      '      var hasSubs = !!(m.submenus && m.submenus.length);',
      '      if(isGlassC){',
      '        var accBtn = hasSubs ? (\'<button type="button" class="cg-acc-btn" data-cg-acc="\'+idx+\'" aria-expanded="false">+</button>\') : "";',
      '        var accSubs = hasSubs ? (\'<div class="cg-subs" id="cgSubs_\'+idx+\'">\'+m.submenus.map(function(s){ return \'<a href="#menu/\'+encodeURIComponent(m.slug)+\'/\'+encodeURIComponent(s.slug)+\'">↳ \'+esc(s.name)+\'</a>\'; }).join("")+\'</div>\') : "";',
      '        itemsHtml += \'<div class="curtain-item cg-item"><div class="curtain-row"><a class="curtain-link \'+act+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'">\'+esc(m.name)+\'</a>\'+accBtn+\'</div>\'+accSubs+\'</div>\';',
      '      } else {',
      '        var subLinks = hasSubs ? (\'<div class="curtain-subs">\'+m.submenus.map(function(s){ return \'<a href="#menu/\'+encodeURIComponent(m.slug)+\'/\'+encodeURIComponent(s.slug)+\'">\'+esc(s.name)+\'</a>\'; }).join("")+\'</div>\') : "";',
      '        itemsHtml += \'<div class="curtain-item" style="transition-delay:\'+(idx*45)+\'ms"><a class="curtain-link \'+act+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'">\'+esc(m.name)+\'</a>\'+subLinks+\'</div>\';',
      '      }',
      '    });',
      '    ov.innerHTML = \'<div class="curtain-inner"><div class="curtain-top"><span class="curtain-brand">\'+esc(DATA.siteTitle)+\'</span><button type="button" class="curtain-close" id="closeCurtainBtn" aria-label="\'+esc(DATA.ui.closeMenu)+\'">✕ \'+esc(DATA.ui.closeMenu)+\'</button></div><div class="curtain-list">\'+itemsHtml+\'</div></div>\';',
      '    var cb = document.getElementById("closeCurtainBtn");',
      '    if(cb) cb.onclick = closeCurtainNav;',
      '    ov.querySelectorAll("[data-cg-acc]").forEach(function(btn){',
      '      btn.onclick = function(){',
      '        var target = document.getElementById("cgSubs_" + btn.getAttribute("data-cg-acc"));',
      '        if(!target) return;',
      '        var isOpen = target.classList.toggle("open");',
      '        btn.textContent = isOpen ? "−" : "+";',
      '        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");',
      '      };',
      '    });',
      '    ov.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", closeCurtainNav); });',
      '  }',
      '  function renderNav(route){',
      '    var navEl = document.getElementById("siteNav");',
      '    var dockEl = document.getElementById("floatingDock");',
      '    var sideEl = document.getElementById("sidebarNav");',
      '    renderCurtainOverlay(route);',
      '    var pSecBtn = document.getElementById("portalSectionsBtn");',
      '    if(pSecBtn) pSecBtn.onclick = openCurtainNav;',
      '    var pSearchBtn = document.getElementById("portalSearchBtn");',
      '    if(pSearchBtn) pSearchBtn.onclick = function(){',
      '      var inp = document.getElementById("catalogSearch");',
      '      if(inp){ inp.scrollIntoView({behavior:"smooth",block:"center"}); setTimeout(function(){ inp.focus(); }, 260); }',
      '      else { window.location.hash = "#inicio"; }',
      '    };',
      '    var pLinks = document.getElementById("portalSubLinks");',
      '    if(pLinks){',
      '      var pl = \'<a class="portal-link \'+(route.type==="home"?"active":"")+\'" href="#inicio">\'+esc(DATA.ui.home)+\'</a>\';',
      '      DATA.menus.forEach(function(m){',
      '        var act = (route.type==="menu" && route.menuSlug===m.slug) ? "active" : "";',
      '        pl += \'<a class="portal-link \'+act+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'">\'+esc(m.name)+\'</a>\';',
      '      });',
      '      pLinks.innerHTML = pl;',
      '    }',
      '    if(!DATA.menus.length){',
      '      if(navEl) navEl.style.display = "none";',
      '      if(dockEl) dockEl.style.display = "none";',
      '      if(sideEl) sideEl.style.display = "none";',
      '      return;',
      '    }',
      '    if(DATA.headerStyle === "portal" && DATA.menuLayout === "horizontal"){',
      '      if(navEl) navEl.style.display = "none";',
      '      if(dockEl) dockEl.style.display = "none";',
      '      if(sideEl) sideEl.style.display = "none";',
      '      return;',
      '    }',
      '    if(DATA.menuLayout === "dock"){',
      '      if(navEl) navEl.style.display = "none";',
      '      if(sideEl) sideEl.style.display = "none";',
      '      if(dockEl){',
      '        dockEl.style.display = "flex";',
      '        var initial = (DATA.siteTitle || "E").trim().charAt(0).toUpperCase() + ".";',
      '        var dHtml = \'<a class="dock-brand \'+(route.type==="home"?"active":"")+\'" href="#inicio" title="Inicio">\'+esc(initial)+\'</a><div class="dock-links">\';',
      '        DATA.menus.forEach(function(m){',
      '          var act = (route.type==="menu" && route.menuSlug===m.slug) ? "active" : "";',
      '          dHtml += \'<a class="dock-link \'+act+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'">\'+esc(m.name)+\'</a>\';',
      '        });',
      '        dHtml += \'</div>\';',
      '        var ctaHref = DATA.ctaUrl || (DATA.whatsapp ? ("https://wa.me/" + DATA.whatsapp + "?text=" + encodeURIComponent("¡Hola, " + DATA.siteTitle + "!")) : "#contacto");',
      '        var ctaTgt = (ctaHref.indexOf("http")===0) ? \' target="_blank" rel="noopener noreferrer"\' : "";',
      '        dHtml += \'<a class="dock-cta" href="\'+esc(ctaHref)+\'"\'+ctaTgt+\'>\'+esc(DATA.ctaText || "Contacto")+\'</a>\';',
      '        dockEl.innerHTML = dHtml;',
      '      }',
      '      return;',
      '    }',
      '    if(dockEl) dockEl.style.display = "none";',
      '    if(DATA.menuLayout === "sidebar"){',
      '      if(navEl) navEl.style.display = "none";',
      '      if(sideEl){',
      '        sideEl.style.display = "block";',
      '        var sLinks = \'<a class="side-link \'+(route.type==="home"?"active":"")+\'" href="#inicio">🏠 \'+esc(DATA.ui.home)+\'</a>\';',
      '        DATA.menus.forEach(function(m){',
      '          var act = (route.type==="menu" && route.menuSlug===m.slug) ? "active" : "";',
      '          var cnt = DATA.items.filter(function(x){ return x.menuSlug === m.slug; }).length;',
      '          sLinks += \'<a class="side-link \'+act+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'"><span>\'+esc(m.name)+\'</span><small>\'+cnt+\'</small></a>\';',
      '          if(m.submenus && m.submenus.length){',
      '            m.submenus.forEach(function(s){',
      '              var sAct = (route.type==="menu" && route.menuSlug===m.slug && route.subSlug===s.slug) ? "active" : "";',
      '              sLinks += \'<a class="side-sub \'+sAct+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'/\'+encodeURIComponent(s.slug)+\'">↳ \'+esc(s.name)+\'</a>\';',
      '            });',
      '          }',
      '        });',
      '        sideEl.innerHTML = \'<div class="side-head"><strong>\'+esc(DATA.ui.menuSections)+\'</strong><button type="button" class="side-mob-btn" id="sideMobBtn">☰</button></div><div class="side-list" id="sideList">\'+sLinks+\'</div>\';',
      '        var sb = document.getElementById("sideMobBtn");',
      '        var sl = document.getElementById("sideList");',
      '        if(sb && sl){ sb.onclick = function(){ sl.classList.toggle("open"); }; }',
      '      }',
      '      return;',
      '    }',
      '    if(sideEl) sideEl.style.display = "none";',
      '    if(!navEl) return;',
      '    navEl.style.display = "";',
      '    navEl.classList.remove("nav-glass-float");',
      '    if(DATA.menuLayout === "curtain" || DATA.menuLayout === "curtain_glass"){',
      '      var barCls = DATA.menuLayout === "curtain_glass" ? "curtain-bar curtain-bar-glass" : "curtain-bar";',
      '      navEl.innerHTML = \'<div class="\'+barCls+\'"><button type="button" class="curtain-trigger" id="openCurtainBtn">☰ \'+esc(DATA.ui.menuBtn)+\' (\'+DATA.menus.length+\')</button><a class="nav-pill-mini" href="#inicio">🏠 \'+esc(DATA.ui.home)+\'</a></div>\';',
      '      var ob = document.getElementById("openCurtainBtn");',
      '      if(ob) ob.onclick = openCurtainNav;',
      '      return;',
      '    }',
      '    if(DATA.menuLayout === "megamenu"){',
      '      var megaHtml = \'<a class="nav-pill \'+(route.type==="home"?"active":"")+\'" href="#inicio">🏠 \'+esc(DATA.ui.home)+\'</a>\';',
      '      DATA.menus.forEach(function(m){',
      '        var act = (route.type==="menu" && route.menuSlug===m.slug) ? "active" : "";',
      '        if(m.submenus && m.submenus.length){',
      '          var drop = m.submenus.map(function(s){ return \'<a class="mega-sub-link" href="#menu/\'+encodeURIComponent(m.slug)+\'/\'+encodeURIComponent(s.slug)+\'">\'+esc(s.name)+\' →</a>\'; }).join("");',
      '          megaHtml += \'<div class="mega-item"><a class="nav-pill \'+act+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'">\'+esc(m.name)+\' ▾</a><div class="mega-panel"><div class="mega-title">\'+esc(m.name)+\'</div><div class="mega-grid">\'+drop+\'</div></div></div>\';',
      '        } else {',
      '          megaHtml += \'<a class="nav-pill \'+act+\'" href="#menu/\'+encodeURIComponent(m.slug)+\'">\'+esc(m.name)+\'</a>\';',
      '        }',
      '      });',
      '      navEl.innerHTML = \'<div class="horiz-bar mega-bar">\'+megaHtml+\'</div>\';',
      '      return;',
      '    }',
      '    var isVert = DATA.menuLayout === "vertical";',
      '    var linksHtml = \'<a class="nav-pill \' + (route.type==="home"?"active":"") + \'" href="#inicio">🏠 \'+esc(DATA.ui.home)+\'</a>\';',
      '    DATA.menus.forEach(function(m){',
      '      var act = (route.type==="menu" && route.menuSlug===m.slug) ? "active" : "";',
      '      linksHtml += \'<a class="nav-pill \' + act + \'" href="#menu/\' + encodeURIComponent(m.slug) + \'">\' + esc(m.name) + \'</a>\';',
      '    });',
      '    if(isVert){',
      '      navEl.innerHTML = \'<div class="vert-bar"><button type="button" class="vert-toggle" id="vertToggleBtn">\' + esc(DATA.ui.menuSections) + \' (\' + DATA.menus.length + \')</button><a class="nav-pill-mini" href="#inicio">\' + esc(DATA.ui.home) + \'</a></div><div class="vert-panel" id="vertPanel">\' + linksHtml + \'</div>\';',
      '      var tb = document.getElementById("vertToggleBtn");',
      '      var vp = document.getElementById("vertPanel");',
      '      if(tb && vp){ tb.onclick = function(){ vp.classList.toggle("open"); }; }',
      '    } else if(DATA.menuLayout === "glass_float"){',
      '      navEl.classList.add("nav-glass-float");',
      '      navEl.innerHTML = \'<div class="glass-float-bar">\' + linksHtml + \'</div>\';',
      '    } else {',
      '      navEl.innerHTML = \'<div class="horiz-bar">\' + linksHtml + \'</div>\';',
      '    }',
      '  }',
      '  function stopCarouselAuto(){ if(carouselTimer){ clearInterval(carouselTimer); carouselTimer = null; } }',
      '  function renderCarousel(){',
      '    var cEl = document.getElementById("carouselHost");',
      '    stopCarouselAuto();',
      '    if(!cEl) return;',
      '    if(!DATA.showCarousel || !DATA.carouselSlides.length){ cEl.innerHTML = ""; return; }',
      '    var s = DATA.carouselSlides[slideIdx % DATA.carouselSlides.length];',
      '    var cineClass = DATA.cinematicCarousel ? " cine-mode" : "";',
      '    var shapeCls = " c-shape-" + esc(DATA.carouselShape || "panoramic");',
      '    var fxCls = " c-fx-" + esc(DATA.carouselEffect || "fade");',
      '    var bgLayer = s.image ? \'<img class="c-bg-img" src="\'+s.image+\'" alt="">\' : \'<div class="c-bg-grad"></div>\';',
      '    var dots = DATA.carouselSlides.map(function(_, i){ return \'<button type="button" class="c-dot \'+(i===slideIdx?"active":"")+\'" data-idx="\'+i+\'"></button>\'; }).join("");',
      '    cEl.innerHTML = \'<div class="carousel-box\'+cineClass+shapeCls+fxCls+\'">\'+bgLayer+\'<div class="c-shade"></div><div class="c-content"><h3>\'+esc(s.title)+\'</h3><p>\'+esc(s.subtitle)+\'</p></div><div class="c-controls"><button type="button" id="cPrev">‹</button><div class="c-dots">\'+dots+\'</div><button type="button" id="cNext">›</button></div></div>\';',
      '    document.getElementById("cPrev").onclick = function(){ slideIdx = (slideIdx - 1 + DATA.carouselSlides.length) % DATA.carouselSlides.length; renderCarousel(); };',
      '    document.getElementById("cNext").onclick = function(){ slideIdx = (slideIdx + 1) % DATA.carouselSlides.length; renderCarousel(); };',
      '    cEl.querySelectorAll(".c-dot").forEach(function(b){ b.onclick = function(){ slideIdx = parseInt(b.getAttribute("data-idx"),10)||0; renderCarousel(); }; });',
      '    if(DATA.cinematicCarousel && DATA.carouselSlides.length > 1){',
      '      carouselTimer = setInterval(function(){ slideIdx = (slideIdx + 1) % DATA.carouselSlides.length; renderCarousel(); }, 5200);',
      '    }',
      '  }',
      '  function itemActionHtml(it){',
      '    if(DATA.whatsappCart){',
      '      var qty = cart[it.slug] || 0;',
      '      if(qty > 0){',
      '        return \'<div class="qty-row"><button type="button" class="qty-btn" data-cart-dec="\'+esc(it.slug)+\'">−</button><span class="qty-val">\'+qty+\' \'+esc(DATA.ui.inCart)+\'</span><button type="button" class="qty-btn" data-cart-inc="\'+esc(it.slug)+\'">+</button></div>\';',
      '      }',
      '      return \'<button type="button" class="card-btn" data-cart-inc="\'+esc(it.slug)+\'">🛒 \'+esc(it.btnText || "Agregar")+\'</button>\';',
      '    }',
      '    if(it.url){',
      '      return \'<a class="card-btn" href="\'+esc(it.url)+\'" target="_blank" rel="noopener noreferrer">\'+esc(it.btnText || "Ver enlace")+\' ↗</a>\';',
      '    }',
      '    if(DATA.whatsapp){',
      '      var msg = encodeURIComponent("Hola " + DATA.siteTitle + ", me interesa: " + it.title + (it.price ? " (" + it.price + ")" : ""));',
      '      return \'<a class="card-btn" href="https://wa.me/\'+DATA.whatsapp+\'?text=\'+msg+\'" target="_blank" rel="noopener noreferrer">💬 \'+esc(it.btnText || "Consultar")+\'</a>\';',
      '    }',
      '    return \'<a class="card-btn" href="#item/\'+encodeURIComponent(it.slug)+\'">\'+esc(it.btnText || "Ver detalle")+\'</a>\';',
      '  }',
      '  function renderCard(it, idx, useCascade){',
      '    var imgHtml = it.image ? \'<a href="#item/\'+encodeURIComponent(it.slug)+\'" class="card-img-wrap"><img src="\'+it.image+\'" alt="\'+esc(it.title)+\'"></a>\' : "";',
      '    var tags = "";',
      '    if(it.menu) tags += \'<a class="badge-menu" href="#menu/\'+encodeURIComponent(it.menuSlug)+\'">\'+esc(it.menu)+\'</a>\';',
      '    if(it.submenu) tags += \'<a class="badge-sub" href="#menu/\'+encodeURIComponent(it.menuSlug)+\'/\'+encodeURIComponent(it.submenuSlug)+\'">\'+esc(it.submenu)+\'</a>\';',
      '    var priceHtml = it.price ? \'<span class="card-price">\'+esc(it.price)+\'</span>\' : "";',
      '    var animCls = useCascade ? " cascade-item" : (DATA.scrollReveal ? " reveal-target" : "");',
      '    var delayAttr = useCascade ? (\' style="animation-delay:\' + Math.min(idx, 10) * 65 + \'ms"\') : "";',
      '    var readLbl = (it.fullContent && String(it.fullContent).trim()) ? DATA.ui.readArticle : DATA.ui.detail;',
      '    return \'<article class="card card-\'+esc(DATA.cardStyle)+animCls+\'"\'+delayAttr+\'>\' + imgHtml + \'<div class="card-body"><div class="card-top"><div class="badges">\'+tags+\'</div>\'+priceHtml+\'</div><h3 class="card-title"><a href="#item/\'+encodeURIComponent(it.slug)+\'">\'+esc(it.title)+\'</a></h3><p class="card-desc">\'+esc(it.desc)+\'</p><div class="card-actions">\'+itemActionHtml(it)+\'<a class="detail-link" href="#item/\'+encodeURIComponent(it.slug)+\'">\'+esc(readLbl)+\'</a></div></div></article>\';',
      '  }',
      '  function filterBySearch(list){',
      '    if(!DATA.showSearch || !searchQuery) return list;',
      '    var q = searchQuery.toLowerCase();',
      '    return list.filter(function(it){',
      '      return (it.title+" "+it.desc+" "+(it.fullContent||"")+" "+it.menu+" "+it.submenu).toLowerCase().indexOf(q) !== -1;',
      '    });',
      '  }',
      '  function searchBarHtml(){',
      '    if(!DATA.showSearch) return "";',
      '    return \'<div class="search-wrap"><input id="catalogSearch" type="search" value="\'+esc(searchQuery)+\'" placeholder="\'+esc(DATA.ui.searchPh)+\'" ></div>\';',
      '  }',
      '  function applyGuidedSort(list){',
      '    var arr = list.slice();',
      '    var mode = guidedState.sort || "default";',
      '    if(mode === "articles"){ return arr.filter(function(it){ return !!(it.fullContent && String(it.fullContent).trim()); }); }',
      '    if(mode === "az"){ arr.sort(function(a,b){ return String(a.title||"").localeCompare(String(b.title||"")); }); return arr; }',
      '    if(mode === "price_asc"){ arr.sort(function(a,b){ var pa = parsePrice(a.price), pb = parsePrice(b.price); if(pa===null && pb===null) return 0; if(pa===null) return 1; if(pb===null) return -1; return pa - pb; }); return arr; }',
      '    if(mode === "price_desc"){ arr.sort(function(a,b){ var pa = parsePrice(a.price), pb = parsePrice(b.price); if(pa===null && pb===null) return 0; if(pa===null) return 1; if(pb===null) return -1; return pb - pa; }); return arr; }',
      '    return arr;',
      '  }',
      '  function guidedSearchHtml(route){',
      '    if(!DATA.showGuidedSearch) return "";',
      '    var curMenu = (route && route.type==="menu") ? (route.menuSlug || "") : (guidedState.menu || "");',
      '    var curSub = (route && route.type==="menu") ? (route.subSlug || "") : (guidedState.sub || "");',
      '    var mOpts = \'<option value="">\'+esc(DATA.ui.gsAllMenus)+\'</option>\' + DATA.menus.map(function(m){ return \'<option value="\'+esc(m.slug)+\'"\'+(curMenu===m.slug?\' selected\':\'\')+\'>\'+esc(m.name)+\'</option>\'; }).join("");',
      '    var selM = DATA.menus.find(function(m){ return m.slug === curMenu; });',
      '    var subs = (selM && selM.submenus) ? selM.submenus : [];',
      '    var sOpts = \'<option value="">\'+esc(DATA.ui.gsAllSubs)+\'</option>\' + subs.map(function(s){ return \'<option value="\'+esc(s.slug)+\'"\'+(curSub===s.slug?\' selected\':\'\')+\'>\'+esc(s.name)+\'</option>\'; }).join("");',
      '    var srt = guidedState.sort || "default";',
      '    var sortOpts = \'<option value="default"\'+(srt==="default"?\' selected\':\'\')+\'>\'+esc(DATA.ui.gsSortDef)+\'</option>\'',
      '      + \'<option value="price_asc"\'+(srt==="price_asc"?\' selected\':\'\')+\'>\'+esc(DATA.ui.gsSortAsc)+\'</option>\'',
      '      + \'<option value="price_desc"\'+(srt==="price_desc"?\' selected\':\'\')+\'>\'+esc(DATA.ui.gsSortDesc)+\'</option>\'',
      '      + \'<option value="az"\'+(srt==="az"?\' selected\':\'\')+\'>\'+esc(DATA.ui.gsSortAz)+\'</option>\'',
      '      + \'<option value="articles"\'+(srt==="articles"?\' selected\':\'\')+\'>\'+esc(DATA.ui.gsSortArt)+\'</option>\';',
      '    return \'<section class="guided-search-box" aria-label="Búsqueda guiada"><div class="gs-title">\'+esc(DATA.ui.gsTitle)+\'</div><div class="gs-grid"><select id="gsMenu" class="gs-select">\'+mOpts+\'</select><select id="gsSub" class="gs-select"\'+(subs.length?\'\':\' disabled\')+\'>\'+sOpts+\'</select><select id="gsSort" class="gs-select">\'+sortOpts+\'</select><button type="button" id="gsSubmitBtn" class="gs-btn">\'+esc(DATA.ui.gsBtn)+\'</button></div></section>\';',
      '  }',
      '  function paymentSectionHtml(){',
      '    if(!hasAnyPayment()) return "";',
      '    var revCls = DATA.scrollReveal ? " reveal-target" : "";',
      '    return \'<section class="pay-section\'+revCls+\'" id="pagos"><h3>\'+esc(DATA.ui.payTitle)+\'</h3><p>\'+esc(DATA.ui.paySub)+\'</p><div class="pay-grid">\' + renderPaymentButtonsHtml(0) + \'</div></section>\';',
      '  }',
      '  function testimonialsSectionHtml(){',
      '    if(!DATA.showTestimonials || !DATA.testimonials || !DATA.testimonials.length) return "";',
      '    var revCls = DATA.scrollReveal ? " reveal-target" : "";',
      '    var cards = DATA.testimonials.map(function(tm){',
      '      var stars = ""; for(var i=0;i<(tm.rating||5);i++) stars += "★";',
      '      return \'<article class="testi-card\'+revCls+\'"><div class="testi-stars" aria-label="\'+esc(tm.rating)+\' estrellas">\'+stars+\'</div><p class="testi-quote">“\'+esc(tm.text)+\'”</p><div class="testi-meta"><strong>\'+esc(tm.author)+\'</strong>\'+((tm.role)?(\'<span>\'+esc(tm.role)+\'</span>\'):"")+\'</div></article>\';',
      '    }).join("");',
      '    return \'<section class="extra-section" id="testimonios"><div class="section-header"><h2 class="section-title">\'+esc(DATA.ui.testiTitle)+\'</h2></div><div class="testi-grid">\'+cards+\'</div></section>\';',
      '  }',
      '  function faqSectionHtml(){',
      '    if(!DATA.showFaq || !DATA.faqs || !DATA.faqs.length) return "";',
      '    var revCls = DATA.scrollReveal ? " reveal-target" : "";',
      '    var rows = DATA.faqs.map(function(fq){',
      '      return \'<details class="faq-item\'+revCls+\'"><summary>\'+esc(fq.q)+\'</summary><div class="faq-ans">\'+esc(fq.a).replace(/\\n/g,"<br>")+\'</div></details>\';',
      '    }).join("");',
      '    return \'<section class="extra-section" id="faq"><div class="section-header"><h2 class="section-title">\'+esc(DATA.ui.faqTitle)+\'</h2></div><div class="faq-list">\'+rows+\'</div></section>\';',
      '  }',
      '  function renderScrollyMediaHtml(st){',
      '    if(st.videoUrl){',
      '      var v = String(st.videoUrl).trim();',
      '      var yt = v.match(/(?:youtube\\.com\\/(?:watch\\?v=|embed\\/|shorts\\/)|youtu\\.be\\/)([a-zA-Z0-9_-]{6,})/);',
      '      if(yt){',
      '        return \'<iframe class="scrolly-video" src="https://www.youtube.com/embed/\'+yt[1]+\'?rel=0" title="Video" frameborder="0" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture" allowfullscreen></iframe>\';',
      '      }',
      '      if(/\\.(mp4|webm|ogg)(\\?.*)?$/i.test(v)){',
      '        return \'<video class="scrolly-video" src="\'+esc(v)+\'" autoplay muted loop playsinline controls></video>\';',
      '      }',
      '    }',
      '    if(st.image) return \'<img id="scrollyImg" src="\'+st.image+\'" alt="">\';',
      '    return \'<div class="scrolly-orb"><span>\'+esc(st.badge)+\'</span></div>\';',
      '  }',
      '  function scrollySectionHtml(){',
      '    if(!DATA.showScrollytelling || !DATA.scrollySteps || !DATA.scrollySteps.length) return "";',
      '    var first = DATA.scrollySteps[0];',
      '    var chapters = DATA.scrollySteps.map(function(st, i){',
      '      return \'<article class="scrolly-step \'+(i===0?"active":"")+\'" data-sstep="\'+i+\'"><span class="scrolly-badge">\'+esc(st.badge)+\'</span><h3>\'+esc(st.title)+\'</h3><p>\'+esc(st.desc)+\'</p></article>\';',
      '    }).join("");',
      '    return \'<section class="extra-section scrolly-section" id="historia"><div class="section-header"><h2 class="section-title">\'+esc(DATA.ui.scrollyTitle)+\'</h2></div><div class="scrolly-layout"><div class="scrolly-stage-col"><div class="scrolly-stage" id="scrollyStage"><div class="scrolly-visual" id="scrollyVisual">\'+renderScrollyMediaHtml(first)+\'</div><div class="scrolly-caption"><span class="scrolly-badge" id="scrollyCapBadge">\'+esc(first.badge)+\'</span><h3 id="scrollyCapTitle">\'+esc(first.title)+\'</h3><p id="scrollyCapDesc">\'+esc(first.desc)+\'</p></div><div class="scrolly-dots">\'+DATA.scrollySteps.map(function(_,i){return \'<span class="sdot \'+(i===0?"active":"")+\'" data-sd="\'+i+\'"></span>\';}).join("")+\'</div></div></div><div class="scrolly-steps-col">\'+chapters+\'</div></div></section>\';',
      '  }',
      '  function renderView(animate){',
      '    if(skeletonTimer){ clearTimeout(skeletonTimer); skeletonTimer = null; }',
      '    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;',
      '    if(DATA.skeletonRise && animate && !reduced){',
      '      var rPre = getRoute();',
      '      renderNav(rPre);',
      '      if(rPre.type !== "home"){ stopCarouselAuto(); var cPre = document.getElementById("carouselHost"); if(cPre) cPre.innerHTML = ""; }',
      '      var mEl = document.getElementById("mainView");',
      '      if(mEl){',
      '        mEl.innerHTML = \'<div class="sk-stage" aria-hidden="true"><div class="sk-bar sk-shimmer"></div><div class="sk-grid"><div class="sk-card"><div class="sk-img sk-shimmer"></div><div class="sk-line w70 sk-shimmer"></div><div class="sk-line w90 sk-shimmer"></div><div class="sk-line w50 sk-shimmer"></div></div><div class="sk-card"><div class="sk-img sk-shimmer"></div><div class="sk-line w70 sk-shimmer"></div><div class="sk-line w90 sk-shimmer"></div><div class="sk-line w50 sk-shimmer"></div></div><div class="sk-card"><div class="sk-img sk-shimmer"></div><div class="sk-line w70 sk-shimmer"></div><div class="sk-line w90 sk-shimmer"></div><div class="sk-line w50 sk-shimmer"></div></div></div></div>\';',
      '      }',
      '      skeletonTimer = setTimeout(function(){',
      '        skeletonTimer = null;',
      '        if(DATA.pageTransition === "view_morph" && document.startViewTransition && !reduced){',
      '          document.startViewTransition(function(){ renderViewNow(false); });',
      '        } else { renderViewNow(animate); }',
      '      }, 480);',
      '      return;',
      '    }',
      '    renderViewNow(animate);',
      '  }',
      '  function renderViewNow(animate){',
      '    var route = getRoute();',
      '    renderNav(route);',
      '    var mainEl = document.getElementById("mainView");',
      '    var carouselWrap = document.getElementById("carouselHost");',
      '    if(route.type === "item"){',
      '      stopCarouselAuto();',
      '      if(carouselWrap) carouselWrap.innerHTML = "";',
      '      var it = DATA.items.find(function(x){ return x.slug === route.slug; });',
      '      if(!it){ mainEl.innerHTML = \'<div class="empty-box"><p>\'+esc(DATA.ui.notFound)+\'</p><a class="back-btn" href="#inicio">\'+esc(DATA.ui.backHome)+\'</a></div>\'; return; }',
      '      var backHref = it.menuSlug ? ("#menu/" + encodeURIComponent(it.menuSlug)) : "#inicio";',
      '      var backLabel = it.menu ? (DATA.ui.backTo + it.menu) : DATA.ui.backHome;',
      '      var itemPriceNum = parsePrice(it.price) || 0;',
      '      var itemPayBtns = hasAnyPayment() ? (\'<div class="detail-pays">\'+renderPaymentButtonsHtml(itemPriceNum)+\'</div>\') : "";',
      '      var fullArtHtml = "";',
      '      if(it.fullContent && String(it.fullContent).trim()){',
      '        var paras = String(it.fullContent).trim().split(/\\r?\\n\\s*\\r?\\n/).map(function(p){ return "<p>" + esc(p).replace(/\\r?\\n/g, "<br>") + "</p>"; }).join("");',
      '        fullArtHtml = \'<article class="detail-article">\' + paras + \'</article>\';',
      '      }',
      '      var detImgWrap = it.image ? (\'<div class="detail-img-wrap"><img class="detail-img" src="\'+it.image+\'" alt="\'+esc(it.title)+\'"></div>\') : "";',
      '      mainEl.innerHTML = \'<div class="detail-page"><div class="detail-nav"><a class="back-btn" href="\'+backHref+\'">\'+esc(backLabel)+\'</a><a class="back-btn" href="#inicio">🏠 \'+esc(DATA.ui.home)+\'</a></div><div class="detail-card">\' + detImgWrap + \'<div class="detail-info"><div class="badges">\' + (it.menu ? \'<a class="badge-menu" href="#menu/\'+encodeURIComponent(it.menuSlug)+\'">\'+esc(it.menu)+\'</a>\' : "") + (it.submenu ? \'<a class="badge-sub" href="#menu/\'+encodeURIComponent(it.menuSlug)+\'/\'+encodeURIComponent(it.submenuSlug)+\'">\'+esc(it.submenu)+\'</a>\' : "") + \'</div><h2>\'+esc(it.title)+\'</h2>\' + (it.price ? \'<div class="detail-price">\'+esc(it.price)+\'</div>\' : "") + \'<p class="detail-desc">\'+esc(it.desc)+\'</p><div class="detail-cta">\'+itemActionHtml(it)+\'</div>\'+itemPayBtns+\'</div></div>\' + fullArtHtml + \'</div>\';',
      '      if(animate) triggerViewTransition(mainEl);',
      '      applyScrollReveal();',
      '      bindInteractive();',
      '      return;',
      '    }',
      '    if(route.type === "menu"){',
      '      stopCarouselAuto();',
      '      if(carouselWrap) carouselWrap.innerHTML = "";',
      '      var menuObj = DATA.menus.find(function(m){ return m.slug === route.menuSlug; });',
      '      var menuTitle = menuObj ? menuObj.name : route.menuSlug;',
      '      var subHtml = "";',
      '      if(menuObj && menuObj.submenus.length){',
      '        var pillAnim = DATA.menuCascade ? " cascade-item" : "";',
      '        subHtml = \'<div class="sub-bar"><a class="sub-pill \'+(!route.subSlug?"active":"")+pillAnim+\'" href="#menu/\'+encodeURIComponent(menuObj.slug)+\'">\'+esc(DATA.ui.allIn)+esc(menuObj.name)+\'</a>\';',
      '        menuObj.submenus.forEach(function(s, sIdx){',
      '          var stDelay = DATA.menuCascade ? (\' style="animation-delay:\'+((sIdx+1)*50)+\'ms"\') : "";',
      '          subHtml += \'<a class="sub-pill \'+(route.subSlug===s.slug?"active":"")+pillAnim+\'"\'+stDelay+\' href="#menu/\'+encodeURIComponent(menuObj.slug)+\'/\'+encodeURIComponent(s.slug)+\'">\'+esc(s.name)+\'</a>\';',
      '        });',
      '        subHtml += \'</div>\';',
      '      }',
      '      var filtered = applyGuidedSort(filterBySearch(DATA.items.filter(function(x){',
      '        if(x.menuSlug !== route.menuSlug) return false;',
      '        if(route.subSlug && x.submenuSlug !== route.subSlug) return false;',
      '        return true;',
      '      })));',
      '      var cardsHtml = filtered.length ? filtered.map(function(it, i){ return renderCard(it, i, !!DATA.menuCascade); }).join("") : \'<div class="empty-box">No se encontraron entradas en esta sección.</div>\';',
      '      mainEl.innerHTML = \'<div class="section-header"><div><a class="back-btn" href="#inicio">\'+esc(DATA.ui.backHome)+\'</a><h2 class="section-title">\'+esc(menuTitle)+\'</h2></div><span class="count-pill">\'+filtered.length+\' \'+esc(DATA.ui.results)+\'</span></div>\' + subHtml + guidedSearchHtml(route) + searchBarHtml() + \'<div class="grid grid-\'+esc(DATA.cardStyle)+\'">\'+cardsHtml+\'</div>\' + paymentSectionHtml();',
      '      if(animate) triggerViewTransition(mainEl);',
      '      applyScrollReveal();',
      '      bindInteractive();',
      '      return;',
      '    }',
      '    // HOME VIEW',
      '    renderCarousel();',
      '    var featHeroHtml = "";',
      '    if(DATA.showFeaturedHero && (DATA.featuredHeroTitle || DATA.featuredHeroImage)){',
      '      var fhBg = DATA.featuredHeroImage ? (\'<img class="fhero-img" src="\'+DATA.featuredHeroImage+\'" alt="\'+esc(DATA.featuredHeroTitle)+\'">\') : \'<div class="fhero-grad"></div>\';',
      '      var fhTag = DATA.featuredHeroUrl ? (\'<a class="fhero-card" href="\'+esc(DATA.featuredHeroUrl)+\'"\'+((DATA.featuredHeroUrl.indexOf("http")===0)?\' target="_blank" rel="noopener noreferrer"\':"")+\'>\') : \'<div class="fhero-card">\';',
      '      var fhEnd = DATA.featuredHeroUrl ? \'</a>\' : \'</div>\';',
      '      featHeroHtml = fhTag + fhBg + \'<div class="fhero-overlay"><span class="fhero-badge">\'+esc(DATA.featuredHeroBadge)+\'</span><h2>\'+esc(DATA.featuredHeroTitle || DATA.siteTitle)+\'</h2>\'+((DATA.featuredHeroSubtitle)?(\'<p>\'+esc(DATA.featuredHeroSubtitle)+\'</p>\'):"")+((DATA.featuredHeroUrl)?(\'<span class="fhero-more">\'+esc(DATA.ui.readMore)+\'</span>\'):"")+\'</div>\' + fhEnd;',
      '    }',
      '    var welcomeHtml = DATA.welcomeText ? \'<div class="welcome-card \'+(DATA.scrollReveal?"reveal-target":"")+\'">\'+esc(DATA.welcomeText)+\'</div>\' : "";',
      '    var quickCats = "";',
      '    var boxStyle = DATA.categoryBoxStyle || "classic";',
      '    var catIcons = ["⚡","🛍️","⭐","🔥","🎯","📦","💎","🚀","🎨","📌"];',
      '    if(DATA.menus.length){',
      '      if(boxStyle === "tabs"){',
      '        quickCats = \'<div class="qcat-tabs" role="tablist"><button type="button" class="qtab-btn \'+(!activeTabSlug?"active":"")+\'" data-qtab="">\'+esc(DATA.ui.allTabs)+\' (\'+DATA.items.length+\')</button>\' + DATA.menus.map(function(m){',
      '          var cnt = DATA.items.filter(function(x){ return x.menuSlug === m.slug; }).length;',
      '          return \'<button type="button" class="qtab-btn \'+(activeTabSlug===m.slug?"active":"")+\'" data-qtab="\'+esc(m.slug)+\'">\'+esc(m.name)+\' (\'+cnt+\')</button>\';',
      '        }).join("") + \'</div>\';',
      '      } else {',
      '        quickCats = \'<div class="quick-cats qcat-style-\'+esc(boxStyle)+\'">\' + DATA.menus.map(function(m, i){',
      '          var listM = DATA.items.filter(function(x){ return x.menuSlug === m.slug; });',
      '          var cnt = listM.length;',
      '          var cCls = DATA.menuCascade ? " cascade-item" : "";',
      '          var cSty = DATA.menuCascade ? (\' style="animation-delay:\'+(i*45)+\'ms"\') : "";',
      '          if(boxStyle === "icons"){',
      '            return \'<a class="qcat-card qcat-icon-card\'+cCls+\'"\'+cSty+\' href="#menu/\'+encodeURIComponent(m.slug)+\'"><span class="qcat-ico">\'+catIcons[i%catIcons.length]+\'</span><strong>\'+esc(m.name)+\'</strong><span>\'+cnt+\' \'+esc(DATA.ui.itemsLabel)+\'</span></a>\';',
      '          }',
      '          if(boxStyle === "photo"){',
      '            var imgIt = listM.find(function(x){ return !!x.image; });',
      '            var bgImg = imgIt ? (\'<img class="qcat-bg-img" src="\'+imgIt.image+\'" alt="">\') : \'<div class="qcat-bg-grad"></div>\';',
      '            return \'<a class="qcat-card qcat-photo-card\'+cCls+\'"\'+cSty+\' href="#menu/\'+encodeURIComponent(m.slug)+\'">\'+bgImg+\'<div class="qcat-photo-ov"><strong>\'+esc(m.name)+\'</strong><span>\'+cnt+\' \'+esc(DATA.ui.itemsLabel)+\' →</span></div></a>\';',
      '          }',
      '          return \'<a class="qcat-card\'+cCls+\'"\'+cSty+\' href="#menu/\'+encodeURIComponent(m.slug)+\'"><strong>\'+esc(m.name)+\'</strong><span>\'+cnt+\' \'+esc(DATA.ui.itemsLabel)+\' →</span></a>\';',
      '        }).join("") + \'</div>\';',
      '      }',
      '    }',
      '    var baseHomeItems = (boxStyle === "tabs" && activeTabSlug) ? DATA.items.filter(function(x){ return x.menuSlug === activeTabSlug; }) : DATA.items;',
      '    var visibleItems = applyGuidedSort(filterBySearch(baseHomeItems));',
      '    var emptyHomeTxt = (!DATA.items.length && !searchQuery) ? DATA.ui.emptyCanvas : DATA.ui.emptyResults;',
      '    var allCards = visibleItems.length ? visibleItems.map(function(it, i){ return renderCard(it, i, false); }).join("") : (\'<div class="empty-box">\'+esc(emptyHomeTxt)+\'</div>\');',
      '    var mainCta = "";',
      '    if(DATA.ctaText){',
      '      var ctaHref = DATA.ctaUrl || (DATA.whatsapp ? ("https://wa.me/" + DATA.whatsapp + "?text=" + encodeURIComponent("¡Hola, " + DATA.siteTitle + "! Quiero más información.")) : "#contacto");',
      '      var ctaTarget = (ctaHref.indexOf("http") === 0) ? \' target="_blank" rel="noopener noreferrer"\' : "";',
      '      mainCta = \'<div class="cta-center"><a class="main-cta" href="\'+esc(ctaHref)+\'"\'+ctaTarget+\'>\'+esc(DATA.ctaText)+\'</a></div>\';',
      '    }',
      '    var catalogBlock = "";',
      '    if(DATA.horizontalScrollCatalog && visibleItems.length > 1){',
      '      catalogBlock = \'<div class="section-header"><h2 class="section-title">\'+esc(DATA.ui.catalog)+\'</h2><span class="count-pill">\'+esc(DATA.ui.showing)+\': \'+visibleItems.length+\'</span></div><div class="hscroll-runway" id="hscrollRunway"><div class="hscroll-sticky"><div class="hscroll-meta"><span>\'+esc(DATA.ui.hscrollHint)+\'</span><div class="hscroll-bar"><i id="hscrollProg"></i></div></div><div class="hscroll-viewport"><div class="hscroll-track" id="hscrollTrack">\'+allCards+\'</div></div></div></div>\';',
      '    } else {',
      '      catalogBlock = \'<div class="section-header"><h2 class="section-title">\'+esc(DATA.ui.catalog)+\'</h2><span class="count-pill">\'+esc(DATA.ui.showing)+\': \'+visibleItems.length+\'</span></div><div class="grid grid-\'+esc(DATA.cardStyle)+\'">\'+allCards+\'</div>\';',
      '    }',
      '    mainEl.innerHTML = featHeroHtml + welcomeHtml + quickCats + guidedSearchHtml(route) + searchBarHtml() + catalogBlock + scrollySectionHtml() + testimonialsSectionHtml() + faqSectionHtml() + mainCta + paymentSectionHtml();',
      '    if(animate) triggerViewTransition(mainEl);',
      '    applyScrollReveal();',
      '    bindInteractive();',
      '  }',
      '  function getCartSummary(){',
      '    var lines = [], count = 0, total = 0, hasUnpriced = false;',
      '    Object.keys(cart).forEach(function(slug){',
      '      var q = cart[slug];',
      '      if(!q || q <= 0) return;',
      '      var it = DATA.items.find(function(x){ return x.slug === slug; });',
      '      if(!it) return;',
      '      count += q;',
      '      var unit = parsePrice(it.price);',
      '      if(unit !== null){ total += unit * q; lines.push({ item: it, qty: q, subtotal: unit * q }); }',
      '      else { hasUnpriced = true; lines.push({ item: it, qty: q, subtotal: null }); }',
      '    });',
      '    return { lines: lines, count: count, total: total, hasUnpriced: hasUnpriced };',
      '  }',
      '  function renderCartUI(){',
      '    var bar = document.getElementById("waCartBar");',
      '    var drawer = document.getElementById("waCartDrawer");',
      '    if(!bar || !drawer || !DATA.whatsappCart) return;',
      '    var sum = getCartSummary();',
      '    if(sum.count === 0){ bar.classList.remove("show"); drawer.classList.remove("open"); drawerOpen = false; return; }',
      '    bar.classList.add("show");',
      '    bar.innerHTML = \'<div class="cart-bar-info"><strong>🛒 \'+sum.count+\' \'+esc(DATA.ui.prodCount)+\'</strong><span>\'+esc(DATA.ui.estTotal)+\': \'+formatMoney(sum.total)+(sum.hasUnpriced?DATA.ui.toConfirm:"")+\'</span></div><button type="button" class="cart-bar-btn" id="openCartBtn">\'+esc(DATA.ui.viewOrder)+\'</button>\';',
      '    document.getElementById("openCartBtn").onclick = function(){ drawerOpen = true; drawer.classList.add("open"); renderCartDrawer(); };',
      '    if(drawerOpen) renderCartDrawer();',
      '  }',
      '  function captureCustDraft(){',
      '    var nEl = document.getElementById("custName");',
      '    var tEl = document.getElementById("custType");',
      '    var dEl = document.getElementById("custNote");',
      '    if(nEl) custDraft.name = nEl.value;',
      '    if(tEl) custDraft.type = tEl.value;',
      '    if(dEl) custDraft.note = dEl.value;',
      '  }',
      '  function renderCartDrawer(){',
      '    captureCustDraft();',
      '    var drawer = document.getElementById("waCartDrawer");',
      '    var sum = getCartSummary();',
      '    var listHtml = sum.lines.map(function(l){',
      '      return \'<div class="cart-line"><div class="cl-info"><strong>\'+esc(l.item.title)+\'</strong><span>\'+(l.subtotal!==null ? formatMoney(l.subtotal) : (l.item.price || "A consultar"))+\'</span></div><div class="cl-ctrl"><button type="button" data-cart-dec="\'+esc(l.item.slug)+\'">−</button><span>\'+l.qty+\'</span><button type="button" data-cart-inc="\'+esc(l.item.slug)+\'">+</button></div></div>\';',
      '    }).join("");',
      '    var payBlock = hasAnyPayment() ? (\'<div class="drawer-pays"><div class="dp-title">💳 Pagar o dejar anticipo antes de enviar (opcional):</div>\' + renderPaymentButtonsHtml(sum.total) + \'</div>\') : "";',
      '    var opts = ["Para llevar / Retirar","Envío a domicilio","Consumir en local / Reserva"];',
      '    var optLabels = ["📍 " + DATA.ui.optTakeout,"🛵 " + DATA.ui.optDelivery,"🍽️ " + DATA.ui.optDineIn];',
      '    var selHtml = opts.map(function(v, i){ return \'<option value="\'+esc(v)+\'"\'+(custDraft.type===v?\' selected\':\'\')+\'>\'+optLabels[i]+\'</option>\'; }).join("");',
      '    drawer.innerHTML = \'<div class="drawer-sheet"><div class="drawer-head"><h3>\'+esc(DATA.ui.yourOrder)+\'</h3><button type="button" id="closeCartBtn">✕</button></div><div class="drawer-list">\'+listHtml+\'</div><div class="drawer-fields"><input id="custName" type="text" value="\'+esc(custDraft.name)+\'" placeholder="\'+esc(DATA.ui.custNamePh)+\'"><select id="custType">\'+selHtml+\'</select><input id="custNote" type="text" value="\'+esc(custDraft.note)+\'" placeholder="\'+esc(DATA.ui.custNotePh)+\'"></div><div class="drawer-total"><span>\'+esc(DATA.ui.estTotal)+\':</span><strong>\'+formatMoney(sum.total)+(sum.hasUnpriced?DATA.ui.toConfirm:"")+\'</strong></div>\' + payBlock + \'<div class="drawer-actions"><button type="button" class="btn-clear" id="clearCartBtn">\'+esc(DATA.ui.clear)+\'</button><button type="button" class="btn-wa-send" id="sendWaOrderBtn">\'+esc(DATA.ui.sendWa)+\'</button></div></div>\';',
      '    document.getElementById("custName").oninput = captureCustDraft;',
      '    document.getElementById("custType").onchange = captureCustDraft;',
      '    document.getElementById("custNote").oninput = captureCustDraft;',
      '    document.getElementById("closeCartBtn").onclick = function(){ captureCustDraft(); drawerOpen = false; drawer.classList.remove("open"); };',
      '    document.getElementById("clearCartBtn").onclick = function(){ cart = {}; renderView(false); renderCartUI(); };',
      '    document.getElementById("sendWaOrderBtn").onclick = function(){',
      '      captureCustDraft();',
      '      var name = (custDraft.name || "").trim();',
      '      var type = custDraft.type || "Para llevar / Retirar";',
      '      var note = (custDraft.note || "").trim();',
      '      var msg = "¡Hola, " + DATA.siteTitle + "! 👋\\nQuiero realizar un pedido desde su sitio web:\\n\\n🛒 DETALLE DEL PEDIDO:\\n";',
      '      sum.lines.forEach(function(l){',
      '        msg += "• " + l.qty + "x " + l.item.title + (l.subtotal!==null ? " (" + formatMoney(l.subtotal) + ")" : "") + "\\n";',
      '      });',
      '      msg += "\\n💰 Total estimado: " + formatMoney(sum.total) + (sum.hasUnpriced ? " (+ ítems a confirmar)" : "");',
      '      msg += "\\n📍 Tipo: " + type;',
      '      if(name) msg += "\\n👤 Cliente: " + name;',
      '      if(note) msg += "\\n📝 Nota: " + note;',
      '      msg += "\\n\\n¡Gracias!";',
      '      var phone = DATA.whatsapp || "";',
      '      var url = phone ? ("https://wa.me/" + phone + "?text=" + encodeURIComponent(msg)) : ("https://wa.me/?text=" + encodeURIComponent(msg));',
      '      window.open(url, "_blank", "noopener,noreferrer");',
      '    };',
      '    bindInteractive();',
      '  }',
      '  function bindInteractive(){',
      '    document.querySelectorAll("[data-cart-inc]").forEach(function(b){',
      '      b.onclick = function(){ var k = b.getAttribute("data-cart-inc"); cart[k] = (cart[k]||0)+1; renderView(false); renderCartUI(); };',
      '    });',
      '    document.querySelectorAll("[data-cart-dec]").forEach(function(b){',
      '      b.onclick = function(){ var k = b.getAttribute("data-cart-dec"); if(cart[k]>1) cart[k]--; else delete cart[k]; renderView(false); renderCartUI(); };',
      '    });',
      '    function copyTextSafe(txt, btn){',
      '      var origLbl = btn.getAttribute("data-orig-lbl") || btn.textContent;',
      '      btn.setAttribute("data-orig-lbl", origLbl);',
      '      function done(){ btn.textContent = DATA.ui.copied; setTimeout(function(){ btn.textContent = origLbl; }, 1800); }',
      '      function fallback(){',
      '        try{',
      '          var ta = document.createElement("textarea");',
      '          ta.value = txt;',
      '          ta.setAttribute("readonly", "");',
      '          ta.style.position = "fixed";',
      '          ta.style.opacity = "0";',
      '          document.body.appendChild(ta);',
      '          ta.select();',
      '          try{ ta.setSelectionRange(0, 99999); }catch(e){}',
      '          document.execCommand("copy");',
      '          document.body.removeChild(ta);',
      '          done();',
      '        }catch(e){}',
      '      }',
      '      if(navigator.clipboard && navigator.clipboard.writeText){',
      '        navigator.clipboard.writeText(txt).then(done, fallback);',
      '      } else {',
      '        fallback();',
      '      }',
      '    }',
      '    document.querySelectorAll("[data-copy-bank]").forEach(function(b){',
      '      b.onclick = function(){',
      '        var txt = (DATA.payments && DATA.payments.bankInfo) ? DATA.payments.bankInfo : "";',
      '        if(txt) copyTextSafe(txt, b);',
      '      };',
      '    });',
      '    var sInp = document.getElementById("catalogSearch");',
      '    if(sInp){',
      '      sInp.oninput = function(){',
      '        var pos = sInp.selectionStart;',
      '        searchQuery = sInp.value;',
      '        renderView(false);',
      '        var again = document.getElementById("catalogSearch");',
      '        if(again){ again.focus(); try{ again.setSelectionRange(pos, pos); }catch(e){} }',
      '      };',
      '    }',
      '    document.querySelectorAll("[data-qtab]").forEach(function(tb){',
      '      tb.onclick = function(){ activeTabSlug = tb.getAttribute("data-qtab") || ""; renderView(false); };',
      '    });',
      '    var gsMenu = document.getElementById("gsMenu");',
      '    var gsSub = document.getElementById("gsSub");',
      '    var gsSort = document.getElementById("gsSort");',
      '    var gsBtn = document.getElementById("gsSubmitBtn");',
      '    if(gsMenu && gsSub){',
      '      gsMenu.onchange = function(){',
      '        var mSlug = gsMenu.value;',
      '        var mObj = DATA.menus.find(function(x){ return x.slug === mSlug; });',
      '        var subs = (mObj && mObj.submenus) ? mObj.submenus : [];',
      '        gsSub.innerHTML = \'<option value="">\'+esc(DATA.ui.gsAllSubs)+\'</option>\' + subs.map(function(s){ return \'<option value="\'+esc(s.slug)+\'">\'+esc(s.name)+\'</option>\'; }).join("");',
      '        gsSub.disabled = !subs.length;',
      '      };',
      '    }',
      '    if(gsBtn){',
      '      gsBtn.onclick = function(){',
      '        guidedState.menu = gsMenu ? gsMenu.value : "";',
      '        guidedState.sub = gsSub ? gsSub.value : "";',
      '        guidedState.sort = gsSort ? gsSort.value : "default";',
      '        if(guidedState.menu){',
      '          var targetHash = "#menu/" + encodeURIComponent(guidedState.menu) + (guidedState.sub ? ("/" + encodeURIComponent(guidedState.sub)) : "");',
      '          if(window.location.hash !== targetHash){ window.location.hash = targetHash; }',
      '          else { renderView(true); }',
      '        } else {',
      '          if(window.location.hash && window.location.hash !== "#inicio"){ window.location.hash = "#inicio"; }',
      '          else { renderView(false); var secH = document.querySelector("#mainView .section-header"); if(secH) secH.scrollIntoView({behavior:"smooth"}); }',
      '        }',
      '      };',
      '    }',
      '    var ssCopyBtn = document.getElementById("sideShareCopyBtn");',
      '    if(ssCopyBtn){',
      '      ssCopyBtn.onclick = function(){',
      '        var urlToCopy = window.location.href;',
      '        copyTextSafe(urlToCopy, ssCopyBtn);',
      '      };',
      '    }',
      '    if(DATA.openLinksInNewTab){',
      '      document.querySelectorAll(\'a[href^="#menu/"],a[href^="#item/"]\').forEach(function(lk){',
      '        if(lk.classList.contains("back-btn")) return;',
      '        lk.setAttribute("target","_blank");',
      '        lk.setAttribute("rel","noopener noreferrer");',
      '      });',
      '    }',
      '    initPlusEffects();',
      '    initPremiumEffects();',
      '  }',
      '  var plusScrollListeners = [];',
      '  function clearPlusScroll(){',
      '    plusScrollListeners.forEach(function(fn){ window.removeEventListener("scroll", fn); window.removeEventListener("resize", fn); });',
      '    plusScrollListeners = [];',
      '  }',
      '  function initPlusEffects(){',
      '    clearPlusScroll();',
      '    /* 1. Botones Magnéticos (solo en dispositivos con cursor fino) */',
      '    if(DATA.buttonStyle === "magnetic" && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches){',
      '      document.querySelectorAll(".nav-pill,.sub-pill,.card-btn,.main-cta,.dock-cta,.gs-btn,.curtain-trigger,.pleca-cta,.portal-cta-btn").forEach(function(btn){',
      '        btn.onmousemove = function(ev){',
      '          var r = btn.getBoundingClientRect();',
      '          var dx = (ev.clientX - (r.left + r.width / 2)) * 0.24;',
      '          var dy = (ev.clientY - (r.top + r.height / 2)) * 0.28;',
      '          btn.style.transform = "translate3d(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px,0)";',
      '        };',
      '        btn.onmouseleave = function(){ btn.style.transform = "translate3d(0,0,0)"; };',
      '      });',
      '    }',
      '    /* 2. Scroll Horizontal vinculado al Scroll Vertical */',
      '    var runway = document.getElementById("hscrollRunway");',
      '    var track = document.getElementById("hscrollTrack");',
      '    var prog = document.getElementById("hscrollProg");',
      '    if(runway && track){',
      '      var syncHScroll = function(){',
      '        if(window.innerWidth < 820){ runway.style.height = "auto"; track.style.transform = "none"; return; }',
      '        var vp = runway.querySelector(".hscroll-viewport");',
      '        var maxShift = Math.max(0, track.scrollWidth - (vp ? vp.clientWidth : window.innerWidth));',
      '        runway.style.height = (window.innerHeight + maxShift + 120) + "px";',
      '        var rect = runway.getBoundingClientRect();',
      '        var total = Math.max(1, runway.offsetHeight - window.innerHeight);',
      '        var p = Math.max(0, Math.min(1, -rect.top / total));',
      '        track.style.transform = "translate3d(" + (-p * maxShift).toFixed(1) + "px,0,0)";',
      '        if(prog) prog.style.width = (p * 100).toFixed(1) + "%";',
      '      };',
      '      syncHScroll();',
      '      setTimeout(syncHScroll, 180);',
      '      window.addEventListener("scroll", syncHScroll, { passive: true });',
      '      window.addEventListener("resize", syncHScroll);',
      '      plusScrollListeners.push(syncHScroll);',
      '    }',
      '    /* 3. Scrollytelling 2.5D estilo Apple */',
      '    var stage = document.getElementById("scrollyStage");',
      '    var steps = document.querySelectorAll(".scrolly-step");',
      '    if(stage && steps.length && DATA.scrollySteps && DATA.scrollySteps.length){',
      '      var activeIdx = -1;',
      '      var applyStep = function(idx){',
      '        if(idx === activeIdx || !DATA.scrollySteps[idx]) return;',
      '        activeIdx = idx;',
      '        var st = DATA.scrollySteps[idx];',
      '        steps.forEach(function(el, i){ el.classList.toggle("active", i === idx); });',
      '        document.querySelectorAll(".scrolly-dots .sdot").forEach(function(d, i){ d.classList.toggle("active", i === idx); });',
      '        var bEl = document.getElementById("scrollyCapBadge");',
      '        var tEl = document.getElementById("scrollyCapTitle");',
      '        var dEl = document.getElementById("scrollyCapDesc");',
      '        var vEl = document.getElementById("scrollyVisual");',
      '        if(bEl) bEl.textContent = st.badge;',
      '        if(tEl) tEl.textContent = st.title;',
      '        if(dEl) dEl.textContent = st.desc;',
      '        if(vEl){ vEl.innerHTML = renderScrollyMediaHtml(st); }',
      '      };',
      '      var syncScrolly = function(){',
      '        var mid = window.innerHeight * 0.48;',
      '        var best = 0, bestDist = 99999;',
      '        steps.forEach(function(el, i){',
      '          var r = el.getBoundingClientRect();',
      '          var dist = Math.abs((r.top + r.height / 2) - mid);',
      '          if(dist < bestDist){ bestDist = dist; best = i; }',
      '        });',
      '        applyStep(best);',
      '        var sec = document.getElementById("historia");',
      '        if(sec){',
      '          var sr = sec.getBoundingClientRect();',
      '          var sp = Math.max(0, Math.min(1, -sr.top / Math.max(1, sr.height - window.innerHeight)));',
      '          var rotY = ((sp - 0.5) * 14).toFixed(2);',
      '          var rotX = ((0.5 - sp) * 7).toFixed(2);',
      '          var scl = (0.98 + Math.sin(sp * Math.PI) * 0.04).toFixed(3);',
      '          var vis = document.getElementById("scrollyVisual");',
      '          if(vis) vis.style.transform = "perspective(900px) rotateY(" + rotY + "deg) rotateX(" + rotX + "deg) scale(" + scl + ")";',
      '        }',
      '      };',
      '      syncScrolly();',
      '      window.addEventListener("scroll", syncScrolly, { passive: true });',
      '      plusScrollListeners.push(syncScrolly);',
      '    }',
      '  }',
      '  var premCursorInitialized = false;',
      '  function initPremiumEffects(){',
      '    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;',
      '    /* Parallax suave al desplazar */',
      '    if(DATA.parallaxScroll && !reduced){',
      '      var syncParallax = function(){',
      '        var y = window.scrollY || 0;',
      '        var hBg = document.querySelector(".hero");',
      '        if(hBg){ hBg.style.setProperty("--eva-py", Math.min(48, y * 0.16).toFixed(1) + "px"); }',
      '        var pyImg = Math.min(34, y * 0.09).toFixed(1) + "px";',
      '        document.querySelectorAll(".carousel-box .c-bg-img, .fhero-card .fhero-img").forEach(function(im){ im.style.setProperty("--eva-img-py", pyImg); });',
      '      };',
      '      syncParallax();',
      '      window.addEventListener("scroll", syncParallax, { passive: true });',
      '      plusScrollListeners.push(syncParallax);',
      '    }',
      '    /* 4 Cursores Contextuales Personalizados (solo escritorio / puntero fino) */',
      '    if(premCursorInitialized || !DATA.cursorStyle || DATA.cursorStyle === "none" || reduced) return;',
      '    if(!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches)) return;',
      '    premCursorInitialized = true;',
      '    var style = DATA.cursorStyle;',
      '    var cDot = document.createElement("div");',
      '    cDot.className = "eva-cur-dot eva-cur-" + style;',
      '    var cRing = document.createElement("div");',
      '    cRing.className = "eva-cur-ring eva-cur-" + style;',
      '    document.body.appendChild(cRing);',
      '    if(style !== "reading_halo") document.body.appendChild(cDot);',
      '    var mx = -120, my = -120, rx = -120, ry = -120, magnetEl = null;',
      '    document.addEventListener("mousemove", function(ev){',
      '      mx = ev.clientX; my = ev.clientY;',
      '      cRing.style.opacity = "1";',
      '      if(cDot.parentNode) cDot.style.opacity = "1";',
      '      var hit = ev.target && ev.target.closest ? ev.target.closest("a,button,.card") : null;',
      '      if(style === "magnet_cta"){',
      '        var btnHit = ev.target && ev.target.closest ? ev.target.closest(".card-btn,.main-cta,.nav-pill,.portal-cta-btn,.pleca-cta,.gs-btn,.curtain-trigger,.dock-cta") : null;',
      '        magnetEl = btnHit || null;',
      '        cRing.classList.toggle("cur-active", !!btnHit);',
      '      } else if(style === "context_tag"){',
      '        if(hit){',
      '          var lbl = DATA.ui.curView;',
      '          if(hit.matches(".card-btn,.main-cta,.wa-float-btn,.gs-btn,.conv-bubble")) lbl = DATA.ui.curOrder;',
      '          else if(hit.matches("a[target=_blank]")) lbl = DATA.ui.curOpen;',
      '          cRing.textContent = lbl;',
      '          cRing.classList.add("cur-tag-on");',
      '        } else {',
      '          cRing.textContent = "";',
      '          cRing.classList.remove("cur-tag-on");',
      '        }',
      '      } else if(style === "dot_ring"){',
      '        cRing.classList.toggle("cur-active", !!hit);',
      '      }',
      '    }, { passive: true });',
      '    document.addEventListener("mouseleave", function(){ cRing.style.opacity = "0"; if(cDot.parentNode) cDot.style.opacity = "0"; });',
      '    function tickCur(){',
      '      var tx = mx, ty = my;',
      '      if(style === "magnet_cta" && magnetEl){',
      '        var r = magnetEl.getBoundingClientRect();',
      '        tx = r.left + r.width / 2; ty = r.top + r.height / 2;',
      '      }',
      '      rx += (tx - rx) * 0.2;',
      '      ry += (ty - ry) * 0.2;',
      '      cRing.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0) translate(-50%,-50%)";',
      '      if(cDot.parentNode) cDot.style.transform = "translate3d(" + mx.toFixed(1) + "px," + my.toFixed(1) + "px,0) translate(-50%,-50%)";',
      '      requestAnimationFrame(tickCur);',
      '    }',
      '    requestAnimationFrame(tickCur);',
      '  }',
      '  function initCookieBanner(){',
      '    var box = document.getElementById("cookieBanner");',
      '    if(!box || !DATA.showCookieBanner) return;',
      '    var ckKey = "evamaker_cookie_ok_" + DATA.siteTitle.slice(0,20);',
      '    try{ if(localStorage.getItem(ckKey)==="1") return; }catch(e){}',
      '    box.style.display = "block";',
      '    box.innerHTML = \'<p>\'+esc(DATA.cookieText)+\'</p><button type="button" id="cookieOkBtn">\'+esc(DATA.ui.cookieOk)+\'</button>\';',
      '    document.getElementById("cookieOkBtn").onclick = function(){',
      '      box.style.display = "none";',
      '      try{ localStorage.setItem(ckKey,"1"); }catch(e){}',
      '    };',
      '  }',
      '  document.addEventListener("click", function(e){',
      '    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;',
      '    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;',
      '    if(!a) return;',
      '    var href = a.getAttribute("href") || "";',
      '    if(href.charAt(0) === "#"){',
      '      if(a.getAttribute("target") === "_blank" && window.location.protocol !== "about:"){ return; }',
      '      if(href === "#contacto" || href === "#pagos"){',
      '        var tgt = document.getElementById(href.slice(1));',
      '        if(tgt){ e.preventDefault(); tgt.scrollIntoView({behavior:"smooth"}); }',
      '        return;',
      '      }',
      '      e.preventDefault();',
      '      if(window.location.hash !== href){ window.location.hash = href; }',
      '      else { renderView(true); window.scrollTo({top:0,behavior:"smooth"}); }',
      '    }',
      '  });',
      '  function navigateRender(){',
      '    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;',
      '    if(DATA.skeletonRise && !reduced){ renderView(true); return; }',
      '    if(DATA.pageTransition === "view_morph" && document.startViewTransition && !reduced){',
      '      document.startViewTransition(function(){ renderView(false); });',
      '    } else { renderView(true); }',
      '  }',
      '  window.addEventListener("hashchange", function(){ navigateRender(); window.scrollTo({top:0,behavior:"smooth"}); });',
      '  renderView(true);',
      '  renderCartUI();',
      '  initCookieBanner();',
      '  (function initAccessibilityExtras(){',
      '    var tBtn = document.getElementById("visitorThemeToggle");',
      '    if(tBtn){',
      '      tBtn.onclick = function(){',
      '        document.body.classList.toggle("visitor-alt-theme");',
      '        var alt = document.body.classList.contains("visitor-alt-theme");',
      '        tBtn.textContent = alt ? "☀️" : "🌙";',
      '      };',
      '    }',
      '    var pBar = document.getElementById("readingProgressBar");',
      '    var topBtn = document.getElementById("backToTopBtn");',
      '    if(pBar || topBtn){',
      '      var onScrollAcc = function(){',
      '        var sh = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);',
      '        var pct = Math.max(0, Math.min(100, (window.scrollY / sh) * 100));',
      '        if(pBar) pBar.style.width = pct.toFixed(1) + "%";',
      '        if(topBtn) topBtn.classList.toggle("show", window.scrollY > 320);',
      '      };',
      '      window.addEventListener("scroll", onScrollAcc, { passive: true });',
      '      onScrollAcc();',
      '      if(topBtn) topBtn.onclick = function(){ window.scrollTo({ top: 0, behavior: "smooth" }); };',
      '    }',
      '    var ssBtn = document.getElementById("sideShareBtn");',
      '    var ssPop = document.getElementById("sideSharePop");',
      '    var ssClose = document.getElementById("sideShareClose");',
      '    var ssWa = document.getElementById("sideShareWaBtn");',
      '    var ssNat = document.getElementById("sideShareNativeBtn");',
      '    if(ssBtn && ssPop){',
      '      ssBtn.onclick = function(){ ssPop.classList.toggle("open"); };',
      '      if(ssClose) ssClose.onclick = function(){ ssPop.classList.remove("open"); };',
      '      if(ssWa) ssWa.onclick = function(){',
      '        var shareTxt = DATA.siteTitle + " — " + window.location.href;',
      '        window.open("https://wa.me/?text=" + encodeURIComponent(shareTxt), "_blank", "noopener,noreferrer");',
      '      };',
      '      if(ssNat){',
      '        if(navigator.share){',
      '          ssNat.onclick = function(){ navigator.share({ title: DATA.siteTitle, url: window.location.href }).catch(function(){}); };',
      '        } else { ssNat.style.display = "none"; }',
      '      }',
      '    }',
      '    document.addEventListener("keydown", function(ev){ if(ev.key === "Escape"){ closeCurtainNav(); if(ssPop) ssPop.classList.remove("open"); } });',
      '  })();',
      '})();'
    ].join('\n');

    var socialLinks = [];
    if (payload.socials.facebook) socialLinks.push('<a href="' + escHtml(payload.socials.facebook) + '" target="_blank" rel="noopener noreferrer">Facebook</a>');
    if (payload.socials.instagram) socialLinks.push('<a href="' + escHtml(payload.socials.instagram) + '" target="_blank" rel="noopener noreferrer">Instagram</a>');
    if (payload.socials.tiktok) socialLinks.push('<a href="' + escHtml(payload.socials.tiktok) + '" target="_blank" rel="noopener noreferrer">TikTok</a>');
    if (payload.socials.youtube) socialLinks.push('<a href="' + escHtml(payload.socials.youtube) + '" target="_blank" rel="noopener noreferrer">YouTube</a>');

    var contactBits = [];
    if (payload.phone) contactBits.push('<span>📞 ' + escHtml(payload.phone) + '</span>');
    if (payload.email) contactBits.push('<span>✉️ ' + escHtml(payload.email) + '</span>');
    if (payload.location) contactBits.push('<span>📍 ' + escHtml(payload.location) + '</span>');
    if (payload.hours) contactBits.push('<span>🕒 ' + escHtml(payload.hours) + '</span>');

    var affiliateHtml = payload.affiliateNotice
      ? '<p class="affiliate-legal">Aviso de transparencia: Algunos enlaces en este sitio pueden ser enlaces de afiliado. Si realizas una compra a través de ellos, podemos recibir una pequeña comisión sin costo adicional para ti.</p>'
      : '';

    var logoHtml = payload.logoImage
      ? '<img class="site-logo" src="' + payload.logoImage + '" alt="Logo">'
      : '';

    var hasDivider = payload.shapeDivider && payload.shapeDivider !== 'none';
    var hasTopNav = payload.menus.length > 0 && !isDock;
    var headerDivFill = hasTopNav ? 'var(--card-bg)' : 'var(--page-bg)';

    function getDividerPath(kind) {
      if (kind === 'wave') return '<path d="M0,48 C240,120 480,0 720,64 C960,128 1120,24 1200,56 L1200,120 L0,120 Z"/>';
      if (kind === 'curve') return '<path d="M0,16 Q600,130 1200,16 L1200,120 L0,120 Z"/>';
      if (kind === 'diagonal') return '<path d="M0,108 L1200,8 L1200,120 L0,120 Z"/>';
      if (kind === 'peaks') return '<path d="M0,108 L200,26 L400,96 L600,16 L800,94 L1000,28 L1200,104 L1200,120 L0,120 Z"/>';
      if (kind === 'clouds') return '<path d="M0,96 Q100,18 220,76 Q340,10 480,72 Q620,6 760,72 Q900,16 1040,74 Q1130,30 1200,82 L1200,120 L0,120 Z"/>';
      return '';
    }

    var headerDividerHtml = hasDivider
      ? '<div class="eva-divider-hero" aria-hidden="true"><svg viewBox="0 0 1200 120" preserveAspectRatio="none" style="fill:' + headerDivFill + '">' + getDividerPath(payload.shapeDivider) + '</svg></div>\n'
      : '';
    var footerDividerHtml = hasDivider
      ? '<div class="eva-divider-foot" aria-hidden="true"><svg viewBox="0 0 1200 120" preserveAspectRatio="none" style="fill:var(--card-bg)">' + getDividerPath(payload.shapeDivider) + '</svg></div>\n'
      : '';

    var waFloatHtml = '';
    if (payload.showWaFloat) {
      var wfMsg = encodeURIComponent('¡Hola, ' + payload.siteTitle + '! Tengo una consulta desde tu sitio web.');
      var wfHref = payload.whatsapp ? ('https://wa.me/' + payload.whatsapp + '?text=' + wfMsg) : ('https://wa.me/?text=' + wfMsg);
      var wfLbl = payload.waFloatText ? ('<span class="wa-float-lbl">' + escHtml(payload.waFloatText) + '</span>') : '';
      waFloatHtml = '<a class="wa-float-btn" href="' + escHtml(wfHref) + '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">'
        + '<svg width="24" height="24" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72a12.76 12.76 0 0 0 6.23 1.62h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm0 23.33h-.01c-1.91 0-3.79-.51-5.43-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.57 10.57 0 0 1-1.62-5.64c0-5.84 4.75-10.59 10.6-10.59 2.83 0 5.49 1.1 7.49 3.1a10.52 10.52 0 0 1 3.1 7.49c0 5.85-4.75 10.53-10.63 10.53zm5.81-7.93c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.48 4.84.77.33 1.37.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/></svg>'
        + wfLbl + '</a>\n';
    }

    var sideShareHtml = '';
    if (payload.showSideShareTab) {
      var cbTxt = payload.sideShareBubbleText || ui.convBubbleDef;
      var cbMsg = encodeURIComponent('¡Hola, ' + payload.siteTitle + '! ' + cbTxt);
      var cbHref = payload.whatsapp ? ('https://wa.me/' + payload.whatsapp + '?text=' + cbMsg) : '#contacto';
      var cbTgt = payload.whatsapp ? ' target="_blank" rel="noopener noreferrer"' : '';
      var cbOffsetCls = payload.showWaFloat ? ' has-wa-below' : '';
      sideShareHtml = '<button type="button" id="sideShareBtn" class="side-share-tab" aria-label="' + escHtml(ui.shareTab) + '">'
        + '<span class="sst-txt">' + escHtml(ui.shareTab) + '</span>'
        + '<span class="sst-ico" aria-hidden="true">↗</span>'
        + '</button>\n'
        + '<div id="sideSharePop" class="side-share-pop" role="dialog" aria-label="' + escHtml(ui.shareTitle) + '">'
        + '<div class="ssp-head"><strong>' + escHtml(ui.shareTitle) + '</strong><button type="button" id="sideShareClose">✕</button></div>'
        + '<button type="button" id="sideShareWaBtn" class="ssp-btn ssp-wa">' + escHtml(ui.shareWa) + '</button>'
        + '<button type="button" id="sideShareCopyBtn" class="ssp-btn">' + escHtml(ui.shareCopy) + '</button>'
        + '<button type="button" id="sideShareNativeBtn" class="ssp-btn">' + escHtml(ui.shareNative) + '</button>'
        + '</div>\n'
        + '<a id="sideConvBubble" class="conv-bubble' + cbOffsetCls + '" href="' + escHtml(cbHref) + '"' + cbTgt + '>'
        + '<span class="cb-dot"></span><span>' + escHtml(cbTxt) + '</span>'
        + '</a>\n';
    }

    var isPortal = payload.headerStyle === 'portal';
    var isPlecaRibbon = payload.headerStyle === 'pleca_ribbon';
    var isPlecaSplit = payload.headerStyle === 'pleca_split';
    var isSidebar = payload.menuLayout === 'sidebar' && payload.menus.length > 0;

    var networkBarHtml = '';
    if (payload.showNetworkBar && payload.networkLinks && payload.networkLinks.length) {
      var nLinks = payload.networkLinks.map(function(nl) {
        var icoHtml = nl.image
          ? '<img class="net-ico-img" src="' + nl.image + '" alt="">'
          : '<span class="net-ico-txt">' + escHtml(nl.icon || '🌐') + '</span>';
        var tgt = (nl.url && nl.url.indexOf('http') === 0) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return '<a class="net-chip" href="' + escHtml(nl.url || '#') + '"' + tgt + ' aria-label="' + escHtml(nl.label) + '">'
          + icoHtml + '<span class="net-tip">' + escHtml(nl.label) + '</span></a>';
      }).join('');
      networkBarHtml = '<div class="net-bar" role="navigation" aria-label="Red de sitios"><div class="net-bar-inner"><div class="net-links">'
        + nLinks + '</div><span class="net-brand">' + escHtml(payload.networkBarBrand || '') + '</span></div></div>\n';
    }

    var promoBannerHtml = '';
    if (payload.showPromoBanner && (payload.promoBannerImage || payload.promoBannerTitle)) {
      var pTgt = (payload.promoBannerUrl && payload.promoBannerUrl.indexOf('http') === 0) ? ' target="_blank" rel="noopener noreferrer"' : '';
      var pTagOpen = payload.promoBannerUrl ? '<a class="promo-banner-box" href="' + escHtml(payload.promoBannerUrl) + '"' + pTgt + '>' : '<div class="promo-banner-box">';
      var pTagClose = payload.promoBannerUrl ? '</a>' : '</div>';
      var pInner = payload.promoBannerImage
        ? '<img class="promo-banner-img" src="' + payload.promoBannerImage + '" alt="' + escHtml(payload.promoBannerTitle || 'Banner') + '">'
        : '<div class="promo-banner-fallback"><span class="promo-pill">' + escHtml(payload.promoBannerLabel || 'DESTACADO') + '</span><strong>' + escHtml(payload.promoBannerTitle) + '</strong><span class="promo-arrow">↗</span></div>';
      promoBannerHtml = '<div class="promo-banner-wrap">' + pTagOpen + pInner + pTagClose + (payload.promoBannerLabel && payload.promoBannerImage ? '<span class="promo-caption">' + escHtml(payload.promoBannerLabel) + '</span>' : '') + '</div>\n';
    }

    var portalCtaHref = payload.ctaUrl || (payload.whatsapp ? ('https://wa.me/' + payload.whatsapp + '?text=' + encodeURIComponent('¡Hola, ' + payload.siteTitle + '!')) : '#contacto');
    var portalCtaTgt = (portalCtaHref.indexOf('http') === 0) ? ' target="_blank" rel="noopener noreferrer"' : '';
    var portalSocialIcons = [];
    if (payload.socials.facebook) portalSocialIcons.push('<a href="' + escHtml(payload.socials.facebook) + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>');
    if (payload.socials.instagram) portalSocialIcons.push('<a href="' + escHtml(payload.socials.instagram) + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>');
    if (payload.socials.tiktok) portalSocialIcons.push('<a href="' + escHtml(payload.socials.tiktok) + '" target="_blank" rel="noopener noreferrer" aria-label="TikTok">TT</a>');
    if (payload.socials.youtube) portalSocialIcons.push('<a href="' + escHtml(payload.socials.youtube) + '" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>');

    var editorialEyebrow = isEditorial ? '<div class="ed-eyebrow">★ Sitio Oficial</div>\n' : '';

    var headerBlockHtml = isPortal
      ? '<header class="hero portal-hero">\n'
        + '  <div class="portal-top-row">\n'
        + '    <button type="button" class="portal-sec-btn" id="portalSectionsBtn">☰ ' + escHtml(ui.sectionsBtn) + '</button>\n'
        + '    <a class="portal-brand" href="#inicio">' + (payload.logoImage ? '<img class="portal-logo" src="' + payload.logoImage + '" alt="Logo">' : '') + '<span>' + escHtml(payload.siteTitle) + '</span></a>\n'
        + '    <a class="portal-cta-btn" href="' + escHtml(portalCtaHref) + '"' + portalCtaTgt + '>' + escHtml(payload.ctaText || 'Contacto') + '</a>\n'
        + '  </div>\n'
        + '  <div class="portal-sub-row">\n'
        + '    <div class="portal-sub-left"><button type="button" class="portal-search-btn" id="portalSearchBtn" aria-label="Buscar">🔍</button><div class="portal-sub-links" id="portalSubLinks"></div></div>\n'
        + (portalSocialIcons.length ? '    <div class="portal-socials">' + portalSocialIcons.join('') + '</div>\n' : '')
        + '  </div>\n'
        + headerDividerHtml
        + '</header>\n'
      : isPlecaRibbon
        ? '<header class="hero pleca-ribbon-hero">\n'
          + '  <div class="pleca-ribbon-strip"><span>★ ' + escHtml(payload.siteTitle) + '</span><span>' + escHtml(payload.location || payload.hours || 'Sitio Oficial') + '</span></div>\n'
          + '  <div class="pleca-ribbon-body">' + logoHtml + '<h1><a href="#inicio">' + escHtml(payload.siteTitle) + '</a></h1><p>' + escHtml(payload.tagline) + '</p></div>\n'
          + headerDividerHtml
          + '</header>\n'
      : isPlecaSplit
        ? '<header class="hero pleca-split-hero">\n'
          + '  <div class="pleca-split-grid">\n'
          + '    <div class="pleca-split-left"><span class="pleca-tag">★ EDICIÓN DESTACADA</span><h1><a href="#inicio">' + escHtml(payload.siteTitle) + '</a></h1><p>' + escHtml(payload.tagline) + '</p><a class="pleca-cta" href="' + escHtml(portalCtaHref) + '"' + portalCtaTgt + '>' + escHtml(payload.ctaText || 'Contacto') + ' →</a></div>\n'
          + '    <div class="pleca-split-right"><div class="pleca-card-visual">' + (payload.logoImage ? '<img src="' + payload.logoImage + '" alt="Logo">' : '<div class="pleca-monogram">' + escHtml((payload.siteTitle || 'E').trim().charAt(0).toUpperCase()) + '</div>') + '<span>' + escHtml(payload.tagline || payload.siteTitle) + '</span></div></div>\n'
          + '  </div>\n'
          + headerDividerHtml
          + '</header>\n'
      : '<header class="hero">\n'
        + '  ' + logoHtml + '\n'
        + '  ' + editorialEyebrow
        + '  <h1><a href="#inicio">' + escHtml(payload.siteTitle) + '</a></h1>\n'
        + '  <p>' + escHtml(payload.tagline) + '</p>\n'
        + headerDividerHtml
        + '</header>\n';

    var readingBarHtml = payload.showReadingProgress ? '<div class="reading-progress-wrap" aria-hidden="true"><div id="readingProgressBar"></div></div>\n' : '';
    var backTopHtml = payload.showReadingProgress ? '<button type="button" id="backToTopBtn" class="back-top-btn" aria-label="' + escHtml(ui.backTop) + '" title="' + escHtml(ui.backTop) + '">↑</button>\n' : '';
    var themeToggleHtml = payload.showThemeToggle ? '<button type="button" id="visitorThemeToggle" class="theme-float-btn" aria-label="' + escHtml(ui.toggleTheme) + '" title="' + escHtml(ui.toggleTheme) + '">' + (c.isDark ? '☀️' : '🌙') + '</button>\n' : '';

    var bodyClasses = (isEditorial ? 'editorial-mode ' : '')
      + (isPortal ? 'portal-mode ' : '')
      + (isSidebar ? 'has-sidebar ' : '')
      + (isDock ? 'has-dock ' : '')
      + (payload.glassCards ? 'glass-mode ' : '')
      + (hasDivider ? 'has-divider ' : '')
      + (c.isDark ? 'base-dark ' : 'base-light ')
      + 'font-' + escHtml(payload.fontStyle || 'modern') + ' '
      + (payload.kineticText ? 'kinetic-mode ' : '')
      + (payload.parallaxScroll ? 'parallax-mode ' : '')
      + (payload.imageHoverZoom ? 'img-zoom-mode ' : '')
      + (payload.skeletonRise ? 'skeleton-rise-mode ' : '')
      + (payload.showSideShareTab ? 'has-side-share ' : '')
      + (payload.showWaFloat ? 'has-wa-float ' : '')
      + (isAnimatedBg ? 'has-anim-bg ' : '')
      + 'btn-fx-' + escHtml(payload.buttonStyle || 'pill');

    var langWidgetHtml = payload.showLangWidget
      ? '<div class="gtranslate_wrapper"></div>\n'
        + '<script>window.gtranslateSettings={"default_language":' + safeJsonForScript(langCode) + ',"languages":["es","en","pt","fr","de","it","sv"],"wrapper_selector":".gtranslate_wrapper","switcher_horizontal_position":"left","switcher_vertical_position":"bottom","float_switcher_open_direction":"top","detect_browser_language":true};</' + 'script>\n'
        + '<script src="https://cdn.gtranslate.net/widgets/latest/float.js" defer></' + 'script>\n'
      : '';

    var glassAlpha = c.isDark ? '0.62' : '0.72';
    var glassBorder = c.isDark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.68)';

    return '<!DOCTYPE html>\n'
      + '<html lang="' + escHtml(langCode) + '">\n'
      + '<head>\n'
      + '<meta charset="UTF-8">\n'
      + '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'
      + '<title>' + escHtml(payload.siteTitle) + '</title>\n'
      + '<style>\n'
      + ':root{--header-bg:' + c.headerBg + ';--header-text:' + c.headerText + ';--page-bg:' + c.pageBg + ';--card-bg:' + c.cardBg + ';--accent:' + c.accent + ';--text:' + c.textColor + ';--muted:' + c.mutedColor + ';--border:' + borderCol + ';--soft:' + softBg + ';}\n'
      + '*{box-sizing:border-box;margin:0;padding:0;}\n'
      + 'body{--font-body:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;--font-head:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-family:var(--font-body);background:var(--page-bg);color:var(--text);line-height:1.55;min-height:100vh;display:flex;flex-direction:column;position:relative;' + bgRuleBody + '}\n'
      + 'a{color:inherit;text-decoration:none;}\n'
      + animBgCss
      + '/* Cinta Promocional (Marquee) */\n'
      + '.marquee-bar{background:var(--accent);color:#fff;overflow:hidden;white-space:nowrap;padding:.52rem 0;font-size:.84rem;font-weight:700;letter-spacing:.02em;border-bottom:1px solid rgba(0,0,0,0.08);}\n'
      + '.marquee-track{display:inline-flex;align-items:center;gap:1.6rem;animation:evaMarquee 26s linear infinite;padding-left:1rem;}\n'
      + '.marquee-bar:hover .marquee-track{animation-play-state:paused;}\n'
      + '.mq-sep{opacity:.65;}\n'
      + '@keyframes evaMarquee{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}\n'
      + '/* Encabezado Clásico vs Editorial */\n'
      + 'header.hero{background:var(--header-bg);color:var(--header-text);padding:2.2rem 1.25rem;text-align:center;}\n'
      + '.site-logo{width:76px;height:76px;object-fit:cover;border-radius:18px;margin-bottom:.75rem;border:2px solid rgba(255,255,255,0.28);}\n'
      + '.hero h1{font-size:clamp(1.6rem,4vw,2.4rem);font-weight:800;letter-spacing:-0.02em;}\n'
      + '.hero h1 a{color:inherit;}\n'
      + '.hero p{margin-top:.45rem;opacity:.92;font-size:1.02rem;max-width:640px;margin-inline:auto;}\n'
      + 'body.editorial-mode header.hero{background:transparent;color:var(--text);padding:3.4rem 1.25rem 2.2rem;border-bottom:1px solid var(--border);}\n'
      + 'body.editorial-mode .site-logo{border-color:var(--border);box-shadow:0 8px 22px rgba(0,0,0,0.08);}\n'
      + '.ed-eyebrow{display:inline-block;font-size:.75rem;font-weight:800;text-transform:uppercase;letter-spacing:.14em;padding:.32rem .85rem;border-radius:999px;border:1px solid var(--border);background:var(--card-bg);color:var(--muted);margin-bottom:1rem;}\n'
      + 'body.editorial-mode .hero h1{font-size:clamp(2.35rem,7.2vw,5rem);font-weight:900;letter-spacing:-0.045em;line-height:.98;text-transform:uppercase;max-width:980px;margin:0 auto;}\n'
      + 'body.editorial-mode .hero p{margin-top:1.1rem;font-size:1.12rem;color:var(--muted);opacity:1;}\n'
      + 'body.editorial-mode .card{border-radius:20px;box-shadow:0 8px 28px rgba(0,0,0,0.06);}\n'
      + '/* Modo Cristal (Glassmorphism v3) */\n'
      + 'body.glass-mode .card,body.glass-mode .welcome-card,body.glass-mode .qcat-card,body.glass-mode .pay-section,body.glass-mode .detail-card,body.glass-mode #siteNav,body.glass-mode footer{background:rgba(' + cardBgRgb + ',' + glassAlpha + ')!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:' + glassBorder + '!important;box-shadow:0 10px 30px rgba(0,0,0,0.12);}\n'
      + '/* Transiciones de Página / Efecto Barrido (v3) */\n'
      + '.fx-wipe_h{animation:evaWipeH .46s cubic-bezier(.22,1,.36,1) both;}\n'
      + '.fx-wipe_v{animation:evaWipeV .48s cubic-bezier(.22,1,.36,1) both;}\n'
      + '.fx-fade_zoom{animation:evaFadeZoom .42s ease-out both;}\n'
      + '@keyframes evaWipeH{0%{opacity:0;clip-path:inset(0 100% 0 0);transform:translateX(-18px);}100%{opacity:1;clip-path:inset(0 0 0 0);transform:translateX(0);}}\n'
      + '@keyframes evaWipeV{0%{opacity:0;clip-path:inset(0 0 100% 0);transform:translateY(-14px);}100%{opacity:1;clip-path:inset(0 0 0 0);transform:translateY(0);}}\n'
      + '@keyframes evaFadeZoom{0%{opacity:0;transform:scale(.97) translateY(10px);}100%{opacity:1;transform:scale(1) translateY(0);}}\n'
      + '/* Cascada dentro de Menús y Reveal al deslizar (v3) */\n'
      + '.cascade-item{opacity:0;animation:evaCascadeIn .42s cubic-bezier(.22,1,.36,1) forwards;}\n'
      + '@keyframes evaCascadeIn{0%{opacity:0;transform:translateY(16px) scale(.97);}100%{opacity:1;transform:translateY(0) scale(1);}}\n'
      + '.reveal-target{opacity:0;transform:translateY(20px);transition:opacity .55s ease,transform .55s cubic-bezier(.22,1,.36,1);}\n'
      + '.reveal-target.revealed{opacity:1;transform:translateY(0);}\n'
      + '/* Navegación Horizontal / Vertical */\n'
      + '#siteNav{background:var(--card-bg);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:38;box-shadow:0 2px 10px rgba(0,0,0,0.04);}\n'
      + '.horiz-bar{max-width:1080px;margin:0 auto;padding:.75rem 1rem;display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;}\n'
      + '.nav-pill{padding:.45rem .95rem;border-radius:999px;font-size:.9rem;font-weight:600;border:1px solid var(--border);background:var(--soft);transition:.18s;}\n'
      + '.nav-pill:hover,.nav-pill.active{background:var(--accent);color:#fff;border-color:var(--accent);}\n'
      + '.vert-bar{max-width:1080px;margin:0 auto;padding:.65rem 1rem;display:flex;justify-content:space-between;align-items:center;}\n'
      + '.vert-toggle{background:var(--accent);color:#fff;border:none;padding:.55rem 1rem;border-radius:10px;font-weight:700;cursor:pointer;font-size:.9rem;}\n'
      + '.nav-pill-mini{font-size:.88rem;font-weight:700;color:var(--accent);}\n'
      + '.vert-panel{display:none;flex-direction:column;gap:.45rem;max-width:1080px;margin:0 auto;padding:0 1rem 1rem;}\n'
      + '.vert-panel.open{display:flex;}\n'
      + '/* Menú Píldora Flotante Abajo (Dock oscuro) */\n'
      + '.floating-dock{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);display:none;align-items:center;gap:6px;background:rgba(15,23,42,0.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.16);border-radius:16px;padding:7px 8px;box-shadow:0 14px 36px rgba(0,0,0,0.34);z-index:45;max-width:95vw;}\n'
      + '.dock-brand{width:36px;height:36px;border-radius:10px;background:#1e293b;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:.95rem;border:1px solid rgba(255,255,255,0.14);}\n'
      + '.dock-brand.active,.dock-brand:hover{background:#fff;color:#0f172a;}\n'
      + '.dock-links{display:flex;align-items:center;gap:4px;overflow-x:auto;scrollbar-width:none;padding:0 2px;}\n'
      + '.dock-links::-webkit-scrollbar{display:none;}\n'
      + '.dock-link{color:#cbd5e1;font-size:.82rem;font-weight:600;padding:7px 11px;border-radius:10px;white-space:nowrap;border:1px solid transparent;transition:.16s;}\n'
      + '.dock-link:hover,.dock-link.active{background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.2);}\n'
      + '.dock-cta{background:var(--accent);color:#fff;font-size:.8rem;font-weight:800;padding:8px 13px;border-radius:10px;white-space:nowrap;flex-shrink:0;}\n'
      + '/* Contenido Principal */\n'
      + '.container{width:100%;max-width:1100px;margin:1.5rem auto;padding:1.25rem;flex:1;' + bgRuleMain + '}\n'
      + '.search-wrap{margin-bottom:1.15rem;}\n'
      + '.search-wrap input{width:100%;padding:.8rem 1.1rem;border-radius:12px;border:1px solid var(--border);background:var(--card-bg);color:var(--text);font-size:.95rem;box-shadow:0 2px 10px rgba(0,0,0,0.03);}\n'
      + '.search-wrap input:focus{outline:none;border-color:var(--accent);}\n'
      + '/* Carrusel Clásico y Cinematográfico (v3) */\n'
      + '.carousel-box{border-radius:18px;padding:2rem 1.5rem;color:#fff;margin-bottom:1.5rem;position:relative;overflow:hidden;min-height:180px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 10px 25px rgba(0,0,0,0.16);}\n'
      + '.c-bg-img,.c-bg-grad,.c-shade{position:absolute;inset:0;z-index:0;}\n'
      + '.c-bg-img{width:100%;height:100%;object-fit:cover;object-position:center;display:block;}\n'
      + '.c-bg-grad{background:linear-gradient(135deg,var(--header-bg),var(--accent));}\n'
      + '.c-shade{background:linear-gradient(180deg,rgba(0,0,0,0.22),rgba(0,0,0,0.52));}\n'
      + '.carousel-box.cine-mode .c-bg-img,.carousel-box.cine-mode .c-bg-grad{animation:evaKenBurns 6.5s ease-out forwards;}\n'
      + '.carousel-box.cine-mode .c-content{animation:evaFadeZoom .5s ease-out both;}\n'
      + '@keyframes evaKenBurns{0%{transform:scale(1);}100%{transform:scale(1.1);}}\n'
      + '.c-content,.c-controls{position:relative;z-index:1;}\n'
      + '.c-content h3{font-size:1.45rem;font-weight:800;margin-bottom:.35rem;text-shadow:0 2px 10px rgba(0,0,0,0.3);}\n'
      + '.c-content p{opacity:.94;max-width:600px;}\n'
      + '.c-controls{display:flex;align-items:center;justify-content:space-between;margin-top:1rem;}\n'
      + '.c-controls button{background:rgba(255,255,255,0.22);border:none;color:#fff;width:34px;height:34px;border-radius:50%;font-size:1.2rem;cursor:pointer;}\n'
      + '.c-dots{display:flex;gap:.4rem;}\n'
      + '.c-dot{width:9px!important;height:9px!important;padding:0;opacity:.45;}\n'
      + '.c-dot.active{opacity:1;background:#fff!important;}\n'
      + '.welcome-card{background:var(--card-bg);border:1px solid var(--border);border-left:5px solid var(--accent);border-radius:14px;padding:1.15rem 1.35rem;margin-bottom:1.35rem;color:var(--muted);box-shadow:0 4px 14px rgba(0,0,0,0.04);}\n'
      + '.quick-cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:.75rem;margin-bottom:1.5rem;}\n'
      + '.qcat-card{background:var(--card-bg);border:1px solid var(--border);border-radius:12px;padding:.85rem 1rem;display:flex;flex-direction:column;gap:.2rem;transition:.18s;}\n'
      + '.qcat-card:hover{border-color:var(--accent);transform:translateY(-2px);}\n'
      + '.qcat-card span{font-size:.82rem;color:var(--accent);font-weight:700;}\n'
      + '.section-header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem;}\n'
      + '.section-title{font-size:1.3rem;font-weight:800;border-left:4px solid var(--accent);padding-left:.65rem;}\n'
      + '.count-pill{font-size:.82rem;font-weight:600;padding:.3rem .75rem;border-radius:999px;background:var(--card-bg);border:1px solid var(--border);color:var(--muted);}\n'
      + '.sub-bar{display:flex;gap:.45rem;flex-wrap:wrap;margin-bottom:1.25rem;}\n'
      + '.sub-pill{padding:.38rem .85rem;border-radius:999px;font-size:.84rem;font-weight:600;border:1px solid var(--border);background:var(--card-bg);}\n'
      + '.sub-pill.active,.sub-pill:hover{background:var(--accent);color:#fff;border-color:var(--accent);}\n'
      + '.grid{display:grid;gap:1.15rem;}\n'
      + '.grid-square{grid-template-columns:repeat(auto-fill,minmax(260px,1fr));}\n'
      + '.grid-vertical{grid-template-columns:repeat(auto-fill,minmax(230px,1fr));}\n'
      + '.grid-horizontal{grid-template-columns:1fr;}\n'
      + '.card{background:var(--card-bg);border:1px solid var(--border);border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.05);display:flex;flex-direction:column;transition:.18s;}\n'
      + '.card:hover{transform:translateY(-3px);border-color:var(--accent);}\n'
      + '.card-horizontal{flex-direction:row;align-items:stretch;}\n'
      + '.card-horizontal .card-img-wrap{width:170px;flex-shrink:0;}\n'
      + '.card-img-wrap{display:block;overflow:hidden;background:var(--soft);}\n'
      + '.card-square .card-img-wrap img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;}\n'
      + '.card-vertical .card-img-wrap img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;}\n'
      + '.card-horizontal .card-img-wrap img{width:100%;height:100%;object-fit:cover;display:block;}\n'
      + '.card-body{padding:1.1rem;display:flex;flex-direction:column;gap:.55rem;flex:1;}\n'
      + '.card-top{display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap;}\n'
      + '.badges{display:flex;gap:.35rem;flex-wrap:wrap;}\n'
      + '.badge-menu{font-size:.74rem;font-weight:700;padding:.2rem .55rem;border-radius:999px;background:var(--soft);border:1px solid var(--border);}\n'
      + '.badge-sub{font-size:.74rem;font-weight:700;padding:.2rem .55rem;border-radius:999px;background:var(--accent);color:#fff;}\n'
      + '.card-price{font-weight:800;color:var(--accent);font-size:1.02rem;}\n'
      + '.card-title{font-size:1.08rem;font-weight:800;line-height:1.3;}\n'
      + '.card-title a:hover{color:var(--accent);}\n'
      + '.card-desc{font-size:.9rem;color:var(--muted);flex:1;}\n'
      + '.card-actions{margin-top:.45rem;display:flex;flex-direction:column;gap:.45rem;}\n'
      + '.card-btn{display:block;width:100%;text-align:center;background:var(--accent);color:#fff;border:none;border-radius:10px;padding:.65rem .9rem;font-weight:700;font-size:.92rem;cursor:pointer;}\n'
      + '.card-btn:hover{filter:brightness(1.08);}\n'
      + '.detail-link{text-align:center;font-size:.82rem;color:var(--muted);font-weight:600;}\n'
      + '.detail-link:hover{color:var(--accent);}\n'
      + '.qty-row{display:flex;align-items:center;justify-content:space-between;background:var(--soft);border:1px solid var(--accent);border-radius:10px;padding:.28rem;}\n'
      + '.qty-btn{width:34px;height:34px;border-radius:8px;border:none;background:var(--accent);color:#fff;font-size:1.1rem;font-weight:800;cursor:pointer;}\n'
      + '.qty-val{font-size:.86rem;font-weight:700;}\n'
      + '.cta-center{text-align:center;margin:2rem 0 .5rem;}\n'
      + '.main-cta{display:inline-block;background:var(--accent);color:#fff;padding:.9rem 2rem;border-radius:999px;font-weight:800;font-size:1rem;box-shadow:0 8px 20px rgba(0,0,0,0.14);}\n'
      + '.back-btn{display:inline-block;font-size:.86rem;font-weight:700;color:var(--accent);margin-bottom:.45rem;margin-right:.8rem;}\n'
      + '.detail-card{background:var(--card-bg);border:1px solid var(--border);border-radius:18px;overflow:hidden;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));box-shadow:0 8px 24px rgba(0,0,0,0.06);}\n'
      + '.detail-img{width:100%;height:100%;max-height:420px;object-fit:cover;display:block;}\n'
      + '.detail-info{padding:1.6rem;display:flex;flex-direction:column;gap:.85rem;}\n'
      + '.detail-info h2{font-size:1.6rem;font-weight:800;}\n'
      + '.detail-price{font-size:1.4rem;font-weight:800;color:var(--accent);}\n'
      + '.detail-desc{color:var(--muted);font-size:1rem;}\n'
      + '.detail-pays{display:flex;flex-direction:column;gap:.55rem;padding-top:.75rem;border-top:1px solid var(--border);}\n'
      + '/* Pagos en Línea */\n'
      + '.pay-section{margin-top:2rem;background:var(--card-bg);border:1px solid var(--border);border-radius:16px;padding:1.35rem;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,0.04);}\n'
      + '.pay-section h3{font-size:1.12rem;font-weight:800;margin-bottom:.3rem;}\n'
      + '.pay-section > p{font-size:.88rem;color:var(--muted);margin-bottom:1rem;}\n'
      + '.pay-grid{display:flex;flex-direction:column;gap:.65rem;max-width:460px;margin:0 auto;}\n'
      + '.pay-btn{display:block;width:100%;text-align:center;padding:.76rem 1rem;border-radius:11px;font-weight:800;font-size:.92rem;transition:.16s;}\n'
      + '.pay-btn:hover{filter:brightness(1.07);transform:translateY(-1px);}\n'
      + '.pay-paypal{background:#0070ba;color:#fff;}\n'
      + '.pay-paypal-alt{background:#003087;color:#fff;}\n'
      + '.pay-alt{background:#0f172a;color:#fff;border:1px solid rgba(255,255,255,0.16);}\n'
      + '.bank-box{text-align:left;background:var(--soft);border:1px solid var(--border);border-radius:11px;padding:.75rem .9rem;font-size:.84rem;}\n'
      + '.bank-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:.35rem;}\n'
      + '.bank-copy-btn{background:var(--card-bg);color:var(--text);border:1px solid var(--border);border-radius:7px;padding:3px 8px;font-size:.75rem;font-weight:700;cursor:pointer;}\n'
      + '.empty-box{background:var(--card-bg);border:1px dashed var(--border);border-radius:14px;padding:2rem;text-align:center;color:var(--muted);}\n'
      + 'footer{background:var(--card-bg);border-top:1px solid var(--border);padding:1.8rem 1.25rem 6rem;text-align:center;margin-top:2rem;}\n'
      + 'body.has-dock footer{padding-bottom:7.5rem;}\n'
      + '.footer-contact{display:flex;flex-wrap:wrap;justify-content:center;gap:1rem;font-size:.9rem;color:var(--muted);margin-bottom:.9rem;}\n'
      + '.footer-socials{display:flex;justify-content:center;gap:.65rem;flex-wrap:wrap;margin-bottom:.9rem;}\n'
      + '.footer-socials a{padding:.38rem .85rem;border-radius:999px;background:var(--soft);border:1px solid var(--border);font-size:.85rem;font-weight:700;}\n'
      + '.footer-copy{font-size:.85rem;color:var(--muted);}\n'
      + '.affiliate-legal{max-width:720px;margin:.75rem auto 0;font-size:.78rem;color:var(--muted);opacity:.85;}\n'
      + '/* Carrito Flotante WhatsApp + Drawer */\n'
      + '.wa-cart-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%) translateY(150px);width:min(94%,540px);background:#15803d;color:#fff;border-radius:16px;padding:.75rem 1rem;display:flex;align-items:center;justify-content:space-between;gap:.75rem;box-shadow:0 12px 28px rgba(0,0,0,0.28);z-index:42;transition:.25s;}\n'
      + 'body.has-dock .wa-cart-bar{bottom:78px;}\n'
      + '.wa-cart-bar.show{transform:translateX(-50%) translateY(0);}\n'
      + '.cart-bar-info{display:flex;flex-direction:column;font-size:.88rem;}\n'
      + '.cart-bar-btn{background:#fff;color:#14532d;border:none;border-radius:10px;padding:.55rem .95rem;font-weight:800;cursor:pointer;}\n'
      + '.wa-cart-drawer{position:fixed;inset:0;background:rgba(0,0,0,0.58);display:none;align-items:flex-end;justify-content:center;z-index:65;padding:12px;}\n'
      + '.wa-cart-drawer.open{display:flex;}\n'
      + '.drawer-sheet{background:var(--card-bg);color:var(--text);width:min(100%,520px);border-radius:20px;padding:1.25rem;max-height:88vh;overflow-y:auto;box-shadow:0 16px 40px rgba(0,0,0,0.35);}\n'
      + '.drawer-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:.85rem;}\n'
      + '.drawer-head button{background:var(--soft);border:1px solid var(--border);color:var(--text);width:32px;height:32px;border-radius:8px;cursor:pointer;font-weight:700;}\n'
      + '.drawer-list{display:flex;flex-direction:column;gap:.6rem;margin-bottom:1rem;}\n'
      + '.cart-line{display:flex;justify-content:space-between;align-items:center;gap:.6rem;padding:.6rem .75rem;background:var(--soft);border-radius:10px;}\n'
      + '.cl-info{display:flex;flex-direction:column;font-size:.9rem;}\n'
      + '.cl-info span{font-size:.82rem;color:var(--accent);font-weight:700;}\n'
      + '.cl-ctrl{display:flex;align-items:center;gap:.45rem;}\n'
      + '.cl-ctrl button{width:28px;height:28px;border:none;border-radius:7px;background:var(--accent);color:#fff;font-weight:800;cursor:pointer;}\n'
      + '.drawer-fields{display:flex;flex-direction:column;gap:.55rem;margin-bottom:1rem;}\n'
      + '.drawer-fields input,.drawer-fields select{width:100%;padding:.65rem .8rem;border-radius:10px;border:1px solid var(--border);background:var(--page-bg);color:var(--text);font-size:.92rem;}\n'
      + '.drawer-total{display:flex;justify-content:space-between;align-items:center;padding:.75rem 0;border-top:1px solid var(--border);font-size:1.05rem;}\n'
      + '.drawer-pays{display:flex;flex-direction:column;gap:.55rem;margin:.5rem 0 .85rem;padding:.85rem;border-radius:12px;background:var(--soft);border:1px solid var(--border);}\n'
      + '.dp-title{font-size:.8rem;font-weight:700;color:var(--muted);}\n'
      + '.drawer-actions{display:flex;gap:.6rem;margin-top:.5rem;}\n'
      + '.btn-clear{padding:.75rem 1rem;border-radius:10px;border:1px solid var(--border);background:var(--soft);color:var(--text);font-weight:700;cursor:pointer;}\n'
      + '.btn-wa-send{flex:1;padding:.8rem 1rem;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:800;font-size:.95rem;cursor:pointer;}\n'
      + '/* Aviso Discreto de Cookies */\n'
      + '.cookie-banner{position:fixed;right:16px;bottom:16px;max-width:300px;background:#18181b;color:#f4f4f5;padding:1rem 1.1rem;border-radius:14px;box-shadow:0 14px 36px rgba(0,0,0,0.35);z-index:50;display:none;font-size:.82rem;line-height:1.45;border:1px solid rgba(255,255,255,0.12);}\n'
      + 'body.has-dock .cookie-banner{bottom:82px;}\n'
      + '.cookie-banner button{margin-top:.75rem;background:#fff;color:#09090b;border:none;border-radius:8px;padding:.48rem .95rem;font-weight:800;font-size:.76rem;cursor:pointer;}\n'
      + '/* Formas del Carrusel (v3.3) */\n'
      + '.carousel-box.c-shape-panoramic{width:100%;min-height:195px;}\n'
      + '.carousel-box.c-shape-square{max-width:440px;aspect-ratio:1/1;min-height:300px;margin-inline:auto;}\n'
      + '.carousel-box.c-shape-compact{max-width:680px;min-height:150px;margin-inline:auto;}\n'
      + '.carousel-box.c-shape-vertical{max-width:350px;aspect-ratio:4/5;min-height:360px;margin-inline:auto;}\n'
      + '/* 5 Efectos de Carrusel Estilo PowerPoint (v3.3) */\n'
      + '.c-fx-fade .c-bg-img,.c-fx-fade .c-bg-grad,.c-fx-fade .c-content{animation:evaCFade .55s ease both;}\n'
      + '@keyframes evaCFade{0%{opacity:0;}100%{opacity:1;}}\n'
      + '.c-fx-slide .c-bg-img,.c-fx-slide .c-bg-grad{animation:evaCSlideBg .5s cubic-bezier(.22,1,.36,1) both;}\n'
      + '.c-fx-slide .c-content{animation:evaCSlideTxt .55s cubic-bezier(.22,1,.36,1) both;}\n'
      + '@keyframes evaCSlideBg{0%{opacity:.2;transform:translateX(14%);}100%{opacity:1;transform:translateX(0);}}\n'
      + '@keyframes evaCSlideTxt{0%{opacity:0;transform:translateX(28px);}100%{opacity:1;transform:translateX(0);}}\n'
      + '.c-fx-zoom .c-bg-img,.c-fx-zoom .c-bg-grad{animation:evaKenBurns 6s ease-out both;}\n'
      + '.c-fx-zoom .c-content{animation:evaFadeZoom .5s ease-out both;}\n'
      + '.c-fx-wipe{animation:evaWipeH .52s cubic-bezier(.22,1,.36,1) both;}\n'
      + '.c-fx-flip{animation:evaCFlip .58s cubic-bezier(.22,1,.36,1) both;transform-origin:center;}\n'
      + '@keyframes evaCFlip{0%{opacity:0;transform:perspective(900px) rotateY(-18deg) scale(.96);}100%{opacity:1;transform:perspective(900px) rotateY(0) scale(1);}}\n'
      + '/* 12 Estilos de Botones y Menús (v3.3 - CSS Puro) */\n'
      + '/* 1. Línea Central (Estilo Sony) */\n'
      + 'body.btn-fx-sony .nav-pill,body.btn-fx-sony .sub-pill{background:transparent!important;border:none!important;border-radius:0!important;color:var(--text)!important;position:relative;padding:.5rem .75rem;}\n'
      + 'body.btn-fx-sony .nav-pill::after,body.btn-fx-sony .sub-pill::after{content:"";position:absolute;left:50%;bottom:2px;width:100%;height:2.5px;background:var(--accent);transform:translateX(-50%) scaleX(0);transform-origin:center;transition:transform .28s cubic-bezier(.22,1,.36,1);}\n'
      + 'body.btn-fx-sony .nav-pill:hover::after,body.btn-fx-sony .nav-pill.active::after,body.btn-fx-sony .sub-pill:hover::after,body.btn-fx-sony .sub-pill.active::after{transform:translateX(-50%) scaleX(1);}\n'
      + 'body.btn-fx-sony .nav-pill.active,body.btn-fx-sony .sub-pill.active{color:var(--accent)!important;font-weight:800;}\n'
      + 'body.btn-fx-sony .card-btn,body.btn-fx-sony .main-cta{border-radius:4px;position:relative;overflow:hidden;}\n'
      + 'body.btn-fx-sony .card-btn::after,body.btn-fx-sony .main-cta::after{content:"";position:absolute;left:50%;bottom:0;width:100%;height:3px;background:#fff;transform:translateX(-50%) scaleX(0);transform-origin:center;transition:transform .28s ease;}\n'
      + 'body.btn-fx-sony .card-btn:hover::after,body.btn-fx-sony .main-cta:hover::after{transform:translateX(-50%) scaleX(1);}\n'
      + '/* 3. Subrayado Deslizante */\n'
      + 'body.btn-fx-underline .nav-pill,body.btn-fx-underline .sub-pill{background:transparent!important;border:none!important;border-radius:0!important;color:var(--text)!important;position:relative;padding:.5rem .75rem;}\n'
      + 'body.btn-fx-underline .nav-pill::after,body.btn-fx-underline .sub-pill::after{content:"";position:absolute;left:0;bottom:2px;width:100%;height:2.5px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform .26s ease;}\n'
      + 'body.btn-fx-underline .nav-pill:hover::after,body.btn-fx-underline .nav-pill.active::after,body.btn-fx-underline .sub-pill:hover::after,body.btn-fx-underline .sub-pill.active::after{transform:scaleX(1);}\n'
      + 'body.btn-fx-underline .nav-pill.active,body.btn-fx-underline .sub-pill.active{color:var(--accent)!important;}\n'
      + '/* 4. Doble Línea (Marco Arriba y Abajo) */\n'
      + 'body.btn-fx-double_line .nav-pill,body.btn-fx-double_line .sub-pill{background:transparent!important;border:none!important;border-radius:0!important;color:var(--text)!important;position:relative;padding:.5rem .8rem;}\n'
      + 'body.btn-fx-double_line .nav-pill::before,body.btn-fx-double_line .nav-pill::after,body.btn-fx-double_line .sub-pill::before,body.btn-fx-double_line .sub-pill::after{content:"";position:absolute;left:0;width:100%;height:2px;background:var(--accent);transform:scaleX(0);transition:transform .26s ease;}\n'
      + 'body.btn-fx-double_line .nav-pill::before,body.btn-fx-double_line .sub-pill::before{top:2px;transform-origin:left;}\n'
      + 'body.btn-fx-double_line .nav-pill::after,body.btn-fx-double_line .sub-pill::after{bottom:2px;transform-origin:right;}\n'
      + 'body.btn-fx-double_line .nav-pill:hover::before,body.btn-fx-double_line .nav-pill:hover::after,body.btn-fx-double_line .nav-pill.active::before,body.btn-fx-double_line .nav-pill.active::after,body.btn-fx-double_line .sub-pill:hover::before,body.btn-fx-double_line .sub-pill:hover::after,body.btn-fx-double_line .sub-pill.active::before,body.btn-fx-double_line .sub-pill.active::after{transform:scaleX(1);}\n'
      + '/* 5. Rectángulo Minimalista */\n'
      + 'body.btn-fx-minimal .nav-pill,body.btn-fx-minimal .sub-pill,body.btn-fx-minimal .card-btn,body.btn-fx-minimal .main-cta{border-radius:3px!important;letter-spacing:.03em;}\n'
      + '/* 6. Barrido de Color (Cortina) */\n'
      + 'body.btn-fx-fill_sweep .nav-pill,body.btn-fx-fill_sweep .sub-pill{border-radius:8px;background:linear-gradient(to right,var(--accent) 50%,var(--soft) 50%);background-size:202% 100%;background-position:right bottom;transition:background-position .3s ease,color .25s ease;}\n'
      + 'body.btn-fx-fill_sweep .nav-pill:hover,body.btn-fx-fill_sweep .nav-pill.active,body.btn-fx-fill_sweep .sub-pill:hover,body.btn-fx-fill_sweep .sub-pill.active{background-position:left bottom;color:#fff;border-color:var(--accent);}\n'
      + '/* 7. Borde Neón (Glow) */\n'
      + 'body.btn-fx-neon .nav-pill,body.btn-fx-neon .sub-pill,body.btn-fx-neon .card-btn,body.btn-fx-neon .main-cta{border:1.5px solid var(--accent)!important;box-shadow:0 0 10px rgba(' + accentRgb + ',0.32);transition:box-shadow .22s ease,transform .18s ease;}\n'
      + 'body.btn-fx-neon .nav-pill:hover,body.btn-fx-neon .nav-pill.active,body.btn-fx-neon .card-btn:hover,body.btn-fx-neon .main-cta:hover{box-shadow:0 0 20px rgba(' + accentRgb + ',0.72),0 0 6px rgba(' + accentRgb + ',0.45);transform:translateY(-1px);}\n'
      + '/* 8. Retro 3D (Neo-Brutalista) */\n'
      + 'body.btn-fx-retro3d .nav-pill,body.btn-fx-retro3d .sub-pill,body.btn-fx-retro3d .card-btn,body.btn-fx-retro3d .main-cta{border-radius:8px!important;border:2px solid var(--text)!important;box-shadow:3px 3px 0 var(--text);transition:transform .14s ease,box-shadow .14s ease;}\n'
      + 'body.btn-fx-retro3d .nav-pill:hover,body.btn-fx-retro3d .card-btn:hover,body.btn-fx-retro3d .main-cta:hover{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--text);}\n'
      + '/* 9. Efecto Cristal (Glass) */\n'
      + 'body.btn-fx-glass .nav-pill,body.btn-fx-glass .sub-pill{background:rgba(' + cardBgRgb + ',0.48)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.45)!important;}\n'
      + 'body.btn-fx-glass .nav-pill:hover,body.btn-fx-glass .nav-pill.active,body.btn-fx-glass .sub-pill:hover,body.btn-fx-glass .sub-pill.active{background:rgba(' + accentRgb + ',0.82)!important;color:#fff!important;}\n'
      + '/* 10. Elevación Suave (Float) */\n'
      + 'body.btn-fx-float .nav-pill,body.btn-fx-float .sub-pill,body.btn-fx-float .card-btn,body.btn-fx-float .main-cta{box-shadow:0 4px 12px rgba(0,0,0,0.08);transition:transform .2s ease,box-shadow .2s ease;}\n'
      + 'body.btn-fx-float .nav-pill:hover,body.btn-fx-float .sub-pill:hover,body.btn-fx-float .card-btn:hover,body.btn-fx-float .main-cta:hover{transform:translateY(-3px);box-shadow:0 10px 22px rgba(0,0,0,0.16);}\n'
      + '/* 11. Corchetes Editorial */\n'
      + 'body.btn-fx-brackets .nav-pill,body.btn-fx-brackets .sub-pill{background:transparent!important;border:none!important;border-radius:0!important;color:var(--text)!important;padding:.45rem .6rem;}\n'
      + 'body.btn-fx-brackets .nav-pill::before,body.btn-fx-brackets .sub-pill::before{content:"[ ";opacity:0;color:var(--accent);font-weight:900;transition:opacity .22s ease;}\n'
      + 'body.btn-fx-brackets .nav-pill::after,body.btn-fx-brackets .sub-pill::after{content:" ]";opacity:0;color:var(--accent);font-weight:900;transition:opacity .22s ease;}\n'
      + 'body.btn-fx-brackets .nav-pill:hover::before,body.btn-fx-brackets .nav-pill:hover::after,body.btn-fx-brackets .nav-pill.active::before,body.btn-fx-brackets .nav-pill.active::after,body.btn-fx-brackets .sub-pill:hover::before,body.btn-fx-brackets .sub-pill:hover::after,body.btn-fx-brackets .sub-pill.active::before,body.btn-fx-brackets .sub-pill.active::after{opacity:1;}\n'
      + 'body.btn-fx-brackets .nav-pill.active,body.btn-fx-brackets .sub-pill.active{color:var(--accent)!important;font-weight:800;}\n'
      + '/* 12. Contorno Fantasma (Outline) */\n'
      + 'body.btn-fx-outline .nav-pill,body.btn-fx-outline .sub-pill{background:transparent!important;border:2px solid var(--accent)!important;color:var(--accent)!important;}\n'
      + 'body.btn-fx-outline .nav-pill:hover,body.btn-fx-outline .nav-pill.active,body.btn-fx-outline .sub-pill:hover,body.btn-fx-outline .sub-pill.active{background:var(--accent)!important;color:#fff!important;}\n'
      + '/* 8 Tipografías Profesionales Offline (v3.7) */\n'
      + 'h1,h2,h3,.section-title,.card-title{font-family:var(--font-head);}\n'
      + 'body.font-editorial{--font-head:Georgia,"Times New Roman",serif;--font-body:system-ui,-apple-system,Segoe UI,sans-serif;}\n'
      + 'body.font-friendly{--font-head:"Trebuchet MS","Segoe UI",Verdana,sans-serif;--font-body:"Trebuchet MS",system-ui,sans-serif;}\n'
      + 'body.font-boutique{--font-head:Didot,"Bodoni MT","Palatino Linotype",Garamond,Georgia,serif;--font-body:"Optima","Segoe UI",sans-serif;}\n'
      + 'body.font-boutique .hero h1,body.font-boutique .section-title{letter-spacing:.06em;font-weight:700;}\n'
      + 'body.font-tech{--font-head:"Segoe UI",Ubuntu,Roboto,sans-serif;--font-body:system-ui,sans-serif;}\n'
      + 'body.font-tech .hero h1,body.font-tech .section-title{text-transform:uppercase;letter-spacing:.09em;font-weight:900;}\n'
      + 'body.font-tech .badge-menu,body.font-tech .badge-sub,body.font-tech .count-pill{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;}\n'
      + 'body.font-impact{--font-head:Impact,"Arial Black","Trebuchet MS",sans-serif;--font-body:system-ui,sans-serif;}\n'
      + 'body.font-impact .hero h1{letter-spacing:.02em;text-transform:uppercase;}\n'
      + 'body.font-retro{--font-head:ui-monospace,"Courier New",monospace;--font-body:ui-monospace,"Courier New",monospace;}\n'
      + 'body.font-classic{--font-head:"Palatino Linotype","Book Antiqua",Palatino,Georgia,serif;--font-body:Georgia,"Times New Roman",serif;}\n'
      + 'body.font-classic .hero p{font-style:italic;}\n'
      + '/* Divisores SVG Estilo Divi (v3.7) */\n'
      + 'header.hero{position:relative;overflow:hidden;}\n'
      + 'body.has-divider header.hero{padding-bottom:3.7rem;}\n'
      + '.eva-divider-hero{position:absolute;left:0;right:0;bottom:-1px;line-height:0;pointer-events:none;z-index:2;}\n'
      + '.eva-divider-hero svg{width:100%;height:42px;display:block;}\n'
      + '.eva-divider-foot{width:100%;line-height:0;margin-top:2rem;margin-bottom:-2rem;pointer-events:none;}\n'
      + '.eva-divider-foot svg{width:100%;height:38px;display:block;}\n'
      + 'body.has-divider footer{border-top:none;}\n'
      + '/* Testimonios con Estrellas y Acordeón FAQ (v3.7) */\n'
      + '.extra-section{margin-top:2rem;}\n'
      + '.testi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;}\n'
      + '.testi-card{background:var(--card-bg);border:1px solid var(--border);border-radius:16px;padding:1.2rem;display:flex;flex-direction:column;gap:.55rem;box-shadow:0 4px 14px rgba(0,0,0,0.04);}\n'
      + 'body.glass-mode .testi-card,body.glass-mode .faq-item{background:rgba(' + cardBgRgb + ',' + glassAlpha + ')!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:' + glassBorder + '!important;}\n'
      + '.testi-stars{color:#f59e0b;font-size:1.05rem;letter-spacing:.08em;}\n'
      + '.testi-quote{font-size:.92rem;color:var(--text);font-style:italic;flex:1;}\n'
      + '.testi-meta{display:flex;flex-direction:column;font-size:.82rem;border-top:1px solid var(--border);padding-top:.5rem;}\n'
      + '.testi-meta span{color:var(--muted);font-size:.78rem;}\n'
      + '.faq-list{display:flex;flex-direction:column;gap:.65rem;}\n'
      + '.faq-item{background:var(--card-bg);border:1px solid var(--border);border-radius:13px;overflow:hidden;}\n'
      + '.faq-item summary{list-style:none;cursor:pointer;padding:.95rem 1.15rem;font-weight:800;font-size:.95rem;display:flex;justify-content:space-between;align-items:center;gap:.8rem;}\n'
      + '.faq-item summary::-webkit-details-marker{display:none;}\n'
      + '.faq-item summary::after{content:"+ ";font-size:1.2rem;color:var(--accent);font-weight:900;transition:transform .2s ease;}\n'
      + '.faq-item[open] summary::after{content:"− ";}\n'
      + '.faq-ans{padding:0 1.15rem 1rem;color:var(--muted);font-size:.9rem;line-height:1.55;border-top:1px solid var(--border);padding-top:.75rem;}\n'
      + '/* Botón Flotante WhatsApp (v3.7) */\n'
      + '.wa-float-btn{position:fixed;right:18px;bottom:18px;z-index:48;display:inline-flex;align-items:center;gap:.5rem;background:#25d366;color:#fff;padding:.72rem 1rem;border-radius:999px;font-weight:800;font-size:.88rem;box-shadow:0 10px 26px rgba(37,211,102,0.42);transition:transform .18s ease,filter .18s ease;}\n'
      + '.wa-float-btn:hover{transform:translateY(-2px) scale(1.03);filter:brightness(1.05);}\n'
      + 'body.has-dock .wa-float-btn{bottom:84px;}\n'
      + '.wa-float-lbl{white-space:nowrap;}\n'
      + '/* === 6 Efectos PLUS Agencia ($5+ USD — v3.8) === */\n'
      + '/* 1. Botones Magnéticos */\n'
      + 'body.btn-fx-magnetic .nav-pill,body.btn-fx-magnetic .sub-pill,body.btn-fx-magnetic .card-btn,body.btn-fx-magnetic .main-cta,body.btn-fx-magnetic .dock-cta,body.btn-fx-magnetic .gs-btn,body.btn-fx-magnetic .curtain-trigger,body.btn-fx-magnetic .pleca-cta,body.btn-fx-magnetic .portal-cta-btn{transition:transform .16s cubic-bezier(.22,1,.36,1),box-shadow .2s ease;will-change:transform;}\n'
      + 'body.btn-fx-magnetic .card-btn:hover,body.btn-fx-magnetic .main-cta:hover{box-shadow:0 12px 26px rgba(' + accentRgb + ',0.38);}\n'
      + '/* 2. Efecto Shimmer / Brillo de Borde 1px */\n'
      + '@property --eva-shim-ang{syntax:"<angle>";initial-value:0deg;inherits:false;}\n'
      + '@keyframes evaShimmerSpin{to{--eva-shim-ang:360deg;}}\n'
      + '@keyframes evaShimmerSweep{0%{background-position:0% 50%;}100%{background-position:200% 50%;}}\n'
      + 'body.btn-fx-shimmer .nav-pill,body.btn-fx-shimmer .sub-pill,body.btn-fx-shimmer .card-btn,body.btn-fx-shimmer .main-cta{position:relative;background:linear-gradient(#0b1120,#0b1120) padding-box,conic-gradient(from var(--eva-shim-ang),rgba(255,255,255,0.12) 0deg,rgba(255,255,255,0.12) 265deg,var(--accent) 325deg,#ffffff 348deg,rgba(255,255,255,0.12) 360deg) border-box!important;border:1.5px solid transparent!important;color:#f8fafc!important;animation:evaShimmerSpin 3.4s linear infinite;box-shadow:0 4px 16px rgba(0,0,0,0.22);}\n'
      + 'body.btn-fx-shimmer .nav-pill:hover,body.btn-fx-shimmer .nav-pill.active,body.btn-fx-shimmer .card-btn:hover,body.btn-fx-shimmer .main-cta:hover{box-shadow:0 0 22px rgba(' + accentRgb + ',0.45);transform:translateY(-1px);}\n'
      + '/* 3. Menú Cristal Esmerilado Flotante (Glassmorphism Blur) */\n'
      + '#siteNav.nav-glass-float{background:transparent!important;border:none!important;box-shadow:none!important;position:sticky;top:12px;z-index:35;padding:0 12px;pointer-events:none;}\n'
      + '.glass-float-bar{pointer-events:auto;max-width:fit-content;margin:10px auto 0;padding:.45rem .65rem;display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center;border-radius:999px;background:rgba(' + cardBgRgb + ',0.56);backdrop-filter:blur(18px) saturate(165%);-webkit-backdrop-filter:blur(18px) saturate(165%);border:1px solid rgba(255,255,255,0.36);box-shadow:0 12px 32px rgba(0,0,0,0.16);}\n'
      + '/* 4. Bento Grids (Cuadrícula Asimétrica Japonesa) */\n'
      + '.grid-bento{grid-template-columns:repeat(12,1fr);grid-auto-flow:dense;gap:1.1rem;}\n'
      + '.grid-bento .card{grid-column:span 4;border-radius:22px;position:relative;overflow:hidden;}\n'
      + '.grid-bento .card:nth-child(5n+1){grid-column:span 7;}\n'
      + '.grid-bento .card:nth-child(5n+2){grid-column:span 5;}\n'
      + '.grid-bento .card:nth-child(5n+3){grid-column:span 5;}\n'
      + '.grid-bento .card:nth-child(5n+4){grid-column:span 7;}\n'
      + '.grid-bento .card:nth-child(5n+5){grid-column:span 12;flex-direction:row;}\n'
      + '.grid-bento .card:nth-child(5n+5) .card-img-wrap{width:42%;flex-shrink:0;}\n'
      + '.grid-bento .card .card-img-wrap img{width:100%;aspect-ratio:16/10;object-fit:cover;transition:transform .45s cubic-bezier(.22,1,.36,1);}\n'
      + '.grid-bento .card:hover .card-img-wrap img{transform:scale(1.06);}\n'
      + '.grid-bento .card:hover{box-shadow:0 16px 36px rgba(' + accentRgb + ',0.18);}\n'
      + '/* 5. Scroll Horizontal vinculado al Scroll Vertical */\n'
      + '.hscroll-runway{position:relative;width:100%;margin-bottom:1.5rem;}\n'
      + '.hscroll-sticky{position:sticky;top:74px;overflow:hidden;padding:.5rem 0 1.25rem;}\n'
      + '.hscroll-meta{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:.85rem;font-size:.82rem;font-weight:700;color:var(--muted);}\n'
      + '.hscroll-bar{width:140px;height:6px;border-radius:999px;background:var(--soft);border:1px solid var(--border);overflow:hidden;flex-shrink:0;}\n'
      + '.hscroll-bar i{display:block;height:100%;width:0;background:var(--accent);border-radius:999px;transition:width .08s linear;}\n'
      + '.hscroll-viewport{overflow:hidden;width:100%;}\n'
      + '.hscroll-track{display:flex;gap:1.15rem;will-change:transform;padding-bottom:.4rem;}\n'
      + '.hscroll-track .card{flex:0 0 320px;max-width:320px;}\n'
      + '/* 6. Scrollytelling 2.5D estilo Apple */\n'
      + '.scrolly-layout{display:grid;grid-template-columns:1.05fr 1fr;gap:1.6rem;align-items:start;}\n'
      + '.scrolly-stage-col{position:sticky;top:88px;}\n'
      + '.scrolly-stage{background:var(--card-bg);border:1px solid var(--border);border-radius:22px;padding:1.25rem;box-shadow:0 16px 40px rgba(0,0,0,0.12);overflow:hidden;}\n'
      + 'body.glass-mode .scrolly-stage,body.glass-mode .scrolly-step{background:rgba(' + cardBgRgb + ',' + glassAlpha + ')!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:' + glassBorder + '!important;}\n'
      + '.scrolly-visual{border-radius:16px;overflow:hidden;margin-bottom:1rem;transition:transform .22s ease-out;min-height:220px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--header-bg),var(--accent));}\n'
      + '.scrolly-visual img{width:100%;height:260px;object-fit:cover;display:block;}\n'
      + '.scrolly-orb{width:140px;height:140px;border-radius:30px;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.38);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:1.15rem;letter-spacing:.08em;box-shadow:0 14px 32px rgba(0,0,0,0.25);}\n'
      + '.scrolly-badge{display:inline-block;font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:.22rem .68rem;border-radius:999px;background:rgba(' + accentRgb + ',0.16);color:var(--accent);border:1px solid rgba(' + accentRgb + ',0.35);margin-bottom:.45rem;}\n'
      + '.scrolly-caption h3{font-size:1.25rem;font-weight:900;margin-bottom:.3rem;}\n'
      + '.scrolly-caption p{font-size:.9rem;color:var(--muted);}\n'
      + '.scrolly-dots{display:flex;gap:6px;margin-top:.9rem;}\n'
      + '.scrolly-dots .sdot{width:8px;height:8px;border-radius:999px;background:var(--border);transition:width .25s ease,background .25s ease;}\n'
      + '.scrolly-dots .sdot.active{width:26px;background:var(--accent);}\n'
      + '.scrolly-steps-col{display:flex;flex-direction:column;gap:1.1rem;}\n'
      + '.scrolly-step{background:var(--card-bg);border:1px solid var(--border);border-left:4px solid transparent;border-radius:16px;padding:1.35rem 1.25rem;min-height:165px;opacity:.58;transform:translateY(6px);transition:opacity .32s ease,transform .32s ease,border-color .32s ease,box-shadow .32s ease;}\n'
      + '.scrolly-step.active{opacity:1;transform:translateY(0);border-left-color:var(--accent);box-shadow:0 12px 28px rgba(' + accentRgb + ',0.15);}\n'
      + '.scrolly-step h3{font-size:1.08rem;font-weight:800;margin-bottom:.35rem;}\n'
      + '.scrolly-step p{font-size:.9rem;color:var(--muted);}\n'
      + '@media(max-width:820px){.grid-bento{grid-template-columns:1fr;}.grid-bento .card,.grid-bento .card:nth-child(n){grid-column:span 1!important;flex-direction:column!important;}.grid-bento .card:nth-child(5n+5) .card-img-wrap{width:100%!important;}.hscroll-sticky{position:relative;top:0;}.hscroll-viewport{overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;}.hscroll-track .card{scroll-snap-align:start;flex:0 0 82vw;}.scrolly-layout{grid-template-columns:1fr;}.scrolly-stage-col{position:relative;top:0;}.scrolly-step{min-height:auto;opacity:1;}}\n'
      + '/* === EvaMakeR v3.9: Barra de Red, Portal Pro, 7 Menús, 5 Cajitas & Accesibilidad === */\n'
      + ':focus-visible{outline:2px solid var(--accent);outline-offset:2px;}\n'
      + 'body.base-light.visitor-alt-theme{--page-bg:#0b1120;--card-bg:#151e32;--text:#f1f5f9;--muted:#94a3b8;--border:rgba(255,255,255,0.14);--soft:rgba(255,255,255,0.07);}\n'
      + 'body.base-dark.visitor-alt-theme{--page-bg:#f8fafc;--card-bg:#ffffff;--text:#0f172a;--muted:#475569;--border:rgba(15,23,42,0.12);--soft:rgba(15,23,42,0.045);}\n'
      + '/* Barra Superior de Accesos Directos (Red de Sitios) */\n'
      + '.net-bar{background:#090d16;color:#cbd5e1;border-bottom:1px solid rgba(255,255,255,0.1);font-size:.78rem;position:relative;z-index:55;}\n'
      + '.net-bar-inner{max-width:1180px;margin:0 auto;padding:6px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;}\n'
      + '.net-links{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}\n'
      + '.net-chip{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:28px;padding:0 7px;border-radius:7px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#e2e8f0;font-weight:800;font-size:.78rem;transition:.16s;}\n'
      + '.net-chip:hover,.net-chip:focus-visible{background:var(--accent);color:#fff;border-color:var(--accent);transform:translateY(-1px);}\n'
      + '.net-ico-img{width:18px;height:18px;object-fit:contain;display:block;}\n'
      + '.net-tip{position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%) translateY(-4px);background:#0f172a;color:#fff;border:1px solid rgba(255,255,255,0.18);padding:3px 9px;border-radius:6px;font-size:.72rem;font-weight:700;white-space:nowrap;opacity:0;pointer-events:none;transition:.16s;box-shadow:0 8px 20px rgba(0,0,0,0.4);z-index:80;}\n'
      + '.net-chip:hover .net-tip,.net-chip:focus-visible .net-tip{opacity:1;transform:translateX(-50%) translateY(0);}\n'
      + '.net-brand{font-weight:900;letter-spacing:.04em;color:#94a3b8;font-size:.82rem;white-space:nowrap;}\n'
      + '/* Encabezado Portal / Revista Pro (3 Zonas) */\n'
      + 'header.portal-hero{padding:0!important;text-align:left!important;}\n'
      + 'body.has-divider header.portal-hero{padding-bottom:2.6rem!important;}\n'
      + '.portal-top-row{max-width:1180px;margin:0 auto;padding:.95rem 1.25rem;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;}\n'
      + '.portal-sec-btn{justify-self:start;background:rgba(255,255,255,0.12);color:var(--header-text);border:1px solid rgba(255,255,255,0.22);padding:.48rem .95rem;border-radius:9px;font-weight:800;font-size:.84rem;cursor:pointer;letter-spacing:.03em;}\n'
      + '.portal-sec-btn:hover{background:rgba(255,255,255,0.22);}\n'
      + '.portal-brand{justify-self:center;display:inline-flex;align-items:center;gap:10px;font-size:clamp(1.35rem,3vw,2.1rem);font-weight:900;letter-spacing:.04em;text-transform:uppercase;color:var(--header-text);}\n'
      + '.portal-logo{width:40px;height:40px;object-fit:cover;border-radius:10px;}\n'
      + '.portal-cta-btn{justify-self:end;background:var(--accent);color:#fff;padding:.48rem 1rem;border-radius:999px;font-weight:800;font-size:.82rem;white-space:nowrap;}\n'
      + '.portal-sub-row{border-top:1px solid rgba(255,255,255,0.14);background:rgba(0,0,0,0.18);}\n'
      + '.portal-sub-row > *{max-width:1180px;}\n'
      + '.portal-sub-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:.58rem 1.25rem;flex-wrap:wrap;}\n'
      + '.portal-sub-left{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 auto 0 0;}\n'
      + '.portal-search-btn{background:transparent;border:none;color:var(--header-text);font-size:1rem;cursor:pointer;padding:2px 6px;opacity:.9;}\n'
      + '.portal-sub-links{display:flex;align-items:center;gap:14px;flex-wrap:wrap;}\n'
      + '.portal-link{font-size:.84rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--header-text);opacity:.86;padding:3px 0;border-bottom:2px solid transparent;transition:.16s;}\n'
      + '.portal-link:hover,.portal-link.active{opacity:1;border-bottom-color:var(--accent);}\n'
      + '.portal-socials{display:flex;align-items:center;gap:6px;}\n'
      + '.portal-socials a{width:28px;height:28px;border-radius:7px;background:rgba(255,255,255,0.14);color:var(--header-text);display:inline-flex;align-items:center;justify-content:center;font-size:.74rem;font-weight:900;}\n'
      + '.portal-socials a:hover{background:var(--accent);color:#fff;}\n'
      + '/* Banner Promocional Horizontal */\n'
      + '.promo-banner-wrap{max-width:1060px;margin:1.1rem auto .2rem;padding:0 1.25rem;text-align:center;}\n'
      + '.promo-banner-box{display:block;border-radius:14px;overflow:hidden;border:1px solid var(--border);box-shadow:0 8px 24px rgba(0,0,0,0.08);}\n'
      + '.promo-banner-img{width:100%;max-height:135px;object-fit:cover;display:block;}\n'
      + '.promo-banner-fallback{background:linear-gradient(90deg,var(--header-bg),var(--accent));color:#fff;padding:.95rem 1.35rem;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}\n'
      + '.promo-pill{font-size:.7rem;font-weight:900;letter-spacing:.08em;background:rgba(255,255,255,0.2);padding:3px 9px;border-radius:999px;}\n'
      + '.promo-caption{display:block;margin-top:4px;font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);opacity:.75;}\n'
      + '/* Portada Hero Destacada (Estilo Revista) */\n'
      + '.fhero-card{display:block;position:relative;border-radius:20px;overflow:hidden;min-height:310px;margin-bottom:1.5rem;border:1px solid var(--border);box-shadow:0 14px 36px rgba(0,0,0,0.18);color:#fff;}\n'
      + '.fhero-img,.fhero-grad{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease;}\n'
      + '.fhero-grad{background:linear-gradient(135deg,var(--header-bg),#0f172a 55%,var(--accent));}\n'
      + '.fhero-card:hover .fhero-img{transform:scale(1.04);}\n'
      + '.fhero-overlay{position:relative;z-index:2;min-height:310px;padding:2rem 1.75rem;display:flex;flex-direction:column;justify-content:flex-end;gap:.55rem;background:linear-gradient(180deg,rgba(0,0,0,0.08) 15%,rgba(0,0,0,0.82) 100%);}\n'
      + '.fhero-badge{align-self:flex-start;background:var(--accent);color:#fff;font-size:.74rem;font-weight:900;text-transform:uppercase;letter-spacing:.08em;padding:.26rem .78rem;border-radius:6px;}\n'
      + '.fhero-overlay h2{font-size:clamp(1.45rem,3.6vw,2.35rem);font-weight:900;line-height:1.12;max-width:780px;text-shadow:0 2px 14px rgba(0,0,0,0.45);}\n'
      + '.fhero-overlay p{font-size:.96rem;opacity:.92;max-width:660px;}\n'
      + '.fhero-more{font-size:.86rem;font-weight:800;color:#fff;margin-top:.3rem;}\n'
      + '/* Menú Lateral Fijo (Sidebar), Telón Pantalla Completa y Mega-Menú */\n'
      + '.page-shell{width:100%;max-width:1180px;margin:0 auto;flex:1;display:flex;align-items:flex-start;gap:1.25rem;}\n'
      + 'body.has-sidebar .page-shell{padding:0 1rem;}\n'
      + '.sidebar-nav{display:none;width:235px;flex-shrink:0;position:sticky;top:16px;margin-top:1.5rem;background:var(--card-bg);border:1px solid var(--border);border-radius:16px;padding:.9rem;box-shadow:0 6px 20px rgba(0,0,0,0.06);}\n'
      + '.side-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem;font-size:.86rem;color:var(--accent);}\n'
      + '.side-mob-btn{display:none;background:var(--accent);color:#fff;border:none;border-radius:8px;padding:4px 10px;font-weight:800;cursor:pointer;}\n'
      + '.side-list{display:flex;flex-direction:column;gap:4px;}\n'
      + '.side-link{display:flex;justify-content:space-between;align-items:center;padding:.52rem .75rem;border-radius:10px;font-size:.88rem;font-weight:700;transition:.16s;}\n'
      + '.side-link small{font-size:.74rem;opacity:.7;}\n'
      + '.side-link:hover,.side-link.active{background:var(--accent);color:#fff;}\n'
      + '.side-sub{padding:.32rem .75rem .32rem 1.35rem;font-size:.8rem;color:var(--muted);border-radius:8px;}\n'
      + '.side-sub:hover,.side-sub.active{color:var(--accent);font-weight:700;}\n'
      + '.curtain-bar{max-width:1080px;margin:0 auto;padding:.65rem 1rem;display:flex;justify-content:space-between;align-items:center;}\n'
      + '.curtain-trigger{background:var(--accent);color:#fff;border:none;padding:.55rem 1.15rem;border-radius:999px;font-weight:800;font-size:.9rem;cursor:pointer;}\n'
      + '.curtain-overlay{position:fixed;inset:0;z-index:95;background:rgba(7,11,20,0.92);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .28s ease;padding:1.5rem;}\n'
      + '.curtain-overlay.open{opacity:1;pointer-events:auto;}\n'
      + '.curtain-inner{width:min(100%,640px);max-height:88vh;overflow-y:auto;color:#fff;}\n'
      + '.curtain-top{display:flex;justify-content:space-between;align-items:center;padding-bottom:1rem;border-bottom:1px solid rgba(255,255,255,0.16);margin-bottom:1.25rem;}\n'
      + '.curtain-brand{font-size:1.15rem;font-weight:900;letter-spacing:.05em;}\n'
      + '.curtain-close{background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.24);color:#fff;padding:.45rem .9rem;border-radius:10px;font-weight:800;cursor:pointer;}\n'
      + '.curtain-list{display:flex;flex-direction:column;gap:.85rem;}\n'
      + '.curtain-link{display:inline-block;font-size:clamp(1.35rem,3.6vw,2rem);font-weight:900;color:#f8fafc;transition:color .18s,transform .18s;}\n'
      + '.curtain-link:hover,.curtain-link.active{color:var(--accent);transform:translateX(8px);}\n'
      + '.curtain-subs{display:flex;flex-wrap:wrap;gap:8px;margin-top:5px;}\n'
      + '.curtain-subs a{font-size:.82rem;color:#cbd5e1;background:rgba(255,255,255,0.08);padding:3px 10px;border-radius:999px;}\n'
      + '.curtain-subs a:hover{background:var(--accent);color:#fff;}\n'
      + '.mega-item{position:relative;}\n'
      + '.mega-panel{position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(6px);min-width:240px;background:var(--card-bg);border:1px solid var(--border);border-radius:14px;padding:.85rem;box-shadow:0 16px 36px rgba(0,0,0,0.18);opacity:0;pointer-events:none;transition:.18s;z-index:55;}\n'
      + '.mega-panel::before{content:"";position:absolute;left:0;right:0;top:-12px;height:12px;}\n'
      + '.mega-item:hover .mega-panel,.mega-item:focus-within .mega-panel{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(0);}\n'
      + '.mega-title{font-size:.74rem;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:.45rem;}\n'
      + '.mega-grid{display:flex;flex-direction:column;gap:4px;}\n'
      + '.mega-sub-link{padding:.42rem .65rem;border-radius:8px;font-size:.85rem;font-weight:700;color:var(--text);}\n'
      + '.mega-sub-link:hover{background:var(--soft);color:var(--accent);}\n'
      + '/* 5 Estilos de Cajitas de Categorías */\n'
      + '.qcat-icon-card{align-items:center;text-align:center;padding:1.1rem .85rem;gap:.35rem;}\n'
      + '.qcat-ico{font-size:1.75rem;line-height:1;}\n'
      + '.qcat-photo-card{position:relative;overflow:hidden;min-height:112px;padding:0;border:none;}\n'
      + '.qcat-bg-img,.qcat-bg-grad{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease;}\n'
      + '.qcat-bg-grad{background:linear-gradient(135deg,var(--header-bg),var(--accent));}\n'
      + '.qcat-photo-card:hover .qcat-bg-img{transform:scale(1.07);}\n'
      + '.qcat-photo-ov{position:relative;z-index:2;height:100%;padding:1rem;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.78));color:#fff;}\n'
      + '.qcat-photo-ov span{color:#e2e8f0!important;}\n'
      + '.qcat-style-neon .qcat-card{border-left:4px solid var(--accent);box-shadow:0 0 16px rgba(' + accentRgb + ',0.16);}\n'
      + '.qcat-style-neon .qcat-card:hover{box-shadow:0 0 24px rgba(' + accentRgb + ',0.45);}\n'
      + '.qcat-tabs{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.25rem;}\n'
      + '.qtab-btn{padding:.5rem 1rem;border-radius:999px;border:1px solid var(--border);background:var(--card-bg);color:var(--text);font-weight:700;font-size:.86rem;cursor:pointer;transition:.16s;}\n'
      + '.qtab-btn:hover,.qtab-btn.active{background:var(--accent);color:#fff;border-color:var(--accent);}\n'
      + '/* Scrollytelling Video */\n'
      + '.scrolly-video{width:100%;height:260px;border:none;display:block;object-fit:cover;background:#000;}\n'
      + '/* Accesibilidad: Progreso de Lectura, Día/Noche y Subir */\n'
      + '.reading-progress-wrap{position:fixed;top:0;left:0;right:0;height:3.5px;z-index:110;background:transparent;pointer-events:none;}\n'
      + '#readingProgressBar{height:100%;width:0;background:var(--accent);transition:width .08s linear;}\n'
      + '.theme-float-btn{position:fixed;left:16px;bottom:18px;z-index:47;width:42px;height:42px;border-radius:50%;border:1px solid var(--border);background:var(--card-bg);color:var(--text);font-size:1.1rem;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,0.18);display:flex;align-items:center;justify-content:center;}\n'
      + 'body.has-dock .theme-float-btn{bottom:84px;}\n'
      + '.back-top-btn{position:fixed;right:18px;bottom:20px;z-index:47;width:42px;height:42px;border-radius:50%;border:1px solid var(--border);background:var(--card-bg);color:var(--text);font-size:1.15rem;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,0.18);opacity:0;pointer-events:none;transform:translateY(10px);transition:.2s;}\n'
      + '.back-top-btn.show{opacity:1;pointer-events:auto;transform:translateY(0);}\n'
      + 'body.has-wa-float .back-top-btn,body.has-side-share .back-top-btn{bottom:74px;}\n'
      + 'body.has-wa-float.has-side-share .back-top-btn{bottom:126px;}\n'
      + 'body.has-dock .back-top-btn{bottom:84px;}\n'
      + 'body.has-dock.has-wa-float .back-top-btn,body.has-dock.has-side-share .back-top-btn{bottom:138px;}\n'
      + 'body.has-dock.has-wa-float.has-side-share .back-top-btn{bottom:190px;}\n'
      + '@media(max-width:860px){.page-shell{flex-direction:column;}.sidebar-nav{width:100%;position:relative;top:0;margin-top:.85rem;}.side-mob-btn{display:inline-block;}.side-list{display:none;}.side-list.open{display:flex;margin-top:.5rem;}.portal-top-row{grid-template-columns:auto 1fr auto;gap:8px;padding:.75rem 1rem;}.portal-cta-btn{font-size:.74rem;padding:.4rem .7rem;}}\n'
      + '/* === EvaMakeR v3.9.3: Plecas, 4 Cursores Contextuales, Cinética, Parallax & Fix Día/Noche === */\n'
      + 'body.base-dark.visitor-alt-theme .eva-anim-veil{background:rgba(248,250,252,0.84)!important;}\n'
      + 'body.base-light.visitor-alt-theme .eva-anim-veil{background:rgba(11,17,32,0.82)!important;}\n'
      + '.fx-view_morph{animation:evaFadeZoom .36s cubic-bezier(.22,1,.36,1) both;}\n'
      + '/* Encabezados Pleca (Ribbon & Split 2.5D) */\n'
      + 'header.pleca-ribbon-hero{padding:0 0 2.1rem!important;}\n'
      + '.pleca-ribbon-strip{background:var(--accent);color:#fff;padding:.45rem 1.25rem;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.76rem;font-weight:900;letter-spacing:.1em;text-transform:uppercase;}\n'
      + '.pleca-ribbon-body{max-width:960px;margin:0 auto;padding:2rem 1.25rem .4rem;border-bottom:3px double rgba(255,255,255,0.22);}\n'
      + 'header.pleca-split-hero{text-align:left!important;padding:2.4rem 1.25rem 2.8rem!important;}\n'
      + '.pleca-split-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.25fr .85fr;gap:1.8rem;align-items:center;}\n'
      + '.pleca-tag{display:inline-block;font-size:.72rem;font-weight:900;letter-spacing:.12em;padding:.25rem .72rem;border-radius:999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.28);margin-bottom:.75rem;}\n'
      + '.pleca-split-left h1{font-size:clamp(1.9rem,4.4vw,3.1rem);line-height:1.08;margin-bottom:.65rem;}\n'
      + '.pleca-split-left p{margin:0 0 1.2rem!important;max-width:540px;}\n'
      + '.pleca-cta{display:inline-flex;align-items:center;gap:6px;background:var(--accent);color:#fff;padding:.72rem 1.35rem;border-radius:999px;font-weight:800;font-size:.92rem;box-shadow:0 10px 26px rgba(0,0,0,0.22);transition:transform .2s ease;}\n'
      + '.pleca-cta:hover{transform:translateY(-2px);}\n'
      + '.pleca-card-visual{background:rgba(255,255,255,0.1);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.24);border-radius:22px;padding:1.6rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.85rem;text-align:center;min-height:210px;transform:perspective(800px) rotateY(-6deg);transition:transform .35s ease;box-shadow:0 18px 40px rgba(0,0,0,0.26);}\n'
      + '.pleca-card-visual:hover{transform:perspective(800px) rotateY(0deg) translateY(-3px);}\n'
      + '.pleca-card-visual img{width:88px;height:88px;object-fit:cover;border-radius:18px;}\n'
      + '.pleca-monogram{width:84px;height:84px;border-radius:22px;background:var(--accent);color:#fff;font-size:2.4rem;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,0.25);}\n'
      + '.pleca-card-visual span{font-size:.86rem;opacity:.92;}\n'
      + '/* Revelado de Texto Enmascarado + Tipografía Cinética */\n'
      + 'body.kinetic-mode .hero h1,body.kinetic-mode .section-title,body.kinetic-mode .fhero-overlay h2{animation:evaMaskReveal .78s cubic-bezier(.16,1,.3,1) backwards;}\n'
      + 'body.kinetic-mode .hero h1 a{display:inline-block;transition:letter-spacing .28s ease;}\n'
      + 'body.kinetic-mode .hero h1 a:hover{letter-spacing:.04em;}\n'
      + '@keyframes evaMaskReveal{0%{opacity:0;clip-path:inset(0 0 100% 0);transform:translateY(22px);}100%{opacity:1;clip-path:inset(0 0 0 0);transform:translateY(0);}}\n'
      + '/* Parallax Suave */\n'
      + 'body.parallax-mode .hero h1,body.parallax-mode .hero p{transform:translate3d(0,calc(var(--eva-py,0px) * -0.45),0);will-change:transform;}\n'
      + 'body.parallax-mode .carousel-box .c-bg-img,body.parallax-mode .fhero-card .fhero-img{transform:translate3d(0,var(--eva-img-py,0px),0) scale(1.06);will-change:transform;}\n'
      + 'body.parallax-mode.img-zoom-mode .fhero-card:hover .fhero-img{transform:translate3d(0,var(--eva-img-py,0px),0) scale(1.11);}\n'
      + '/* 4 Cursores Contextuales Personalizados (Escritorio) */\n'
      + '.eva-cur-dot{position:fixed;top:0;left:0;width:8px;height:8px;border-radius:50%;background:var(--accent);pointer-events:none;z-index:200;opacity:0;transition:opacity .2s;}\n'
      + '.eva-cur-ring{position:fixed;top:0;left:0;width:32px;height:32px;border-radius:50%;border:1.8px solid var(--accent);pointer-events:none;z-index:199;opacity:0;transition:width .2s ease,height .2s ease,background .2s ease,opacity .2s ease,border-radius .2s ease;display:flex;align-items:center;justify-content:center;font-size:.72rem;font-weight:900;color:#fff;letter-spacing:.04em;text-transform:uppercase;}\n'
      + '.eva-cur-ring.cur-active{width:48px;height:48px;background:rgba(' + accentRgb + ',0.16);}\n'
      + '.eva-cur-ring.eva-cur-context_tag.cur-tag-on{width:auto;min-width:62px;height:30px;padding:0 12px;border-radius:999px;background:var(--accent);border-color:var(--accent);box-shadow:0 8px 22px rgba(' + accentRgb + ',0.45);}\n'
      + '.eva-cur-ring.eva-cur-reading_halo{width:200px;height:200px;border:none;background:radial-gradient(circle,rgba(' + accentRgb + ',0.24) 0%,rgba(' + accentRgb + ',0.08) 48%,transparent 72%);z-index:15;mix-blend-mode:normal;}\n'
      + 'body.base-dark:not(.visitor-alt-theme) .eva-cur-ring.eva-cur-reading_halo,body.base-light.visitor-alt-theme .eva-cur-ring.eva-cur-reading_halo{mix-blend-mode:screen;}\n'
      + '@media(max-width:820px){.pleca-split-grid{grid-template-columns:1fr;text-align:center;}.pleca-split-left p{margin-inline:auto!important;}.pleca-card-visual{transform:none;}}\n'
      + '/* === EvaMakeR v3.9.4: Artículo Completo & Zoom Lento Contenidos en Marco === */\n'
      + '.detail-img-wrap{overflow:hidden;background:var(--soft);}\n'
      + '.detail-article{margin-top:1.35rem;background:var(--card-bg);border:1px solid var(--border);border-radius:18px;padding:1.75rem 1.85rem;box-shadow:0 8px 24px rgba(0,0,0,0.06);font-size:1.03rem;line-height:1.78;color:var(--text);}\n'
      + 'body.glass-mode .detail-article{background:rgba(' + cardBgRgb + ',0.62)!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:rgba(255,255,255,0.20)!important;}\n'
      + '.detail-article p{margin-bottom:1.1rem;}\n'
      + '.detail-article p:last-child{margin-bottom:0;}\n'
      + '/* === EvaMakeR v3.9.6: Carga Esqueleto + Subida Progresiva, Buscador Guiado, Telón Cristal (+) y Pestaña Compartir + Globo === */\n'
      + '/* 1. PREMIUM: Carga Esqueleto (Shimmer) + Subida Progresiva de Letras e Imágenes (compatible 100% con Zoom Lento) */\n'
      + '.sk-stage{padding:.5rem 0 1.5rem;}\n'
      + '.sk-shimmer{background:linear-gradient(90deg,var(--soft) 20%,rgba(' + accentRgb + ',0.26) 50%,var(--soft) 80%);background-size:220% 100%;animation:evaSkShimmer 1.05s ease-in-out infinite;}\n'
      + '@keyframes evaSkShimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}\n'
      + '.sk-bar{height:46px;border-radius:12px;margin-bottom:1.15rem;}\n'
      + '.sk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.15rem;}\n'
      + '.sk-card{background:var(--card-bg);border:1px solid var(--border);border-radius:16px;padding:1rem;display:flex;flex-direction:column;gap:.75rem;}\n'
      + '.sk-img{height:165px;border-radius:12px;}\n'
      + '.sk-line{height:14px;border-radius:999px;}\n'
      + '.sk-line.w70{width:70%;}.sk-line.w90{width:92%;}.sk-line.w50{width:48%;}\n'
      + 'body.skeleton-rise-mode .hero h1{animation:evaSkRiseUp .78s cubic-bezier(.16,1,.3,1) backwards;}\n'
      + 'body.skeleton-rise-mode .hero p{animation:evaSkRiseUp .82s cubic-bezier(.16,1,.3,1) .16s backwards;}\n'
      + '@keyframes evaSkRiseUp{0%{opacity:0;transform:translateY(42px);}100%{opacity:1;transform:translateY(0);}}\n'
      + '@keyframes evaSkUnitUp{0%{opacity:0;transform:translateY(48px);}100%{opacity:1;transform:translateY(0);}}\n'
      + '@keyframes evaSkMediaUp{0%{opacity:0;transform:translateY(34px) scale(.94);}100%{opacity:1;transform:translateY(0) scale(1);}}\n'
      + '@keyframes evaSkTextUp{0%{opacity:0;transform:translateY(28px);}100%{opacity:1;transform:translateY(0);}}\n'
      + 'body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen){opacity:0;transform:translateY(48px);}\n'
      + 'body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .card-img-wrap,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .detail-img-wrap,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .fhero-img{opacity:0;transform:translateY(34px) scale(.94);}\n'
      + 'body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .card-title,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .detail-info h2,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .fhero-overlay h2,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .section-title,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .card-desc,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .card-actions,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .detail-desc,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .fhero-overlay p,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .detail-article p,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .testi-quote,body.skeleton-rise-mode .sk-rise-unit:not(.sk-risen) .testi-meta{opacity:0;transform:translateY(26px);}\n'
      + 'body.skeleton-rise-mode .sk-rise-unit.sk-risen{opacity:1;transform:none;animation:evaSkUnitUp .74s cubic-bezier(.16,1,.3,1) var(--sk-delay,0ms) backwards;}\n'
      + 'body.skeleton-rise-mode .sk-rise-unit.sk-risen .card-img-wrap,body.skeleton-rise-mode .sk-rise-unit.sk-risen .detail-img-wrap,body.skeleton-rise-mode .sk-rise-unit.sk-risen .fhero-img{animation:evaSkMediaUp .82s cubic-bezier(.16,1,.3,1) calc(var(--sk-delay,0ms) + 75ms) backwards;}\n'
      + 'body.skeleton-rise-mode .sk-rise-unit.sk-risen .card-title,body.skeleton-rise-mode .sk-rise-unit.sk-risen .detail-info h2,body.skeleton-rise-mode .sk-rise-unit.sk-risen .fhero-overlay h2,body.skeleton-rise-mode .sk-rise-unit.sk-risen .section-title{animation:evaSkTextUp .72s cubic-bezier(.16,1,.3,1) calc(var(--sk-delay,0ms) + 220ms) backwards;}\n'
      + 'body.skeleton-rise-mode .sk-rise-unit.sk-risen .card-desc,body.skeleton-rise-mode .sk-rise-unit.sk-risen .card-actions,body.skeleton-rise-mode .sk-rise-unit.sk-risen .detail-desc,body.skeleton-rise-mode .sk-rise-unit.sk-risen .fhero-overlay p,body.skeleton-rise-mode .sk-rise-unit.sk-risen .detail-article p,body.skeleton-rise-mode .sk-rise-unit.sk-risen .testi-quote,body.skeleton-rise-mode .sk-rise-unit.sk-risen .testi-meta{animation:evaSkTextUp .74s cubic-bezier(.16,1,.3,1) calc(var(--sk-delay,0ms) + 330ms) backwards;}\n'
      + '/* Zoom Lento en Imágenes (prioridad limpia sobre cualquier animación de entrada) */\n'
      + 'body.img-zoom-mode .card-img-wrap img,body.img-zoom-mode .detail-img-wrap img,body.img-zoom-mode .qcat-photo-card .qcat-bg-img,body.img-zoom-mode .fhero-card .fhero-img,body.img-zoom-mode .scrolly-visual img{transition:transform .88s cubic-bezier(.16,1,.3,1);will-change:transform;}\n'
      + 'body.img-zoom-mode .card:hover .card-img-wrap img,body.img-zoom-mode .detail-img-wrap:hover img,body.img-zoom-mode .qcat-photo-card:hover .qcat-bg-img,body.img-zoom-mode .fhero-card:hover .fhero-img,body.img-zoom-mode .scrolly-visual:hover img{transform:scale(1.09);}\n'
      + '/* 2. PLUS: Buscador Guiado en Cascada */\n'
      + '.guided-search-box{background:var(--card-bg);border:1px solid var(--border);border-radius:16px;padding:1.1rem 1.2rem;margin-bottom:1.15rem;box-shadow:0 6px 20px rgba(0,0,0,0.06);}\n'
      + 'body.glass-mode .guided-search-box{background:rgba(' + cardBgRgb + ',' + glassAlpha + ')!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:' + glassBorder + '!important;}\n'
      + '.gs-title{font-size:.92rem;font-weight:800;margin-bottom:.75rem;color:var(--text);}\n'
      + '.gs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:.6rem;align-items:center;}\n'
      + '.gs-select{width:100%;padding:.68rem .85rem;border-radius:10px;border:1px solid var(--border);background:var(--page-bg);color:var(--text);font-size:.88rem;font-weight:600;cursor:pointer;}\n'
      + '.gs-select:disabled{opacity:.5;cursor:not-allowed;}\n'
      + '.gs-btn{padding:.7rem 1.1rem;border-radius:10px;border:none;background:var(--accent);color:#fff;font-weight:800;font-size:.88rem;cursor:pointer;transition:transform .16s ease,filter .16s ease;}\n'
      + '.gs-btn:hover{filter:brightness(1.08);transform:translateY(-1px);}\n'
      + '/* 3. PLUS: Menú Telón Cristal Translúcido Claro + Acordeones (+) */\n'
      + '.curtain-bar-glass .curtain-trigger{background:rgba(' + accentRgb + ',0.16);color:var(--accent);border:1.5px solid var(--accent);backdrop-filter:blur(10px);}\n'
      + '.curtain-overlay.curtain-glass{background:rgba(255,255,255,0.88);backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);}\n'
      + '.curtain-overlay.curtain-glass .curtain-inner{color:#0f172a;}\n'
      + '.curtain-overlay.curtain-glass .curtain-top{border-bottom-color:rgba(15,23,42,0.14);}\n'
      + '.curtain-overlay.curtain-glass .curtain-close{background:rgba(15,23,42,0.08);border-color:rgba(15,23,42,0.18);color:#0f172a;}\n'
      + '.curtain-overlay.curtain-glass .curtain-link{color:#0f172a;font-size:clamp(1.15rem,2.8vw,1.55rem);}\n'
      + '.curtain-overlay.curtain-glass .curtain-link:hover,.curtain-overlay.curtain-glass .curtain-link.active{color:var(--accent);}\n'
      + '.curtain-row{display:flex;align-items:center;justify-content:space-between;gap:12px;}\n'
      + '.cg-item{border-bottom:1px solid rgba(15,23,42,0.1);padding-bottom:.65rem;}\n'
      + '.cg-acc-btn{width:34px;height:34px;border-radius:10px;border:1px solid rgba(15,23,42,0.18);background:rgba(15,23,42,0.05);color:#0f172a;font-size:1.2rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;transition:.16s;}\n'
      + '.cg-acc-btn:hover{background:var(--accent);color:#fff;border-color:var(--accent);}\n'
      + '.cg-subs{display:none;flex-direction:column;gap:6px;padding:.55rem 0 .2rem .85rem;}\n'
      + '.cg-subs.open{display:flex;animation:evaFadeZoom .24s ease both;}\n'
      + '.cg-subs a{font-size:.94rem;font-weight:700;color:#334155;padding:4px 8px;border-radius:8px;}\n'
      + '.cg-subs a:hover{background:rgba(' + accentRgb + ',0.12);color:var(--accent);}\n'
      + '/* 4. PRO: Pestaña Lateral Flotante (COMPARTIR) + Globo Conversacional */\n'
      + '.side-share-tab{position:fixed;left:0;top:52%;transform:translateY(-50%);z-index:52;background:var(--accent);color:#fff;border:none;border-radius:0 12px 12px 0;padding:12px 7px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;box-shadow:4px 6px 20px rgba(0,0,0,0.26);font-weight:900;font-size:.7rem;letter-spacing:.12em;transition:padding-left .18s ease,filter .18s ease;}\n'
      + '.side-share-tab:hover{padding-left:11px;filter:brightness(1.08);}\n'
      + '.sst-txt{writing-mode:vertical-rl;transform:rotate(180deg);}\n'
      + '.sst-ico{font-size:.88rem;line-height:1;}\n'
      + '.side-share-pop{position:fixed;left:44px;top:52%;transform:translateY(-50%) scale(.95);z-index:60;width:210px;background:var(--card-bg);color:var(--text);border:1px solid var(--border);border-radius:14px;padding:.8rem;box-shadow:0 14px 36px rgba(0,0,0,0.34);display:none;flex-direction:column;gap:.45rem;}\n'
      + '.side-share-pop.open{display:flex;animation:evaFadeZoom .22s ease both;}\n'
      + '.ssp-head{display:flex;justify-content:space-between;align-items:center;font-size:.8rem;margin-bottom:2px;}\n'
      + '.ssp-head button{background:var(--soft);border:1px solid var(--border);color:var(--text);width:24px;height:24px;border-radius:6px;cursor:pointer;font-weight:800;}\n'
      + '.ssp-btn{width:100%;padding:.52rem .7rem;border-radius:9px;border:1px solid var(--border);background:var(--soft);color:var(--text);font-weight:700;font-size:.8rem;cursor:pointer;text-align:left;transition:.15s;}\n'
      + '.ssp-btn:hover{border-color:var(--accent);color:var(--accent);}\n'
      + '.ssp-btn.ssp-wa{background:#16a34a;color:#fff;border-color:#16a34a;}\n'
      + '.conv-bubble{position:fixed;right:18px;bottom:20px;z-index:49;display:inline-flex;align-items:center;gap:8px;background:var(--card-bg);color:var(--text);border:1px solid var(--border);border-radius:999px 999px 4px 999px;padding:.58rem 1rem;font-size:.83rem;font-weight:800;box-shadow:0 10px 26px rgba(0,0,0,0.22);animation:evaSkRiseUp .6s cubic-bezier(.16,1,.3,1) .35s backwards;transition:transform .18s ease,border-color .18s ease;}\n'
      + '.conv-bubble:hover{transform:translateY(-2px);border-color:var(--accent);}\n'
      + '.conv-bubble.has-wa-below{bottom:72px;}\n'
      + 'body.has-dock .conv-bubble{bottom:84px;}\n'
      + 'body.has-dock .conv-bubble.has-wa-below{bottom:136px;}\n'
      + '.cb-dot{width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 4px rgba(34,197,94,0.22);flex-shrink:0;}\n'
      + '@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;}}\n'
      + '@media(max-width:640px){.card-horizontal{flex-direction:column;}.card-horizontal .card-img-wrap{width:100%;}.cookie-banner{left:12px;right:12px;max-width:none;}}\n'
      + '</style>\n'
      + '</head>\n'
      + '<body class="' + bodyClasses.trim() + '">\n'
      + readingBarHtml
      + animBgHtml
      + networkBarHtml
      + marqueeHtml
      + headerBlockHtml
      + '<nav id="siteNav" aria-label="Menú principal"></nav>\n'
      + promoBannerHtml
      + '<div class="page-shell">\n'
      + '  <aside id="sidebarNav" class="sidebar-nav" aria-label="Menú lateral"></aside>\n'
      + '  <main class="container">\n'
      + '    <div id="carouselHost"></div>\n'
      + '    <div id="mainView"></div>\n'
      + '  </main>\n'
      + '</div>\n'
      + footerDividerHtml
      + '<footer id="contacto">\n'
      + '  <div class="footer-contact">' + contactBits.join('') + '</div>\n'
      + (socialLinks.length ? '  <div class="footer-socials">' + socialLinks.join('') + '</div>\n' : '')
      + '  <p class="footer-copy">' + escHtml(payload.copyright) + '</p>\n'
      + '  ' + affiliateHtml + '\n'
      + '</footer>\n'
      + '<nav id="floatingDock" class="floating-dock" aria-label="Menú flotante"></nav>\n'
      + '<div id="waCartBar" class="wa-cart-bar"></div>\n'
      + '<div id="waCartDrawer" class="wa-cart-drawer"></div>\n'
      + '<div id="cookieBanner" class="cookie-banner"></div>\n'
      + '<div id="curtainOverlay" class="curtain-overlay" role="dialog" aria-modal="true"></div>\n'
      + themeToggleHtml
      + backTopHtml
      + waFloatHtml
      + sideShareHtml
      + '<script>\n' + clientScript + '\n</script>\n'
      + langWidgetHtml
      + (window.EvaMakeRFX ? window.EvaMakeRFX.getExportSnippet() : '')
      + '</body>\n'
      + '</html>';
  }

  return { buildStandaloneHTML: buildStandaloneHTML };
})();
