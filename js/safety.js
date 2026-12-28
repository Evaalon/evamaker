// Módulo de Registro 18+ (Local) y Filtro Anti-XXX / Violencia — EvaMakeR v3.9
window.EvaSafety = (function() {
  var PROFILE_KEY = 'evamaker_user_profile_v1';

  var COUNTRIES = [
    'El Salvador', 'México', 'Guatemala', 'Honduras', 'Nicaragua', 'Costa Rica', 'Panamá',
    'Estados Unidos', 'Colombia', 'España', 'Argentina', 'Chile', 'Perú', 'Ecuador',
    'República Dominicana', 'Venezuela', 'Bolivia', 'Paraguay', 'Uruguay', 'Puerto Rico',
    'Canadá', 'Brasil', 'Francia', 'Italia', 'Alemania', 'Reino Unido', 'Portugal', 'Otro país'
  ];

  var ADULT_TERMS = [
    'xxx', 'porno', 'pornografia', 'porn', 'xvideos', 'xnxx', 'pornhub', 'xhamster',
    'redtube', 'youporn', 'brazzers', 'chaturbate', 'stripchat', 'onlyfans',
    'escort', 'escorts', 'prostitucion', 'prostituta', 'puticlub', 'burdel',
    'sexshop', 'sexo explicito', 'contenido adulto', 'fotos desnudas', 'desnudos',
    'nudes', 'hentai', 'camgirl', 'webcamer', 'stripper', 'milf', 'bdsm',
    'zoofilia', 'pedofilia', 'incesto', 'casa de citas', 'damas de compania',
    'servicios sexuales', 'erotico explicito'
  ];

  var VIOLENCE_TERMS = [
    'gore', 'decapitacion', 'tortura', 'sicario', 'asesinato por encargo',
    'venta de armas', 'armas ilegales', 'narcotrafico', 'venta de drogas',
    'cocaina', 'heroina', 'metanfetamina', 'terrorismo', 'explosivos caseros',
    'autolesion', 'suicidio'
  ];

  var ADULT_DOMAINS = [
    'pornhub.', 'xvideos.', 'xnxx.', 'xhamster.', 'redtube.', 'youporn.',
    'chaturbate.', 'stripchat.', 'onlyfans.', 'brazzers.', 'camsoda.', 'bongacams.'
  ];

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function findTermInText(rawText, list) {
    var norm = normalizeText(rawText);
    if (!norm) return null;
    for (var i = 0; i < list.length; i++) {
      var term = list[i];
      var re = new RegExp('(^|[^a-z0-9])' + escapeRegex(term) + '($|[^a-z0-9])', 'i');
      if (re.test(norm)) return term;
    }
    return null;
  }

  function findDomainInUrl(rawUrl) {
    var u = normalizeText(rawUrl);
    if (!u) return null;
    for (var i = 0; i < ADULT_DOMAINS.length; i++) {
      if (u.indexOf(ADULT_DOMAINS[i]) !== -1) return ADULT_DOMAINS[i];
    }
    return null;
  }

  function scanProject(state) {
    if (!state) return { allowed: true };
    var checks = [
      { label: 'Nombre del sitio', text: state.siteTitle },
      { label: 'Eslogan', text: state.tagline },
      { label: 'Mensaje de bienvenida', text: state.welcomeText },
      { label: 'Cinta promocional', text: state.marqueeText },
      { label: 'Globo conversacional', text: state.sideShareBubbleText },
      { label: 'Botón principal', text: state.ctaText },
      { label: 'Aviso de cookies', text: state.cookieText },
      { label: 'Pie de página (Copyright)', text: state.copyright }
    ];

    (state.menus || []).forEach(function(m, idx) {
      checks.push({ label: 'Menú #' + (idx + 1), text: m.name });
      (m.submenus || []).forEach(function(s) {
        checks.push({ label: 'Submenú en "' + (m.name || idx + 1) + '"', text: s });
      });
    });

    (state.carouselSlides || []).forEach(function(sl, idx) {
      checks.push({ label: 'Carrusel Diapositiva #' + (idx + 1), text: (sl.title || '') + ' ' + (sl.subtitle || '') });
    });

    (state.items || []).forEach(function(it, idx) {
      checks.push({
        label: 'Entrada #' + (idx + 1) + ' (' + (it.title || 'Sin título') + ')',
        text: (it.title || '') + ' ' + (it.desc || '') + ' ' + (it.fullContent || '') + ' ' + (it.btnText || '')
      });
    });

    (state.testimonials || []).forEach(function(tm, idx) {
      checks.push({
        label: 'Testimonio #' + (idx + 1),
        text: (tm.author || '') + ' ' + (tm.role || '') + ' ' + (tm.text || '')
      });
    });

    (state.faqs || []).forEach(function(fq, idx) {
      checks.push({
        label: 'FAQ #' + (idx + 1),
        text: (fq.q || '') + ' ' + (fq.a || '')
      });
    });

    if (state.waFloatText) {
      checks.push({ label: 'Botón flotante WhatsApp', text: state.waFloatText });
    }

    (state.scrollySteps || []).forEach(function(sc, idx) {
      checks.push({
        label: 'Scrollytelling Capítulo #' + (idx + 1),
        text: (sc.badge || '') + ' ' + (sc.title || '') + ' ' + (sc.desc || '') + ' ' + (sc.videoUrl || '')
      });
    });

    if (state.networkBarBrand) {
      checks.push({ label: 'Barra de Red (Marca)', text: state.networkBarBrand });
    }
    (state.networkLinks || []).forEach(function(nl, idx) {
      checks.push({
        label: 'Acceso Directo #' + (idx + 1),
        text: (nl.label || '') + ' ' + (nl.url || '')
      });
    });
    if (state.showPromoBanner) {
      checks.push({
        label: 'Banner Promocional',
        text: (state.promoBannerLabel || '') + ' ' + (state.promoBannerTitle || '') + ' ' + (state.promoBannerUrl || '')
      });
    }
    if (state.showFeaturedHero) {
      checks.push({
        label: 'Portada Destacada',
        text: (state.featuredHeroBadge || '') + ' ' + (state.featuredHeroTitle || '') + ' ' + (state.featuredHeroSubtitle || '') + ' ' + (state.featuredHeroUrl || '')
      });
    }

    for (var i = 0; i < checks.length; i++) {
      var hitAdult = findTermInText(checks[i].text, ADULT_TERMS);
      if (hitAdult) {
        return {
          allowed: false,
          category: 'Contenido sexual explícito / XXX',
          location: checks[i].label,
          term: hitAdult,
          message: 'Exportación bloqueada: se detectó contenido explícito o XXX ("' + hitAdult + '") en ' + checks[i].label + '. En EvaMakeR está prohibido crear páginas con contenido sexual explícito.'
        };
      }
      var hitViol = findTermInText(checks[i].text, VIOLENCE_TERMS);
      if (hitViol) {
        return {
          allowed: false,
          category: 'Violencia extrema o contenido ilegal',
          location: checks[i].label,
          term: hitViol,
          message: 'Exportación bloqueada: se detectó contenido de violencia extrema o ilegal ("' + hitViol + '") en ' + checks[i].label + '. Retira ese texto para continuar.'
        };
      }
    }

    // URL checks
    var urlChecks = [
      { label: 'Enlace del botón principal', url: state.ctaUrl },
      { label: 'Facebook URL', url: state.socials && state.socials.facebook },
      { label: 'Instagram URL', url: state.socials && state.socials.instagram },
      { label: 'TikTok URL', url: state.socials && state.socials.tiktok },
      { label: 'YouTube URL', url: state.socials && state.socials.youtube }
    ];
    (state.items || []).forEach(function(it, idx) {
      if (it.url) urlChecks.push({ label: 'Enlace en Entrada #' + (idx + 1), url: it.url });
    });

    for (var j = 0; j < urlChecks.length; j++) {
      var badDom = findDomainInUrl(urlChecks[j].url);
      if (badDom) {
        return {
          allowed: false,
          category: 'Enlace a sitio para adultos / XXX',
          location: urlChecks[j].label,
          term: badDom,
          message: 'Exportación bloqueada: se detectó un enlace restringido ("' + badDom + '") en ' + urlChecks[j].label + '. EvaMakeR no permite enlazar sitios XXX.'
        };
      }
    }

    return { allowed: true };
  }

  function getProfile() {
    try {
      var raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (p && p.firstName && p.lastName && p.email && p.country && Number(p.age) >= 18 && p.acceptedTerms) {
        return p;
      }
    } catch (e) {}
    return null;
  }

  function validateAndSaveProfile(data) {
    var firstName = String(data.firstName || '').trim();
    var lastName = String(data.lastName || '').trim();
    var email = String(data.email || '').trim();
    var country = String(data.country || '').trim();
    var age = parseInt(data.age, 10);
    var accepted = !!data.acceptedTerms;

    var tr = function(k, fb) { return (window.EvaI18n ? window.EvaI18n.t(k) : fb); };
    if (firstName.length < 2) return { ok: false, error: tr('err_first', 'Escribe tu nombre (mínimo 2 letras).') };
    if (lastName.length < 2) return { ok: false, error: tr('err_last', 'Escribe tu apellido (mínimo 2 letras).') };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: tr('err_email', 'Ingresa un correo electrónico válido.') };
    if (!country) return { ok: false, error: tr('err_country', 'Selecciona tu país de residencia.') };
    if (isNaN(age) || age < 1 || age > 120) return { ok: false, error: tr('err_age', 'Ingresa una edad válida.') };
    if (age < 18) {
      return {
        ok: false,
        isUnderage: true,
        error: tr('err_underage', 'Acceso restringido: EvaMakeR es únicamente para personas mayores de 18 años.')
      };
    }
    if (!accepted) {
      return {
        ok: false,
        error: tr('err_terms', 'Debes aceptar los Términos de Uso y la política contra contenido XXX y violencia para continuar.')
      };
    }

    var profile = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      country: country,
      age: age,
      acceptedTerms: true,
      acceptedAt: new Date().toISOString()
    };
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch (e) {}
    return { ok: true, profile: profile };
  }

  function clearProfile() {
    try { localStorage.removeItem(PROFILE_KEY); } catch (e) {}
  }

  return {
    COUNTRIES: COUNTRIES,
    getProfile: getProfile,
    validateAndSaveProfile: validateAndSaveProfile,
    clearProfile: clearProfile,
    scanProject: scanProject
  };
})();
