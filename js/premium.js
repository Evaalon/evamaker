// Sistema de Desbloqueo 100% Independiente por Nivel: Gratis ($0) · PRO ($1.50) · PLUS ($3.00) · PREMIUM ($5.00) + Donativo Libre — EvaMakeR v3.9.5
window.EvaPremium = (function() {
  // Nueva clave v2 para iniciar con todos los candados nuevos visibles y probarlos paso a paso
  var STORAGE_KEY = 'evamaker_premium_v3';
  var MERCHANT_ID = 'TVFKEZWR99QUL';

  // Hashes oficiales (sin exponer texto plano)
  var PRO_HASHES = ["ee6e2983a6775189", "b561d150d42e3802", "5af12f4eea48b35e"];
  var PLUS_HASHES = ["ebd3351541993f1b", "b81af4704be0afa4", "7f597aa240b8ff82"];
  var PREMIUM_HASHES = ["7c9e6505d9df55e1", "deb210bb1e971b3f", "c54eb7faf6c9c142"];

  var FREE_BUTTON_STYLES = { pill: true, minimal: true, outline: true };
  var PLUS_BUTTON_STYLES = { magnetic: true, shimmer: true };
  var PREMIUM_BG_IDS = {
    prem_neon_mesh: true,
    prem_editorial_grain: true,
    prem_topo_waves: true,
    prem_low_aurora: true,
    prem_tech_grid: true
  };
  var PRO_TRANSITIONS = { wipe_h: true, wipe_v: true };
  var PREMIUM_TRANSITIONS = { view_morph: true };
  var PRO_CAROUSEL_FX = { zoom: true, wipe: true, flip: true };
  var FREE_DIVIDERS = { none: true, wave: true, curve: true };
  var FREE_FONTS = { modern: true, editorial: true, friendly: true };

  function hashKey(raw) {
    var clean = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    var s1 = 'EVAMAKER#PROD#2026#A::' + clean;
    var h1 = 5381;
    for (var i = 0; i < s1.length; i++) {
      h1 = (((h1 << 5) + h1) + s1.charCodeAt(i)) >>> 0;
    }
    var s2 = clean + '::DAVIDBOM#APPS#V393#B#';
    var h2 = 2166136261;
    for (var j = 0; j < s2.length; j++) {
      h2 ^= s2.charCodeAt(j);
      h2 = Math.imul(h2, 16777619) >>> 0;
    }
    var hex1 = h1.toString(16); while (hex1.length < 8) hex1 = '0' + hex1;
    var hex2 = h2.toString(16); while (hex2.length < 8) hex2 = '0' + hex2;
    return hex1 + hex2;
  }

  function readState() {
    var empty = { pro: false, plus: false, premium: false, sigs: [] };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return empty;
      var obj = JSON.parse(raw);
      if (!obj || typeof obj !== 'object') return empty;
      var sigs = Array.isArray(obj.sigs) ? obj.sigs : [];
      var hasPro = false, hasPlus = false, hasPrem = false;
      sigs.forEach(function(sg) {
        if (PREMIUM_HASHES.indexOf(sg) !== -1) { hasPrem = true; }
        else if (PLUS_HASHES.indexOf(sg) !== -1) { hasPlus = true; }
        else if (PRO_HASHES.indexOf(sg) !== -1) { hasPro = true; }
      });
      return { pro: hasPro, plus: hasPlus, premium: hasPrem, sigs: sigs };
    } catch (e) {
      return empty;
    }
  }

  function getUnlockedModules() {
    var st = readState();
    return { pro: st.pro, plus: st.plus, premium: st.premium };
  }

  function getTier() {
    var st = readState();
    if (st.premium) return 'premium';
    if (st.plus) return 'plus';
    if (st.pro) return 'pro';
    return 'free';
  }

  // Desbloqueo 100% independiente: cada llave libera únicamente su propio nivel
  function isProUnlocked() { return readState().pro; }
  function isUnlocked() { return isProUnlocked(); }
  function isPlusUnlocked() { return readState().plus; }
  function isPremiumUnlocked() { return readState().premium; }
  function isAllUnlocked() {
    var st = readState();
    return !!(st.pro && st.plus && st.premium);
  }

  // Activación 100% independiente por módulo (conserva niveles ya activados sin mezclarlos)
  function activateWithKey(rawKey) {
    var clean = String(rawKey || '').trim();
    if (!clean) return { ok: false, reason: 'empty' };
    var sig = hashKey(clean);
    var activatedTier = null;
    if (PREMIUM_HASHES.indexOf(sig) !== -1) activatedTier = 'premium';
    else if (PLUS_HASHES.indexOf(sig) !== -1) activatedTier = 'plus';
    else if (PRO_HASHES.indexOf(sig) !== -1) activatedTier = 'pro';
    if (!activatedTier) return { ok: false, reason: 'invalid' };

    var prev = readState();
    var sigs = prev.sigs.slice();
    if (sigs.indexOf(sig) === -1) sigs.push(sig);
    var next = {
      pro: prev.pro || activatedTier === 'pro',
      plus: prev.plus || activatedTier === 'plus',
      premium: prev.premium || activatedTier === 'premium',
      sigs: sigs,
      unlockedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
    return { ok: true, tier: activatedTier, modules: { pro: next.pro, plus: next.plus, premium: next.premium } };
  }

  function lockAgain() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  function getDonateUrl(amountUsd, tierTag) {
    var label = 'Donativo Libre EvaMakeR - Davidbom Apps';
    if (tierTag === 'pro') label = 'Donativo EvaMakeR PRO ($1.50 USD) - Davidbom Apps';
    else if (tierTag === 'plus') label = 'Donativo EvaMakeR PLUS ($3.00 USD) - Davidbom Apps';
    else if (tierTag === 'premium') label = 'Donativo EvaMakeR PREMIUM ($5.00 USD) - Davidbom Apps';
    var base = 'https://www.paypal.com/donate/?business=' + MERCHANT_ID
      + '&no_recurring=0'
      + '&item_name=' + encodeURIComponent(label)
      + '&currency_code=USD';
    if (amountUsd && Number(amountUsd) > 0) {
      base += '&amount=' + Number(amountUsd).toFixed(2);
    }
    return base;
  }

  // --- Reglas por función ---
  function getHeaderStyleTier(id) {
    if (id === 'pleca_split') return 'premium';
    if (id === 'pleca_ribbon') return 'pro';
    return 'free';
  }
  function isHeaderStyleLocked(id) {
    var req = getHeaderStyleTier(id);
    if (req === 'premium') return !isPremiumUnlocked();
    if (req === 'pro') return !isProUnlocked();
    return false;
  }

  function getButtonTier(id) {
    if (PLUS_BUTTON_STYLES[id]) return 'plus';
    if (FREE_BUTTON_STYLES[id || 'pill']) return 'free';
    return 'pro';
  }
  function isButtonLocked(id) {
    var req = getButtonTier(id);
    if (req === 'free') return false;
    if (req === 'plus') return !isPlusUnlocked();
    return !isProUnlocked();
  }

  function getBackgroundTier(id) {
    if (!id || id === 'none') return 'free';
    if (PREMIUM_BG_IDS[id]) return 'premium';
    return 'pro';
  }
  function isBackgroundLocked(id) {
    var req = getBackgroundTier(id);
    if (req === 'free') return false;
    if (req === 'premium') return !isPremiumUnlocked();
    return !isProUnlocked();
  }

  function getTransitionTier(id) {
    if (PREMIUM_TRANSITIONS[id]) return 'premium';
    if (PRO_TRANSITIONS[id]) return 'pro';
    return 'free';
  }
  function isTransitionLocked(id) {
    var req = getTransitionTier(id);
    if (req === 'premium') return !isPremiumUnlocked();
    if (req === 'pro') return !isProUnlocked();
    return false;
  }

  function isCarouselFxLocked(id) {
    if (isProUnlocked()) return false;
    return !!PRO_CAROUSEL_FX[id];
  }

  function isGlassLocked() { return !isProUnlocked(); }
  function isCinematicLocked() { return !isProUnlocked(); }

  function isDividerLocked(id) {
    if (isProUnlocked()) return false;
    return !FREE_DIVIDERS[id || 'none'];
  }

  function isFontLocked(id) {
    if (isProUnlocked()) return false;
    return !FREE_FONTS[id || 'modern'];
  }

  function getMenuLayoutTier(id) {
    if (id === 'glass_float' || id === 'curtain_glass') return 'plus';
    if (id === 'curtain' || id === 'megamenu') return 'pro';
    return 'free';
  }
  function isMenuLayoutLocked(id) {
    var req = getMenuLayoutTier(id);
    if (req === 'plus') return !isPlusUnlocked();
    if (req === 'pro') return !isProUnlocked();
    return false;
  }

  function getCatBoxTier(id) {
    if (id === 'photo' || id === 'neon') return 'pro';
    return 'free';
  }
  function isCatBoxLocked(id) {
    if (getCatBoxTier(id) === 'pro') return !isProUnlocked();
    return false;
  }

  function isNetworkBarLocked() { return !isProUnlocked(); }
  function isFeaturedHeroLocked() { return !isPlusUnlocked(); }

  function isCardStyleLocked(id) {
    if (id !== 'bento') return false;
    return !isPlusUnlocked();
  }

  function isHScrollLocked() { return !isPlusUnlocked(); }
  function isScrollyLocked() { return !isPlusUnlocked(); }

  // Nivel PREMIUM ($5.00 USD) — Cursores contextuales, Cinética y Parallax
  function isCursorLocked(id) {
    if (!id || id === 'none') return false;
    return !isPremiumUnlocked();
  }
  function isKineticTextLocked() { return !isPremiumUnlocked(); }
  function isParallaxLocked() { return !isPremiumUnlocked(); }
  function isSkeletonRiseLocked() { return !isPremiumUnlocked(); }
  function isGuidedSearchLocked() { return !isPlusUnlocked(); }
  function isSideShareLocked() { return !isProUnlocked(); }
  function getTemplateTier(id) {
    if (id === 'creacion_libre') return 'premium';
    return 'free';
  }
  function isTemplateLocked(id) {
    return getTemplateTier(id) === 'premium' && !isPremiumUnlocked();
  }

  // Sanitiza el estado al previsualizar o exportar según módulos desbloqueados
  function sanitizeState(st) {
    if (!st) return st;
    var mods = getUnlockedModules();
    if (mods.pro && mods.plus && mods.premium) return st;
    var copy = JSON.parse(JSON.stringify(st));
    if (isHeaderStyleLocked(copy.headerStyle)) copy.headerStyle = 'classic';
    if (isButtonLocked(copy.buttonStyle)) copy.buttonStyle = 'pill';
    if (isBackgroundLocked(copy.bgPreset)) copy.bgPreset = 'none';
    if (isTransitionLocked(copy.pageTransition)) copy.pageTransition = 'fade_zoom';
    if (isMenuLayoutLocked(copy.menuLayout)) copy.menuLayout = 'horizontal';
    if (isCardStyleLocked(copy.cardStyle)) copy.cardStyle = 'square';
    if (isCatBoxLocked(copy.categoryBoxStyle)) copy.categoryBoxStyle = 'classic';
    if (isDividerLocked(copy.shapeDivider)) copy.shapeDivider = 'none';
    if (isFontLocked(copy.fontStyle)) copy.fontStyle = 'modern';
    if (isCarouselFxLocked(copy.carouselEffect)) copy.carouselEffect = 'fade';
    if (!mods.pro) {
      if (copy.glassCards) copy.glassCards = false;
      if (copy.cinematicCarousel) copy.cinematicCarousel = false;
      if (copy.showNetworkBar) copy.showNetworkBar = false;
      if (copy.showSideShareTab) copy.showSideShareTab = false;
    }
    if (!mods.plus) {
      if (copy.horizontalScrollCatalog) copy.horizontalScrollCatalog = false;
      if (copy.showScrollytelling) copy.showScrollytelling = false;
      if (copy.showFeaturedHero) copy.showFeaturedHero = false;
      if (copy.showGuidedSearch) copy.showGuidedSearch = false;
    }
    if (!mods.premium) {
      if (isCursorLocked(copy.cursorStyle)) copy.cursorStyle = 'none';
      if (copy.kineticText) copy.kineticText = false;
      if (copy.parallaxScroll) copy.parallaxScroll = false;
      if (copy.skeletonRise) copy.skeletonRise = false;
    }
    return copy;
  }

  return {
    MERCHANT_ID: MERCHANT_ID,
    getUnlockedModules: getUnlockedModules,
    getTier: getTier,
    isProUnlocked: isProUnlocked,
    isUnlocked: isUnlocked,
    isPlusUnlocked: isPlusUnlocked,
    isPremiumUnlocked: isPremiumUnlocked,
    isAllUnlocked: isAllUnlocked,
    activateWithKey: activateWithKey,
    lockAgain: lockAgain,
    getDonateUrl: getDonateUrl,
    getHeaderStyleTier: getHeaderStyleTier,
    isHeaderStyleLocked: isHeaderStyleLocked,
    getButtonTier: getButtonTier,
    isButtonLocked: isButtonLocked,
    getBackgroundTier: getBackgroundTier,
    isBackgroundLocked: isBackgroundLocked,
    getTransitionTier: getTransitionTier,
    isTransitionLocked: isTransitionLocked,
    isCarouselFxLocked: isCarouselFxLocked,
    isGlassLocked: isGlassLocked,
    isCinematicLocked: isCinematicLocked,
    isDividerLocked: isDividerLocked,
    isFontLocked: isFontLocked,
    getMenuLayoutTier: getMenuLayoutTier,
    isMenuLayoutLocked: isMenuLayoutLocked,
    getCatBoxTier: getCatBoxTier,
    isCatBoxLocked: isCatBoxLocked,
    isNetworkBarLocked: isNetworkBarLocked,
    isFeaturedHeroLocked: isFeaturedHeroLocked,
    isCardStyleLocked: isCardStyleLocked,
    isHScrollLocked: isHScrollLocked,
    isScrollyLocked: isScrollyLocked,
    isCursorLocked: isCursorLocked,
    isKineticTextLocked: isKineticTextLocked,
    isParallaxLocked: isParallaxLocked,
    isSkeletonRiseLocked: isSkeletonRiseLocked,
    isGuidedSearchLocked: isGuidedSearchLocked,
    isSideShareLocked: isSideShareLocked,
    getTemplateTier: getTemplateTier,
    isTemplateLocked: isTemplateLocked,
    sanitizeState: sanitizeState
  };
})();
