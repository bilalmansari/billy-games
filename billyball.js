import * as THREE from 'three';

(() => {
  'use strict';

  /* ======================================================================
     Billy Ball — a 3D bat-and-ball battle arena. You and five bots stand in
     a ring with bats. A hooded mystery thrower appears at the centre, locks
     onto someone, throws the ball and vanishes. Whoever the ball is locked
     onto must parry it with their bat: bots auto-swing and send it on to a
     different fighter (auto-locked); you click / tap / press Space when the
     ring closes. Miss and you lose a heart. Last one standing wins.
     ====================================================================== */

  const $ = (id) => document.getElementById(id);

  const dom = {
    shell: $('bbShell'),
    canvas: $('bbCanvas'),
    hud: $('bbHud'),
    playerHearts: $('bbPlayerHearts'),
    parries: $('bbParries'),
    bestRally: $('bbBestRally'),
    alive: $('bbAlive'),
    banner: $('bbBanner'),
    difficulty: $('bbDifficulty'),
    difficultyDesc: $('bbDifficultyDesc'),
    aimName: $('bbAimName'),
    aimPrev: $('bbAimPrev'),
    aimNext: $('bbAimNext'),
    botsMoveBtn: $('bbBotsMoveBtn'),
    muteBtn: $('bbMuteBtn'),
    pauseBtn: $('bbPauseBtn'),
    roster: $('bbRoster'),
    incoming: $('bbIncoming'),
    incomingKicker: $('bbIncomingKicker'),
    incomingText: $('bbIncomingText'),
    parryBtn: $('bbParryBtn'),
    parryCd: $('bbParryCd'),
    stick: $('bbStick'),
    stickBase: $('bbStickBase'),
    stickKnob: $('bbStickKnob'),
    countdown: $('bbCountdown'),
    countdownNum: $('bbCountdownNum'),
    pause: $('bbPause'),
    resume: $('bbResume'),
    gameover: $('bbGameover'),
    overKicker: $('bbOverKicker'),
    overBadge: $('bbOverBadge'),
    overTitle: $('bbOverTitle'),
    overDesc: $('bbOverDesc'),
    overPlace: $('bbOverPlace'),
    overParries: $('bbOverParries'),
    overRally: $('bbOverRally'),
    again: $('bbAgain'),
    error: $('bbError'),
  };

  const CONFIG = Object.freeze({
    arenaRadius: 8.2,
    introTime: 1.5,
    waitingDelay: 0.55,
    throwerWindup: 0.95,
    throwerVanish: 0.28,
    rallyDelay: 0.72,
    ballBaseSpeed: 10.5,
    ballSpeedStep: 0.55,
    ballMaxSpeed: 17,
    parryWindow: 0.58,
    parryCooldown: 2.0,
    playerHp: 3,
    botHp: 2,
    swingDuration: 0.3,
    playerMoveSpeed: 6.4,
    moveRadius: 9.55,
    centerKeepOut: 1.35,
    fighterSpacing: 1.18,
    maxDt: 0.05,
  });

  const DIFFICULTY_KEY = 'billy-games-billy-ball-difficulty';
  const BOTS_MOVE_KEY = 'billy-games-billy-ball-bots-move';

  // Bot difficulty presets: chance that a bot deflects an incoming ball.
  const DIFFICULTIES = Object.freeze({
    easy: { id: 'easy', label: 'Easy', skill: 0.18, desc: 'Bots consistently miss' },
    medium: { id: 'medium', label: 'Medium', skill: 0.45, desc: 'Bots miss a little more rarely' },
    hard: { id: 'hard', label: 'Hard', skill: 0.8, desc: 'Bots deflect consistently' },
    impossible: { id: 'impossible', label: 'Impossible', skill: 1, desc: 'Bots deflect every time — full chance' },
  });
  const DIFFICULTY_ORDER = ['easy', 'medium', 'hard', 'impossible'];

  const FIGHTER_DEFS = Object.freeze([
    { id: 'you', name: 'You', isPlayer: true, skin: 0xf2c6a0, shirt: 0x2563eb, cap: 0xffd166, accent: 0x5fe6ff, dot: '#4f8dff', moveSpeed: 6.4 },
    { id: 'blaze', name: 'Blaze', skin: 0xd99a6c, shirt: 0xf97316, cap: 0x7f1d1d, accent: 0xffe08a, dot: '#ff7a3d', moveSpeed: 3.5 },
    { id: 'nova', name: 'Nova', skin: 0xf3c9a5, shirt: 0x10b981, cap: 0x064e3b, accent: 0xd1fae5, dot: '#34d399', moveSpeed: 2.7 },
    { id: 'venom', name: 'Venom', skin: 0xc68642, shirt: 0x7c3aed, cap: 0x2e1065, accent: 0xede9fe, dot: '#a78bfa', moveSpeed: 3.0 },
    { id: 'volt', name: 'Volt', skin: 0xf5d0b0, shirt: 0xeab308, cap: 0x713f12, accent: 0xfef9c3, dot: '#facc15', moveSpeed: 2.5 },
    { id: 'comet', name: 'Comet', skin: 0xe8b48c, shirt: 0xdb2777, cap: 0x831843, accent: 0xfce7f3, dot: '#f472b6', moveSpeed: 3.8 },
  ]);

  const MOVE_KEY_MAP = Object.freeze({
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
  });

  const UP = new THREE.Vector3(0, 1, 0);
  const tmpV = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();
  const tmpV3 = new THREE.Vector3();

  let renderer = null;
  let scene = null;
  let camera = null;
  let cameraBase = new THREE.Vector3(0, 15.2, 20.2);
  let cameraLook = new THREE.Vector3(0, 0.8, 1.6);
  let glowTexture = null;
  let reticle = null;
  let reticleMat = null;
  let aimBeam = null;
  let aimMat = null;
  let parryHalo = null;
  let parryHaloMat = null;
  let aimRing = null;
  let aimRingMat = null;
  let aimRingInner = null;
  let trailLine = null;
  let trailGeometry = null;
  let trailHistory = [];
  const TRAIL_COUNT = 14;
  const particlePool = [];
  let throwerHandPos = new THREE.Vector3();

  const state = {
    active: false,
    initialized: false,
    rafId: 0,
    lastTime: 0,
    visualTime: 0,
    phase: 'idle', // idle | intro | waiting | windup | flight | gameover
    paused: false,
    introLeft: 0,
    introStep: 0,
    waitLeft: 0,
    windupLeft: 0,
    fighters: [],
    player: null,
    thrower: {
      group: null,
      armPivot: null,
      hand: null,
      target: null,
      appearT: 0,
      vanishT: 0,
      baseRy: 0,
    },
    ball: {
      mesh: null,
      glow: null,
      active: false,
      target: null,
      sourceId: null,
      speed: 0,
      hits: 0,
      pos: new THREE.Vector3(),
    },
    stats: { parries: 0, bestRally: 0, eliminations: 0, hitsTaken: 0 },
    result: null,
    parryCooldown: 0,
    cameraShake: 0,
    difficulty: 'medium',
    botsMove: true,
    aimTargetId: null,
    moveKeys: { up: false, down: false, left: false, right: false },
    joyX: 0,
    joyZ: 0,
    joyPointer: null,
    muted: false,
    audio: { ctx: null, master: null },
    debugThrowerTarget: null,
    debugBotParryResult: null,
    debugBotParryOverrides: {},
    debugParryTarget: null,
    reticleTargetId: null,
    hud: {
      bannerKey: '',
      heartsKey: '',
      statsKey: '',
      incomingKey: '',
      rosterKey: '',
      parryKey: '',
    },
  };

  const hexColor = (value) => `#${value.toString(16).padStart(6, '0')}`;

  /* ---------------------------------------------------------------------
     Difficulty + bot deflect planning
     --------------------------------------------------------------------- */

  function loadDifficulty() {
    try {
      const saved = window.localStorage.getItem(DIFFICULTY_KEY);
      if (saved && DIFFICULTIES[saved]) return saved;
    } catch {
      /* storage can be unavailable */
    }
    return 'medium';
  }

  function saveDifficulty(id) {
    try {
      window.localStorage.setItem(DIFFICULTY_KEY, id);
    } catch {
      /* storage can be unavailable */
    }
  }

  function currentDifficulty() {
    return DIFFICULTIES[state.difficulty] || DIFFICULTIES.medium;
  }

  function updateDifficultyUI() {
    if (!dom.difficulty) return;
    const info = currentDifficulty();
    const buttons = dom.difficulty.querySelectorAll('button[data-difficulty]');
    for (const btn of buttons) {
      const id = btn.dataset.difficulty;
      const active = id === state.difficulty;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    if (dom.difficultyDesc) dom.difficultyDesc.textContent = `${info.label} — ${info.desc}`;
    dom.difficulty.setAttribute('aria-label', `Bot difficulty: ${info.label}. ${info.desc}.`);
  }

  function setDifficulty(id) {
    if (!DIFFICULTIES[id]) return false;
    const changed = state.difficulty !== id;
    state.difficulty = id;
    saveDifficulty(id);
    updateDifficultyUI();
    // Apply the new skill live to a bot that is already waiting for the ball.
    if (state.initialized && state.phase === 'flight' && state.ball.active && state.ball.target
        && !state.ball.target.isPlayer && state.ball.target.alive
        && state.ball.target.parryPlan && !state.ball.target.parryPlan.swung) {
      planBotParry(state.ball.target);
    }
    if (changed && state.initialized && state.phase !== 'gameover' && state.phase !== 'idle') {
      // Small feedback only when it will not bury an incoming-ball warning.
      if (!(state.phase === 'flight' && state.ball.active && state.ball.target && state.ball.target.isPlayer)) {
        setBanner(`Bot skill: ${DIFFICULTIES[id].label} — ${DIFFICULTIES[id].desc}.`, '');
      }
    }
    return changed;
  }

  function loadBotsMove() {
    try {
      const saved = window.localStorage.getItem(BOTS_MOVE_KEY);
      if (saved === '0') return false;
      if (saved === '1') return true;
    } catch {
      /* storage can be unavailable */
    }
    return true;
  }

  function saveBotsMove(value) {
    try {
      window.localStorage.setItem(BOTS_MOVE_KEY, value ? '1' : '0');
    } catch {
      /* storage can be unavailable */
    }
  }

  function updateBotsMoveUI() {
    if (!dom.botsMoveBtn) return;
    const moving = state.botsMove;
    dom.botsMoveBtn.textContent = moving ? 'Move' : 'Still';
    dom.botsMoveBtn.classList.toggle('is-off', !moving);
    dom.botsMoveBtn.setAttribute('aria-pressed', String(moving));
    dom.botsMoveBtn.setAttribute('aria-label', moving
      ? 'Bots can move around — activate to make them stay still'
      : 'Bots stay still — activate to let them move around again');
    dom.botsMoveBtn.title = moving
      ? 'Bots move around (and sometimes choose to stay still) — click to make them stay still'
      : 'Bots stay still — click to let them move around again';
  }

  function setBotsMove(value, announce = true) {
    const next = Boolean(value);
    const changed = state.botsMove !== next;
    state.botsMove = next;
    saveBotsMove(next);
    if (state.initialized) {
      for (const f of state.fighters) {
        if (f.isPlayer || !f.alive) continue;
        if (next) {
          f.idle = true;
          f.moving = false;
          f.wanderTimer = Math.min(f.wanderTimer, 0.15 + Math.random() * 0.25);
        } else {
          f.idle = true;
          f.moving = false;
        }
      }
    }
    updateBotsMoveUI();
    if (changed && announce && state.initialized && state.phase !== 'gameover' && state.phase !== 'idle') {
      const incoming = state.phase === 'flight' && state.ball.active && state.ball.target && state.ball.target.isPlayer;
      if (!incoming) setBanner(next ? 'Bots can move again — and can choose to stay still.' : 'Bots will stay still!', '');
    }
    return changed;
  }

  // Rolls whether a bot will deflect the next ball sent to it, and when.
  function planBotParry(target) {
    let forced = state.debugBotParryResult;
    if (Object.prototype.hasOwnProperty.call(state.debugBotParryOverrides, target.def.id)) {
      forced = state.debugBotParryOverrides[target.def.id];
      delete state.debugBotParryOverrides[target.def.id];
    }
    const skill = currentDifficulty().skill;
    const willParry = typeof forced === 'boolean' ? forced : Math.random() < skill;
    target.parryPlan = {
      willParry,
      at: willParry ? 0.025 + Math.random() * 0.075 : -1,
      swung: false,
    };
    return target.parryPlan;
  }

  /* ---------------------------------------------------------------------
     Aiming: choose which living bot your next parry is sent to
     --------------------------------------------------------------------- */

  function aimableBots() {
    return state.fighters.filter((f) => !f.isPlayer && f.alive);
  }

  function currentAimTarget() {
    return state.fighters.find((f) => f.def.id === state.aimTargetId && f.alive && !f.isPlayer) || null;
  }

  function updateAimUI() {
    const target = currentAimTarget();
    if (dom.aimName) dom.aimName.textContent = target ? target.name : '—';
    if (dom.roster) {
      const cards = dom.roster.querySelectorAll('.bb-roster-card');
      for (const card of cards) {
        const isAim = Boolean(target && card.dataset.fighter === target.def.id);
        card.classList.toggle('is-aim', isAim);
        card.setAttribute('aria-pressed', String(isAim));
      }
    }
  }

  function setAimTarget(id, announce = false) {
    const target = state.fighters.find((f) => f.def.id === id && f.alive && !f.isPlayer);
    if (!target) return false;
    state.aimTargetId = target.def.id;
    updateAimUI();
    if (announce && state.active && state.phase !== 'gameover' && state.phase !== 'idle') {
      const incoming = state.phase === 'flight' && state.ball.active && state.ball.target && state.ball.target.isPlayer;
      if (!incoming) setBanner(`Aim locked on ${target.name}!`, 'lock');
    }
    return true;
  }

  function ensureAimTarget() {
    if (currentAimTarget()) {
      updateAimUI();
      return;
    }
    const bots = aimableBots();
    state.aimTargetId = bots.length ? bots[0].def.id : null;
    updateAimUI();
  }

  function cycleAim(dir) {
    const bots = aimableBots();
    if (!bots.length) return null;
    const idx = bots.findIndex((f) => f.def.id === state.aimTargetId);
    const next = idx === -1
      ? (dir > 0 ? 0 : bots.length - 1)
      : (idx + dir + bots.length) % bots.length;
    state.aimTargetId = bots[next].def.id;
    updateAimUI();
    if (state.active && state.phase !== 'gameover' && state.phase !== 'idle') {
      const incoming = state.phase === 'flight' && state.ball.active && state.ball.target && state.ball.target.isPlayer;
      if (!incoming) setBanner(`Aim locked on ${bots[next].name}!`, 'lock');
    }
    return bots[next].def.id;
  }

  /* ---------------------------------------------------------------------
     Small audio synth
     --------------------------------------------------------------------- */

  function ensureAudio() {
    if (state.muted) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!state.audio.ctx) {
        const ctx = new Ctx();
        const master = ctx.createGain();
        master.gain.value = 0.42;
        master.connect(ctx.destination);
        state.audio.ctx = ctx;
        state.audio.master = master;
      }
      if (state.audio.ctx.state === 'suspended') state.audio.ctx.resume().catch(() => {});
      return state.audio.ctx;
    } catch {
      return null;
    }
  }

  function tone(freq, dur, type = 'sine', vol = 0.08, slideTo = null, delay = 0) {
    const ctx = state.audio.ctx;
    if (!ctx || state.muted || ctx.state !== 'running') return;
    try {
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(state.audio.master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    } catch {
      /* audio is best-effort */
    }
  }

  function noiseBurst(dur, vol = 0.08, freq = 1400, q = 0.9, delay = 0) {
    const ctx = state.audio.ctx;
    if (!ctx || state.muted || ctx.state !== 'running') return;
    try {
      const t0 = ctx.currentTime + delay;
      const frames = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < frames; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, t0);
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(vol, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(state.audio.master);
      src.start(t0);
    } catch {
      /* audio is best-effort */
    }
  }

  const sfx = {
    count(step) {
      tone(step === 1 ? 660 : step === 2 ? 550 : 440, 0.13, 'triangle', 0.075);
    },
    appear() {
      tone(180, 0.3, 'sawtooth', 0.055, 78);
      tone(520, 0.22, 'triangle', 0.045, 260, 0.06);
      noiseBurst(0.28, 0.035, 900, 0.8);
    },
    throwBall() {
      noiseBurst(0.2, 0.085, 1700, 0.7);
      tone(720, 0.15, 'triangle', 0.055, 280);
    },
    whiff() {
      noiseBurst(0.15, 0.06, 900, 1.4);
    },
    parry(isPlayer) {
      tone(isPlayer ? 1046 : 880, 0.09, 'square', 0.055);
      tone(isPlayer ? 1568 : 1174, 0.16, 'triangle', 0.06, 1760, 0.03);
      noiseBurst(0.12, 0.05, 3200, 2.2);
    },
    hit(isPlayer) {
      tone(125, 0.28, 'sawtooth', isPlayer ? 0.14 : 0.1, 52);
      noiseBurst(0.22, 0.09, 420, 0.7);
    },
    out() {
      tone(360, 0.4, 'sawtooth', 0.07, 70);
      tone(180, 0.5, 'triangle', 0.06, 55, 0.06);
    },
    win() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.26, 'triangle', 0.09, null, i * 0.11));
      tone(1318.5, 0.45, 'square', 0.045, null, 0.46);
    },
    lose() {
      [392, 329.63, 261.63, 196].forEach((f, i) => tone(f, 0.3, 'sawtooth', 0.065, null, i * 0.13));
    },
  };

  /* ---------------------------------------------------------------------
     Scene, lights, arena
     --------------------------------------------------------------------- */

  function makeGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(255,228,150,0.85)');
    g.addColorStop(0.62, 'rgba(255,150,60,0.25)');
    g.addColorStop(1, 'rgba(255,110,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function buildLights() {
    scene.add(new THREE.HemisphereLight(0x9fc4ff, 0x1b1035, 1.2));

    const key = new THREE.DirectionalLight(0xfff1d0, 2.3);
    key.position.set(7, 17, 10);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 42;
    key.shadow.camera.left = -14;
    key.shadow.camera.right = 14;
    key.shadow.camera.top = 14;
    key.shadow.camera.bottom = -14;
    key.shadow.bias = -0.0008;
    scene.add(key);

    const cyan = new THREE.PointLight(0x38d6ff, 70, 30, 1.8);
    cyan.position.set(-9, 6, -3);
    scene.add(cyan);

    const pink = new THREE.PointLight(0xff4fa3, 55, 26, 1.8);
    pink.position.set(9, 5, 5);
    scene.add(pink);

    const warm = new THREE.PointLight(0xffc46b, 34, 20, 1.8);
    warm.position.set(0, 6.5, 1);
    scene.add(warm);
  }

  function buildArena() {
    // Outer ground.
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(46, 48),
      new THREE.MeshStandardMaterial({ color: 0x050919, roughness: 0.95, metalness: 0.05 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    scene.add(ground);

    // Main court.
    const court = new THREE.Mesh(
      new THREE.CircleGeometry(11.2, 72),
      new THREE.MeshStandardMaterial({ color: 0x17245c, roughness: 0.82, metalness: 0.18 })
    );
    court.rotation.x = -Math.PI / 2;
    court.receiveShadow = true;
    scene.add(court);

    const paintRing = (inner, outer, color, opacity, y = 0.012) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(inner, outer, 84),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = y;
      scene.add(ring);
      return ring;
    };

    paintRing(7.42, 7.56, 0x5fe6ff, 0.34);
    paintRing(5.96, 6.04, 0x7b8cff, 0.24);
    paintRing(3.02, 3.16, 0xff4fa3, 0.55);
    paintRing(10.94, 11.14, 0x4f8dff, 0.75);
    paintRing(11.16, 11.22, 0x9fe9ff, 0.55, 0.014);

    // Centre disc.
    const centre = new THREE.Mesh(
      new THREE.CircleGeometry(0.92, 32),
      new THREE.MeshBasicMaterial({ color: 0xff4fa3, transparent: true, opacity: 0.28, depthWrite: false })
    );
    centre.rotation.x = -Math.PI / 2;
    centre.position.y = 0.011;
    scene.add(centre);

    // Radial spokes.
    const spokeMat = new THREE.MeshBasicMaterial({ color: 0x3b56b8, transparent: true, opacity: 0.45, depthWrite: false });
    for (let i = 0; i < 6; i += 1) {
      const angle = (i * Math.PI) / 3;
      const spoke = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 7.8), spokeMat);
      spoke.rotation.x = -Math.PI / 2;
      spoke.rotation.z = -angle;
      spoke.position.set(Math.sin(angle) * 7.8, 0.011, Math.cos(angle) * 7.8);
      scene.add(spoke);
    }

    // Glowing outer rim.
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(11.3, 0.16, 10, 96),
      new THREE.MeshStandardMaterial({ color: 0x1c3a97, emissive: 0x2f7dff, emissiveIntensity: 0.9, roughness: 0.35, metalness: 0.4 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.08;
    scene.add(rim);

    // Light pylons around the arena + distant crowd band.
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x0c1535, roughness: 0.7, metalness: 0.35 });
    const bulbMats = [
      new THREE.MeshBasicMaterial({ color: 0x5fe6ff }),
      new THREE.MeshBasicMaterial({ color: 0xff5aa8 }),
      new THREE.MeshBasicMaterial({ color: 0xffd166 }),
    ];
    for (let i = 0; i < 6; i += 1) {
      const angle = (i * Math.PI) / 3 + Math.PI / 6;
      const r = 12.6;
      const px = Math.sin(angle) * r;
      const pz = Math.cos(angle) * r;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 3.2, 8), poleMat);
      pole.position.set(px, 1.6, pz);
      pole.castShadow = true;
      scene.add(pole);
      const bulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), bulbMats[i % bulbMats.length]);
      bulb.position.set(px, 3.5, pz);
      scene.add(bulb);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTexture,
        color: i % 3 === 0 ? 0x5fe6ff : i % 3 === 1 ? 0xff5aa8 : 0xffd166,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }));
      glow.scale.set(5.4, 5.4, 1);
      glow.position.set(px, 3.5, pz);
      scene.add(glow);
    }

    // Distant stand silhouettes.
    const standMat = new THREE.MeshStandardMaterial({ color: 0x080e27, roughness: 0.95, metalness: 0.05 });
    for (let i = 0; i < 28; i += 1) {
      const a = (i / 28) * Math.PI * 2;
      const r = 21 + (i % 3) * 1.4;
      const h = 1.3 + ((i * 37) % 9) * 0.22;
      const block = new THREE.Mesh(new THREE.BoxGeometry(2.6, h, 2.2), standMat);
      block.position.set(Math.sin(a) * r, h / 2 - 0.05, Math.cos(a) * r);
      block.rotation.y = a;
      scene.add(block);
    }

    // Star dome.
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const y = 12 + Math.random() * 34;
      const r = 26 + Math.random() * 24;
      starPositions[i * 3] = Math.cos(a) * r;
      starPositions[i * 3 + 1] = y;
      starPositions[i * 3 + 2] = Math.sin(a) * r;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0xcfe2ff,
      size: 0.22,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
      depthWrite: false,
    }));
    scene.add(stars);
  }

  /* ---------------------------------------------------------------------
     Fighters (you + bots), all holding a bat
     --------------------------------------------------------------------- */

  function makeFighterModel(def) {
    const root = new THREE.Group();

    const skinMat = new THREE.MeshStandardMaterial({ color: def.skin, roughness: 0.62 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: def.shirt, roughness: 0.52 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1b2440, roughness: 0.85 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x101728, roughness: 0.7 });
    const accentMat = new THREE.MeshStandardMaterial({
      color: def.accent,
      roughness: 0.4,
      metalness: 0.25,
      emissive: def.accent,
      emissiveIntensity: def.isPlayer ? 0.34 : 0.08,
    });
    const capMat = new THREE.MeshStandardMaterial({ color: def.cap, roughness: 0.6 });
    const batWood = new THREE.MeshStandardMaterial({ color: 0xefc27d, roughness: 0.44, metalness: 0.05 });
    const batGrip = new THREE.MeshStandardMaterial({ color: 0x2c1b13, roughness: 0.85 });

    // Legs + shoes.
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.14, 0.62, 10), pantsMat);
      leg.position.set(side * 0.17, 0.36, 0);
      leg.castShadow = true;
      root.add(leg);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.36), darkMat);
      shoe.position.set(side * 0.17, 0.08, 0.07);
      shoe.castShadow = true;
      root.add(shoe);
    }

    // Torso.
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.42, 5, 14), shirtMat);
    torso.position.y = 1.05;
    torso.scale.z = 0.82;
    torso.castShadow = true;
    root.add(torso);

    const chestPanel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.07), accentMat);
    chestPanel.position.set(0, 1.2, 0.275);
    root.add(chestPanel);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.335, 0.335, 0.08, 16), darkMat);
    belt.position.y = 0.76;
    belt.scale.z = 0.82;
    root.add(belt);

    // Head.
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 14), skinMat);
    head.position.y = 1.72;
    head.castShadow = true;
    root.add(head);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), darkMat);
      eye.position.set(side * 0.095, 1.76, 0.245);
      root.add(eye);
    }
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.025, 0.02), darkMat);
    mouth.position.set(0, 1.62, 0.265);
    root.add(mouth);

    // Cap + visor.
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), capMat);
    cap.position.y = 1.74;
    cap.castShadow = true;
    root.add(cap);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.24), capMat);
    visor.position.set(0, 1.79, 0.27);
    root.add(visor);

    // Left arm.
    const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.34, 4, 8), shirtMat);
    leftArm.position.set(-0.43, 1.2, 0.02);
    leftArm.rotation.z = -0.2;
    leftArm.castShadow = true;
    root.add(leftArm);
    const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), skinMat);
    leftHand.position.set(-0.48, 0.93, 0.03);
    root.add(leftHand);

    // Right arm rig with bat.
    const armPivot = new THREE.Group();
    armPivot.position.set(0.45, 1.34, 0.03);
    root.add(armPivot);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.3, 4, 8), shirtMat);
    sleeve.position.set(0, -0.2, 0.03);
    sleeve.castShadow = true;
    armPivot.add(sleeve);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), skinMat);
    hand.position.set(0, -0.41, 0.05);
    hand.castShadow = true;
    armPivot.add(hand);

    const bat = new THREE.Group();
    bat.position.set(0, -0.41, 0.07);
    bat.rotation.x = 0.52;
    armPivot.add(bat);

    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), batGrip);
    bat.add(knob);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.5, 10), batGrip);
    grip.position.y = 0.26;
    grip.castShadow = true;
    bat.add(grip);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.055, 0.92, 12), batWood);
    barrel.position.y = 0.92;
    barrel.castShadow = true;
    bat.add(barrel);
    const batBand = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.018, 6, 18), accentMat);
    batBand.rotation.x = Math.PI / 2;
    batBand.position.y = 1.27;
    bat.add(batBand);

    // Ground ring.
    const ringMat = new THREE.MeshBasicMaterial({
      color: def.isPlayer ? 0x5fe6ff : def.shirt,
      transparent: true,
      opacity: def.isPlayer ? 0.85 : 0.42,
      depthWrite: false,
    });
    const groundRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.035, 8, 36), ringMat);
    groundRing.rotation.x = Math.PI / 2;
    groundRing.position.y = 0.035;
    root.add(groundRing);

    // Player marker arrow.
    let marker = null;
    if (def.isPlayer) {
      marker = new THREE.Mesh(
        new THREE.ConeGeometry(0.15, 0.3, 4),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
      );
      marker.position.y = 2.85;
      marker.rotation.x = Math.PI;
      root.add(marker);
    }

    return { root, armPivot, bat, marker, groundRing, cap };
  }

  function buildFighters() {
    for (let i = 0; i < FIGHTER_DEFS.length; i += 1) {
      const def = FIGHTER_DEFS[i];
      const model = makeFighterModel(def);
      scene.add(model.root);
      const angle = (i * Math.PI * 2) / FIGHTER_DEFS.length;
      const baseX = Math.sin(angle) * CONFIG.arenaRadius;
      const baseZ = Math.cos(angle) * CONFIG.arenaRadius;
      const baseRy = Math.atan2(-baseX, -baseZ);
      model.root.position.set(baseX, 0, baseZ);
      model.root.rotation.y = baseRy;
      const maxHp = def.isPlayer ? CONFIG.playerHp : CONFIG.botHp;
      const fighter = {
        def,
        name: def.name,
        index: i,
        isPlayer: Boolean(def.isPlayer),
        root: model.root,
        armPivot: model.armPivot,
        bat: model.bat,
        marker: model.marker,
        groundRing: model.groundRing,
        baseX,
        baseZ,
        baseRy,
        posX: baseX,
        posZ: baseZ,
        moveDx: 0,
        moveDz: 0,
        moving: false,
        faceRy: baseRy,
        wanderX: baseX,
        wanderZ: baseZ,
        wanderTimer: 0.12 + i * 0.07,
        idle: true,
        moveSpeed: def.moveSpeed,
        armBaseX: 0.18,
        bobPhase: i * 1.17,
        hp: maxHp,
        maxHp,
        alive: true,
        elimT: 0,
        hitFlash: 0,
        swingT: -1,
        parryPlan: null,
        parries: 0,
        chestPos: new THREE.Vector3(),
        handPos: new THREE.Vector3(),
      };
      model.root.updateMatrixWorld(true);
      fighter.chestPos.set(0, 1.3, 0.22).applyMatrix4(model.root.matrixWorld);
      fighter.handPos.set(0.52, 1.22, 0.32).applyMatrix4(model.root.matrixWorld);
      state.fighters.push(fighter);
    }
    state.player = state.fighters[0];
  }

  /* ---------------------------------------------------------------------
     Mystery thrower
     --------------------------------------------------------------------- */

  function buildThrower() {
    const g = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: 0x1a1138, roughness: 0.62, metalness: 0.28 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x4c1d95, roughness: 0.45, emissive: 0x6d28d9, emissiveIntensity: 0.32 });
    const paleMat = new THREE.MeshStandardMaterial({ color: 0xdfe6ff, roughness: 0.5 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x7dffe8 });

    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.82, 9), coatMat);
    robe.position.y = 0.92;
    robe.castShadow = true;
    g.add(robe);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.08, 8, 20), trimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.48;
    g.add(collar);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), paleMat);
    head.position.y = 1.94;
    head.castShadow = true;
    g.add(head);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), eyeMat);
      eye.position.set(side * 0.085, 1.97, 0.2);
      g.add(eye);
    }

    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.055, 20), coatMat);
    brim.position.y = 2.13;
    g.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.29, 0.36, 14), coatMat);
    crown.position.y = 2.32;
    crown.castShadow = true;
    g.add(crown);
    const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.035, 6, 18), trimMat);
    hatBand.rotation.x = Math.PI / 2;
    hatBand.position.y = 2.2;
    g.add(hatBand);

    const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.4, 4, 8), coatMat);
    leftSleeve.position.set(-0.42, 1.3, 0.05);
    leftSleeve.rotation.z = -0.35;
    g.add(leftSleeve);

    const armPivot = new THREE.Group();
    armPivot.position.set(0.34, 1.6, 0.04);
    g.add(armPivot);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.38, 4, 8), coatMat);
    sleeve.position.set(0, 0, 0.25);
    sleeve.rotation.x = Math.PI / 2;
    armPivot.add(sleeve);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), paleMat);
    hand.position.set(0, 0, 0.54);
    armPivot.add(hand);
    const handAnchor = new THREE.Object3D();
    handAnchor.position.set(0, 0.05, 0.68);
    armPivot.add(handAnchor);

    const runeMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rune = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.055, 8, 44), runeMat);
    rune.rotation.x = Math.PI / 2;
    rune.position.y = 0.06;
    g.add(rune);
    const runeInner = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.03, 8, 36), runeMat);
    runeInner.rotation.x = Math.PI / 2;
    runeInner.position.y = 0.07;
    g.add(runeInner);

    g.visible = false;
    scene.add(g);

    state.thrower.group = g;
    state.thrower.armPivot = armPivot;
    state.thrower.hand = handAnchor;
    state.thrower.rune = rune;
    state.thrower.runeInner = runeInner;
  }

  /* ---------------------------------------------------------------------
     Ball, reticle, aim beam, parry halo, trail, particles
     --------------------------------------------------------------------- */

  function buildBall() {
    const ballGroup = new THREE.Group();
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 22, 16),
      new THREE.MeshStandardMaterial({
        color: 0xfff6e2,
        emissive: 0xffb84d,
        emissiveIntensity: 0.85,
        roughness: 0.35,
        metalness: 0.08,
      })
    );
    sphere.castShadow = true;
    ballGroup.add(sphere);
    const seamMat = new THREE.MeshBasicMaterial({ color: 0xe63946 });
    const seamA = new THREE.Mesh(new THREE.TorusGeometry(0.262, 0.014, 6, 26), seamMat);
    ballGroup.add(seamA);
    const seamB = new THREE.Mesh(new THREE.TorusGeometry(0.262, 0.014, 6, 26), seamMat);
    seamB.rotation.y = Math.PI / 2;
    ballGroup.add(seamB);
    ballGroup.visible = false;
    scene.add(ballGroup);
    state.ball.mesh = ballGroup;

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffd27a,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }));
    glow.scale.set(2.3, 2.3, 1);
    glow.visible = false;
    scene.add(glow);
    state.ball.glow = glow;

    const light = new THREE.PointLight(0xffd27a, 18, 7, 1.8);
    ballGroup.add(light);

    // Trail line.
    trailGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(TRAIL_COUNT * 3);
    trailGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    trailLine = new THREE.Line(
      trailGeometry,
      new THREE.LineBasicMaterial({
        color: 0xffd27a,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    trailLine.frustumCulled = false;
    trailLine.visible = false;
    scene.add(trailLine);
    for (let i = 0; i < TRAIL_COUNT; i += 1) trailHistory.push(new THREE.Vector3());
  }

  function resetTrail(pos) {
    for (let i = 0; i < TRAIL_COUNT; i += 1) trailHistory[i].copy(pos);
    updateTrailGeometry();
  }

  function updateTrail(pos) {
    for (let i = TRAIL_COUNT - 1; i > 0; i -= 1) trailHistory[i].copy(trailHistory[i - 1]);
    trailHistory[0].copy(pos);
    updateTrailGeometry();
  }

  function updateTrailGeometry() {
    const attr = trailGeometry.getAttribute('position');
    for (let i = 0; i < TRAIL_COUNT; i += 1) {
      const p = trailHistory[i];
      attr.setXYZ(i, p.x, p.y, p.z);
    }
    attr.needsUpdate = true;
  }

  function buildReticle() {
    reticle = new THREE.Group();
    reticleMat = new THREE.MeshBasicMaterial({
      color: 0xff9f43,
      transparent: true,
      opacity: 0.95,
      depthTest: false,
      depthWrite: false,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.05, 8, 30), reticleMat);
    ringA.rotation.x = Math.PI / 2;
    reticle.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 8, 26), reticleMat);
    ringB.rotation.x = Math.PI / 2;
    ringB.position.y = 0.2;
    reticle.add(ringB);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), reticleMat);
    gem.position.y = 0.44;
    reticle.add(gem);
    const pointer = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 4), reticleMat);
    pointer.position.y = -0.34;
    pointer.rotation.x = Math.PI;
    reticle.add(pointer);
    reticle.traverse((obj) => { obj.renderOrder = 20; });
    reticle.visible = false;
    scene.add(reticle);

    aimMat = new THREE.MeshBasicMaterial({
      color: 0xff4d8d,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    aimBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 8, 1, true), aimMat);
    aimBeam.visible = false;
    scene.add(aimBeam);

    parryHaloMat = new THREE.MeshBasicMaterial({
      color: 0x5fe6ff,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });
    parryHalo = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.05, 8, 56), parryHaloMat);
    parryHalo.renderOrder = 18;
    parryHalo.visible = false;
    scene.add(parryHalo);

    // Gold floor ring marking the bot your next parry will be aimed at.
    aimRingMat = new THREE.MeshBasicMaterial({
      color: 0xffe066,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    aimRing = new THREE.Group();
    const aimOuter = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.05, 8, 48), aimRingMat);
    aimOuter.rotation.x = Math.PI / 2;
    aimRing.add(aimOuter);
    aimRingInner = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.03, 8, 36), aimRingMat);
    aimRingInner.rotation.x = Math.PI / 2;
    aimRing.add(aimRingInner);
    const aimPointer = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 4), aimRingMat);
    aimPointer.position.y = 0.16;
    aimPointer.rotation.x = Math.PI;
    aimRing.add(aimPointer);
    aimRing.visible = false;
    scene.add(aimRing);
  }

  function buildParticles() {
    const geo = new THREE.OctahedronGeometry(0.12, 0);
    for (let i = 0; i < 84; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      scene.add(mesh);
      particlePool.push({
        mesh,
        mat,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        baseScale: 1,
        gravity: 5,
        spin: 0,
      });
    }
  }

  function spawnBurst(pos, color, count = 12, speed = 5, life = 0.5, size = 0.12, gravity = 5) {
    let spawned = 0;
    for (const p of particlePool) {
      if (spawned >= count) break;
      if (p.life > 0) continue;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.2) * 1.4;
      const r = Math.random() * 0.5 + 0.5;
      p.mesh.visible = true;
      p.mesh.position.copy(pos);
      p.vel.set(Math.cos(a) * speed * r, y * speed * 0.7 + 1.1, Math.sin(a) * speed * r);
      p.maxLife = life * (0.65 + Math.random() * 0.6);
      p.life = p.maxLife;
      p.gravity = gravity;
      p.baseScale = (size / 0.12) * (0.6 + Math.random() * 0.8);
      p.spin = (Math.random() * 2 - 1) * 9;
      p.mat.color.setHex(color);
      p.mat.opacity = 1;
      p.mesh.scale.setScalar(p.baseScale);
      p.mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      spawned += 1;
    }
  }

  function clearParticles() {
    for (const p of particlePool) {
      p.life = 0;
      p.mesh.visible = false;
    }
  }

  function updateParticles(dt) {
    for (const p of particlePool) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.life = 0;
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.vel.multiplyScalar(Math.max(0, 1 - 1.7 * dt));
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.spin * dt;
      p.mesh.rotation.z += p.spin * 0.7 * dt;
      const k = p.life / p.maxLife;
      p.mat.opacity = Math.min(1, k * 1.4);
      p.mesh.scale.setScalar(p.baseScale * (0.35 + 0.65 * k));
    }
  }

  /* ---------------------------------------------------------------------
     Init / resize / lifecycle
     --------------------------------------------------------------------- */

  function showWebglError() {
    if (dom.error) dom.error.hidden = false;
    if (dom.canvas) dom.canvas.style.display = 'none';
  }

  function init() {
    if (state.initialized) return true;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: true, powerPreference: 'high-performance' });
    } catch {
      showWebglError();
      return false;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070b22);
    scene.fog = new THREE.Fog(0x070b22, 26, 62);

    camera = new THREE.PerspectiveCamera(43, 1, 0.1, 140);
    camera.position.copy(cameraBase);
    camera.lookAt(cameraLook);

    glowTexture = makeGlowTexture();

    buildLights();
    buildArena();
    buildFighters();
    buildThrower();
    buildBall();
    buildReticle();
    buildParticles();
    bindEvents();

    state.difficulty = loadDifficulty();
    state.botsMove = loadBotsMove();
    updateDifficultyUI();
    updateBotsMoveUI();
    state.initialized = true;
    resizeRenderer();
    resetMatch();
    return true;
  }

  function resizeRenderer() {
    if (!renderer || !camera || !dom.shell) return;
    const w = Math.max(1, dom.shell.clientWidth);
    const h = Math.max(1, dom.shell.clientHeight);
    const aspect = w / h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = aspect;
    if (aspect < 0.78) {
      camera.fov = 56;
      cameraBase.set(0, 26.5, 31.5);
      cameraLook.set(0, 0.4, 1.4);
    } else if (aspect < 1.2) {
      camera.fov = 49;
      cameraBase.set(0, 18.0, 23.2);
      cameraLook.set(0, 0.6, 1.5);
    } else if (aspect > 1.9) {
      camera.fov = 39;
      cameraBase.set(0, 14.2, 18.8);
      cameraLook.set(0, 0.7, 2.25);
    } else {
      camera.fov = 42;
      cameraBase.set(0, 15.2, 20.2);
      cameraLook.set(0, 0.8, 1.6);
    }
    camera.updateProjectionMatrix();
    camera.position.copy(cameraBase);
    camera.lookAt(cameraLook);
  }

  function frame(now) {
    if (!state.active) {
      state.rafId = 0;
      return;
    }
    state.rafId = window.requestAnimationFrame(frame);
    const rawDt = state.lastTime ? (now - state.lastTime) / 1000 : 0;
    state.lastTime = now;
    const dt = Math.min(CONFIG.maxDt, Math.max(0, rawDt));
    if (!state.paused) update(dt);
    else updateCamera(0);
    renderer.render(scene, camera);
  }

  /* ---------------------------------------------------------------------
     Match flow
     --------------------------------------------------------------------- */

  function retriggerPop(el) {
    if (!el) return;
    el.classList.remove('is-pop');
    void el.offsetWidth;
    el.classList.add('is-pop');
  }

  function setBanner(text, tone = '') {
    if (!dom.banner) return;
    const key = `${text}|${tone}`;
    if (state.hud.bannerKey === key) return;
    state.hud.bannerKey = key;
    dom.banner.textContent = text;
    dom.banner.dataset.tone = tone;
    retriggerPop(dom.banner);
  }

  function ordinal(n) {
    const v = Math.round(n);
    const mod100 = v % 100;
    if (mod100 >= 11 && mod100 <= 13) return `${v}th`;
    if (v % 10 === 1) return `${v}st`;
    if (v % 10 === 2) return `${v}nd`;
    if (v % 10 === 3) return `${v}rd`;
    return `${v}th`;
  }

  function updateHeartsHud() {
    const player = state.player;
    if (!player || !dom.playerHearts) return;
    const hp = Math.max(0, player.hp);
    const max = player.maxHp;
    const key = `${hp}/${max}`;
    if (state.hud.heartsKey !== key) {
      state.hud.heartsKey = key;
      dom.playerHearts.innerHTML = Array.from({ length: max }, (_, i) => (
        `<span class="bb-heart${i < hp ? ' is-full' : ''}" aria-hidden="true">${i < hp ? '♥' : '♡'}</span>`
      )).join('');
      dom.playerHearts.setAttribute('aria-label', `${hp} of ${max} hearts left`);
    }
    const statsKey = `${state.stats.parries}|${state.stats.bestRally}|${state.stats.hitsTaken}|${state.fighters.filter((f) => f.alive).length}`;
    if (state.hud.statsKey !== statsKey) {
      state.hud.statsKey = statsKey;
      dom.parries.textContent = String(state.stats.parries);
      dom.bestRally.textContent = String(state.stats.bestRally);
      dom.alive.textContent = String(state.fighters.filter((f) => f.alive).length);
    }
  }

  function updateRoster() {
    if (!dom.roster) return;
    state.hud.rosterKey = '';
    dom.roster.innerHTML = state.fighters.map((f) => {
      const hearts = Array.from({ length: f.maxHp }, (_, i) => (
        `<span class="bb-roster-heart${i < f.hp ? ' is-full' : ''}"></span>`
      )).join('');
      const label = f.alive ? `${f.def.name}: ${f.hp} of ${f.maxHp} hearts` : `${f.def.name}: out`;
      return `
        <button class="bb-roster-card${f.isPlayer ? ' is-player' : ''}${f.alive ? '' : ' is-out'}" type="button" data-fighter="${f.def.id}" role="listitem" aria-label="${label}" aria-pressed="false">
          <span class="bb-roster-dot" style="--dot:${f.def.dot}"></span>
          <span class="bb-roster-name">${f.def.name}</span>
          <span class="bb-roster-hearts" aria-hidden="true">${hearts}</span>
          <span class="bb-roster-aim" aria-hidden="true">◎</span>
          <span class="bb-roster-out" aria-hidden="true">OUT</span>
        </button>
      `;
    }).join('');
    applyRosterTarget();
    updateAimUI();
  }

  function applyRosterTarget() {
    if (!dom.roster) return;
    const cards = dom.roster.querySelectorAll('.bb-roster-card');
    for (const card of cards) {
      card.classList.toggle('is-target', card.dataset.fighter === state.reticleTargetId);
    }
  }

  function updateRosterTarget(id) {
    state.reticleTargetId = id || null;
    applyRosterTarget();
  }

  function updatePauseButton() {
    if (!dom.pauseBtn) return;
    const canPause = state.active && !state.paused && state.phase !== 'gameover' && state.phase !== 'idle';
    dom.pauseBtn.disabled = state.paused || !canPause;
    dom.pauseBtn.classList.toggle('is-paused', state.paused);
    dom.pauseBtn.setAttribute('aria-label', state.paused ? 'Resume game' : 'Pause game');
    dom.pauseBtn.title = state.paused ? 'Resume (P)' : 'Pause (P)';
  }

  function updateMuteButton() {
    if (!dom.muteBtn) return;
    dom.muteBtn.classList.toggle('is-muted', state.muted);
    dom.muteBtn.setAttribute('aria-pressed', String(state.muted));
    dom.muteBtn.setAttribute('aria-label', state.muted ? 'Unmute sound' : 'Mute sound');
    dom.muteBtn.title = state.muted ? 'Unmute sound' : 'Mute sound';
  }

  function updateDynamicHud(force = false) {
    let incomingVisible = false;
    let inWindow = false;
    const cooling = state.parryCooldown > 0.001;
    if (state.phase === 'flight' && state.ball.active && state.ball.target && state.ball.target.alive && state.player.alive) {
      if (state.ball.target.isPlayer) {
        incomingVisible = true;
        const dist = state.ball.pos.distanceTo(state.player.chestPos);
        const tti = dist / Math.max(0.01, state.ball.speed);
        inWindow = tti <= CONFIG.parryWindow;
      }
    }
    const cdTenths = cooling ? Math.ceil(state.parryCooldown * 10) : 0;
    const parryKey = `${incomingVisible}|${inWindow}|${cooling}|${cdTenths}`;
    if (force || state.hud.parryKey !== parryKey) {
      state.hud.parryKey = parryKey;
      const live = incomingVisible && inWindow && !cooling;
      if (dom.incoming) {
        dom.incoming.hidden = !incomingVisible;
        dom.incoming.classList.toggle('is-live', live);
        dom.incoming.classList.toggle('is-cooling', incomingVisible && cooling);
      }
      if (dom.incomingKicker) {
        dom.incomingKicker.textContent = cooling && incomingVisible
          ? 'DEFLECT COOLDOWN'
          : inWindow ? 'NOW!' : 'Incoming…';
      }
      if (dom.incomingText) {
        dom.incomingText.textContent = cooling && incomingVisible
          ? 'BRACE YOURSELF!'
          : inWindow ? 'CLICK TO PARRY!' : 'GET READY TO CLICK';
      }
      if (dom.parryBtn) {
        dom.parryBtn.classList.toggle('is-incoming', incomingVisible);
        dom.parryBtn.classList.toggle('is-live', live);
        dom.parryBtn.classList.toggle('is-cooling', cooling);
        if (cooling) {
          dom.parryBtn.setAttribute('aria-label', `Parry the ball — deflect cooldown ${(cdTenths / 10).toFixed(1)} seconds left`);
        } else {
          dom.parryBtn.setAttribute('aria-label', incomingVisible && inWindow ? 'Parry the ball now!' : 'Parry the ball');
        }
      }
      if (dom.parryCd) dom.parryCd.textContent = cooling ? (cdTenths / 10).toFixed(1) : '';
    }
  }

  function updateFighterAnchors(fighter) {
    fighter.root.updateMatrixWorld(true);
    fighter.chestPos.set(0, 1.3, 0.22).applyMatrix4(fighter.root.matrixWorld);
    fighter.handPos.set(0.54, 1.22, 0.34).applyMatrix4(fighter.root.matrixWorld);
  }

  function updateThrowerAnchor() {
    const t = state.thrower;
    if (!t.group || !t.group.visible) return;
    t.group.updateMatrixWorld(true);
    t.hand.getWorldPosition(throwerHandPos);
  }

  function resetMatch() {
    if (!state.initialized) return;
    state.phase = 'intro';
    state.paused = false;
    state.introLeft = CONFIG.introTime;
    state.introStep = 0;
    state.waitLeft = 0;
    state.windupLeft = 0;
    state.parryCooldown = 0;
    state.cameraShake = 0;
    state.result = null;
    state.moveKeys = { up: false, down: false, left: false, right: false };
    state.joyX = 0;
    state.joyZ = 0;
    state.joyPointer = null;
    resetJoystickVisual();
    state.aimTargetId = null;
    state.reticleTargetId = null;
    state.stats = { parries: 0, bestRally: 0, eliminations: 0, hitsTaken: 0 };
    state.debugThrowerTarget = null;
    state.debugBotParryResult = null;
    state.debugBotParryOverrides = {};
    state.debugParryTarget = null;

    state.ball.active = false;
    state.ball.target = null;
    state.ball.sourceId = null;
    state.ball.speed = 0;
    state.ball.hits = 0;
    state.ball.mesh.visible = false;
    state.ball.glow.visible = false;
    trailLine.visible = false;

    state.thrower.target = null;
    state.thrower.appearT = 0;
    state.thrower.vanishT = 0;
    state.thrower.group.visible = false;
    state.thrower.group.position.set(0, 0, 0);
    state.thrower.group.scale.setScalar(1);
    state.thrower.group.rotation.set(0, 0, 0);

    reticle.visible = false;
    aimBeam.visible = false;
    parryHalo.visible = false;
    if (aimRing) aimRing.visible = false;
    clearParticles();

    dom.gameover.hidden = true;
    dom.gameover.classList.remove('is-visible');
    dom.pause.hidden = true;
    dom.pause.classList.remove('is-visible');
    dom.countdown.hidden = false;
    dom.countdownNum.textContent = '3';
    dom.countdownNum.classList.remove('is-pop');
    if (dom.incoming) {
      dom.incoming.hidden = true;
      dom.incoming.classList.remove('is-live');
    }
    if (dom.parryBtn) dom.parryBtn.classList.remove('is-incoming', 'is-live', 'is-cooling');

    for (const f of state.fighters) {
      f.hp = f.maxHp;
      f.alive = true;
      f.elimT = 0;
      f.hitFlash = 0;
      f.swingT = -1;
      f.parryPlan = null;
      f.parries = 0;
      f.posX = f.baseX;
      f.posZ = f.baseZ;
      f.moveDx = 0;
      f.moveDz = 0;
      f.moving = false;
      f.faceRy = f.baseRy;
      f.wanderX = f.baseX;
      f.wanderZ = f.baseZ;
      f.wanderTimer = 0.12 + f.index * 0.07;
      f.idle = true;
      f.root.visible = true;
      f.root.scale.setScalar(1);
      f.root.position.set(f.baseX, 0.025, f.baseZ);
      f.root.rotation.set(0, f.baseRy, 0);
      f.armPivot.rotation.set(f.armBaseX, 0, 0);
      if (f.marker) f.marker.visible = true;
      f.groundRing.visible = true;
      updateFighterAnchors(f);
    }

    state.hud.bannerKey = '';
    state.hud.heartsKey = '';
    state.hud.statsKey = '';
    state.hud.incomingKey = '';
    state.hud.parryKey = '';
    state.hud.rosterKey = '';

    updateRoster();
    updateRosterTarget(null);
    ensureAimTarget();
    updateHeartsHud();
    updateBanner('Get ready…', '');
    updateDynamicHud(true);
    updateDifficultyUI();
    updateBotsMoveUI();
    updatePauseButton();
    updateCamera(0);

    // Countdown starts at 3 immediately.
    state.introStep = 3;
    state.hud.bannerKey = '';
    setBanner('Get ready…', '');
  }

  // Alias helper so resetMatch can call setBanner before definition ordering is an issue.
  function updateBanner(text, tone) {
    setBanner(text, tone);
  }

  function beginWaiting(delay) {
    state.phase = 'waiting';
    state.waitLeft = delay;
    state.thrower.target = null;
    state.ball.active = false;
    state.ball.target = null;
    state.ball.sourceId = null;
    if (state.ball.mesh) state.ball.mesh.visible = false;
    if (state.ball.glow) state.ball.glow.visible = false;
    if (trailLine) trailLine.visible = false;
    if (reticle) reticle.visible = false;
    if (aimBeam) aimBeam.visible = false;
    if (parryHalo) parryHalo.visible = false;
    updateRosterTarget(null);
    updateDynamicHud(true);
  }

  function chooseThrowerTarget() {
    const alive = state.fighters.filter((f) => f.alive);
    if (!alive.length) return null;
    if (state.debugThrowerTarget) {
      const forced = alive.find((f) => f.def.id === state.debugThrowerTarget);
      if (forced) return forced;
    }
    return alive[Math.floor(Math.random() * alive.length)];
  }

  function spawnThrower() {
    const alive = state.fighters.filter((f) => f.alive);
    if (alive.length <= 1) return;
    const target = chooseThrowerTarget();
    if (!target) return;

    const t = state.thrower;
    t.target = target;
    t.appearT = 0;
    t.vanishT = 0;
    t.baseRy = Math.atan2(target.root.position.x, target.root.position.z);
    t.group.visible = true;
    t.group.position.set(0, -1.2, 0);
    t.group.scale.setScalar(0.15);
    t.group.rotation.set(0, t.baseRy, 0);
    t.armPivot.rotation.x = 0.22;

    state.windupLeft = CONFIG.throwerWindup;
    state.phase = 'windup';

    spawnBurst(tmpV.set(0, 0.65, 0), 0xa855f7, 22, 5.5, 0.7, 0.15, 3.5);
    playRuneBurst();
    sfx.appear();

    showReticle(target);
    updateRosterTarget(target.def.id);
    const label = target.isPlayer ? 'YOU' : target.name;
    setBanner(`A mystery thrower appears — locked onto ${label}!`, target.isPlayer ? 'danger' : 'lock');
    updateFighterAnchors(target);
    updateDynamicHud(true);
  }

  function showReticle(target) {
    if (!reticle || !target) return;
    reticle.visible = true;
    reticle.userData.target = target;
    reticleMat.color.setHex(target.isPlayer ? 0x5fe6ff : 0xff9f43);
  }

  function playRuneBurst() {
    // Visual only: small ring of sparks around the thrower.
    spawnBurst(tmpV.set(0.6, 0.2, 0.4), 0x5fe6ff, 8, 3.2, 0.55, 0.11, 1.5);
  }

  function updateWindup(dt) {
    const t = state.thrower;
    state.windupLeft -= dt;
    t.appearT += dt;

    const appearK = Math.min(1, t.appearT / 0.32);
    const ease = 1 - Math.pow(1 - appearK, 3);
    t.group.position.y = -1.2 * (1 - ease);
    const baseScale = 0.15 + 0.85 * ease + Math.sin(appearK * Math.PI) * 0.07;
    t.group.scale.setScalar(baseScale);

    const windK = 1 - Math.max(0, Math.min(1, state.windupLeft / CONFIG.throwerWindup));
    t.armPivot.rotation.x = 0.22 - windK * 1.0 + Math.sin(windK * Math.PI * 5) * 0.035;
    t.group.rotation.y = t.baseRy + Math.sin(windK * Math.PI * 3) * 0.1;
    if (t.rune) {
      t.rune.rotation.z += dt * 1.8;
      t.runeInner.rotation.z -= dt * 2.6;
      const s = 0.92 + windK * 0.16 + Math.sin(state.visualTime * 9) * 0.03;
      t.rune.scale.setScalar(s);
      t.runeInner.scale.setScalar(1.1 - windK * 0.2);
    }

    updateThrowerAnchor();
    if (t.target) {
      t.target.root.updateMatrixWorld(true);
      const targetPos = tmpV.copy(t.target.chestPos);
      // Hold the ball in the thrower's raised hand.
      state.ball.pos.copy(throwerHandPos);
      state.ball.mesh.position.copy(throwerHandPos);
      state.ball.mesh.rotation.y += dt * 6;
      state.ball.mesh.rotation.x = 0.5;
      state.ball.mesh.visible = true;
      state.ball.glow.position.copy(throwerHandPos);
      state.ball.glow.visible = true;
      trailLine.visible = false;
      const pulse = 1.3 + windK * 1.3 + Math.sin(state.visualTime * 16) * 0.18;
      state.ball.glow.scale.set(pulse * 1.5, pulse * 1.5, 1);
      updateAimBeam(throwerHandPos, targetPos);
    }

    if (state.windupLeft <= 0) throwFromThrower();
  }

  function updateAimBeam(from, to) {
    if (!aimBeam) return;
    aimBeam.visible = true;
    tmpV2.subVectors(to, from);
    const len = tmpV2.length();
    if (len < 0.001) return;
    aimBeam.position.copy(from).addScaledVector(tmpV2, 0.5);
    aimBeam.quaternion.setFromUnitVectors(UP, tmpV2.normalize());
    aimBeam.scale.set(1.3, len, 1.3);
    aimMat.opacity = 0.55 + Math.sin(state.visualTime * 20) * 0.22;
  }

  function throwFromThrower() {
    const t = state.thrower;
    const target = t.target;
    if (!target || !target.alive) {
      beginWaiting(CONFIG.waitingDelay);
      return;
    }
    updateThrowerAnchor();
    const from = throwerHandPos.clone();
    from.y += 0.04;

    state.ball.active = true;
    state.ball.hits = 0;
    state.ball.speed = CONFIG.ballBaseSpeed;
    state.ball.pos.copy(from);
    state.phase = 'flight';
    t.vanishT = 0.0001;
    aimBeam.visible = false;
    spawnBurst(from, 0xffd166, 11, 5, 0.42, 0.12, 2);
    spawnBurst(tmpV.set(0, 0.9, 0), 0xa855f7, 12, 4.2, 0.5, 0.15, 1.5);
    sfx.throwBall();
    setBallTarget(target, 'thrower', from);
    if (target.isPlayer) setBanner('INCOMING! Click when the ring closes!', 'danger');
    else setBanner(`The thrower fires at ${target.name}!`, 'lock');
  }

  function updateThrowerVanish(dt) {
    const t = state.thrower;
    if (t.vanishT <= 0) return;
    t.vanishT += dt;
    const k = Math.min(1, t.vanishT / CONFIG.throwerVanish);
    t.group.scale.setScalar(Math.max(0.001, 1 - k));
    t.group.rotation.y += dt * 18;
    t.group.position.y = Math.sin(k * Math.PI) * 0.5;
    if (k >= 1) {
      t.group.visible = false;
      t.group.scale.setScalar(1);
      t.group.position.set(0, 0, 0);
      t.vanishT = 0;
    }
  }

  function setBallTarget(target, sourceId, fromPos) {
    state.ball.active = true;
    state.ball.target = target;
    state.ball.sourceId = sourceId;
    state.ball.pos.copy(fromPos);
    state.ball.mesh.position.copy(fromPos);
    state.ball.mesh.visible = true;
    state.ball.mesh.rotation.set(0.3, 0, 0);
    state.ball.glow.position.copy(fromPos);
    state.ball.glow.visible = true;
    state.ball.glow.scale.set(2.3, 2.3, 1);
    resetTrail(fromPos);
    trailLine.visible = true;

    target.parryPlan = null;
    if (!target.isPlayer) planBotParry(target);
    showReticle(target);
    updateRosterTarget(target.def.id);
    updateDynamicHud(true);
  }

  function chooseNextTarget(parrier) {
    const alive = state.fighters.filter((f) => f.alive && f !== parrier);
    if (!alive.length) return null;
    if (state.debugParryTarget) {
      const forced = alive.find((f) => f.def.id === state.debugParryTarget);
      state.debugParryTarget = null;
      if (forced) return forced;
    }
    if (parrier.isPlayer) {
      // Your bat sends the ball to whichever living bot you have aimed at;
      // if that target is gone, auto-lock the next living bot.
      const aimed = currentAimTarget();
      if (aimed) return aimed;
      ensureAimTarget();
      return currentAimTarget() || alive[Math.floor(Math.random() * alive.length)];
    }
    let pool = alive;
    // Bots leave you alone while your deflect is cooling down if they have
    // another bot to pick on.
    if (state.parryCooldown > 0.001) {
      const botsOnly = alive.filter((f) => !f.isPlayer);
      if (botsOnly.length) pool = botsOnly;
    }
    const prev = state.ball.sourceId;
    if (pool.length > 1 && prev && prev !== 'thrower') {
      const noBack = pool.filter((f) => f.def.id !== prev);
      if (noBack.length) pool = noBack;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function swingFighter(fighter) {
    if (!fighter || !fighter.alive) return;
    fighter.swingT = 0;
  }

  function parryBall(fighter) {
    if (!state.ball.active || !fighter || !fighter.alive) return;
    const next = chooseNextTarget(fighter);
    if (!next) {
      hitTarget(fighter);
      return;
    }
    state.ball.hits += 1;
    fighter.parries += 1;
    if (fighter.isPlayer) state.stats.parries += 1;
    state.stats.bestRally = Math.max(state.stats.bestRally, state.ball.hits);
    state.ball.speed = Math.min(CONFIG.ballMaxSpeed, state.ball.speed + CONFIG.ballSpeedStep);

    swingFighter(fighter);
    const dir = tmpV2.subVectors(next.chestPos, fighter.chestPos).normalize().clone();
    const from = fighter.chestPos.clone().addScaledVector(dir, 0.66);
    from.y += 0.1;
    spawnBurst(fighter.chestPos.clone().addScaledVector(dir, 0.4), fighter.def.accent, 14, 6.5, 0.48, 0.105, 3);
    if (fighter.isPlayer) spawnBurst(fighter.chestPos, 0x5fe6ff, 10, 4.4, 0.42, 0.095, 1.5);
    state.cameraShake = Math.max(state.cameraShake, fighter.isPlayer ? 0.24 : 0.09);
    sfx.parry(fighter.isPlayer);

    state.ball.sourceId = fighter.def.id;
    setBallTarget(next, fighter.def.id, from);

    if (fighter.isPlayer) setBanner(`PARRY! Auto-locked onto ${next.name}!`, 'good');
    else if (next.isPlayer) setBanner(`${fighter.name} batted it straight at YOU — click to parry!`, 'danger');
    else setBanner(`${fighter.name} parried → ${next.name}!`, 'lock');
    updateHeartsHud();
  }

  function updateFlight(dt) {
    const ball = state.ball;
    if (!ball.active || !ball.target) return;
    const target = ball.target;
    if (!target.alive) {
      ball.active = false;
      ball.target = null;
      if (ball.mesh) ball.mesh.visible = false;
      if (ball.glow) ball.glow.visible = false;
      if (trailLine) trailLine.visible = false;
      beginWaiting(CONFIG.waitingDelay);
      return;
    }
    tmpV2.subVectors(target.chestPos, ball.pos);
    const dist = tmpV2.length();
    const timeToImpact = dist / Math.max(0.01, ball.speed);

    if (!target.isPlayer && target.parryPlan && target.parryPlan.willParry && !target.parryPlan.swung && timeToImpact <= target.parryPlan.at) {
      target.parryPlan.swung = true;
      parryBall(target);
      return;
    }

    const step = Math.min(dist, ball.speed * dt);
    if (dist > 0.0001) {
      tmpV2.multiplyScalar(step / dist);
      ball.pos.add(tmpV2);
    }
    ball.mesh.position.copy(ball.pos);
    ball.mesh.rotation.x += dt * 10;
    ball.mesh.rotation.y += dt * 6;
    ball.glow.position.copy(ball.pos);
    updateTrail(ball.pos);

    if (dist - step <= 0.05) hitTarget(target);
  }

  function hitTarget(fighter) {
    const ball = state.ball;
    ball.active = false;
    ball.target = null;
    ball.sourceId = null;
    if (ball.mesh) ball.mesh.visible = false;
    if (ball.glow) ball.glow.visible = false;
    if (trailLine) trailLine.visible = false;
    if (reticle) reticle.visible = false;
    if (aimBeam) aimBeam.visible = false;
    if (parryHalo) parryHalo.visible = false;
    updateRosterTarget(null);

    fighter.hp = Math.max(0, fighter.hp - 1);
    fighter.hitFlash = 0.45;
    fighter.parryPlan = null;
    if (fighter.isPlayer) state.stats.hitsTaken += 1;
    updateRoster();
    state.cameraShake = Math.max(state.cameraShake, fighter.isPlayer ? 0.8 : 0.42);
    spawnBurst(fighter.chestPos, 0xff5a36, 20, 7.5, 0.62, 0.13, 7);
    spawnBurst(fighter.chestPos, 0xffd166, 9, 4.2, 0.45, 0.1, 3);
    sfx.hit(fighter.isPlayer);

    if (fighter.hp <= 0) {
      const placeBefore = state.fighters.filter((f) => f.alive).length;
      eliminateFighter(fighter);
      if (fighter.isPlayer) {
        setBanner('You were knocked out!', 'danger');
        endMatch(false, placeBefore);
        return;
      }
      state.stats.eliminations += 1;
      const alive = state.fighters.filter((f) => f.alive);
      if (alive.length <= 1 && alive[0] && alive[0].isPlayer) {
        setBanner(`${fighter.name} is OUT — you are the last one standing!`, 'good');
        endMatch(true, 1);
        return;
      }
      setBanner(`${fighter.name} is OUT!`, 'warn');
    } else if (fighter.isPlayer) {
      setBanner(`Ouch! The ball hit you — ${fighter.hp} ${fighter.hp === 1 ? 'heart' : 'hearts'} left.`, 'danger');
    } else {
      setBanner(`${fighter.name} got hit! ${fighter.hp} ${fighter.hp === 1 ? 'heart' : 'hearts'} left.`, '');
    }

    updateHeartsHud();
    beginWaiting(CONFIG.rallyDelay);
  }

  function eliminateFighter(fighter) {
    if (!fighter.alive) return;
    fighter.alive = false;
    fighter.elimT = 0.0001;
    fighter.swingT = -1;
    fighter.parryPlan = null;
    if (fighter.marker) fighter.marker.visible = false;
    spawnBurst(fighter.chestPos, fighter.def.accent || 0xffd166, 26, 7.5, 0.85, 0.14, 7);
    sfx.out();
    if (state.aimTargetId === fighter.def.id) state.aimTargetId = null;
    ensureAimTarget();
    updateRoster();
    updateHeartsHud();
  }

  function endMatch(won, place) {
    if (state.phase === 'gameover') return;
    state.phase = 'gameover';
    state.paused = false;
    state.result = {
      won,
      place,
      parries: state.stats.parries,
      bestRally: state.stats.bestRally,
      hitsTaken: state.stats.hitsTaken,
    };
    if (state.ball.mesh) state.ball.mesh.visible = false;
    if (state.ball.glow) state.ball.glow.visible = false;
    if (trailLine) trailLine.visible = false;
    if (reticle) reticle.visible = false;
    if (aimBeam) aimBeam.visible = false;
    if (parryHalo) parryHalo.visible = false;
    if (aimRing) aimRing.visible = false;
    dom.pause.hidden = true;
    dom.pause.classList.remove('is-visible');
    dom.incoming.hidden = true;
    dom.incoming.classList.remove('is-live');
    dom.parryBtn.classList.remove('is-incoming', 'is-live', 'is-cooling');
    dom.countdown.hidden = true;
    updateRosterTarget(null);
    updateHeartsHud();
    updateDynamicHud(true);

    dom.overKicker.textContent = won ? 'Victory' : 'Knocked out';
    dom.overBadge.textContent = won ? 'Last one standing' : 'Billy Ball';
    dom.overTitle.textContent = won ? 'Last one standing!' : 'Knocked out!';
    dom.overDesc.textContent = won
      ? 'You out-batted every bot in the arena. The ball never broke you.'
      : `The ball got you ${CONFIG.playerHp} times. ${state.stats.parries} ${state.stats.parries === 1 ? 'parry' : 'parries'} and a best rally of ${state.stats.bestRally}.`;
    dom.overPlace.innerHTML = `${ordinal(place)} <small>/ ${state.fighters.length}</small>`;
    dom.overParries.textContent = String(state.stats.parries);
    dom.overRally.textContent = String(state.stats.bestRally);
    dom.gameover.classList.toggle('is-win', won);
    dom.gameover.hidden = false;
    void dom.gameover.offsetWidth;
    dom.gameover.classList.add('is-visible');
    updatePauseButton();

    if (won) {
      spawnBurst(tmpV.set(0, 1.4, 0), 0xffd166, 28, 8.5, 1.1, 0.16, 3.5);
      spawnBurst(tmpV.set(0, 1.6, 0), 0x5fe6ff, 22, 7.5, 1.0, 0.14, 3);
      spawnBurst(tmpV.set(0, 1.2, 0), 0xff5aa8, 20, 7.0, 0.95, 0.14, 3);
      sfx.win();
    } else {
      sfx.lose();
    }
    dom.again.focus({ preventScroll: true });
  }

  /* ---------------------------------------------------------------------
     Per-frame updates
     --------------------------------------------------------------------- */

  function angleLerp(a, b, t) {
    let d = (b - a) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return a + d * t;
  }

  function clampFighterPos(f) {
    const minR = CONFIG.centerKeepOut;
    const maxR = CONFIG.moveRadius;
    const r = Math.hypot(f.posX, f.posZ);
    if (r < 0.0001) {
      const a = f.isPlayer ? 0 : (f.index * Math.PI * 2) / state.fighters.length;
      f.posX = Math.sin(a) * minR;
      f.posZ = Math.cos(a) * minR;
      return;
    }
    if (r < minR) {
      const k = minR / r;
      f.posX *= k;
      f.posZ *= k;
    } else if (r > maxR) {
      const k = maxR / r;
      f.posX *= k;
      f.posZ *= k;
    }
  }

  function chooseBotWander(f) {
    let bx = f.posX;
    let bz = f.posZ;
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.3 + Math.random() * (CONFIG.moveRadius - 0.8 - 2.3);
      const tx = Math.sin(a) * r;
      const tz = Math.cos(a) * r;
      let clear = Math.hypot(tx - f.posX, tz - f.posZ) >= 1.8;
      if (clear) {
        for (const o of state.fighters) {
          if (o === f || !o.alive) continue;
          if (Math.hypot(o.posX - tx, o.posZ - tz) < 1.8) {
            clear = false;
            break;
          }
        }
      }
      bx = tx;
      bz = tz;
      if (clear) break;
    }
    f.wanderX = bx;
    f.wanderZ = bz;
    f.wanderTimer = 1.4 + Math.random() * 2.1;
  }

  // Every so often a bot chooses to stay still for a while instead of walking.
  function chooseBotAction(f) {
    if (!state.botsMove) {
      f.idle = true;
      f.moving = false;
      f.wanderTimer = 0.5;
      return;
    }
    if (Math.random() < 0.4) {
      f.idle = true;
      f.moving = false;
      f.wanderTimer = 0.7 + Math.random() * 1.4;
      return;
    }
    f.idle = false;
    chooseBotWander(f);
  }

  function updateMovement(dt) {
    const activePlay = state.phase === 'waiting' || state.phase === 'windup' || state.phase === 'flight';
    const player = state.player;
    if (activePlay && player && player.alive) {
      const k = state.moveKeys;
      let ix = (k.right ? 1 : 0) - (k.left ? 1 : 0) + state.joyX;
      let iz = (k.down ? 1 : 0) - (k.up ? 1 : 0) + state.joyZ;
      const len = Math.hypot(ix, iz);
      if (len > 1) {
        ix /= len;
        iz /= len;
      }
      if (Math.hypot(ix, iz) > 0.08) {
        player.posX += ix * CONFIG.playerMoveSpeed * dt;
        player.posZ += iz * CONFIG.playerMoveSpeed * dt;
        const m = Math.hypot(ix, iz) || 1;
        player.moveDx = ix / m;
        player.moveDz = iz / m;
        player.moving = true;
      } else {
        player.moving = false;
        player.moveDx = 0;
        player.moveDz = 0;
      }
    } else if (player) {
      player.moving = false;
      player.moveDx = 0;
      player.moveDz = 0;
    }

    for (const f of state.fighters) {
      if (f.isPlayer || !f.alive) continue;
      if (!activePlay) {
        f.moving = false;
        continue;
      }
      if (!state.botsMove) {
        f.moving = false;
        f.idle = true;
        continue;
      }
      f.wanderTimer -= dt;
      if (f.wanderTimer <= 0) chooseBotAction(f);
      if (f.idle) {
        f.moving = false;
        continue;
      }
      const dx = f.wanderX - f.posX;
      const dz = f.wanderZ - f.posZ;
      const d = Math.hypot(dx, dz);
      if (d > 0.14) {
        const sp = f.moveSpeed * (f.hitFlash > 0 ? 0.35 : 1);
        const step = Math.min(d, sp * dt);
        f.posX += (dx / d) * step;
        f.posZ += (dz / d) * step;
        f.moveDx = dx / d;
        f.moveDz = dz / d;
        f.moving = true;
        if (d - step <= 0.14) {
          f.moving = false;
          f.idle = true;
          f.wanderTimer = Math.min(f.wanderTimer, 0.15 + Math.random() * 0.55);
        }
      } else {
        f.moving = false;
        f.idle = true;
        f.wanderTimer = Math.min(f.wanderTimer, 0.15 + Math.random() * 0.55);
      }
    }

    for (const f of state.fighters) if (f.alive) clampFighterPos(f);

    // Soft body separation so nobody walks through anyone else.
    for (let pass = 0; pass < 2; pass += 1) {
      for (let i = 0; i < state.fighters.length; i += 1) {
        const a = state.fighters[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < state.fighters.length; j += 1) {
          const b = state.fighters[j];
          if (!b.alive) continue;
          let dx = b.posX - a.posX;
          let dz = b.posZ - a.posZ;
          let d = Math.hypot(dx, dz);
          if (d >= CONFIG.fighterSpacing) continue;
          if (d < 0.0001) {
            dx = 1;
            dz = 0;
            d = 1;
          }
          const push = (CONFIG.fighterSpacing - d) * 0.5;
          const nx = dx / d;
          const nz = dz / d;
          a.posX -= nx * push;
          a.posZ -= nz * push;
          b.posX += nx * push;
          b.posZ += nz * push;
        }
      }
      for (const f of state.fighters) if (f.alive) clampFighterPos(f);
    }
  }

  function updateFighterAnimations(dt) {
    const time = state.visualTime;
    for (const f of state.fighters) {
      if (f.alive) {
        // Facing: walk where you are going, otherwise turn toward the centre.
        const r = Math.hypot(f.posX, f.posZ);
        const desiredRy = f.moving
          ? Math.atan2(f.moveDx, f.moveDz)
          : (r > 0.02 ? Math.atan2(-f.posX, -f.posZ) : f.baseRy);
        f.faceRy = angleLerp(f.faceRy, desiredRy, 1 - Math.exp(-10 * dt));
        f.root.rotation.y = f.faceRy;
        f.root.rotation.x = 0;

        // Idle breathing bob, plus a little run bounce while moving.
        const runBounce = f.moving ? Math.abs(Math.sin(time * 10.5 + f.bobPhase)) * 0.065 : 0;
        let bob = Math.sin(time * 2.2 + f.bobPhase) * 0.03 + runBounce;
        let armAngle = f.armBaseX + Math.sin(time * 2.0 + f.bobPhase) * 0.05;
        if (f.swingT >= 0) {
          f.swingT += dt;
          const k = Math.min(1, f.swingT / CONFIG.swingDuration);
          armAngle = f.armBaseX + Math.sin(k * Math.PI) * 2.25;
          if (k >= 1) {
            f.swingT = -1;
            armAngle = f.armBaseX;
          }
        }
        f.armPivot.rotation.x = armAngle;
        let wobbleX = 0;
        if (f.hitFlash > 0) {
          f.hitFlash = Math.max(0, f.hitFlash - dt);
          const amp = f.hitFlash / 0.45;
          f.root.rotation.z = Math.sin(time * 68 + f.index) * 0.16 * amp;
          wobbleX = Math.sin(time * 75 + f.index * 2) * 0.07 * amp;
        } else {
          f.root.rotation.z = 0;
        }
        f.root.position.set(f.posX + wobbleX, 0.025 + bob, f.posZ);
        if (f.marker) {
          f.marker.position.y = 2.85 + Math.sin(time * 3.2) * 0.08;
          f.marker.rotation.y += dt * 2.4;
        }
      } else if (f.elimT > 0) {
        f.elimT += dt;
        const k = Math.min(1, f.elimT / 0.8);
        const ease = k * k;
        f.root.rotation.x = -1.25 * Math.min(1, f.elimT / 0.45);
        f.root.rotation.z = Math.sin(state.visualTime * 30) * 0.06 * (1 - k);
        f.root.position.set(f.posX, 0.025 - 0.25 * ease, f.posZ);
        f.root.scale.setScalar(Math.max(0.01, 1 - 0.2 * ease));
        if (k >= 1) {
          f.root.visible = false;
          f.elimT = 0;
        }
      }
      updateFighterAnchors(f);
    }
  }

  function updateReticle(dt) {
    if (!reticle) return;
    if (!reticle.visible) return;
    const target = reticle.userData.target;
    if (!target || !target.alive) {
      reticle.visible = false;
      return;
    }
    const bob = Math.sin(state.visualTime * 3.4) * 0.07;
    const topY = target.isPlayer ? 3.08 : 2.78;
    reticle.position.set(target.posX, target.root.position.y + topY + bob, target.posZ);
    reticle.rotation.y += dt * 2.6;
    const pulse = 1 + Math.sin(state.visualTime * 7.5) * 0.075;
    reticle.scale.setScalar(pulse);
  }

  function updateParryHalo(dt) {
    if (!parryHalo) return;
    const ball = state.ball;
    if (state.phase !== 'flight' || !ball.active || !ball.target || !ball.target.isPlayer || !state.player.alive) {
      parryHalo.visible = false;
      return;
    }
    const dist = ball.pos.distanceTo(state.player.chestPos);
    const tti = dist / Math.max(0.01, ball.speed);
    const inWindow = tti <= CONFIG.parryWindow;
    const cooling = state.parryCooldown > 0.001;
    parryHalo.visible = true;
    parryHalo.position.set(
      state.player.posX,
      state.player.root.position.y + 1.4,
      state.player.posZ + 0.25
    );
    parryHalo.quaternion.copy(camera.quaternion);
    const ratio = Math.min(2.2, Math.max(0, tti) / CONFIG.parryWindow);
    let scale;
    if (inWindow) {
      scale = 0.96 + Math.sin(state.visualTime * 24) * 0.05;
      if (cooling) {
        parryHaloMat.color.setHex(0xff6b6b);
        parryHaloMat.opacity = 0.8;
      } else {
        parryHaloMat.color.setHex(0xffd166);
        parryHaloMat.opacity = 0.95;
      }
    } else {
      scale = 0.92 + Math.min(1.8, ratio - 1) * 0.55;
      parryHaloMat.color.setHex(cooling ? 0xff9a8a : 0x5fe6ff);
      parryHaloMat.opacity = 0.72;
    }
    parryHalo.scale.setScalar(scale);
  }

  function updateCamera(dt) {
    if (!camera) return;
    state.cameraShake = Math.max(0, state.cameraShake - dt * 2.6);
    const t = state.visualTime;
    const swayX = Math.sin(t * 0.32) * 0.16;
    const sx = Math.sin(t * 83) * state.cameraShake * 0.22;
    const sy = Math.cos(t * 71) * state.cameraShake * 0.17;
    camera.position.set(cameraBase.x + swayX + sx, cameraBase.y + sy, cameraBase.z);
    camera.lookAt(cameraLook.x, cameraLook.y, cameraLook.z);
  }

  function updateAimRing(dt) {
    if (!aimRing) return;
    const target = currentAimTarget();
    const show = Boolean(target) && state.active && state.phase !== 'gameover' && state.phase !== 'idle';
    aimRing.visible = show;
    if (!show) return;
    aimRing.position.set(target.posX, 0.06, target.posZ);
    aimRing.rotation.y += dt * 1.4;
    const pulse = 1 + Math.sin(state.visualTime * 5.2) * 0.06;
    aimRing.scale.setScalar(pulse);
    aimRingMat.opacity = 0.72 + Math.sin(state.visualTime * 5.2) * 0.2;
  }

  function update(dt) {
    state.visualTime += dt;
    if (state.parryCooldown > 0) state.parryCooldown = Math.max(0, state.parryCooldown - dt);

    updateMovement(dt);
    updateFighterAnimations(dt);

    if (state.phase === 'intro') {
      state.introLeft -= dt;
      if (state.introLeft <= 0) {
        state.introLeft = 0;
        dom.countdown.hidden = true;
        beginWaiting(CONFIG.waitingDelay);
        setBanner('A thrower is coming…', '');
      } else {
        const step = Math.max(1, Math.ceil(state.introLeft / (CONFIG.introTime / 3)));
        if (step !== state.introStep) {
          state.introStep = step;
          dom.countdownNum.textContent = String(step);
          retriggerPop(dom.countdownNum);
          sfx.count(step);
        }
      }
    } else if (state.phase === 'waiting') {
      state.waitLeft -= dt;
      if (state.waitLeft <= 0) spawnThrower();
    } else if (state.phase === 'windup') {
      updateWindup(dt);
    } else if (state.phase === 'flight') {
      updateFlight(dt);
    }

    updateThrowerVanish(dt);
    updateReticle(dt);
    updateParryHalo(dt);
    updateAimRing(dt);
    updateParticles(dt);
    updateCamera(dt);
    updateDynamicHud();
    updateHeartsHud();
  }

  /* ---------------------------------------------------------------------
     Player input: movement, aiming, parrying, pause
     --------------------------------------------------------------------- */

  function resetJoystickVisual() {
    if (dom.stick) dom.stick.classList.remove('is-active');
    if (dom.stickKnob) {
      dom.stickKnob.style.setProperty('--kx', '0px');
      dom.stickKnob.style.setProperty('--ky', '0px');
    }
  }

  function clearMoveInputs() {
    state.moveKeys = { up: false, down: false, left: false, right: false };
    state.joyX = 0;
    state.joyZ = 0;
    state.joyPointer = null;
    resetJoystickVisual();
  }

  function updateJoystickFromEvent(event) {
    if (!dom.stickBase || !dom.stickKnob) return;
    const rect = dom.stickBase.getBoundingClientRect();
    const max = Math.max(18, rect.width * 0.27);
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = (event.clientX - cx) / max;
    let dy = (event.clientY - cy) / max;
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    }
    state.joyX = dx;
    state.joyZ = dy;
    dom.stickKnob.style.setProperty('--kx', `${dx * max}px`);
    dom.stickKnob.style.setProperty('--ky', `${dy * max}px`);
  }

  function attemptParry() {
    if (!state.active || state.paused || state.phase === 'gameover' || state.phase === 'idle' || state.phase === 'intro') return false;
    ensureAudio();
    if (state.parryCooldown > 0.001) return false;
    const player = state.player;
    if (!player || !player.alive) return false;
    const ball = state.ball;
    let success = false;
    if (state.phase === 'flight' && ball.active && ball.target === player) {
      const dist = ball.pos.distanceTo(player.chestPos);
      const tti = dist / Math.max(0.01, ball.speed);
      if (tti <= CONFIG.parryWindow) {
        parryBall(player);
        success = true;
      } else {
        swingFighter(player);
        setBanner('Too early! Wait for the ring to close…', 'warn');
        sfx.whiff();
      }
    } else {
      // Flavour swing when nothing is coming at you — still starts the whiff cooldown.
      swingFighter(player);
      sfx.whiff();
      if (state.phase === 'waiting' || state.phase === 'windup') setBanner('Swing! Wait for the ball to come to you.', '');
    }
    // A clean deflect is free: only missed / early / empty swings lock you out.
    if (!success) state.parryCooldown = CONFIG.parryCooldown;
    updateDynamicHud(true);
    return success;
  }

  function pauseGame() {
    if (!state.active || state.paused || state.phase === 'gameover' || state.phase === 'idle') return false;
    state.paused = true;
    clearMoveInputs();
    dom.pause.hidden = false;
    void dom.pause.offsetWidth;
    dom.pause.classList.add('is-visible');
    updatePauseButton();
    if (state.audio.ctx && state.audio.ctx.state === 'running') state.audio.ctx.suspend().catch(() => {});
    dom.resume.focus({ preventScroll: true });
    return true;
  }

  function resumeGame() {
    if (!state.paused) return;
    state.paused = false;
    dom.pause.classList.remove('is-visible');
    dom.pause.hidden = true;
    state.lastTime = performance.now();
    updatePauseButton();
    if (state.audio.ctx && state.audio.ctx.state === 'suspended') state.audio.ctx.resume().catch(() => {});
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }

  function togglePause() {
    if (state.paused) resumeGame();
    else pauseGame();
  }

  function toggleMute() {
    state.muted = !state.muted;
    if (!state.muted) ensureAudio();
    if (state.audio.master) state.audio.master.gain.value = state.muted ? 0 : 0.42;
    updateMuteButton();
  }

  function onKeyDown(event) {
    if (!state.active) return;
    if (event.code === 'KeyP' || event.key === 'Escape' || event.key === 'p' || event.key === 'P') {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (state.phase === 'gameover' || state.phase === 'idle') return;
      event.preventDefault();
      if (!event.repeat) togglePause();
      return;
    }
    if (state.paused) return;
    if (state.phase === 'gameover' || state.phase === 'idle') return;

    const move = MOVE_KEY_MAP[event.code];
    if (move) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      state.moveKeys[move] = true;
      return;
    }
    if (event.code === 'KeyQ' || event.code === 'KeyE') {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      if (!event.repeat) {
        ensureAudio();
        cycleAim(event.code === 'KeyE' ? 1 : -1);
      }
      return;
    }
    if (event.code === 'Space' || event.code === 'Enter') {
      if (event.target instanceof Element && event.target.closest('button')) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      if (event.repeat) return;
      attemptParry();
    }
  }

  function onKeyUp(event) {
    if (!state.active) return;
    const move = MOVE_KEY_MAP[event.code];
    if (!move) return;
    state.moveKeys[move] = false;
    event.preventDefault();
  }

  function bindEvents() {
    dom.canvas.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (!state.active) return;
      event.preventDefault();
      ensureAudio();
      attemptParry();
    });

    dom.parryBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      attemptParry();
      dom.parryBtn.blur();
    });

    dom.again.addEventListener('click', () => {
      ensureAudio();
      resetMatch();
      dom.again.blur();
    });

    dom.pauseBtn.addEventListener('click', (event) => {
      event.preventDefault();
      togglePause();
      dom.pauseBtn.blur();
    });

    dom.resume.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      resumeGame();
    });

    dom.muteBtn.addEventListener('click', (event) => {
      event.preventDefault();
      toggleMute();
      dom.muteBtn.blur();
    });

    if (dom.botsMoveBtn) {
      dom.botsMoveBtn.addEventListener('click', (event) => {
        event.preventDefault();
        ensureAudio();
        setBotsMove(!state.botsMove);
        dom.botsMoveBtn.blur();
      });
    }

    if (dom.difficulty) {
      dom.difficulty.addEventListener('click', (event) => {
        const btn = event.target instanceof Element ? event.target.closest('button[data-difficulty]') : null;
        if (!btn) return;
        event.preventDefault();
        ensureAudio();
        setDifficulty(btn.dataset.difficulty);
        btn.blur();
      });
    }

    if (dom.aimPrev) {
      dom.aimPrev.addEventListener('click', (event) => {
        event.preventDefault();
        ensureAudio();
        cycleAim(-1);
        dom.aimPrev.blur();
      });
    }
    if (dom.aimNext) {
      dom.aimNext.addEventListener('click', (event) => {
        event.preventDefault();
        ensureAudio();
        cycleAim(1);
        dom.aimNext.blur();
      });
    }
    if (dom.roster) {
      dom.roster.addEventListener('click', (event) => {
        const card = event.target instanceof Element ? event.target.closest('.bb-roster-card') : null;
        if (!card) return;
        event.preventDefault();
        ensureAudio();
        setAimTarget(card.dataset.fighter, true);
        card.blur();
      });
    }

    if (dom.stick) {
      dom.stick.addEventListener('pointerdown', (event) => {
        if (!state.active || state.paused || state.phase === 'gameover' || state.phase === 'idle') return;
        event.preventDefault();
        event.stopPropagation();
        ensureAudio();
        state.joyPointer = event.pointerId;
        dom.stick.classList.add('is-active');
        try {
          dom.stick.setPointerCapture(event.pointerId);
        } catch {
          /* best-effort capture */
        }
        updateJoystickFromEvent(event);
      });
      dom.stick.addEventListener('pointermove', (event) => {
        if (state.joyPointer !== event.pointerId) return;
        event.preventDefault();
        event.stopPropagation();
        updateJoystickFromEvent(event);
      });
      const endJoy = (event) => {
        if (state.joyPointer !== event.pointerId) return;
        state.joyPointer = null;
        state.joyX = 0;
        state.joyZ = 0;
        resetJoystickVisual();
      };
      dom.stick.addEventListener('pointerup', endJoy);
      dom.stick.addEventListener('pointercancel', endJoy);
      dom.stick.addEventListener('lostpointercapture', endJoy);
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearMoveInputs);
    window.addEventListener('resize', resizeRenderer);
  }

  /* ---------------------------------------------------------------------
     Public controller + debug helpers / snapshot
     --------------------------------------------------------------------- */

  function setActive(next) {
    const value = Boolean(next);
    if (value === state.active) return;
    if (value) {
      if (!state.initialized && !init()) return;
      state.active = true;
      resizeRenderer();
      resetMatch();
      state.lastTime = performance.now();
      if (!state.rafId) state.rafId = window.requestAnimationFrame(frame);
    } else {
      state.active = false;
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      state.paused = false;
      clearMoveInputs();
      if (dom.pause) {
        dom.pause.classList.remove('is-visible');
        dom.pause.hidden = true;
      }
      if (state.audio.ctx && state.audio.ctx.state === 'running') state.audio.ctx.suspend().catch(() => {});
    }
  }

  function getSnapshot() {
    const player = state.player;
    const ball = state.ball;
    let timeToImpact = 0;
    let incomingPlayer = false;
    if (state.phase === 'flight' && ball.active && ball.target) {
      const dist = ball.pos.distanceTo(ball.target.chestPos);
      timeToImpact = dist / Math.max(0.01, ball.speed);
      incomingPlayer = Boolean(ball.target.isPlayer);
    }
    return {
      active: state.active,
      initialized: state.initialized,
      phase: state.phase,
      paused: state.paused,
      visualTime: +state.visualTime.toFixed(3),
      introLeft: +state.introLeft.toFixed(3),
      waitLeft: +state.waitLeft.toFixed(3),
      windupLeft: +state.windupLeft.toFixed(3),
      countdown: dom.countdown && !dom.countdown.hidden ? dom.countdownNum.textContent : null,
      playerHp: player ? player.hp : 0,
      playerMaxHp: player ? player.maxHp : CONFIG.playerHp,
      playerAlive: Boolean(player && player.alive),
      aliveCount: state.fighters.filter((f) => f.alive).length,
      difficulty: state.difficulty,
      difficultyLabel: currentDifficulty().label,
      difficultySkill: currentDifficulty().skill,
      botsMove: state.botsMove,
      aimTargetId: currentAimTarget() ? state.aimTargetId : null,
      aimTargetName: currentAimTarget() ? currentAimTarget().name : null,
      parryCooldown: +state.parryCooldown.toFixed(3),
      parryReady: state.parryCooldown <= 0.001,
      moveKeys: { ...state.moveKeys },
      joystick: { x: +state.joyX.toFixed(3), z: +state.joyZ.toFixed(3) },
      moveRadius: CONFIG.moveRadius,
      centerKeepOut: CONFIG.centerKeepOut,
      ballSpeedStep: CONFIG.ballSpeedStep,
      fighters: state.fighters.map((f) => ({
        id: f.def.id,
        name: f.def.name,
        isPlayer: f.isPlayer,
        hp: f.hp,
        maxHp: f.maxHp,
        alive: f.alive,
        parries: f.parries,
        swinging: f.swingT >= 0,
        willParry: f.parryPlan ? Boolean(f.parryPlan.willParry) : null,
        x: +f.posX.toFixed(3),
        z: +f.posZ.toFixed(3),
        radius: +Math.hypot(f.posX, f.posZ).toFixed(3),
        moving: Boolean(f.moving),
      })),
      thrower: {
        visible: Boolean(state.thrower.group && state.thrower.group.visible),
        targetId: state.thrower.target ? state.thrower.target.def.id : null,
        vanishing: state.thrower.vanishT > 0,
        x: state.thrower.group ? +state.thrower.group.position.x.toFixed(2) : 0,
        y: state.thrower.group ? +state.thrower.group.position.y.toFixed(2) : 0,
        z: state.thrower.group ? +state.thrower.group.position.z.toFixed(2) : 0,
      },
      ball: {
        active: ball.active,
        visible: Boolean(ball.mesh && ball.mesh.visible),
        targetId: ball.target ? ball.target.def.id : null,
        sourceId: ball.sourceId,
        speed: +ball.speed.toFixed(2),
        hits: ball.hits,
        x: +ball.pos.x.toFixed(2),
        y: +ball.pos.y.toFixed(2),
        z: +ball.pos.z.toFixed(2),
        timeToImpact: +timeToImpact.toFixed(3),
      },
      incoming: {
        isPlayer: incomingPlayer,
        timeToImpact: +timeToImpact.toFixed(3),
        window: CONFIG.parryWindow,
        inWindow: incomingPlayer && timeToImpact <= CONFIG.parryWindow,
        canParry: incomingPlayer && timeToImpact <= CONFIG.parryWindow && state.parryCooldown <= 0.001,
        parryCooldown: +state.parryCooldown.toFixed(3),
      },
      reticleTargetId: state.reticleTargetId,
      stats: { ...state.stats },
      result: state.result ? { ...state.result } : null,
      debug: {
        throwerTarget: state.debugThrowerTarget,
        botParryResult: state.debugBotParryResult,
        botParryOverrides: { ...state.debugBotParryOverrides },
        parryTarget: state.debugParryTarget,
      },
      muted: state.muted,
    };
  }

  function debugSetNextThrowerTarget(id) {
    state.debugThrowerTarget = id || null;
    return state.debugThrowerTarget;
  }

  function debugSetBotParryResult(value) {
    state.debugBotParryResult = value === true ? true : value === false ? false : null;
    return state.debugBotParryResult;
  }

  function debugSetNextParryTarget(id) {
    state.debugParryTarget = id || null;
    return state.debugParryTarget;
  }

  function debugSetBotParryOverride(id, value) {
    if (!id) return null;
    if (value === true || value === false) state.debugBotParryOverrides[id] = value;
    else delete state.debugBotParryOverrides[id];
    return value;
  }

  window.BillyBallGame = {
    setActive,
    isActive: () => state.active,
    getSnapshot,
    debugSetNextThrowerTarget,
    debugSetBotParryResult,
    debugSetNextParryTarget,
    debugSetBotParryOverride,
  };
})();
