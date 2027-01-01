import * as THREE from 'three';

(() => {
  'use strict';

  const CONFIG = Object.freeze({
    dotCount: 5,
    maxMisses: 10,
    lifetimeMs: 12000,
    // Initial dots are staggered so they do not all vanish at once.
    // Every dot, including every replacement, shrinks at the same rate.
    initialFractions: [1, 0.9, 0.8, 0.7, 0.6],
    maxRadius: 48,
    minRadius: 20,
    radiusFactor: 0.085,
  });

  const COLORS = Object.freeze({
    ink: 0x060606,
    paper: 0xffffff,
    danger: 0xff4a2a,
  });

  const stage = document.getElementById('stage');
  const scoreEl = document.getElementById('score');
  const missesEl = document.getElementById('misses');
  const missCountEl = document.getElementById('miss-count');
  const pipsEl = document.getElementById('pips');
  const gameoverEl = document.getElementById('gameover');
  const finalScoreEl = document.getElementById('final-score');
  const tryAgainBtn = document.getElementById('try-again');
  const webglErrorEl = document.getElementById('webgl-error');
  const backgroundEls = Array.from(document.querySelectorAll('#app > .topbar, #app > .stage, #app > .footer'));

  function setBackgroundInert(value) {
    for (const el of backgroundEls) el.inert = value;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pips = [];

  for (let i = 0; i < CONFIG.maxMisses; i += 1) {
    const pip = document.createElement('span');
    pip.className = 'pip';
    pipsEl.append(pip);
    pips.push(pip);
  }

  const state = {
    active: false,
    running: false,
    score: 0,
    misses: 0,
    dots: [],
    nextId: 1,
    rafId: 0,
    lastFrame: 0,
    overTimer: 0,
    metrics: { width: 0, height: 0, radius: 0, padding: 0 },
    hoveredId: null,
    hoverAmount: 0,
    pointerX: 0,
    pointerY: 0,
    gridX: 0,
    gridY: 0,
  };

  /* ---------- Three.js scene ---------- */

  let renderer = null;
  let scene = null;
  let camera = null;
  let keyLight = null;
  let gridMesh = null;
  let gridUniforms = null;
  let shadowPlane = null;
  let sphereGeometry = null;
  let ringGeometry = null;
  let missRingGeometry = null;
  let dotMaterial = null;
  let hoverRing = null;
  let hoverRingMaterial = null;
  let webglReady = false;

  const rings = [];
  const particles = [];

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const rand = (min, max) => min + Math.random() * (max - min);
  const lerp = (from, to, amount) => from + (to - from) * amount;
  const damp = (current, target, lambda, delta) => current + (target - current) * (1 - Math.exp(-lambda * delta));

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function createStudioEnvironment() {
    // A dark studio with a handful of softboxes: deep black body reflections
    // with soft, controlled highlights instead of busy room reflections.
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0a0a0a);

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    const softboxTexture = new THREE.CanvasTexture(canvas);

    function paintPanel(softness) {
      const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.98)');
      gradient.addColorStop(0.55, `rgba(255, 255, 255, ${(0.8 * softness).toFixed(3)})`);
      gradient.addColorStop(0.82, `rgba(255, 255, 255, ${(0.25 * softness).toFixed(3)})`);
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      context.clearRect(0, 0, 256, 256);
      context.fillStyle = gradient;
      context.fillRect(0, 0, 256, 256);
      softboxTexture.needsUpdate = true;
    }

    const panels = [
      { position: [-3, 6, 7], scale: [8, 12], intensity: 3.2, softness: 0.7 },
      { position: [8, 2, 2], scale: [4, 8], intensity: 1.5, color: 0xeff3ff, softness: 1 },
      { position: [0, -8, 3], scale: [12, 4], intensity: 0.4, color: 0xfff5ea, softness: 1 },
      { position: [-6, 2, 8], scale: [1.3, 3.2], intensity: 14, softness: 0.1 },
      { position: [4, 8, 4], scale: [5, 5], intensity: 0.8, softness: 1 },
    ];

    for (const panel of panels) {
      paintPanel(panel.softness);
      const material = new THREE.MeshBasicMaterial({
        map: softboxTexture,
        color: new THREE.Color(panel.color ?? 0xffffff).multiplyScalar(panel.intensity),
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
      mesh.position.set(...panel.position);
      mesh.scale.set(panel.scale[0], panel.scale[1], 1);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
    }

    const pmrem = new THREE.PMREMGenerator(renderer);
    const target = pmrem.fromScene(envScene, 0.025);

    envScene.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
        object.material.dispose();
      }
    });
    softboxTexture.dispose();
    pmrem.dispose();

    return target.texture;
  }

  function initWebGL() {
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch (error) {
      console.error('Five Dots: WebGL is unavailable.', error);
      webglErrorEl.hidden = false;
      return false;
    }

    try {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(COLORS.paper, 1);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.domElement.className = 'webgl';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      stage.prepend(renderer.domElement);

      scene = new THREE.Scene();
      scene.background = new THREE.Color(COLORS.paper);

      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 3000);
      camera.position.set(0, 0, 900);
      camera.lookAt(0, 0, 0);

      // Soft studio reflections for the glossy black spheres.
      scene.environment = createStudioEnvironment();
      scene.environmentIntensity = 1.0;

      // Barely-there dot matrix behind the dots; it drifts with the pointer.
      gridUniforms = {
        uOffset: { value: new THREE.Vector2(0, 0) },
        uHalf: { value: new THREE.Vector2(1, 1) },
        uAlpha: { value: 0.082 },
      };

      const gridMaterial = new THREE.ShaderMaterial({
        uniforms: gridUniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: /* glsl */ `
          varying vec2 vWorld;

          void main() {
            vec4 world = modelMatrix * vec4(position, 1.0);
            vWorld = world.xy;
            gl_Position = projectionMatrix * viewMatrix * world;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec2 uOffset;
          uniform vec2 uHalf;
          uniform float uAlpha;
          varying vec2 vWorld;

          void main() {
            vec2 p = vWorld + uOffset;
            float spacing = 36.0;
            vec2 cell = mod(p + spacing * 0.5, spacing) - spacing * 0.5;
            float dist = length(cell);
            float edge = fwidth(dist);
            float dotMask = 1.0 - smoothstep(1.1 - edge, 1.1 + edge, dist);
            vec2 normalized = p / (uHalf + vec2(90.0));
            float fade = 1.0 - smoothstep(0.35, 1.08, length(normalized));
            gl_FragColor = vec4(vec3(0.035), dotMask * fade * uAlpha);
          }
        `,
      });

      gridMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), gridMaterial);
      gridMesh.position.z = -340;
      gridMesh.renderOrder = 0;
      scene.add(gridMesh);

      // Invisible white wall that only catches the soft sphere shadows.
      shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.ShadowMaterial({
          color: 0x000000,
          opacity: 0.16,
          transparent: true,
          depthWrite: false,
        })
      );
      shadowPlane.position.z = -140;
      shadowPlane.receiveShadow = true;
      shadowPlane.renderOrder = 1;
      scene.add(shadowPlane);

      const fill = new THREE.HemisphereLight(0xffffff, 0xdcdcdc, 0.1);
      scene.add(fill);

      keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
      keyLight.position.set(-140, 210, 1200);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(512, 512);
      keyLight.shadow.camera.near = 200;
      keyLight.shadow.camera.far = 2400;
      keyLight.shadow.bias = -0.0002;
      scene.add(keyLight);
      scene.add(keyLight.target);

      const rim = new THREE.DirectionalLight(0xffffff, 0.15);
      rim.position.set(360, -220, 520);
      scene.add(rim);

      sphereGeometry = new THREE.SphereGeometry(1, 64, 48);
      dotMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x000000,
        roughness: 0.16,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.15,
      });

      ringGeometry = new THREE.RingGeometry(0.955, 1.0, 96);
      missRingGeometry = new THREE.RingGeometry(0.915, 1.0, 96);

      hoverRingMaterial = new THREE.MeshBasicMaterial({
        color: COLORS.ink,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: false,
        toneMapped: false,
      });
      hoverRing = new THREE.Mesh(ringGeometry, hoverRingMaterial);
      hoverRing.position.z = 18;
      hoverRing.visible = false;
      hoverRing.renderOrder = 5;
      scene.add(hoverRing);

      webglReady = true;
      return true;
    } catch (error) {
      console.error('Five Dots: could not start the 3D scene.', error);
      webglErrorEl.hidden = false;
      webglReady = false;
      if (renderer && renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.remove();
      }
      return false;
    }
  }

  function applyViewport() {
    const { width, height } = state.metrics;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);

    camera.left = -width / 2;
    camera.right = width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();

    gridMesh.scale.set(width + 900, height + 900, 1);
    gridUniforms.uHalf.value.set(width / 2, height / 2);

    shadowPlane.scale.set(width + 1600, height + 1600, 1);

    const shadowHalfWidth = width / 2 + 340;
    const shadowHalfHeight = height / 2 + 440;
    keyLight.shadow.camera.left = -shadowHalfWidth;
    keyLight.shadow.camera.right = shadowHalfWidth;
    keyLight.shadow.camera.top = shadowHalfHeight;
    keyLight.shadow.camera.bottom = -shadowHalfHeight;
    keyLight.shadow.camera.updateProjectionMatrix();
  }

  /* ---------- Layout ---------- */

  function computeMetrics() {
    const rect = stage.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    const radius = Math.max(
      CONFIG.minRadius,
      Math.min(CONFIG.maxRadius, width * CONFIG.radiusFactor, height * 0.16)
    );
    const padding = Math.max(10, Math.min(22, Math.min(width, height) * 0.035));
    return { width, height, radius, padding };
  }

  /**
   * Pick the roomiest of a batch of random candidate positions.
   * All dots share the same radius, so a replacement always has the
   * same size, colour and lifetime as every other dot.
   */
  function pickPosition(others, radius, avoid) {
    const { width, height, padding } = state.metrics;
    const minX = radius + padding;
    const maxX = Math.max(minX, width - radius - padding);
    const minY = radius + padding;
    const maxY = Math.max(minY, height - radius - padding);

    const tries = others.length > 0 ? 220 : 48;
    const minSeparation = radius * 2 + Math.max(10, radius * 0.3);
    let best = { x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
    let bestScore = -Infinity;

    for (let i = 0; i < tries; i += 1) {
      const x = rand(minX, maxX);
      const y = rand(minY, maxY);

      let nearest = Infinity;
      for (const other of others) {
        const distance = Math.hypot(x - other.x, y - other.y);
        if (distance < nearest) nearest = distance;
      }

      let candidateScore;
      if (nearest < minSeparation) {
        // Strongly prefer a clear gap, but keep the roomiest fallback
        // in case the play area is ever too small to fit another dot.
        candidateScore = nearest - 100000;
      } else {
        candidateScore = nearest;
        if (avoid) {
          // Nudge new dots out from under the pointer that just clicked.
          const away = Math.hypot(x - avoid.x, y - avoid.y);
          const keepClear = radius * 1.6;
          if (away < keepClear) candidateScore -= keepClear - away;
        }
      }

      // A finite first candidate ensures the loop always has a fallback.
      if (i === 0 || candidateScore > bestScore) {
        best = { x, y };
        bestScore = candidateScore;
      }
    }

    return best;
  }

  function livePixelPositions() {
    const { width, height } = state.metrics;
    return state.dots
      .filter((dot) => dot.alive)
      .map((dot) => ({ x: dot.nx * width, y: dot.ny * height }));
  }

  /* ---------- Dots ---------- */

  function createDot(remainingMs, avoid) {
    const position = pickPosition(livePixelPositions(), state.metrics.radius, avoid);
    const { width, height, radius } = state.metrics;
    const nowSeconds = performance.now() / 1000;

    const dot = {
      id: state.nextId,
      nx: position.x / width,
      ny: position.y / height,
      remainingMs: clamp(remainingMs, 0, CONFIG.lifetimeMs),
      lifetimeMs: CONFIG.lifetimeMs,
      radius,
      alive: true,
      el: null,
      mesh: null,
      spawnAt: nowSeconds,
      bobPhase: rand(0, Math.PI * 2),
      hoverLift: 0,
    };
    state.nextId += 1;

    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'dot';
    el.dataset.dotId = String(dot.id);
    el.setAttribute('aria-label', 'Black dot. Click before it vanishes to score a point.');

    el.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();
      hitDot(dot, false);
    });

    // Keyboard and assistive-technology activation arrives as a click with detail 0.
    el.addEventListener('click', (event) => {
      if (event.detail === 0) hitDot(dot, true);
    });

    el.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') hoverDot(dot);
    });

    el.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') unhoverDot(dot);
    });

    el.addEventListener('contextmenu', (event) => event.preventDefault());

    dot.el = el;
    state.dots.push(dot);
    stage.append(el);

    if (webglReady) {
      dot.mesh = new THREE.Mesh(sphereGeometry, dotMaterial);
      dot.mesh.castShadow = true;
      dot.mesh.receiveShadow = false;
      dot.mesh.matrixAutoUpdate = true;
      scene.add(dot.mesh);
    }

    renderDotHitArea(dot);
    updateDotVisual(dot, nowSeconds, 0);
    return dot;
  }

  function renderDotHitArea(dot) {
    if (!dot.el || !dot.alive) return;
    const fraction = clamp(dot.remainingMs / dot.lifetimeMs, 0, 1);
    const size = dot.radius * 2 * fraction;
    const x = dot.nx * state.metrics.width;
    const y = dot.ny * state.metrics.height;
    dot.el.style.width = `${size.toFixed(2)}px`;
    dot.el.style.height = `${size.toFixed(2)}px`;
    dot.el.style.transform = `translate3d(${(x - size / 2).toFixed(2)}px, ${(y - size / 2).toFixed(2)}px, 0)`;
  }

  function updateDotVisual(dot, nowSeconds, delta) {
    if (!dot.mesh || !dot.alive) return;

    const { width, height } = state.metrics;
    const x = dot.nx * width;
    const y = dot.ny * height;
    const fraction = clamp(dot.remainingMs / dot.lifetimeMs, 0, 1);
    const reduced = reducedMotion.matches;

    dot.hoverLift = reduced
      ? 0
      : damp(dot.hoverLift, dot.id === state.hoveredId ? 1 : 0, 16, delta);

    // A soft springy pop each time a fresh dot arrives.
    const age = Math.max(0, nowSeconds - dot.spawnAt);
    let pop = 1;
    if (!reduced && age < 0.7) {
      pop = 1 - 0.19 * Math.exp(-age * 11) * Math.cos(age * 21);
    }

    const visualRadius = dot.radius * fraction * pop;
    const bob = reduced ? 0 : Math.sin(nowSeconds * 0.92 + dot.bobPhase) * 4.2;
    const z = bob + dot.hoverLift * 11;

    dot.mesh.position.set(x - width / 2, height / 2 - y, z);
    dot.mesh.scale.setScalar(Math.max(0.001, visualRadius));
    dot.mesh.visible = visualRadius > 0.08;
  }

  function removeDot(dot) {
    if (state.hoveredId === dot.id) state.hoveredId = null;
    dot.alive = false;
    dot.el.remove();
    if (dot.mesh) {
      scene.remove(dot.mesh);
      dot.mesh = null;
    }
    state.dots = state.dots.filter((item) => item !== dot);
  }

  function hoverDot(dot) {
    if (!state.running || !dot.alive) return;
    state.hoveredId = dot.id;
  }

  function unhoverDot(dot) {
    if (state.hoveredId === dot.id) state.hoveredId = null;
  }

  /* ---------- Scoring and misses ---------- */

  function hitDot(dot, viaKeyboard) {
    if (!state.running || !dot.alive) return;

    const fraction = clamp(dot.remainingMs / dot.lifetimeMs, 0, 1);
    const x = dot.nx * state.metrics.width;
    const y = dot.ny * state.metrics.height;
    const visualRadius = dot.radius * fraction;
    const nowSeconds = performance.now() / 1000;

    removeDot(dot);
    state.score += 1;
    updateScore(true);
    spawnHitFx(x, y, visualRadius, nowSeconds);

    const replacement = createDot(CONFIG.lifetimeMs, { x, y });
    if (viaKeyboard) replacement.el.focus({ preventScroll: true });
  }

  function missDot(dot) {
    if (!dot.alive) return;

    const fraction = clamp(dot.remainingMs / dot.lifetimeMs, 0, 1);
    const x = dot.nx * state.metrics.width;
    const y = dot.ny * state.metrics.height;
    const visualRadius = dot.radius * fraction;

    removeDot(dot);
    state.misses += 1;
    updateMisses(true);

    if (!reducedMotion.matches && webglReady) {
      const startScale = Math.max(12, visualRadius + 4);
      addRingFx({
        x,
        y,
        geometry: missRingGeometry,
        color: COLORS.danger,
        startScale,
        endScale: startScale * 2.35,
        duration: 0.64,
        opacity: 0.88,
        start: performance.now() / 1000,
      });
    }

    if (state.misses >= CONFIG.maxMisses) {
      endGame();
      return;
    }

    // The vanished dot is replaced straight away by an identical full-size dot.
    createDot(CONFIG.lifetimeMs, { x, y });
  }

  function updateScore(animate) {
    scoreEl.textContent = String(state.score);

    if (animate && !reducedMotion.matches) {
      scoreEl.animate(
        [
          { transform: 'translateY(0) scale(1)' },
          { transform: 'translateY(-3px) scale(1.16)' },
          { transform: 'translateY(0) scale(1)' },
        ],
        { duration: 300, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
      );
    }
  }

  function updateMisses(animate) {
    missCountEl.textContent = `${state.misses} / ${CONFIG.maxMisses}`;
    missesEl.setAttribute('aria-label', `${state.misses} of ${CONFIG.maxMisses} dots missed`);

    pips.forEach((pip, index) => {
      const missed = index < state.misses;
      pip.classList.toggle('is-missed', missed);

      if (animate && missed && index === state.misses - 1 && !reducedMotion.matches) {
        pip.animate(
          [
            { transform: 'scale(1)' },
            { transform: 'scale(1.8)' },
            { transform: 'scale(1)' },
          ],
          { duration: 340, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
        );
      }
    });
  }

  function resetHud() {
    scoreEl.textContent = '0';
    finalScoreEl.textContent = '0';
    missCountEl.textContent = `0 / ${CONFIG.maxMisses}`;
    missesEl.setAttribute('aria-label', `0 of ${CONFIG.maxMisses} dots missed`);
    pips.forEach((pip) => pip.classList.remove('is-missed'));
  }

  /* ---------- Three.js effects ---------- */

  function addRingFx({ x, y, geometry, color, startScale, endScale, duration, opacity, start }) {
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(geometry || ringGeometry, material);
    mesh.position.set(x - state.metrics.width / 2, state.metrics.height / 2 - y, -100);
    mesh.scale.setScalar(startScale);
    mesh.renderOrder = 2;
    scene.add(mesh);

    rings.push({ mesh, material, start, duration, startScale, endScale, opacity });
  }

  function spawnHitFx(x, y, visualRadius, nowSeconds) {
    if (reducedMotion.matches || !webglReady) return;

    // Floating "+1" label in crisp DOM text.
    const layer = document.createElement('div');
    layer.className = 'fx';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.left = `${x}px`;
    layer.style.top = `${y}px`;
    const plus = document.createElement('span');
    plus.className = 'fx-plus';
    plus.textContent = '+1';
    layer.append(plus);
    stage.append(layer);
    window.setTimeout(() => layer.remove(), 900);

    // A black ripple left behind where the dot was caught.
    const startScale = Math.max(14, visualRadius);
    addRingFx({
      x,
      y,
      geometry: ringGeometry,
      color: COLORS.ink,
      startScale,
      endScale: startScale * 2.25,
      duration: 0.58,
      opacity: 0.6,
      start: nowSeconds,
    });

    spawnParticles(x, y, visualRadius);
  }

  function spawnParticles(x, y, visualRadius) {
    const { width, height } = state.metrics;
    const count = 10;
    const originRadius = Math.max(8, visualRadius);

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = rand(110, 330) + originRadius * 1.3;
      const size = rand(1.7, 4.0) + originRadius * 0.015;

      const mesh = new THREE.Mesh(sphereGeometry, dotMaterial);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.position.set(
        x - width / 2 + Math.cos(angle) * originRadius * 0.55,
        height / 2 - y + Math.sin(angle) * originRadius * 0.55,
        18 + rand(0, 30)
      );
      mesh.scale.setScalar(size);
      scene.add(mesh);

      particles.push({
        mesh,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + 20,
        vz: rand(40, 130),
        size,
        age: 0,
        life: rand(0.52, 0.82),
        drag: rand(2.6, 4.0),
      });
    }
  }

  function updateRings(nowSeconds) {
    for (let i = rings.length - 1; i >= 0; i -= 1) {
      const ring = rings[i];
      const t = clamp((nowSeconds - ring.start) / ring.duration, 0, 1);

      if (t >= 1) {
        scene.remove(ring.mesh);
        ring.material.dispose();
        rings.splice(i, 1);
        continue;
      }

      const scaleT = 1 - Math.pow(1 - t, 3);
      ring.mesh.scale.setScalar(lerp(ring.startScale, ring.endScale, scaleT));
      ring.material.opacity = ring.opacity * Math.pow(1 - t, 1.5);
    }
  }

  function updateParticles(delta) {
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const particle = particles[i];
      particle.age += delta;

      if (particle.age >= particle.life) {
        scene.remove(particle.mesh);
        particles.splice(i, 1);
        continue;
      }

      particle.vy -= 460 * delta;
      const drag = Math.exp(-particle.drag * delta);
      particle.vx *= drag;
      particle.vy *= drag;
      particle.vz *= drag;

      particle.mesh.position.x += particle.vx * delta;
      particle.mesh.position.y += particle.vy * delta;
      particle.mesh.position.z += particle.vz * delta;

      const t = particle.age / particle.life;
      const scale = particle.size * Math.pow(1 - t, 0.72) * (1 + 0.18 * Math.sin(Math.PI * t));
      particle.mesh.scale.setScalar(Math.max(0.001, scale));
    }
  }

  function updateHoverRing(reduced, delta) {
    const hovered = state.hoveredId === null
      ? null
      : state.dots.find((dot) => dot.alive && dot.id === state.hoveredId);

    if (hovered) {
      const { width, height } = state.metrics;
      const fraction = clamp(hovered.remainingMs / hovered.lifetimeMs, 0, 1);
      hoverRing.position.x = hovered.nx * width - width / 2;
      hoverRing.position.y = height / 2 - hovered.ny * height;
      hoverRing.scale.setScalar(Math.max(8, hovered.radius * fraction) + 11);
    }

    state.hoverAmount = reduced
      ? (hovered ? 1 : 0)
      : damp(state.hoverAmount, hovered ? 1 : 0, 14, delta);

    hoverRingMaterial.opacity = state.hoverAmount * 0.2;
    hoverRing.visible = state.hoverAmount > 0.01;
  }

  function updateGrid(reduced, delta) {
    const targetX = reduced ? 0 : state.pointerX * 11;
    const targetY = reduced ? 0 : state.pointerY * 11;
    state.gridX = damp(state.gridX, targetX, 3.5, delta);
    state.gridY = damp(state.gridY, targetY, 3.5, delta);
    gridUniforms.uOffset.value.set(state.gridX, state.gridY);
  }

  function clearEffects() {
    for (const ring of rings) {
      scene.remove(ring.mesh);
      ring.material.dispose();
    }
    rings.length = 0;

    for (const particle of particles) {
      scene.remove(particle.mesh);
    }
    particles.length = 0;

    stage.querySelectorAll('.fx').forEach((layer) => layer.remove());
  }

  /* ---------- Frame loop ---------- */

  function updateScene(nowSeconds, delta) {
    if (!webglReady) return;

    const reduced = reducedMotion.matches;

    for (const dot of state.dots) {
      if (dot.alive) updateDotVisual(dot, nowSeconds, delta);
    }

    updateHoverRing(reduced, delta);
    updateRings(nowSeconds);
    updateParticles(delta);
    updateGrid(reduced, delta);
  }

  function frame(now) {
    state.rafId = window.requestAnimationFrame(frame);
    if (!state.active || !webglReady) return;

    if (!state.lastFrame) state.lastFrame = now;
    let rawDelta = now - state.lastFrame;
    if (!Number.isFinite(rawDelta) || rawDelta < 0) rawDelta = 0;
    state.lastFrame = now;

    if (state.running) {
      // A long stall should never make several dots expire in a single frame.
      const gameDelta = Math.min(rawDelta, 250);

      for (const dot of state.dots) {
        if (dot.alive) dot.remainingMs -= gameDelta;
      }

      const expired = state.dots.filter((dot) => dot.alive && dot.remainingMs <= 0);
      for (const dot of expired) {
        if (!state.running) break;
        missDot(dot);
      }

      if (state.running) {
        for (const dot of state.dots) {
          if (dot.alive) renderDotHitArea(dot);
        }
      }
    }

    const visualDelta = Math.min(rawDelta / 1000, 0.1);
    updateScene(now / 1000, visualDelta);
    renderer.render(scene, camera);
  }

  /* ---------- Game state ---------- */

  function startGame() {
    if (!webglReady) return;

    window.clearTimeout(state.overTimer);
    state.overTimer = 0;

    gameoverEl.classList.remove('is-visible');
    gameoverEl.hidden = true;
    setBackgroundInert(false);

    for (const dot of state.dots) {
      dot.alive = false;
      dot.el.remove();
      if (dot.mesh) scene.remove(dot.mesh);
    }
    state.dots = [];
    state.hoveredId = null;
    state.hoverAmount = 0;
    hoverRing.visible = false;
    hoverRingMaterial.opacity = 0;
    clearEffects();

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    state.score = 0;
    state.misses = 0;
    state.nextId = 1;
    state.metrics = computeMetrics();
    applyViewport();
    state.running = true;
    resetHud();

    const fractions = shuffle(CONFIG.initialFractions.slice());
    for (const fraction of fractions) {
      createDot(CONFIG.lifetimeMs * fraction, null);
    }

    state.lastFrame = performance.now();
  }

  function endGame() {
    if (!state.running) return;

    state.running = false;
    state.hoveredId = null;
    stage.querySelectorAll('.dot').forEach((el) => {
      el.style.pointerEvents = 'none';
    });

    finalScoreEl.textContent = String(state.score);

    const delay = reducedMotion.matches ? 0 : 340;
    state.overTimer = window.setTimeout(showGameOver, delay);
  }

  function showGameOver() {
    state.overTimer = 0;
    if (state.running) return;

    finalScoreEl.textContent = String(state.score);
    state.pointerX = 0;
    state.pointerY = 0;
    setBackgroundInert(true);
    gameoverEl.hidden = false;

    window.requestAnimationFrame(() => {
      if (!state.running) gameoverEl.classList.add('is-visible');
    });

    tryAgainBtn.focus({ preventScroll: true });
  }

  /* ---------- Resize, pointer and visibility ---------- */

  let resizeTimer = 0;

  function handleResize() {
    resizeTimer = 0;
    if (!webglReady) return;

    const next = computeMetrics();
    const current = state.metrics;

    if (
      next.width === current.width &&
      Math.abs(next.radius - current.radius) < 0.1 &&
      Math.abs(next.height - current.height) < 0.5
    ) {
      return;
    }

    const alive = state.dots.filter((dot) => dot.alive);
    state.metrics = next;
    applyViewport();
    clearEffects();

    // Keep fractional progress, but re-space the dots for the new play area.
    const placed = [];
    const nowSeconds = performance.now() / 1000;
    for (const dot of alive) {
      const position = pickPosition(placed, next.radius, null);
      dot.nx = position.x / next.width;
      dot.ny = position.y / next.height;
      dot.radius = next.radius;
      placed.push(position);
      renderDotHitArea(dot);
      updateDotVisual(dot, nowSeconds, 0);
    }
  }

  function bindPointerParallax() {
    stage.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || reducedMotion.matches) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      state.pointerX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      state.pointerY = clamp(1 - ((event.clientY - rect.top) / rect.height) * 2, -1, 1);
    });

    const resetPointer = () => {
      state.pointerX = 0;
      state.pointerY = 0;
    };

    stage.addEventListener('pointerleave', resetPointer);
    window.addEventListener('blur', () => {
      resetPointer();
      state.hoveredId = null;
    });
  }

  tryAgainBtn.addEventListener('click', startGame);

  document.addEventListener('visibilitychange', () => {
    // rAF pauses in background tabs; resume from "now" instead of counting
    // the hidden time and wiping out the player's dots.
    if (!document.hidden) state.lastFrame = performance.now();
  });

  function setActive(next) {
    const value = Boolean(next);
    if (value === state.active) return;

    state.active = value;

    if (value) {
      if (webglReady) startGame();
      return;
    }

    // Leaving the tab pauses the round; coming back starts a fresh one.
    window.clearTimeout(state.overTimer);
    state.overTimer = 0;
    state.running = false;
    state.hoveredId = null;
  }

  window.FiveDotsGame = {
    setActive,
    isActive: () => state.active,
  };

  if (initWebGL()) {
    bindPointerParallax();

    const resizeObserver = new ResizeObserver(() => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(handleResize, 100);
    });
    resizeObserver.observe(stage);

    state.active = true;
    startGame();
    state.rafId = window.requestAnimationFrame(frame);
  }
})();
