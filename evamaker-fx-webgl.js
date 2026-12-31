/*!
 * EvaMakeR FX WebGL Pack v1.0 (Premium)
 * Efectos: Onda Expansiva (Rayos Sublimes), Fractura Realista, Portal Dimensional
 * 100% Offline | Sin librerias externas | Peso 0 KB cuando esta desactivado
 */
(function (global) {
  'use strict';

  var state = {
    effect: 'none',      // 'none' | 'shockwave' | 'fracture' | 'portal'
    color: 'cyan',       // 'cyan' | 'platinum' | 'gold' | 'violet'
    trigger: 'click',    // 'click' | 'scroll'
    duration: 4.0,       // 2.5 a 6.0 segundos
    sound: true,
    isPremium: false
  };

  // =========================================================================
  // MOTOR AUTOCONTENIDO (se usa en Vista Previa y se inyecta al exportar HTML)
  // =========================================================================
  function initEvaMakeRFXRuntime(cfg) {
    if (!cfg || !cfg.effect || cfg.effect === 'none') return;
    if (document.getElementById('evamaker-fx-stage')) return;

    var PALETTES = {
      cyan:     { c1: [0.22, 0.86, 1.00], c2: [0.85, 0.97, 1.00], hex: '#38dcff', glow: 'rgba(56,220,255,0.9)' },
      platinum: { c1: [0.78, 0.84, 0.92], c2: [1.00, 1.00, 1.00], hex: '#e2e8f0', glow: 'rgba(226,232,240,0.95)' },
      gold:     { c1: [1.00, 0.72, 0.18], c2: [1.00, 0.96, 0.76], hex: '#ffb82e', glow: 'rgba(255,184,46,0.95)' },
      violet:   { c1: [0.72, 0.32, 1.00], c2: [0.96, 0.82, 1.00], hex: '#b852ff', glow: 'rgba(184,82,255,0.95)' }
    };
    var pal = PALETTES[cfg.color] || PALETTES.cyan;
    var modeMap = { shockwave: 0, fracture: 1, portal: 2 };
    var mode = modeMap[cfg.effect] !== undefined ? modeMap[cfg.effect] : 0;
    var durMs = Math.max(2000, Math.min(6500, (Number(cfg.duration) || 4.0) * 1000));
    var triggerMode = cfg.trigger === 'scroll' ? 'scroll' : 'click';

    var stage = document.createElement('div');
    stage.id = 'evamaker-fx-stage';
    stage.style.cssText =
      'position:fixed;inset:0;z-index:2147483640;overflow:hidden;touch-action:none;' +
      'user-select:none;-webkit-user-select:none;transition:opacity .45s ease;';

    var glCanvas = document.createElement('canvas');
    var fxCanvas = document.createElement('canvas');
    glCanvas.style.cssText = fxCanvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';

    var ui = document.createElement('div');
    ui.style.cssText =
      'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;' +
      'justify-content:center;gap:14px;pointer-events:auto;cursor:pointer;transition:opacity .35s ease;' +
      'font-family:system-ui,-apple-system,sans-serif;color:#fff;text-align:center;padding:24px;';

    var badge = document.createElement('div');
    badge.style.cssText =
      'padding:14px 26px;border-radius:999px;background:rgba(8,12,24,0.68);' +
      'border:1px solid ' + pal.hex + ';box-shadow:0 0 28px ' + pal.glow + ';' +
      'backdrop-filter:blur(8px);font-weight:700;font-size:15px;letter-spacing:.4px;';
    badge.textContent = triggerMode === 'scroll'
      ? '↓ Desliza o toca para abrir la escena'
      : '✦ Toca cualquier punto para activar';

    var skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.textContent = 'Saltar ×';
    skipBtn.style.cssText =
      'position:fixed;top:16px;right:16px;z-index:2147483645;padding:7px 14px;border-radius:999px;' +
      'border:1px solid rgba(255,255,255,0.28);background:rgba(10,14,24,0.65);color:#fff;' +
      'font:600 12px system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(6px);';

    ui.appendChild(badge);
    stage.appendChild(glCanvas);
    stage.appendChild(fxCanvas);
    stage.appendChild(ui);
    stage.appendChild(skipBtn);
    document.body.appendChild(stage);

    var ctx2d = fxCanvas.getContext('2d');
    var gl = glCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: true });
    var prog = null, uRes, uTime, uProg, uMode, uOrig, uC1, uC2;

    if (gl) {
      var vsSrc =
        'attribute vec2 a_pos;varying vec2 v_uv;' +
        'void main(){v_uv=a_pos*0.5+0.5;gl_Position=vec4(a_pos,0.0,1.0);}';

      var fsSrc =
        'precision mediump float;' +
        'uniform vec2 u_res,u_origin;' +
        'uniform float u_time,u_prog,u_mode;' +
        'uniform vec3 u_c1,u_c2;' +
        'varying vec2 v_uv;' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}' +
        'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);' +
        'return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}' +
        'float crackX(float y){return 0.5+(y-0.5)*0.18+sin(y*21.0)*0.026+sin(y*53.0)*0.013+sin(y*107.0)*0.005;}' +
        'void main(){' +
        '  vec2 asp=vec2(u_res.x/max(u_res.y,1.0),1.0);' +
        '  float n=noise(v_uv*9.0+vec2(u_time*0.18,-u_time*0.12));' +
        '  vec3 baseVeil=mix(vec3(0.03,0.05,0.09),u_c1*0.24,n*0.55);' +
        '  float fadeEnd=1.0-smoothstep(0.86,1.0,u_prog);' +
        '  vec3 col=baseVeil;float alpha=0.92;' +

        '  if(u_mode<0.5){' +
        '    float d=length((v_uv-u_origin)*asp);' +
        '    float maxR=length(asp)*1.18;' +
        '    float r0=pow(u_prog,0.78)*maxR;' +
        '    float cover=smoothstep(r0-0.06,r0+0.03,d);' +
        '    vec3 glow=vec3(0.0);float gA=0.0;' +
        '    for(int i=0;i<5;i++){' +
        '      float fi=float(i);float del=fi*0.10;' +
        '      float lp=clamp((u_prog-del)/(1.0-del),0.0,1.0);' +
        '      float ri=pow(lp,0.80)*maxR;' +
        '      float w=0.022+fi*0.006;' +
        '      float bR=exp(-pow((d-ri-0.010)/w,2.0));' +
        '      float bG=exp(-pow((d-ri)/w,2.0));' +
        '      float bB=exp(-pow((d-ri+0.010)/w,2.0));' +
        '      float att=(1.0-fi*0.15)*sin(lp*3.14159);' +
        '      vec3 ringCol=vec3(bR,bG,bB)*mix(u_c1,u_c2,0.55);' +
        '      glow+=ringCol*att*1.35;' +
        '      gA+=bG*att*0.85;' +
        '    }' +
        '    float flash=exp(-d*7.5)*exp(-u_prog*7.0)*1.4;' +
        '    col=baseVeil*cover+glow+u_c2*flash;' +
        '    alpha=clamp(cover*0.93+gA+flash*0.7,0.0,1.0)*fadeEnd;' +
        '  } else if(u_mode<1.5){' +
        '    float cx=crackX(v_uv.y);' +
        '    float charge=clamp(u_prog/0.26,0.0,1.0);' +
        '    float sp=clamp((u_prog-0.26)/0.74,0.0,1.0);' +
        '    float split=pow(sp,1.45)*0.72;' +
        '    float inLeft=step(v_uv.x,cx-split);' +
        '    float inRight=step(cx+split,v_uv.x);' +
        '    float veilMask=clamp(inLeft+inRight,0.0,1.0);' +
        '    float dL=abs(v_uv.x-(cx-split));' +
        '    float dR=abs(v_uv.x-(cx+split));' +
        '    float dEdge=min(dL,dR);' +
        '    float bevel=exp(-dEdge*52.0)*(0.55+charge*0.95);' +
        '    float micro=exp(-abs(sin((v_uv.x-cx)*38.0+v_uv.y*22.0))*18.0)*exp(-dEdge*9.0)*veilMask*0.45;' +
        '    col=baseVeil*veilMask+mix(u_c1,u_c2,bevel)*(bevel*1.5+micro);' +
        '    alpha=clamp(veilMask*0.94+bevel*0.85,0.0,1.0)*fadeEnd;' +
        '  } else {' +
        '    vec2 p=(v_uv-u_origin)*asp;' +
        '    float d=length(p);float ang=atan(p.y,p.x);' +
        '    float maxR=length(asp)*1.16;' +
        '    float r=pow(u_prog,0.84)*maxR;' +
        '    float cover=smoothstep(r-0.04,r+0.045,d);' +
        '    float swirl=noise(vec2(ang*3.0+u_time*3.4,d*11.0-u_time*4.2));' +
        '    float rim=exp(-pow((d-r)/(0.036+swirl*0.022),2.0))*sin(clamp(u_prog,0.0,1.0)*3.14159+0.25);' +
        '    float halo=exp(-pow((d-r-0.04)/0.07,2.0))*swirl*0.7;' +
        '    col=baseVeil*cover+mix(u_c1,u_c2,rim)*(rim*1.75+halo);' +
        '    alpha=clamp(cover*0.93+rim*0.92+halo*0.4,0.0,1.0)*fadeEnd;' +
        '  }' +
        '  gl_FragColor=vec4(col,alpha);' +
        '}';

      function compile(type, src) {
        var s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      }
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      uRes  = gl.getUniformLocation(prog, 'u_res');
      uTime = gl.getUniformLocation(prog, 'u_time');
      uProg = gl.getUniformLocation(prog, 'u_prog');
      uMode = gl.getUniformLocation(prog, 'u_mode');
      uOrig = gl.getUniformLocation(prog, 'u_origin');
      uC1   = gl.getUniformLocation(prog, 'u_c1');
      uC2   = gl.getUniformLocation(prog, 'u_c2');
    }

    var W = 1, H = 1, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      glCanvas.width = fxCanvas.width = Math.floor(W * dpr);
      glCanvas.height = fxCanvas.height = Math.floor(H * dpr);
      if (gl) gl.viewport(0, 0, glCanvas.width, glCanvas.height);
    }
    resize();
    window.addEventListener('resize', resize);

    var particles = [];
    var origin = { x: 0.5, y: 0.5 };
    var started = false, startTs = 0, progVal = 0, done = false, rafId = 0;

    function playSound() {
      if (cfg.sound === false) return;
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        var ac = new AC();
        var now = ac.currentTime;
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        osc.type = mode === 1 ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(mode === 2 ? 95 : 140, now);
        osc.frequency.exponentialRampToValueAtTime(mode === 2 ? 320 : 32, now + Math.min(1.6, durMs / 2500));
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.18, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 1.85);
      } catch (e) {}
    }

    function spawnParticles(ox, oy) {
      particles = [];
      var count = mode === 1 ? 42 : 70;
      for (var i = 0; i < count; i++) {
        var a = Math.random() * Math.PI * 2;
        var sp = 1.5 + Math.random() * 5.2;
        particles.push({
          x: mode === 1 ? W * (0.48 + (Math.random() - 0.5) * 0.08) : ox * W,
          y: mode === 1 ? Math.random() * H : oy * H,
          vx: mode === 1 ? (Math.random() - 0.5) * 6 : Math.cos(a) * sp,
          vy: mode === 1 ? (Math.random() - 0.7) * 4 : Math.sin(a) * sp,
          sz: 2 + Math.random() * (mode === 1 ? 7 : 3.5),
          life: 1,
          rot: Math.random() * 6.28,
          vrot: (Math.random() - 0.5) * 0.18
        });
      }
    }

    function drawSublimeRays(p, ox, oy) {
      ctx2d.save();
      ctx2d.scale(dpr, dpr);
      ctx2d.globalCompositeOperation = 'lighter';
      var maxR = Math.hypot(W, H) * 0.85;
      var cx = ox * W, cy = oy * H;

      if (mode === 0) {
        // Rayos sublimes acompañando las ondas expansivas
        for (var rIdx = 0; rIdx < 3; rIdx++) {
          var lp = Math.max(0, Math.min(1, (p - rIdx * 0.12) / (1 - rIdx * 0.12)));
          if (lp <= 0.02 || lp >= 0.98) continue;
          var rad = Math.pow(lp, 0.78) * maxR;
          var alpha = Math.sin(lp * Math.PI) * (0.72 - rIdx * 0.18);
          ctx2d.strokeStyle = pal.hex;
          ctx2d.shadowColor = pal.glow;
          ctx2d.shadowBlur = 12;
          ctx2d.globalAlpha = alpha;
          for (var k = 0; k < 10; k++) {
            var baseA = (k / 10) * Math.PI * 2 + p * 0.9 + rIdx * 0.7;
            ctx2d.lineWidth = 1.2 + (rIdx === 0 ? 0.6 : 0);
            ctx2d.beginPath();
            var segs = 5;
            for (var s = 0; s <= segs; s++) {
              var frac = s / segs;
              var ang = baseA + (frac - 0.5) * 0.24;
              var jit = (Math.sin(p * 30 + k * 5 + s * 9) * 10);
              var px = cx + Math.cos(ang) * (rad + jit);
              var py = cy + Math.sin(ang) * (rad + jit);
              if (s === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
          }
        }
      } else if (mode === 1 && p < 0.55) {
        // Relampago en la grieta de fractura
        ctx2d.strokeStyle = '#ffffff';
        ctx2d.shadowColor = pal.glow;
        ctx2d.shadowBlur = 18;
        ctx2d.lineWidth = 2.2;
        ctx2d.globalAlpha = 1 - p / 0.55;
        ctx2d.beginPath();
        for (var y = 0; y <= H; y += 24) {
          var ny = 1 - y / H;
          var x = (0.5 + (ny - 0.5) * 0.18 + Math.sin(ny * 21) * 0.026 + Math.sin(ny * 53) * 0.013) * W;
          x += (Math.random() - 0.5) * 6;
          if (y === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      } else if (mode === 2 && p > 0.02 && p < 0.96) {
        // Chispas tangenciales del Portal Dimensional
        var pr = Math.pow(p, 0.84) * maxR;
        ctx2d.strokeStyle = pal.hex;
        ctx2d.shadowColor = pal.glow;
        ctx2d.shadowBlur = 10;
        ctx2d.globalAlpha = Math.sin(p * Math.PI) * 0.85;
        for (var spk = 0; spk < 28; spk++) {
          var sa = (spk / 28) * Math.PI * 2 + p * 5.2;
          var sx = cx + Math.cos(sa) * pr;
          var sy = cy + Math.sin(sa) * pr;
          var tx = -Math.sin(sa) * 26;
          var ty = Math.cos(sa) * 26 + 8;
          ctx2d.lineWidth = 1.6;
          ctx2d.beginPath();
          ctx2d.moveTo(sx, sy);
          ctx2d.lineTo(sx + tx, sy + ty);
          ctx2d.stroke();
        }
      }

      // Particulas / fragmentos
      for (var j = 0; j < particles.length; j++) {
        var pt = particles[j];
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (mode === 1) pt.vy += 0.16;
        pt.rot += pt.vrot;
        pt.life *= 0.978;
        ctx2d.save();
        ctx2d.globalAlpha = pt.life * (1 - p * 0.85);
        ctx2d.translate(pt.x, pt.y);
        ctx2d.rotate(pt.rot);
        ctx2d.fillStyle = j % 2 === 0 ? '#ffffff' : pal.hex;
        if (mode === 1) {
          ctx2d.beginPath();
          ctx2d.moveTo(-pt.sz, -pt.sz * 0.5);
          ctx2d.lineTo(pt.sz, 0);
          ctx2d.lineTo(0, pt.sz);
          ctx2d.closePath();
          ctx2d.fill();
        } else {
          ctx2d.beginPath();
          ctx2d.arc(0, 0, pt.sz * 0.55, 0, Math.PI * 2);
          ctx2d.fill();
        }
        ctx2d.restore();
      }
      ctx2d.restore();
    }

    function finish() {
      if (done) return;
      done = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('wheel', onScrollTrigger);
      window.removeEventListener('touchmove', onScrollTrigger);
      stage.style.opacity = '0';
      setTimeout(function () { if (stage.parentNode) stage.parentNode.removeChild(stage); }, 460);
    }

    function trigger(clientX, clientY) {
      if (started || done) return;
      started = true;
      startTs = performance.now();
      origin.x = typeof clientX === 'number' ? clientX / W : 0.5;
      origin.y = typeof clientY === 'number' ? clientY / H : 0.5;
      ui.style.opacity = '0';
      ui.style.pointerEvents = 'none';
      spawnParticles(origin.x, origin.y);
      playSound();
      if (!gl) {
        stage.style.transition = 'opacity ' + (durMs / 1000) + 's ease';
        finish();
      }
    }

    function onScrollTrigger() { trigger(W * 0.5, H * 0.5); }

    ui.addEventListener('click', function (e) { trigger(e.clientX, e.clientY); });
    skipBtn.addEventListener('click', function (e) { e.stopPropagation(); finish(); });
    if (triggerMode === 'scroll') {
      window.addEventListener('wheel', onScrollTrigger, { passive: true });
      window.addEventListener('touchmove', onScrollTrigger, { passive: true });
    }

    function render(now) {
      if (done) return;
      if (started) {
        progVal = Math.min(1, (now - startTs) / durMs);
      }
      if (gl && prog) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, glCanvas.width, glCanvas.height);
        gl.uniform1f(uTime, now * 0.001);
        gl.uniform1f(uProg, progVal);
        gl.uniform1f(uMode, mode);
        gl.uniform2f(uOrig, origin.x, 1.0 - origin.y);
        gl.uniform3fv(uC1, pal.c1);
        gl.uniform3fv(uC2, pal.c2);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      ctx2d.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      if (started) drawSublimeRays(progVal, origin.x, origin.y);
      if (started && progVal >= 1) { finish(); return; }
      rafId = requestAnimationFrame(render);
    }
    rafId = requestAnimationFrame(render);
  }

  // =========================================================================
  // API PUBLICA PARA EL EDITOR EVAMAKER
  // =========================================================================
  var EvaMakeRFX = {
    getConfig: function () {
      return {
        effect: state.effect,
        color: state.color,
        trigger: state.trigger,
        duration: state.duration,
        sound: state.sound
      };
    },

    setPremium: function (flag) {
      state.isPremium = !!flag;
      var lockNote = document.getElementById('evafx-lock-note');
      if (lockNote) lockNote.style.display = state.isPremium ? 'none' : 'block';
    },

    previewNow: function () {
      if (state.effect === 'none') {
        alert('Selecciona primero uno de los 3 efectos WebGL para verlo en vivo.');
        return;
      }
      var old = document.getElementById('evamaker-fx-stage');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      initEvaMakeRFXRuntime(this.getConfig());
    },

    // Devuelve el bloque <script> listo para inyectar antes de </body> al exportar index.html
    getExportSnippet: function (forcePremium) {
      var allowed = typeof forcePremium === 'boolean' ? forcePremium : state.isPremium;
      if (!allowed || state.effect === 'none') return '';
      var cfgJson = JSON.stringify(this.getConfig());
      var fnStr = initEvaMakeRFXRuntime.toString().replace(/<\/script/gi, '<\\/script');
      return (
        '\n<!-- EvaMakeR Pack Cinemático WebGL (Premium) -->\n' +
        '<script>\n' +
        'document.addEventListener("DOMContentLoaded",function(){\n' +
        '(' + fnStr + ')(' + cfgJson + ');\n' +
        '});\n' +
        '</script>\n'
      );
    },

    // Monta el panel de control dentro del editor de EvaMakeR
    mountPanel: function (containerSelector, opts) {
      opts = opts || {};
      if (typeof opts.isPremium === 'boolean') state.isPremium = opts.isPremium;
      var root = typeof containerSelector === 'string'
        ? document.querySelector(containerSelector)
        : containerSelector;
      if (!root) return;

      root.innerHTML =
        '<div style="border:1px solid rgba(56,220,255,0.35);border-radius:14px;padding:14px;' +
        'background:rgba(15,23,42,0.08);font-family:system-ui,sans-serif;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">' +
            '<strong style="font-size:14px;">✨ Efecto de Entrada WebGL</strong>' +
            '<span style="font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;' +
            'background:linear-gradient(135deg,#0ea5e9,#8b5cf6);color:#fff;">PREMIUM</span>' +
          '</div>' +
          '<label style="display:block;font-size:12px;margin-bottom:4px;opacity:.85;">Efecto cinemático:</label>' +
          '<select id="evafx-effect" style="width:100%;padding:8px;border-radius:8px;margin-bottom:10px;">' +
            '<option value="none">Ninguno (0 KB extra)</option>' +
            '<option value="shockwave">🌊 Onda Expansiva + Rayos Sublimes</option>' +
            '<option value="fracture">⚡ Fractura Realista de Cristal</option>' +
            '<option value="portal">🌀 Portal Dimensional con Chispas</option>' +
          '</select>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">' +
            '<div>' +
              '<label style="display:block;font-size:12px;margin-bottom:4px;opacity:.85;">Color energía:</label>' +
              '<select id="evafx-color" style="width:100%;padding:7px;border-radius:8px;">' +
                '<option value="cyan">Cian Cine</option>' +
                '<option value="platinum">Platino</option>' +
                '<option value="gold">Dorado Solar</option>' +
                '<option value="violet">Neón Violeta</option>' +
              '</select>' +
            '</div>' +
            '<div>' +
              '<label style="display:block;font-size:12px;margin-bottom:4px;opacity:.85;">Disparador:</label>' +
              '<select id="evafx-trigger" style="width:100%;padding:7px;border-radius:8px;">' +
                '<option value="click">Al hacer Clic / Toque</option>' +
                '<option value="scroll">Al bajar (Scroll)</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<label style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">' +
            '<span>Duración del efecto</span><strong id="evafx-dur-val">4.0 s</strong>' +
          '</label>' +
          '<input id="evafx-dur" type="range" min="2.5" max="6.0" step="0.5" value="4.0" style="width:100%;margin-bottom:10px;">' +
          '<label style="display:flex;align-items:center;gap:6px;font-size:12px;margin-bottom:10px;cursor:pointer;">' +
            '<input id="evafx-sound" type="checkbox" checked> Activar sonido cinemático' +
          '</label>' +
          '<button id="evafx-test-btn" type="button" style="width:100%;padding:9px;border:none;border-radius:10px;' +
          'background:linear-gradient(135deg,#0284c7,#7c3aed);color:#fff;font-weight:700;cursor:pointer;">' +
            '▶ Probar efecto en vivo' +
          '</button>' +
          '<div id="evafx-lock-note" style="margin-top:8px;font-size:11.5px;opacity:.85;display:' + (state.isPremium ? 'none' : 'block') + ';">' +
            '🔒 Puedes probar los 3 efectos aquí. Para exportarlos dentro de tu <code>index.html</code> necesitas llave <strong>Premium</strong>.' +
          '</div>' +
        '</div>';

      function sync() {
        state.effect   = root.querySelector('#evafx-effect').value;
        state.color    = root.querySelector('#evafx-color').value;
        state.trigger  = root.querySelector('#evafx-trigger').value;
        state.duration = parseFloat(root.querySelector('#evafx-dur').value) || 4.0;
        state.sound    = root.querySelector('#evafx-sound').checked;
        root.querySelector('#evafx-dur-val').textContent = state.duration.toFixed(1) + ' s';
        if (typeof opts.onChange === 'function') opts.onChange(EvaMakeRFX.getConfig());
      }

      ['#evafx-effect', '#evafx-color', '#evafx-trigger', '#evafx-dur', '#evafx-sound'].forEach(function (id) {
        root.querySelector(id).addEventListener('input', sync);
        root.querySelector(id).addEventListener('change', sync);
      });
      root.querySelector('#evafx-test-btn').addEventListener('click', function () {
        sync();
        EvaMakeRFX.previewNow();
      });
    }
  };

  global.EvaMakeRFX = EvaMakeRFX;
})(window);
