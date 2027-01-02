// Sistema de Desbloqueo 100% Independiente por Nivel: Gratis ($0) · PRO ($1.50) · PLUS ($3.00) · PREMIUM ($5.00) + Donativo Libre — EvaMakeR v3.9.6
window.EvaPremium = (function() {
  // Nueva clave v2 para iniciar con todos los candados nuevos visibles y probarlos paso a paso
  var STORAGE_KEY = 'evamaker_premium_v3';
  var MERCHANT_ID = 'TVFKEZWR99QUL';

  // Hashes oficiales (sin exponer texto plano)
  var PRO_HASHES = ["ee6e2983a6775189", "b561d150d42e3802", "5af12f4eea48b35e", "ab230fc1edd126ff", "d3a498a783bf6173", "1bfeb4e2edaf142e", "d26e3ca741a01fef", "590503c3746dc8c5", "7607cc9d71004c4d", "c15ac9f0a5825f08", "054c2dcec6953aca", "06aee42cccc18f26", "0820e1fa7d84ec54", "d34f4b754373ea6b", "78f4029a85529ef2", "bf5073f7737201b7", "63e9124170cd88af", "63adaba87b619c60", "8dc0681dc95b5eff", "c77e128d08a16795", "99e67880d7199adc", "3dac7fcf20fb4ee5", "4f18d944a4c578b4", "a0d700398cb808f5", "5a387a4ae65ccca8", "cb38505b293fcbf3", "a81ed620985a651a", "58cf6d6dceaa413f", "5bca56169b588aa0", "2d1dac04517716c2", "1590c3923aa42952", "b73cc38cb00f59dc", "ba3236a6185048ec", "ff8f21f1e852a693", "2ff78d88ec5716e6", "6fd34dbce0519848", "1c317627afa3e30b", "f766e4205229be22", "8f2705885f191b3c", "4aca22b995a0b463", "8c22bd2cff561250", "5606c42530e89c6f", "323f9af463c23b66", "97c7357436681630", "e8c3784b5220ca93", "8cea3534b8818520", "e2aacd5020c622b2", "e746fef69b34275a", "7e326c4857c84880", "df533198aead6714", "e2755ab1779b9e81", "94c302f506f49781", "af4df480c2df5c52"];
  var PLUS_HASHES = ["ebd3351541993f1b", "b81af4704be0afa4", "7f597aa240b8ff82", "76f5512edf4dcb8a", "290ffe7dc5da3f5b", "963f4fcc004373fa", "eb9c1c52889d2706", "3f101af9b1e2433b", "27fd1c0bfd4e82ab", "2b4d07bb77be3fb1", "313b0cc1e93757fd", "272c0d6d1789a78d", "46adb8908c4ad7c0", "10a43a29aaf9a7bb", "5e9aad3112e1188d", "4b660f10a9bfd316", "79c6adf8e4ce1ab2", "b5436fefe08cee01", "f4a62397ba6cbb0d", "d7d65302e2c0982a", "3f14bd099cd9d27b", "53f360281626637e", "a9d48c47805dcac3", "36f3125d2239bb33", "646a8156619df064", "84e01bedd424ad7f", "da46b6a682563eaa", "3a9a53de1e6966be", "34b51c22046fcae4", "8ce13aecc6ae0c90", "01977262d5d6b312", "6e9aa52c980b434a", "97f9a60380eec001", "f253786eb48ce4a6", "1443505c9d4411a4", "d9ec864f7974b73f", "c6bbc2d6cac6f73a", "4fb9e73025b1cac2", "932056ab5114b247", "ba35407e36a25ad8", "114227094ea496fb", "2947e8d6f8026eea", "fa68cca946526e91", "ad1afe2c46392e10", "e323f648a01cfbac", "72365ebcbbddf9ae", "7a77a051623f52b3", "51bcd601d6d4ad7b", "68c2b0a279e2b8b6", "1eebe62dda62818f", "9552fcd7c643a709", "5959363245081bd6", "302e915c8387f498"];
  var PREMIUM_HASHES = ["7c9e6505d9df55e1", "deb210bb1e971b3f", "c54eb7faf6c9c142", "40ef7181f6058fdb", "51e59f7e27293588", "6c7072b03d47a074", "8b9553b7eaf8eb71", "101074c1f47ffca1", "a8385f62fad7c854", "766b1df21255c75c", "e79e7580a2f65b68", "ae437cb197d4fae7", "abebf558dd138a8a", "22f610b80a278e60", "41ad602e1a660ed0", "e3318de73ce537d5", "b1f0d1ef4ad342b3", "1a49c040acbbe022", "080989e876603cb6", "d6dee9a7f8175b4f", "77ffeaf823153b2a", "6c8423f4ffe06118", "5f8d7a8756a03949", "ddf3b2cbfe2c4d3d", "bfdd4100dc6b9496", "41354c9975a37c69", "f7266b29552b9b11", "89107083ed0e4ec3", "a34625725dccd4ae", "3e209f5a27ab1f0e", "d230064d686d3971", "3f07f6f18c71e887", "adce92e37ca482cd", "2ac8dab333db6e9d", "1c1b613c316c3016", "d32371ca7268e0b0", "b1c9d374b091b944", "d936662129bd2f71", "d89c720c71e57200", "7fffc01abbd60d24", "090feefdf88267d5", "81af534028258bca", "f7465ad37a0bb071", "d8fc6f913c1ba259", "d1cecb5c1631dc5a", "a3e70d62413cbfde", "f1b73bbd8123b2c7", "8fa0fce5167e114d", "4650e7f56d2100bf", "6cbc697ee464b5ac", "55dd545c81ab8086", "def35f3a68fe3468", "66d2152d8fff01cb"];

  var FREE_BUTTON_STYLES = { pill: true, minimal: true, outline: true };
  var PLUS_BUTTON_STYLES = { magnetic: true, shimmer: true };
  var FREE_BG_IDS = {
    none: true,
    fix_malla_ejecutiva: true,
    fix_pizarra_elegante: true,
    fix_papel_artesanal: true,
    fix_terracota_arena: true,
    fix_brisa_menta: true,
    fix_seda_lavanda: true,
    fix_cuaderno_creativo: true,
    fix_cielo_nubes: true,
    fix_cyber_neon: true,
    fix_pop_retro: true,
    fix_plano_blueprint: true,
    fix_concreto_pulido: true,
    fix_horizonte_urbano: true,
    fix_marmol_laton: true
  };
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
    if (window.EvaMakeRFX) window.EvaMakeRFX.setPremium(!!next.premium);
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
    if (!id || id === 'none' || FREE_BG_IDS[id]) return 'free';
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
