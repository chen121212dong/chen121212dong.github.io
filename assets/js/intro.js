(() => {
  const sig = window.SIGNATURE_ANDY_CHEN;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ------------------------------------------------------------------------
     Populate an <svg> with chronological calligraphic stroke paths
     ------------------------------------------------------------------------ */
  function buildSignatureSvg(svgEl, initialOpacity) {
    if (!svgEl || !sig || !Array.isArray(sig.frames)) return [];
    svgEl.setAttribute("viewBox", `0 0 ${sig.w} ${sig.h}`);
    svgEl.innerHTML = "";
    const frag = document.createDocumentFragment();
    const nodes = sig.frames.map(([at, d]) => {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      path.style.opacity = String(initialOpacity);
      frag.appendChild(path);
      return { path, at };
    });
    svgEl.appendChild(frag);
    return nodes;
  }

  /* ------------------------------------------------------------------------
     Play sequential ink-writing animation using requestAnimationFrame
     Returns a controller with .setRate(multiplier) and .cancel()
     ------------------------------------------------------------------------ */
  function playWriting(nodes, durationSec, onProgress, onDone) {
    if (!nodes.length || !sig || sig.end <= 0) {
      if (onProgress) onProgress(1);
      if (onDone) onDone();
      return { setRate() {}, cancel() {} };
    }

    const scale = durationSec / sig.end;
    const inkFade = 0.085;
    const maxTime = durationSec + inkFade;
    let elapsed = 0;
    let lastTs = null;
    let rate = 1;
    let rafId = 0;
    let finished = false;

    const doneMask = new Uint8Array(nodes.length);

    function step(ts) {
      if (finished) return;
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.08, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;
      elapsed += dt * rate;

      for (let i = 0; i < nodes.length; i += 1) {
        if (doneMask[i]) continue;
        const start = nodes[i].at * scale;
        if (elapsed >= start) {
          const p = Math.min(1, (elapsed - start) / inkFade);
          nodes[i].path.style.opacity = p >= 0.999 ? "1" : p.toFixed(3);
          if (p >= 0.999) doneMask[i] = 1;
        }
      }

      if (onProgress) {
        onProgress(Math.min(1, elapsed / durationSec));
      }

      if (elapsed >= maxTime) {
        finished = true;
        if (onProgress) onProgress(1);
        if (onDone) onDone();
        return;
      }

      rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);

    return {
      setRate(next) {
        if (next > rate) rate = next;
      },
      cancel() {
        finished = true;
        cancelAnimationFrame(rafId);
      },
    };
  }

  /* ------------------------------------------------------------------------
     Original WebGL Ink-Smoke Dissolve Renderer
     Turns the rasterized signature into curling rising sumi-ink / mist wisps
     ------------------------------------------------------------------------ */
  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision mediump float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uRes;
    uniform float uT;
    uniform vec3 uInk;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float sum = 0.0;
      float amp = 0.5;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 4; i++) {
        sum += amp * noise(p);
        p = rot * p * 2.03 + vec2(1.7, 9.2);
        amp *= 0.5;
      }
      return sum;
    }

    float inkAt(vec2 uv, float lod) {
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
      return texture2D(uTex, uv, lod).a;
    }

    void main() {
      float t = clamp(uT, 0.0, 1.0);
      float aspect = uRes.x / max(1.0, uRes.y);

      // Gentle stagger: right exit tail begins rising into smoke ahead of left "a"
      float wave = smoothstep(0.0, 0.92, t * 1.18 - (1.0 - vUv.x) * 0.18);
      float e = wave * wave * (3.0 - 2.0 * wave);
      float eRise = wave * (0.38 + 0.62 * wave);

      // Domain-warped curling updraft field (organic rising incense smoke)
      vec2 p = vec2(vUv.x * aspect, vUv.y) * 3.6;
      float n1 = fbm(p - vec2(eRise * 0.45, eRise * 2.15));
      float n2 = fbm(p * 1.45 + vec2(n1 * 1.45 - 0.72, -eRise * 2.85 + 2.7));
      float n3 = fbm(p * 2.2 + vec2(n2 * 1.1 - 0.55, -eRise * 3.4));
      vec2 curl = vec2(
        (n1 - 0.48) * 1.65 + (n2 - 0.5) * 0.75 + 0.24,
        (n2 - 0.25) * 1.15 + (n3 - 0.5) * 0.45
      );

      // Upward advection + soft lateral breeze curl
      float lift = eRise * 0.30;
      vec2 offset = vec2(
        curl.x * 0.085 * eRise,
        -lift - max(curl.y, -0.25) * 0.085 * eRise
      );
      vec2 sampleUv = vUv + offset;

      // Hardware mipmap LOD + subtle tight 5-tap disk = silky continuous clouds (zero ghost lines!)
      float lod = e * 4.8;
      float spread = e * 0.009;
      vec2 sp = vec2(spread / max(0.6, aspect), spread);

      float s0 = inkAt(sampleUv, lod);
      float s1 = inkAt(sampleUv + vec2( sp.x, -sp.y * 0.4), lod + 0.35);
      float s2 = inkAt(sampleUv + vec2(-sp.x, -sp.y * 0.4), lod + 0.35);
      float s3 = inkAt(sampleUv + vec2( sp.x * 0.35, -sp.y * 1.45), lod + 0.65);
      float s4 = inkAt(sampleUv + vec2(-sp.x * 0.35,  sp.y * 0.85), lod + 0.45);
      float cloud = s0 * 0.36 + (s1 + s2) * 0.18 + s3 * 0.16 + s4 * 0.12;

      // Soften density with wispy noise while lifting, keeping t=0 pixel-sharp for SVG handoff
      float wisp = mix(1.0, 0.32 + 1.15 * smoothstep(0.16, 0.84, n2 * 0.65 + n3 * 0.35), smoothstep(0.05, 0.55, e));
      float fade = 1.0 - smoothstep(0.30, 0.98, t);
      float earlySharp = 1.0 - smoothstep(0.0, 0.12, e);
      float alpha = mix(cloud * wisp * 1.45, s0, earlySharp) * fade;
      alpha = clamp(alpha, 0.0, 1.0);

      gl_FragColor = vec4(uInk * alpha, alpha);
    }
  `;

  function createSmokeRenderer(canvas, inkRgb) {
    if (!canvas || typeof Path2D !== "function") return null;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return null;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }

    gl.useProgram(program);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uT = gl.getUniformLocation(program, "uT");
    const uRes = gl.getUniformLocation(program, "uRes");
    const uInk = gl.getUniformLocation(program, "uInk");
    const uTex = gl.getUniformLocation(program, "uTex");
    gl.uniform3fv(uInk, inkRgb);
    gl.uniform1i(uTex, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.clearColor(0, 0, 0, 0);

    let lastScale = 0;
    let vw = 1;
    let vh = 1;

    function resize(scaleFactor) {
      if (scaleFactor === lastScale) return;
      lastScale = scaleFactor;
      const rw = Math.max(2, Math.round(vw * scaleFactor));
      const rh = Math.max(2, Math.round(vh * scaleFactor));
      canvas.width = rw;
      canvas.height = rh;
      gl.viewport(0, 0, rw, rh);
      gl.uniform2f(uRes, rw, rh);
    }

    return {
      capture(svgEl) {
        const rect = svgEl.getBoundingClientRect();
        if (!rect.width || !rect.height || !sig) return false;
        vw = Math.max(1, window.innerWidth);
        vh = Math.max(1, window.innerHeight);
        lastScale = 0;
        resize(Math.min(window.devicePixelRatio || 1, 1.0));

        // Power-of-two texture for WebGL1 mipmap compatibility across all browsers
        const off = document.createElement("canvas");
        off.width = 2048;
        off.height = 1024;
        const ctx = off.getContext("2d");
        if (!ctx) return false;

        const vb = svgEl.viewBox.baseVal;
        const scale = rect.width / (vb.width || sig.w);
        ctx.scale(off.width / vw, off.height / vh);
        ctx.translate(rect.left - (vb.x || 0) * scale, rect.top - (vb.y || 0) * scale);
        ctx.scale(scale, scale);
        ctx.fillStyle = "#000";
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 0.9;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        for (const [, d] of sig.frames) {
          const p2d = new Path2D(d);
          ctx.fill(p2d);
          ctx.stroke(p2d);
        }

        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
        gl.generateMipmap(gl.TEXTURE_2D);
        return true;
      },
      render(progress) {
        if (progress > 0.14) resize(0.75);
        gl.uniform1f(uT, progress);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      },
      destroy() {
        const ext = gl.getExtension("WEBGL_lose_context");
        if (ext) ext.loseContext();
      },
    };
  }

  /* ------------------------------------------------------------------------
     1. Opening Signature Intro Overlay (Homepage Only)
     ------------------------------------------------------------------------ */
  function initIntro() {
    const intro = document.querySelector("#intro");
    const sigEl = document.querySelector("#intro-sig");
    const smokeEl = document.querySelector("#smoke");
    const countEl = document.querySelector("#intro-count");
    if (!intro || !sigEl) return;

    const skipByGuard = document.documentElement.classList.contains("no-intro");
    if (skipByGuard || reducedMotion || !sig) {
      intro.remove();
      if (smokeEl) smokeEl.remove();
      document.body.classList.remove("is-locked");
      return;
    }

    const isDark = document.documentElement.dataset.theme === "dark";
    const inkRgb = isDark ? [236 / 255, 232 / 255, 224 / 255] : [23 / 255, 22 / 255, 20 / 255];

    let isRepeat = false;
    try {
      isRepeat = sessionStorage.getItem("andychen-intro-seen") === "1";
      sessionStorage.setItem("andychen-intro-seen", "1");
    } catch (e) {}

    const baseRate = isRepeat ? 1.45 : 1.0;
    let speedBoost = 1.0;
    let writeCtrl = null;
    let phase = "wait";
    let phaseTimer = 0;
    let dissolved = false;

    const nodes = buildSignatureSvg(sigEl, 0);
    const smoke = createSmokeRenderer(smokeEl, inkRgb);

    document.body.classList.add("is-locked");

    function accelerate() {
      speedBoost = 3.2;
      if (writeCtrl) writeCtrl.setRate(baseRate * speedBoost);
    }

    const skipEvents = ["pointerdown", "keydown", "wheel", "touchstart"];
    for (const ev of skipEvents) {
      window.addEventListener(ev, accelerate, { once: true, passive: true });
    }

    function cleanup() {
      for (const ev of skipEvents) {
        window.removeEventListener(ev, accelerate);
      }
      document.body.classList.remove("is-locked");
      if (smoke) smoke.destroy();
      if (smokeEl) smokeEl.remove();
      intro.remove();
    }

    function startDissolve() {
      if (dissolved) return;
      dissolved = true;
      phase = "dissolve";

      const metas = intro.querySelectorAll(".intro__meta");
      for (const m of metas) {
        m.classList.add("is-fading");
      }

      const canSmoke = smoke && smoke.capture(sigEl);

      if (canSmoke) {
        smoke.render(0);
        smokeEl.style.display = "block";
        sigEl.classList.add("is-handed-off");
      } else {
        sigEl.classList.add("is-fallback-exit");
      }

      // Lift background veil so the warm paper homepage emerges behind the rising wisps
      setTimeout(() => {
        intro.classList.add("is-lifting");
      }, Math.round(160 / speedBoost));

      setTimeout(() => {
        document.body.classList.remove("is-locked");
        intro.style.pointerEvents = "none";
      }, Math.round(520 / speedBoost));

      if (!canSmoke) {
        setTimeout(cleanup, Math.round(1250 / speedBoost));
        return;
      }

      const smokeDur = 2.25;
      let t = 0;
      let lastTs = null;

      function tickSmoke(ts) {
        if (lastTs === null) lastTs = ts;
        const dt = Math.min(0.08, Math.max(0, (ts - lastTs) / 1000));
        lastTs = ts;
        t += (dt * baseRate * speedBoost) / smokeDur;
        smoke.render(Math.min(1, t));
        if (t >= 1) {
          cleanup();
          return;
        }
        requestAnimationFrame(tickSmoke);
      }

      requestAnimationFrame(tickSmoke);
    }

    // Brief calm beat before the pen touches the paper
    phaseTimer = setTimeout(() => {
      phase = "write";
      writeCtrl = playWriting(
        nodes,
        2.3,
        (ratio) => {
          if (countEl) {
            countEl.textContent = String(Math.round(ratio * 100)).padStart(3, "0");
          }
        },
        () => {
          phase = "hold";
          const holdMs = Math.round(460 / (baseRate * speedBoost));
          phaseTimer = setTimeout(startDissolve, holdMs);
        }
      );
      writeCtrl.setRate(baseRate * speedBoost);
    }, Math.round(280 / baseRate));

    // Safety guard so a backgrounded tab or weird timing never traps the page
    setTimeout(() => {
      if (phase === "wait") {
        clearTimeout(phaseTimer);
        startDissolve();
      }
    }, 6500);
  }

  /* ------------------------------------------------------------------------
     2. Interactive Footer Signature ("andy chen" — click/Enter to replay)
     ------------------------------------------------------------------------ */
  function initFooterSignature() {
    const footSig = document.querySelector("#foot-sig");
    if (!footSig || !sig) return;

    const nodes = buildSignatureSvg(footSig, 1);
    let ctrl = null;

    function replay() {
      if (reducedMotion) return;
      if (ctrl) ctrl.cancel();
      for (const item of nodes) item.path.style.opacity = "0";
      ctrl = playWriting(nodes, 1.65, null, () => {
        ctrl = null;
      });
    }

    footSig.addEventListener("click", replay);
    footSig.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        replay();
      }
    });
  }

  initIntro();
  initFooterSignature();
})();
