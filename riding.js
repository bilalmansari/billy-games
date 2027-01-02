import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

(() => {
  'use strict';

  /* ======================================================================
     Endless Riding — an endless seven-lane mountain race across three maps
     (Alpine Pass, Tropic Coast and Dust Canyon), built with Three.js. Five
     bots, an open cliff on the right, lane hazards, red-light/green-light
     avalanches, car-to-car bumps, Super Halt braking and an audio engine.
     ====================================================================== */

  const $ = (id) => document.getElementById(id);

  const dom = {
    shell: $('rideShell'),
    canvas: $('rideCanvas'),
    error: $('rideError'),
    hud: $('rideHud'),
    distance: $('rideDistance'),
    place: $('ridePlace'),
    signalChip: $('signalChip'),
    signalTitle: $('signalTitle'),
    signalStatus: $('signalStatus'),
    soundToggle: $('soundToggle'),
    pauseBtn: $('pauseBtn'),
    pauseOverlay: $('ridePause'),
    pauseResume: $('rideResume'),
    nearestCard: $('nearestCard'),
    nearestColor: $('nearestColor'),
    nearestValue: $('nearestValue'),
    markers: Array.from(document.querySelectorAll('.nearest-marker')),
    speed: $('rideSpeed'),
    gear: $('rideGear'),
    speedClassRow: $('speedClassRow'),
    speedClassIcon: $('speedClassIcon'),
    speedClassText: $('speedClassText'),
    abilityBtn: $('abilityBtn'),
    abilityCd: $('abilityCd'),
    abilityRing: $('abilityRing'),
    stopBtn: $('stopBtn'),
    timeDock: $('timeDock'),
    timeSlowBtn: $('timeSlowBtn'),
    timeSlowCd: $('timeSlowCd'),
    timeWarpBtn: $('timeWarpBtn'),
    timeWarpCd: $('timeWarpCd'),
    timeSaveBtn: $('timeSaveBtn'),
    timeSaveCd: $('timeSaveCd'),
    timeHoleBtn: $('timeHoleBtn'),
    timeHoleCd: $('timeHoleCd'),
    trollDock: $('trollDock'),
    trollSwapBtn: $('trollSwapBtn'),
    trollSwapCd: $('trollSwapCd'),
    trollPortalBtn: $('trollPortalBtn'),
    trollPortalCd: $('trollPortalCd'),
    trollChargeBtn: $('trollChargeBtn'),
    trollChargeCd: $('trollChargeCd'),
    trollChargePips: $('trollChargePips'),
    singDock: $('singDock'),
    singWhipBtn: $('singWhipBtn'),
    singWhipCd: $('singWhipCd'),
    singWarpBtn: $('singWarpBtn'),
    singWarpCd: $('singWarpCd'),
    sidDock: $('sidDock'),
    sidTauntBtn: $('sidTauntBtn'),
    sidTauntCd: $('sidTauntCd'),
    sidLockBtn: $('sidLockBtn'),
    sidLockCd: $('sidLockCd'),
    sidFriendBtn: $('sidFriendBtn'),
    sidFriendCd: $('sidFriendCd'),
    ahmetDock: $('ahmetDock'),
    ahmetWarpBtn: $('ahmetWarpBtn'),
    ahmetWarpCd: $('ahmetWarpCd'),
    ahmetWarpLeft: $('ahmetWarpLeft'),
    ahmetCurseBtn: $('ahmetCurseBtn'),
    ahmetCurseCd: $('ahmetCurseCd'),
    ahmetNerdBtn: $('ahmetNerdBtn'),
    ahmetNerdCd: $('ahmetNerdCd'),
    billyDock: $('billyDock'),
    billyDeepseekBtn: $('billyDeepseekBtn'),
    billyAdminBtn: $('billyAdminBtn'),
    billyPrompt: $('billyPrompt'),
    billyPromptForm: $('billyPromptForm'),
    billyPromptInput: $('billyPromptInput'),
    billyPromptSend: $('billyPromptSend'),
    billyPromptChips: $('billyPromptChips'),
    billyPromptHint: $('billyPromptHint'),
    billyPromptClose: $('billyPromptClose'),
    billyAdmin: $('billyAdmin'),
    billyAdminGrid: $('billyAdminGrid'),
    billyAdminClose: $('billyAdminClose'),
    speedBoostRow: $('speedBoostRow'),
    boostTrack: $('boostTrack'),
    boostFill: $('boostFill'),
    boostValue: $('boostValue'),
    toast: $('rideToast'),
    toastIcon: $('rideToastIcon'),
    toastText: $('rideToastText'),
    dpad: $('rideDpad'),
    dpadButtons: Array.from(document.querySelectorAll('.dpad-btn')),
    countdown: $('rideCountdown'),
    countdownKicker: $('countdownKicker'),
    countdownNumber: $('countdownNumber'),
    countdownTip: $('countdownTip'),
    gameover: $('rideGameover'),
    overReason: $('rideOverReason'),
    overTitle: $('rideOverTitle'),
    overDesc: $('rideOverDesc'),
    finalDistance: $('rideFinalDistance'),
    finalPlace: $('rideFinalPlace'),
    best: $('rideBest'),
    earning: $('rideEarning'),
    bank: $('rideBank'),
    infiniteToggle: $('infiniteToggle'),
    rebirthBox: $('rebirthBox'),
    rebirthStatus: $('rebirthStatus'),
    rebirthBtn: $('rebirthBtn'),
    rebirthConfirm: $('rebirthConfirm'),
    rebirthConfirmBtn: $('rebirthConfirmBtn'),
    rebirthCancel: $('rebirthCancel'),
    classGrid: $('classGrid'),
    classHint: $('classHint'),
    shopTabClasses: $('shopTabClasses'),
    shopTabCars: $('shopTabCars'),
    shopTabMaps: $('shopTabMaps'),
    shopPanelClasses: $('shopPanelClasses'),
    shopPanelCars: $('shopPanelCars'),
    shopPanelMaps: $('shopPanelMaps'),
    mapFeatureMedia: $('mapFeatureMedia'),
    mapFeatureImg: $('mapFeatureImg'),
    mapFeatureTier: $('mapFeatureTier'),
    mapFeatureState: $('mapFeatureState'),
    mapFeatureName: $('mapFeatureName'),
    mapFeatureDesc: $('mapFeatureDesc'),
    mapFeatureSurface: $('mapFeatureSurface'),
    mapFeaturePrice: $('mapFeaturePrice'),
    mapFeatureBuy: $('mapFeatureBuy'),
    mapStrip: $('mapStrip'),
    mapHint: $('mapHint'),
    carFeatureMedia: $('carFeatureMedia'),
    carFeatureImg: $('carFeatureImg'),
    carFeatureTier: $('carFeatureTier'),
    carFeatureState: $('carFeatureState'),
    carFeatureName: $('carFeatureName'),
    carFeatureDesc: $('carFeatureDesc'),
    carFeatureSpeed: $('carFeatureSpeed'),
    carFeatureSound: $('carFeatureSound'),
    carFeatureBuy: $('carFeatureBuy'),
    carViewBtn: $('carViewBtn'),
    carStrip: $('carStrip'),
    garageHint: $('garageHint'),
    carViewer: $('carViewer'),
    carViewerClose: $('carViewerClose'),
    carViewerStage: $('carViewerStage'),
    carViewerCanvas: $('carViewerCanvas'),
    carViewerSpin: $('carViewerSpin'),
    carViewerName: $('carViewerName'),
    carViewerTier: $('carViewerTier'),
    carViewerState: $('carViewerState'),
    carViewerDesc: $('carViewerDesc'),
    carViewerSpeed: $('carViewerSpeed'),
    carViewerSound: $('carViewerSound'),
    carViewerBuy: $('carViewerBuy'),
    carViewerTip: $('carViewerTip'),
    again: $('rideAgain'),
  };

  /* ---------------------------------------------------------------------
     Constants & helpers
     --------------------------------------------------------------------- */

  const LANE_COUNT = 7;
  const LANE_WIDTH = 4;
  const LANE_CENTERS = Array.from({ length: LANE_COUNT }, (_, i) => (i - 3) * LANE_WIDTH);
  const PLAYER_LANE = 3;
  const ROAD_HALF = 15;
  const CAR_HALF_WIDTH = 0.95;
  const CAR_HALF_LENGTH = 2.2;
  const CAR_FRONT = 2.35;
  // Car-to-car contact box (slightly forgiving so side-by-side racing feels fair).
  const CAR_COLLISION_LEN = CAR_HALF_LENGTH * 2 * 0.9;
  const CAR_COLLISION_WID = CAR_HALF_WIDTH * 2 * 0.92;
  const BUMP_COOLDOWN = 0.45;
  const BUMP_FX_COOLDOWN = 1.2;
  // Time Master abilities.
  const TIME_SLOW_DURATION = 4.5;
  const TIME_SLOW_SCALE = 0.35;
  const TIME_SLOW_COOLDOWN = 12;
  const TIME_WARP_DISTANCE = 100;
  const TIME_WARP_COOLDOWN = 8;
  const TIME_WARP_INVULN = 1.3;
  const TIME_SAVE_COOLDOWN = 6;
  const TIME_SAVE_INVULN = 1.4;
  const TIME_BLACKHOLE_DURATION = 10;
  // Troll abilities.
  const TROLL_SWAP_BACK = 100;
  const TROLL_SWAP_AHEAD = 1000;
  const TROLL_SWAP_COOLDOWN = 8;
  const TROLL_PORTAL_COOLDOWN = 6;
  const TROLL_FREEZE_DURATION = 10;
  const TROLL_CAP_KMH = 50;
  const TROLL_CAP_SPEED = TROLL_CAP_KMH / 3.6;
  const TROLL_CAP_DURATION = 15;
  // The Singularity abilities.
  const SINGULARITY_AURA_RADIUS = 20;
  const SINGULARITY_BOOST_PER_HAZARD = 34;
  const SINGULARITY_SURGE_DURATION = 3.5;
  const SINGULARITY_SURGE_MULT = 1.35;
  const GRAVITY_WHIP_RANGE = 250;
  const GRAVITY_WHIP_COOLDOWN = 14;
  const GRAVITY_WHIP_SURGE = 2.4;
  const WHIP_PULL_TIME = 0.45;
  const WHIP_LAUNCH_TIME = 1.45;
  const WHIP_FLING_TOTAL = 5.2;
  const APOCALYPSE_WARP_DISTANCE = 300;
  const APOCALYPSE_HOLE_TRIGGER_BACK = 12;
  const APOCALYPSE_HOLE_TRIGGER_AHEAD = 16;
  const BRIDGE_MAX_LANE = 9;
  // Sid abilities.
  const SID_LOCKIN_CHANCE = 0.01;
  const SID_TAUNT_STUN = 10;
  const SID_TAUNT_COOLDOWN = 12;
  const SID_TAUNT_RANGE = 200;
  const SID_FRIEND_DURATION = 15;
  const SID_FRIEND_COOLDOWN = 18;
  const SID_SABOTAGE_INTERVAL = 0.5;
  const SID_BRO_SPEED_MULT = 2;
  // Ahmet abilities.
  const AHMET_WARP_TOTAL = 50;
  const AHMET_WARP_DISTANCE = 500;
  const AHMET_WARP_FREE_WARPS = 10;
  const AHMET_WARP_COOLDOWN = 6;
  const AHMET_WARP_INVULN = 1.1;
  const AHMET_CURSE_DURATION = 30;
  const AHMET_CURSE_COOLDOWN = 45;
  const AHMET_CURSE_SPEED_MULT = 3; // "+200% faster" = 3x top speed.
  const AHMET_CURSE_ACCEL_MULT = 1.5;
  const AHMET_CURSE_RESPAWN_LOSS_KMH = 100;
  const AHMET_NERD_DURATION = 20;
  const AHMET_NERD_COOLDOWN = 30;
  // Billy abilities.
  const BILLY_PRICE = 1000000000000; // $1,000,000,000,000 (one trillion)
  const BILLY_AUTO_DEFAULT_SECONDS = 20;
  const BILLY_ADMIN_DURATION = 60;
  const BILLY_ULT_COOLDOWN = 10;
  const BILLY_ADMIN_EXCLUDED = 'billy';

  const PLAYER_MAX_SPEED = 57.5;
  const PLAYER_ACCEL = 10.8;
  const PLAYER_BRAKE = 24;
  // Holding brake + Stop (S / stop-sign button) multiplies braking power.
  const SUPER_HALT_BRAKE_MULT = 2.8;

  const COUNTDOWN_STEP = 0.9;
  const START_LINE_S = 5.6;

  const GATE_AMBER = 2.2;
  const GATE_RED_MIN = 3.2;
  const GATE_RED_MAX = 4.2;
  const GATE_GREEN_MIN = 4.2;
  const GATE_GREEN_MAX = 6.0;
  const GATE_LOOKAHEAD = 960;
  const GATE_OBSTACLE_BUFFER = 100;

  const CHUNK_LEN = 40;
  const CHUNK_SEG = 8;
  const VIEW_AHEAD = 460;
  const VIEW_BEHIND = 85;

  const NEAREST_RANGE = 55;
  const BEST_KEY = 'billy-games-endless-riding-best';
  const MUTE_KEY = 'billy-games-endless-riding-muted';
  const CASH_KEY = 'billy-games-endless-riding-cash';
  const OWNED_KEY = 'billy-games-endless-riding-classes';
  const CLASS_KEY = 'billy-games-endless-riding-class';
  const CARS_OWNED_KEY = 'billy-games-endless-riding-cars';
  const CAR_KEY = 'billy-games-endless-riding-car';
  const MAPS_OWNED_KEY = 'billy-games-endless-riding-maps';
  const MAP_KEY = 'billy-games-endless-riding-map';
  const INFINITE_KEY = 'billy-games-endless-riding-infinite';

  const ABILITY_COOLDOWN = 10;
  const LIMIT_BREAKER_BONUS = 100 / 3.6;
  // Money : metres = 1 : 1 — one dollar for every completed metre.
  const MONEY_PER_METER = 1;
  // Rebirth unlocks once every shop item is owned and this much cash is spare.
  const REBIRTH_MIN_CASH = 100000;
  const REVIVE_DISTANCE = 50;
  const REVIVE_INVULN = 1.6;
  const ABILITY_RING_RADIUS = 31;
  const ABILITY_RING_CIRCUMFERENCE = 2 * Math.PI * ABILITY_RING_RADIUS;

  const GEAR_BOUNDS = [0, 0.22, 0.42, 0.61, 0.8, 1.06];

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const rand = (min, max) => min + Math.random() * (max - min);
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));

  function smoothstep(a, b, x) {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function ordinal(n) {
    const rem100 = n % 100;
    if (rem100 >= 11 && rem100 <= 13) return `${n}th`;
    switch (n % 10) {
      case 1: return `${n}st`;
      case 2: return `${n}nd`;
      case 3: return `${n}rd`;
      default: return `${n}th`;
    }
  }

  function formatMeters(value) {
    return `${Math.max(0, Math.round(value)).toLocaleString('en-US')} m`;
  }

  function loadBest() {
    try {
      const value = Number(window.localStorage.getItem(BEST_KEY));
      return Number.isFinite(value) && value > 0 ? value : 0;
    } catch {
      return 0;
    }
  }

  function storeBest(value) {
    try {
      window.localStorage.setItem(BEST_KEY, String(Math.round(value)));
    } catch {
      /* storage can be unavailable in private contexts */
    }
  }

  function loadMuted() {
    try {
      return window.localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function storeMuted(value) {
    try {
      window.localStorage.setItem(MUTE_KEY, value ? '1' : '0');
    } catch {
      /* ignore */
    }
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function chunkRng(index) {
    return mulberry32((Math.imul(index + 11, 2654435761) ^ 0x9e3779b9) >>> 0);
  }

  function getGearInfo(frac) {
    const f = clamp(frac, 0, 1.05);
    let gear = 0;
    while (gear < GEAR_BOUNDS.length - 2 && f >= GEAR_BOUNDS[gear + 1]) gear += 1;
    const lo = GEAR_BOUNDS[gear];
    const hi = GEAR_BOUNDS[gear + 1];
    return { gear: gear + 1, ratio: clamp((f - lo) / (hi - lo), 0, 1) };
  }

  function getBaseMaxSpeed() {
    // 9 Lives drives the cat car: 50% faster than the best car the player owns.
    if (state.runCar === 'cat') return getCatSpeedKmh() / 3.6;
    const def = CAR_BY_ID[state.runCar];
    return (def ? def.topSpeedKmh : 160) / 3.6;
  }

  function getMaxSpeed() {
    // Sid's "Bro I Suck" passive doubles his top speed once he has been revived.
    if (state.runClass === 'sid' && state.sidBroActive) return getBaseMaxSpeed() * SID_BRO_SPEED_MULT;
    // Ahmet's flow state goes 200% faster (3x top speed).
    if (state.runClass === 'ahmet' && state.ahmetCurseLeft > 0) return getBaseMaxSpeed() * AHMET_CURSE_SPEED_MULT;
    return getBaseMaxSpeed() + (state.runClass === 'limit_breaker' ? LIMIT_BREAKER_BONUS : 0);
  }

  /* ---------------------------------------------------------------------
     Procedural road
     --------------------------------------------------------------------- */

  function roadX(s) {
    const blend = smoothstep(45, 260, s);
    return blend * (26 * Math.sin(s * 0.0082) + 5 * Math.sin(s * 0.019 + 1.3) - 5 * Math.sin(1.3));
  }

  function roadY(s) {
    return (
      s * 0.052 +
      Math.sin(s * 0.0095) * 1.7 +
      Math.sin(s * 0.024 + 0.8) * 0.45 -
      Math.sin(0.8) * 0.45
    );
  }

  function roadDX(s) {
    const e = 0.04;
    return (roadX(s + e) - roadX(s - e)) / (2 * e);
  }

  function roadDY(s) {
    const e = 0.04;
    return (roadY(s + e) - roadY(s - e)) / (2 * e);
  }

  /* ---------------------------------------------------------------------
     Classes
     --------------------------------------------------------------------- */

  const CLASS_ICONS = {
    rookie: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="21" stroke="#F4F4EE" stroke-width="6"/>
        <circle cx="32" cy="32" r="6.5" fill="#F4F4EE"/>
        <path d="M12.5 29.5c6.8 5 13 6.5 19.5 6.5s12.7-1.5 19.5-6.5M32 39v14.5" stroke="#F4F4EE" stroke-width="5.2" stroke-linecap="round"/>
      </svg>`,
    revive: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M14 37c0-12.2 7.7-21 18-21s18 8.8 18 21v17.6l-4.8-4.1-4.2 4.1-4.4-4.1-4.6 4.1-4.6-4.1-4.4 4.1-4.2-4.1-4.8 4.1V37Z" fill="#F7F6FF"/>
        <path d="M14 37c0-12.2 7.7-21 18-21 10.3 0 18 8.8 18 21" stroke="#D8D2FF" stroke-width="2" opacity=".55"/>
        <ellipse cx="25.5" cy="34.5" rx="3.5" ry="4.7" fill="#2B2266"/>
        <ellipse cx="38.5" cy="34.5" rx="3.5" ry="4.7" fill="#2B2266"/>
        <circle cx="26.7" cy="33.1" r="1.25" fill="#fff"/>
        <circle cx="39.7" cy="33.1" r="1.25" fill="#fff"/>
        <path d="M28.4 43.6c2.4 2.1 4.8 2.1 7.2 0" stroke="#2B2266" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M6.5 30.5c1.8-.4 3.3-1.3 4.3-2.8M57.5 30.5c-1.8-.4-3.3-1.3-4.3-2.8" stroke="#C9C2FF" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M8.5 41.5c1.4-.3 2.6-1 3.4-2.2" stroke="#C9C2FF" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
      </svg>`,
    f1: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M8.5 60c1.3-10.6 8.8-16.4 23.5-16.4S54.2 49.4 55.5 60H8.5Z" fill="#FF5A36"/>
        <path d="M25.8 44.2c2.6 3.4 9.8 3.4 12.4 0l2.6 15.8H23.2l2.6-15.8Z" fill="#1A1D27"/>
        <path d="M24.5 51.5h15M25.8 44.2 23.2 60M38.2 44.2 40.8 60" stroke="#FFD166" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M6.5 55.5c7.4-4 14.3-5.6 25.5-5.6s18.1 1.6 25.5 5.6" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>
        <circle cx="32" cy="26.5" r="16.8" fill="#F8F3E8"/>
        <path d="M15.2 26.5a16.8 16.8 0 0 1 33.6 0v1.2H15.2v-1.2Z" fill="#FF4A2A"/>
        <path d="M21.5 13.2c5-3 14.6-3.4 20.6.9l-1.2 4.1c-5.5-2.8-11.2-2.7-17.8-.7l-1.6-4.3Z" fill="#1A1D27"/>
        <path d="M18.8 25.2c4.2-2.2 8.2-2.5 12.2-1.2 3.4 1.1 7.5 1.2 14.1-.1v6.5c-5.6 1.6-10.5 1.5-14.8.1-4.1-1.3-7.9-1.1-11.5.6v-5.9Z" fill="#121621"/>
        <path d="M22 27.5c3.2-.9 6.5-.8 9.4.2" stroke="#7CDBFF" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M32 2.8v4.2M12.4 7.8l2.6 3M51.6 7.8l-2.6 3" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    broken: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M5 21.5h10M2.5 32h9M5.5 42.5h9.5" stroke="#FFE08A" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M17 25.5h15.5l-3.4 6.5 4.2 6.5H17a3.5 3.5 0 0 1-3.5-3.5v-6a3.5 3.5 0 0 1 3.5-3.5Z" fill="#FFF9EE"/>
        <path d="M51 25.5H36.5l3.4 6.5-4.2 6.5H51a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 0 0-3.5-3.5Z" fill="#FFD166"/>
        <path d="m33 15 6 2.5-4 5 5.2 1.5-8.2 6 3.2-6.6-5.2-1.4 3-7Z" fill="#FF7A45"/>
        <path d="M22.5 47.5h5.2M36.3 47.5h5.2" stroke="#FFF9EE" stroke-width="2.6" stroke-linecap="round"/>
        <path d="m11 52 4 3M53 52l-4 3" stroke="#FFE08A" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="47" cy="11" r="2.2" fill="#FFF9EE"/>
        <circle cx="17" cy="14" r="1.8" fill="#FFE08A"/>
      </svg>`,
    cat: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M11.5 27.5 8.2 7.6l15.9 9.6c2.6-.7 5.2-1.1 7.9-1.1s5.3.4 7.9 1.1l15.9-9.6-3.3 19.9c3.8 4.5 5.9 10.2 5.9 16.1C58.4 52 46.7 59 32 59S5.6 52 5.6 43.6c0-5.9 2.1-11.6 5.9-16.1Z" fill="#FFE9C9"/>
        <path d="m13.4 15.2 2.1 9.2 6.2-3.6-8.3-5.6Z" fill="#FF9BB0"/>
        <path d="m50.6 15.2-2.1 9.2-6.2-3.6 8.3-5.6Z" fill="#FF9BB0"/>
        <ellipse cx="22.6" cy="37.6" rx="3.7" ry="5.2" fill="#2A1B12"/>
        <ellipse cx="41.4" cy="37.6" rx="3.7" ry="5.2" fill="#2A1B12"/>
        <circle cx="23.8" cy="35.8" r="1.4" fill="#FFF"/>
        <circle cx="42.6" cy="35.8" r="1.4" fill="#FFF"/>
        <path d="M32 42.4 29 45.2c1 1.2 5 1.2 6 0L32 42.4Z" fill="#FF7A92"/>
        <path d="M32 47.2c-.2 3.2-3 4.4-5.4 4.2M32 47.2c.2 3.2 3 4.4 5.4 4.2" stroke="#2A1B12" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M6.2 39.4 15 41.2M7 47l8.6-1.8M57.8 39.4 49 41.2M57 47l-8.6-1.8" stroke="#2A1B12" stroke-width="2" stroke-linecap="round"/>
        <path d="M26.2 26.2c1.8-1 3.9-1.5 5.8-1.5s4 .5 5.8 1.5" stroke="#FFB04A" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    time_master: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="34" r="21" fill="#1B1638" stroke="#FFE08A" stroke-width="4"/>
        <circle cx="32" cy="34" r="15.5" stroke="#8FA6FF" stroke-width="2.2" opacity=".75"/>
        <path d="M32 21v13.5l8.5 5.5" stroke="#FFE08A" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M24.5 7.5h15M32 7.5v5.5M12 14l5 5M52 14l-5 5" stroke="#FFE08A" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="32" cy="34" r="2.8" fill="#FF5A36"/>
        <path d="M48 47c3.8 1.4 6.4 3.4 7.6 6M16 47c-3.8 1.4-6.4 3.4-7.6 6" stroke="#8FA6FF" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    troll: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 6c12.5 0 22 9.4 22 21.5 0 4.3-1.2 8.2-3.3 11.6l4.8 8.7-9.2-2.2C42.6 50 37.6 53 32 53s-10.6-3-14.3-7.4l-9.2 2.2 4.8-8.7C11.2 35.7 10 31.8 10 27.5 10 15.4 19.5 6 32 6Z" fill="#8BE05A"/>
        <path d="M18 23c4-4.6 9.4-5 13-1.5M46 23c-4-4.6-9.4-5-13-1.5" stroke="#173B22" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="23" cy="28" r="3.2" fill="#173B22"/>
        <circle cx="41" cy="28" r="3.2" fill="#173B22"/>
        <path d="M20 37c6.6 5.6 17.4 5.6 24 0-1.8 8.4-7.2 11.6-12 11.6S21.8 45.4 20 37Z" fill="#173B22"/>
        <path d="M24 40.2h16l-2 4.4H26l-2-4.4Z" fill="#FFF7E8"/>
        <path d="M27.5 40.2v4.4M32 40.2v4.4M36.5 40.2v4.4" stroke="#173B22" stroke-width="1.3"/>
      </svg>`,
    singularity: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="#0B0618" stroke="#8B5CF6" stroke-width="3.4"/>
        <ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(-24 32 32)" stroke="#C084FC" stroke-width="3.2"/>
        <ellipse cx="32" cy="32" rx="20" ry="7" transform="rotate(28 32 32)" stroke="#5FE6FF" stroke-width="2.4" opacity=".9"/>
        <circle cx="32" cy="32" r="11" fill="#000" stroke="#B794FF" stroke-width="2.2"/>
        <circle cx="32" cy="32" r="3" fill="#FFF"/>
        <path d="M15 15c4 2 7 5 9 9M49 49c-4-2-7-5-9-9M49 15c-2 4-5 7-9 9M15 49c4-2 7-5 9-9" stroke="#FF7AD9" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    sid: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M10 30c0-12.7 9.8-22 22-22s22 9.3 22 22c0 12.9-9.8 22.4-22 22.4S10 42.9 10 30Z" fill="#8FE7FF"/>
        <path d="M8.5 24.2c4.8-8 13-12.4 23.5-12.4s18.7 4.4 23.5 12.4l-3.6 3.4H12.1l-3.6-3.4Z" fill="#4B37E8"/>
        <path d="M17.5 29.8h29v7.2c0 2.1-1.7 3.8-3.8 3.8H21.3c-2.1 0-3.8-1.7-3.8-3.8v-7.2Z" fill="#17122E"/>
        <path d="M22.4 32.4c2.8-1.4 5.6-1.4 8.2-.2M33.4 32.2c2.6-1.2 5.4-1.2 8.2.2" stroke="#8FE7FF" stroke-width="2" stroke-linecap="round"/>
        <path d="M21.5 45.6c4.6 5 16.4 5 21 0-1.2 5.2-5.2 8-10.5 8s-9.3-2.8-10.5-8Z" fill="#17122E"/>
        <path d="M25.4 47.6h13l-1.6 3.6H27l-1.6-3.6Z" fill="#FFF7E8"/>
        <path d="M28.4 47.6v3.6M32 47.6v3.6M35.6 47.6v3.6" stroke="#17122E" stroke-width="1.2"/>
        <path d="M48.5 8.5c2.8 0 4.6 2.2 4.6 5.1 0 3.1-1.9 5.4-4.6 5.4-2.7 0-4.6-2.3-4.6-5.4 0-2.9 1.8-5.1 4.6-5.1Z" fill="#FFD166"/>
        <path d="M49 4.6 51.8 8h-5.6L49 4.6Z" fill="#FFD166"/>
      </svg>`,
    ahmet: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="35" r="21" fill="#FFD9A0"/>
        <path d="M12 32c0-11 9-20 20-20s20 9 20 20" stroke="#2A1A5E" stroke-width="5.2" stroke-linecap="round"/>
        <rect x="7.5" y="30" width="7.5" height="14" rx="3.5" fill="#2A1A5E"/>
        <rect x="49" y="30" width="7.5" height="14" rx="3.5" fill="#2A1A5E"/>
        <path d="M22 32h8M34 32h8" stroke="#2A1A5E" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="26" cy="37.2" r="2.2" fill="#2A1A5E"/>
        <circle cx="38" cy="37.2" r="2.2" fill="#2A1A5E"/>
        <path d="M23 44.6c4.8 4.4 13.2 4.4 18 0-1.3 5.4-4.8 8.2-9 8.2s-7.7-2.8-9-8.2Z" fill="#2A1A5E"/>
        <path d="M26.4 46h11.2l-1.4 3H27.8l-1.4-3Z" fill="#FFF6E6"/>
        <path d="M32 2.4l2.6 4.2 4.9.7-3.5 3.5.8 4.9-4.8-2.5-4.8 2.5.8-4.9-3.5-3.5 4.9-.7L32 2.4Z" fill="#FFC83D" stroke="#B36A00" stroke-width="1.2"/>
      </svg>`,
    billy: /* html */ `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="37" r="19" fill="#FFD9A0"/>
        <path d="M14 24 20 10l12 8 12-8 6 14-18 5-18-5Z" fill="#FFC83D" stroke="#9A5B00" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="21" cy="18.6" r="2" fill="#35E6FF"/>
        <circle cx="32" cy="21.6" r="2.2" fill="#FF5AA8"/>
        <circle cx="43" cy="18.6" r="2" fill="#7CFF8A"/>
        <rect x="20" y="31" width="24" height="9" rx="3.5" fill="#1C1440"/>
        <path d="M27 35.5h10" stroke="#7FE7FF" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 46.6c5 4.2 13 4.2 18 0-1.3 5-4.8 7.8-9 7.8s-7.7-2.8-9-7.8Z" fill="#1C1440"/>
        <path d="M26.6 48h10.8l-1.4 2.8H28l-1.4-2.8Z" fill="#FFF6E6"/>
        <path d="M46.5 10.5c3.2 1.2 5.5 3.8 6.4 6.8-2.6 1.6-5.8 1.4-8.3-.5 1.5-1.9 2.1-4.1 1.9-6.3Z" fill="#35E6FF"/>
      </svg>`,
    stars: /* html */ `
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M11 2.6c.6 4.4 2.5 6.8 7.2 7.8-4.7 1-6.6 3.4-7.2 7.8-.6-4.4-2.5-6.8-7.2-7.8 4.7-1 6.6-3.4 7.2-7.8Z"/>
        <path d="M18.5 14.5c.3 2.2 1.2 3.3 3.6 3.9-2.4.6-3.3 1.7-3.6 3.9-.3-2.2-1.2-3.3-3.6-3.9 2.4-.6 3.3-1.7 3.6-3.9Z"/>
        <path d="M5.2 2.3c.2 1.5.8 2.2 2.4 2.6-1.6.4-2.2 1.1-2.4 2.6C5 6 4.4 5.3 2.8 4.9c1.6-.4 2.2-1.1 2.4-2.6Z"/>
      </svg>`,
  };

  const CLASS_DEFS = Object.freeze([
    {
      id: 'rookie',
      name: 'Rookie',
      tag: 'Free · No class',
      desc: 'Pure driving. No special abilities.',
      art: 'rookie',
      icon: CLASS_ICONS.rookie,
      price: 0,
    },
    {
      id: 'revive',
      name: 'Revive',
      tag: 'Ghost · 1 per run',
      desc: 'Once per ride: respawn 50 m back in a clear lane.',
      art: 'revive',
      icon: CLASS_ICONS.revive,
      price: 3000,
    },
    {
      id: 'max_speed',
      name: 'Max Speed',
      tag: 'F1 driver · B / ★',
      desc: 'Max speed in under a second. 10 s cooldown.',
      art: 'max_speed',
      icon: CLASS_ICONS.f1,
      price: 7500,
    },
    {
      id: 'limit_breaker',
      name: 'Limit Breaker',
      tag: 'Broken bar · B / ★',
      desc: 'Max speed in under a second, plus +100 km/h speed limit. 10 s cooldown.',
      art: 'limit_breaker',
      icon: CLASS_ICONS.broken,
      price: 12000,
    },
    {
      id: 'nine_lives',
      name: '9 Lives',
      tag: 'Cat car · 9 revives',
      desc: 'A special cat car that is 50% faster than your best owned car, with 9 revives.',
      art: 'nine_lives',
      icon: CLASS_ICONS.cat,
      price: 20000,
    },
    {
      id: 'time_master',
      name: 'Time Master',
      tag: 'Time lord · T / W / B / H',
      desc: 'Slow time, warp 100 m through danger, drop a save-spot bubble and open a one-use black hole.',
      art: 'time_master',
      icon: CLASS_ICONS.time_master,
      price: 30000,
    },
    {
      id: 'troll',
      name: 'Troll',
      tag: 'Prankster · E / Q / R',
      desc: 'Prank rivals: swap 1000 m ahead, portal them back to your marker, and charge three escalating traps.',
      art: 'troll',
      icon: CLASS_ICONS.troll,
      price: 100000,
    },
    {
      id: 'singularity',
      name: 'The Singularity',
      tag: 'Cosmic predator · G / X',
      desc: 'Event Horizon Aura shreds hazards into boost, Void Bridge crosses canyons, Gravity Whip flings rivals and Apocalypse Warp tears a wormhole.',
      art: 'singularity',
      icon: CLASS_ICONS.singularity,
      price: 250000,
    },
    {
      id: 'sid',
      name: 'Sid',
      tag: 'Certified menace · Z / L / I',
      desc: 'Taunt and stun rivals you pass, click Lock In Music for a 1% shot at buffed moves, and teleport to rivals to wreck them.',
      art: 'sid',
      icon: CLASS_ICONS.sid,
      price: 400000,
    },
    {
      id: 'ahmet',
      name: 'Ahmet',
      tag: 'Gaming prodigy · V / C / N',
      desc: 'Warp 500 m up to 50 times, enter a 30 s flow state with 3× speed and infinite lives, and let infinite knowledge autopilot past hazards and red lights.',
      art: 'ahmet',
      icon: CLASS_ICONS.ahmet,
      price: 600000,
    },
    {
      id: 'billy',
      name: 'Billy',
      tag: 'Admin · 1 trillion · Y / U',
      desc: 'Hey Deepseek makes whatever you type happen; Admin Abuse lets you become any class for 60 s with 10 s ultimate cooldowns.',
      art: 'billy',
      icon: CLASS_ICONS.billy,
      price: BILLY_PRICE,
    },
  ]);
  const CLASS_BY_ID = Object.fromEntries(CLASS_DEFS.map((def) => [def.id, def]));

  function isAbilityClass(id) {
    return id === 'max_speed' || id === 'limit_breaker';
  }

  function maxRevivesForClass(id) {
    if (id === 'revive' || id === 'sid') return 1;
    if (id === 'nine_lives') return 9;
    return 0;
  }

  // 9 Lives: the best (fastest) car currently owned sets the cat car's pace.
  function getBestOwnedCarDef() {
    let best = CAR_BY_ID.rusty;
    for (const id of state.carsOwned) {
      const def = CAR_BY_ID[id];
      if (def && def.topSpeedKmh > best.topSpeedKmh) best = def;
    }
    return best;
  }

  function getCatSpeedKmh() {
    return getBestOwnedCarDef().topSpeedKmh * 1.5;
  }

  /* ---------------------------------------------------------------------
     Garage cars
     --------------------------------------------------------------------- */

  const CAR_TEXT_COLORS = {
    dark: '#0a0b0e',
    light: '#ffffff',
  };

  function makeCarSound(config) {
    const slots = Array.from({ length: 4 }, (_, i) => config.slots[i] || { type: 'sine', gain: 0, mult: 1, detune: 0 });
    return {
      base: config.base,
      range: config.range,
      filterBase: config.filterBase,
      filterRange: config.filterRange,
      filterThrottle: config.filterThrottle,
      gainIdle: config.gainIdle,
      gainThrottle: config.gainThrottle,
      gainSpeed: config.gainSpeed,
      sputter: config.sputter || 0,
      slots,
      noise: Object.assign({ gain: 0, freq: 900, q: 0.7, throttleBoost: 0 }, config.noise || {}),
    };
  }

  const CAR_DEFS = Object.freeze([
    {
      id: 'rusty',
      name: 'Rusty',
      price: 0,
      topSpeedKmh: 160,
      tier: 'Free starter',
      desc: 'A tired, rattling rustbucket. Free for your first rides.',
      soundName: 'Sputtering 2-cylinder',
      body: '#ffffff',
      accent: '#3b2a20',
      textColor: CAR_TEXT_COLORS.dark,
      geometryKey: 'rusty',
      paint: { metalness: 0.05, roughness: 0.95, clearcoat: 0, clearcoatRoughness: 0.9, envMapIntensity: 0.22, rust: true },
      rimColor: '#6d6963',
      carScale: [0.96, 1.02, 0.95],
      glowColor: null,
      flames: { outer: '#ff863d', inner: '#ffd49a' },
      sound: makeCarSound({
        base: 34, range: 82, filterBase: 250, filterRange: 560, filterThrottle: 240,
        gainIdle: 0.105, gainThrottle: 0.06, gainSpeed: 0.03, sputter: 0.7,
        slots: [
          { type: 'square', gain: 0.55, mult: 1, detune: -9 },
          { type: 'sawtooth', gain: 0.24, mult: 0.5, detune: 14 },
          { type: 'sine', gain: 0.42, mult: 1.5, detune: 0 },
          { type: 'triangle', gain: 0.16, mult: 2.4, detune: -12 },
        ],
        noise: { gain: 0.16, freq: 460, q: 0.75, throttleBoost: 0.2 },
      }),
    },
    {
      id: 'spark',
      name: 'Spark',
      price: 100,
      topSpeedKmh: 180,
      tier: 'City hatch',
      desc: 'A zippy little hatchback with a buzzy four-cylinder and a cheeky lip spoiler.',
      soundName: 'Buzzy 4-cylinder',
      body: '#ffcf33',
      accent: '#1b1e24',
      textColor: CAR_TEXT_COLORS.dark,
      geometryKey: 'spark',
      paint: { metalness: 0.3, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.0 },
      rimColor: '#d7d9dc',
      carScale: [0.93, 0.99, 0.86],
      glowColor: null,
      flames: { outer: '#ffa13c', inner: '#bfe7ff' },
      sound: makeCarSound({
        base: 50, range: 150, filterBase: 420, filterRange: 1450, filterThrottle: 380,
        gainIdle: 0.09, gainThrottle: 0.07, gainSpeed: 0.03, sputter: 0.12,
        slots: [
          { type: 'sawtooth', gain: 0.38, mult: 1, detune: 0 },
          { type: 'square', gain: 0.3, mult: 1.5, detune: 5 },
          { type: 'triangle', gain: 0.32, mult: 0.5, detune: 0 },
          { type: 'sine', gain: 0.12, mult: 3, detune: 0 },
        ],
        noise: { gain: 0.045, freq: 900, q: 0.6, throttleBoost: 0.3 },
      }),
    },
    {
      id: 'neon',
      name: 'Neon',
      price: 300,
      topSpeedKmh: 200,
      tier: 'Street coupe',
      desc: 'A sharp metallic teal coupe with magenta stripes, a lip spoiler and a raspy V6.',
      soundName: 'Raspy V6',
      body: '#10cfc2',
      accent: '#ff3ea5',
      textColor: CAR_TEXT_COLORS.dark,
      geometryKey: 'neon',
      paint: { metalness: 0.52, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.15 },
      rimColor: '#cfd5dd',
      carScale: [0.97, 0.97, 0.95],
      glowColor: null,
      flames: { outer: '#ff9f3d', inner: '#8fe8ff' },
      sound: makeCarSound({
        base: 46, range: 158, filterBase: 360, filterRange: 1650, filterThrottle: 420,
        gainIdle: 0.09, gainThrottle: 0.075, gainSpeed: 0.035, sputter: 0.06,
        slots: [
          { type: 'sawtooth', gain: 0.46, mult: 1, detune: 0 },
          { type: 'sawtooth', gain: 0.2, mult: 2, detune: -6 },
          { type: 'sine', gain: 0.45, mult: 0.5, detune: 0 },
          { type: 'square', gain: 0.1, mult: 1.5, detune: 6 },
        ],
        noise: { gain: 0.05, freq: 1500, q: 0.7, throttleBoost: 0.5 },
      }),
    },
    {
      id: 'apex',
      name: 'Apex GT',
      price: 750,
      topSpeedKmh: 220,
      tier: 'Grand tourer',
      desc: 'A deep metallic blue rear-wing grand tourer with white stripes and a throaty V8.',
      soundName: 'Throaty V8',
      body: '#1c4fd8',
      accent: '#f4f5f8',
      textColor: CAR_TEXT_COLORS.light,
      geometryKey: 'gt',
      paint: { metalness: 0.62, roughness: 0.23, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.22 },
      rimColor: '#e2e7ee',
      carScale: [1.0, 0.97, 1.0],
      glowColor: null,
      flames: { outer: '#ff9f3d', inner: '#9fdcff' },
      sound: makeCarSound({
        base: 38, range: 142, filterBase: 300, filterRange: 1250, filterThrottle: 450,
        gainIdle: 0.1, gainThrottle: 0.08, gainSpeed: 0.04, sputter: 0.04,
        slots: [
          { type: 'sawtooth', gain: 0.42, mult: 1, detune: 0 },
          { type: 'square', gain: 0.1, mult: 1.5, detune: 4 },
          { type: 'sine', gain: 0.62, mult: 0.5, detune: 0 },
          { type: 'triangle', gain: 0.22, mult: 1, detune: 0 },
        ],
        noise: { gain: 0.075, freq: 320, q: 0.55, throttleBoost: 0.15 },
      }),
    },
    {
      id: 'vortex',
      name: 'Vortex RS',
      price: 1500,
      topSpeedKmh: 240,
      tier: 'Widebody track car',
      desc: 'A low, wide crimson track weapon with gold rims, roof scoop and a twin-turbo V6.',
      soundName: 'Twin-turbo V6',
      body: '#b4142b',
      accent: '#ffc83d',
      textColor: CAR_TEXT_COLORS.light,
      geometryKey: 'wide',
      paint: { metalness: 0.66, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.28 },
      rimColor: '#ffcf4a',
      carScale: [1.06, 0.93, 1.02],
      glowColor: null,
      flames: { outer: '#ffab45', inner: '#a7e6ff' },
      sound: makeCarSound({
        base: 48, range: 176, filterBase: 430, filterRange: 1950, filterThrottle: 540,
        gainIdle: 0.085, gainThrottle: 0.08, gainSpeed: 0.04, sputter: 0.03,
        slots: [
          { type: 'sawtooth', gain: 0.44, mult: 1, detune: 0 },
          { type: 'square', gain: 0.14, mult: 1.5, detune: 5 },
          { type: 'sine', gain: 0.4, mult: 0.5, detune: 0 },
          { type: 'triangle', gain: 0.22, mult: 2, detune: 8 },
        ],
        noise: { gain: 0.15, freq: 1900, q: 0.95, throttleBoost: 1.2 },
      }),
    },
    {
      id: 'phantom',
      name: 'Phantom X',
      price: 2800,
      topSpeedKmh: 260,
      tier: 'Stealth hyper-coupe',
      desc: 'A satin-black stealth machine with violet underglow, a giant wing and a screaming V10.',
      soundName: 'Screaming V10',
      body: '#14151c',
      accent: '#b65cff',
      textColor: CAR_TEXT_COLORS.light,
      geometryKey: 'phantom',
      paint: { metalness: 0.55, roughness: 0.4, clearcoat: 0.4, clearcoatRoughness: 0.32, envMapIntensity: 0.95 },
      rimColor: '#3a3d4c',
      carScale: [1.07, 0.92, 1.04],
      glowColor: '#b65cff',
      flames: { outer: '#ff5fd0', inner: '#b68cff' },
      sound: makeCarSound({
        base: 56, range: 205, filterBase: 520, filterRange: 2450, filterThrottle: 620,
        gainIdle: 0.08, gainThrottle: 0.085, gainSpeed: 0.04, sputter: 0.02,
        slots: [
          { type: 'sawtooth', gain: 0.4, mult: 1, detune: 0 },
          { type: 'sawtooth', gain: 0.28, mult: 2, detune: 7 },
          { type: 'square', gain: 0.08, mult: 1.5, detune: -5 },
          { type: 'sine', gain: 0.36, mult: 0.5, detune: 0 },
        ],
        noise: { gain: 0.05, freq: 2300, q: 0.8, throttleBoost: 0.4 },
      }),
    },
    {
      id: 'hyper',
      name: 'Billy Hyper',
      price: 5000,
      topSpeedKmh: 285,
      tier: 'Hybrid hypercar flagship',
      desc: 'The Billy Games flagship: a pearl-and-navy hybrid hypercar with gold rims, cyan glow and a jet-like V12 + EV whine.',
      soundName: 'Hybrid V12 + EV whine',
      body: '#f1f2ed',
      accent: '#ffb93c',
      textColor: CAR_TEXT_COLORS.dark,
      geometryKey: 'hyper',
      paint: { metalness: 0.48, roughness: 0.19, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.35 },
      rimColor: '#ffd45a',
      carScale: [1.09, 0.89, 1.07],
      glowColor: '#38e8ff',
      flames: { outer: '#5fe6ff', inner: '#fff3b0' },
      sound: makeCarSound({
        base: 60, range: 200, filterBase: 550, filterRange: 2550, filterThrottle: 680,
        gainIdle: 0.08, gainThrottle: 0.08, gainSpeed: 0.045, sputter: 0,
        slots: [
          { type: 'sawtooth', gain: 0.34, mult: 1, detune: 0 },
          { type: 'triangle', gain: 0.26, mult: 2, detune: 10 },
          { type: 'sine', gain: 0.46, mult: 0.5, detune: 0 },
          { type: 'sine', gain: 0.14, mult: 4, detune: 0 },
        ],
        noise: { gain: 0.06, freq: 3200, q: 0.75, throttleBoost: 0.6 },
      }),
    },
  ]);

  const CAR_BY_ID = Object.fromEntries(CAR_DEFS.map((def) => [def.id, def]));

  // 9 Lives class car: a one-off tabby cat racer that is never sold in the
  // garage. Its top speed is derived from the best car the player owns.
  const CAT_CAR_DEF = Object.freeze({
    id: 'cat',
    name: 'Whiskers',
    price: 0,
    topSpeedKmh: 0,
    tier: '9 Lives cat car',
    desc: 'A special tabby cat racer reserved for the 9 Lives class.',
    soundName: 'Purring V12',
    body: '#ffb12e',
    accent: '#2b1b12',
    textColor: CAR_TEXT_COLORS.dark,
    geometryKey: 'gt',
    paint: { metalness: 0.34, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 },
    rimColor: '#fff0cf',
    carScale: [1.02, 1.0, 1.02],
    glowColor: '#ffd166',
    flames: { outer: '#ffb347', inner: '#fff2c6' },
    cat: true,
    sound: makeCarSound({
      base: 41, range: 162, filterBase: 330, filterRange: 1400, filterThrottle: 440,
      gainIdle: 0.1, gainThrottle: 0.085, gainSpeed: 0.04, sputter: 0.05,
      slots: [
        { type: 'sawtooth', gain: 0.44, mult: 1, detune: 0 },
        { type: 'triangle', gain: 0.3, mult: 0.5, detune: 6 },
        { type: 'sawtooth', gain: 0.2, mult: 2, detune: -5 },
        { type: 'sine', gain: 0.2, mult: 1.5, detune: 4 },
      ],
      noise: { gain: 0.08, freq: 520, q: 0.65, throttleBoost: 0.7 },
    }),
  });
  const ALL_CARS_BY_ID = Object.freeze({ ...CAR_BY_ID, cat: CAT_CAR_DEF });

  /* ---------------------------------------------------------------------
     Maps: Alpine Pass (free snow), Tropic Coast ($1,000) and Dust Canyon
     ($2,500). Each has its own sky, lighting, terrain palette, flora,
     backdrop, road surface and hazard colours.
     --------------------------------------------------------------------- */

  const MAP_DEFS = Object.freeze([
    {
      id: 'alpine',
      name: 'Alpine Pass',
      price: 0,
      tier: 'Snow · Free',
      desc: 'The classic frozen climb: snow-capped peaks, pine slopes and cloud banks drifting under the cliff.',
      surface: 'Snow & tarmac',
    },
    {
      id: 'tropical',
      name: 'Tropic Coast',
      price: 1000,
      tier: 'Tropical · $1,000',
      desc: 'A sun-soaked island road carved into a jungle cliff, with palms overhead and turquoise ocean far below.',
      surface: 'Jungle & island tarmac',
    },
    {
      id: 'desert',
      name: 'Dust Canyon',
      price: 2500,
      tier: 'Desert · $2,500',
      desc: 'A blazing red-rock canyon run with sandstone walls, flat-top mesas, saguaro cacti and a huge desert sun.',
      surface: 'Sandstone & canyon tarmac',
    },
  ]);
  const MAP_BY_ID = Object.fromEntries(MAP_DEFS.map((def) => [def.id, def]));

  const MAP_PALETTES = {
    alpine: {
      sky: { top: '#2c6ab0', mid: '#86bdec', horizon: '#dcecf8', low: '#c4d7e7' },
      fog: { color: '#d4e6f5', near: 120, far: 470 },
      hemi: { sky: '#dcecff', ground: '#626b77', intensity: 0.82 },
      sun: { color: '#fff1d8', intensity: 2.05 },
      terrain: {
        coverA: '#f3f8fd', coverB: '#d5e4f1', rockA: '#4f5765', rockB: '#707a88', rockC: '#8b96a3', coolRock: '#43566e',
        pineA: '#1f5c48', pineB: '#174738', trunk: '#5f4838', cloud: '#f7fbff', post: '#f7f6f0', cap: '#ff4a2a',
      },
      road: {
        base: '#30353e', line: 'rgba(247,246,239,0.94)', dash: 'rgba(247,246,239,0.92)',
        grain: '130,140,154', wear: '43,48,56', dust: null,
      },
      flora: 'pine',
      sea: false,
      valleyClouds: true,
      backdrop: {
        skyline: 'peaks', sunColor: '#fff4d6', sunDisc: '#fffbf0', sunScale: 265, sunPos: [-170, 158, -560],
        rockA: '#86a5c8', rockB: '#6e91b8', capA: '#f2f8fe', capB: '#d7e7f7',
        cloudColor: '#ffffff', cloudOpacity: 0.72,
        clouds: [[-325, 200, -700, 190, 78], [-96, 246, -720, 232, 94], [165, 208, -690, 176, 72], [368, 240, -710, 204, 82]],
      },
    },
    tropical: {
      sky: { top: '#1377c4', mid: '#5cc3ef', horizon: '#dff8ff', low: '#63c9d8' },
      fog: { color: '#c9f0f5', near: 120, far: 470 },
      hemi: { sky: '#e8fcff', ground: '#2f6d55', intensity: 0.92 },
      sun: { color: '#fff3cf', intensity: 2.25 },
      terrain: {
        coverA: '#49b55a', coverB: '#2a8746', rockA: '#6f6650', rockB: '#8d7c5b', rockC: '#a9956d', coolRock: '#4c6b5c',
        pineA: '#2f8f4e', pineB: '#237a44', trunk: '#8a6840', cloud: '#f4fcff', post: '#f3ead6', cap: '#ff5a36',
      },
      road: {
        base: '#34383a', line: 'rgba(250,246,232,0.94)', dash: 'rgba(250,246,232,0.92)',
        grain: '140,146,146', wear: '46,52,54', dust: 'rgba(236,214,170,0.2)',
      },
      flora: 'palm',
      sea: true,
      valleyClouds: false,
      backdrop: {
        skyline: 'islands', sunColor: '#fff2c2', sunDisc: '#fffbe8', sunScale: 305, sunPos: [-135, 182, -575],
        rockA: '#2f7f73', rockB: '#3c9382', capA: '#5aa45e', capB: '#4a9156',
        cloudColor: '#ffffff', cloudOpacity: 0.6,
        clouds: [[-300, 205, -700, 180, 70], [-70, 240, -720, 210, 82], [205, 212, -700, 160, 66], [390, 238, -715, 190, 76]],
      },
    },
    desert: {
      sky: { top: '#3568a8', mid: '#efa75f', horizon: '#ffe1a8', low: '#ecae70' },
      fog: { color: '#f2cf9c', near: 95, far: 440 },
      hemi: { sky: '#ffefd2', ground: '#8a5638', intensity: 0.9 },
      sun: { color: '#ffdcae', intensity: 2.3 },
      terrain: {
        coverA: '#f2cf94', coverB: '#dcae72', rockA: '#b45f39', rockB: '#cc7c4c', rockC: '#de9c66', coolRock: '#8f4c32',
        pineA: '#4d8a54', pineB: '#3d7447', trunk: '#7c5a3e', cloud: '#f7e3c8', post: '#f5e8d2', cap: '#ff5a36',
      },
      road: {
        base: '#3b3430', line: 'rgba(244,231,204,0.92)', dash: 'rgba(244,231,204,0.9)',
        grain: '150,136,118', wear: '52,44,38', dust: 'rgba(226,184,130,0.26)',
      },
      flora: 'cactus',
      sea: false,
      valleyClouds: false,
      backdrop: {
        skyline: 'mesas', sunColor: '#ffcc88', sunDisc: '#fff3d6', sunScale: 330, sunPos: [-110, 118, -600],
        rockA: '#b35f3c', rockB: '#9c4f35', capA: '#dd9562', capB: '#c97c50',
        cloudColor: '#ffe7c4', cloudOpacity: 0.34,
        clouds: [[-330, 170, -700, 180, 60], [-60, 225, -720, 220, 72], [250, 190, -700, 170, 58]],
      },
    },
  };

  const GATE_CLUSTER_COLORS = {
    alpine: ['#f6fbff', '#e2eef8', '#cddfee', '#718095', '#9cabbc'],
    tropical: ['#a9b8a4', '#8ea08c', '#c2ceb6', '#5c7362', '#8e9c86'],
    desert: ['#e3a36d', '#d28a55', '#c27a4a', '#8a4f33', '#a9643f'],
  };

  const ROCK_PALETTES = {
    alpine: { base: ['#727c8b', '#5d6675'], top: ['#eef6fc', '#d7e6f2'], topScale: 0.6 },
    tropical: { base: ['#69776b', '#4f6055'], top: ['#4c9a55', '#2f7d48'], topScale: 0.55 },
    desert: { base: ['#c27a4b', '#a65f3a'], top: ['#e8b07a', '#d79660'], topScale: 0.5 },
  };

  // The red-light / green-light hazard is called (and looks like) something
  // different on every map: avalanches in the Alps, flash floods in the
  // tropics and landslides in the desert.
  const HAZARD_BY_MAP = Object.freeze({
    alpine: {
      id: 'avalanche',
      title: 'Avalanche',
      sign: 'AVALANCHE',
      result: {
        badge: 'Caught by an avalanche',
        title: 'Buried.',
        desc: 'You crossed the line on a red signal and the avalanche swept you off the road.',
      },
    },
    tropical: {
      id: 'flood',
      title: 'Flood',
      sign: 'FLOOD',
      result: {
        badge: 'Caught by a flood',
        title: 'Washed away.',
        desc: 'You crossed the line on a red signal and a flash flood swept you off the road.',
      },
    },
    desert: {
      id: 'landslide',
      title: 'Landslide',
      sign: 'LANDSLIDE',
      result: {
        badge: 'Caught by a landslide',
        title: 'Buried.',
        desc: 'You crossed the line on a red signal and a landslide buried the road.',
      },
    },
  });

  function currentHazard() {
    return HAZARD_BY_MAP[currentThemeId] || HAZARD_BY_MAP.alpine;
  }

  // Distance stages within a single ride. Visual effects stack as the run
  // goes on; car conversions and the Rookie reset change how the rest of the
  // run plays out. Everything resets on Try Again.
  const STAGES = Object.freeze([
    { id: 'open', at: 0, name: 'Open Road' },
    { id: 'dark', at: 2500, name: 'Nightfall' },
    { id: 'fog', at: 5000, name: 'Eternal Fog' },
    { id: 'invert', at: 10000, name: 'Color Inversion' },
    { id: 'convert', at: 15000, name: 'Car Conversion' },
    { id: 'rusty', at: 20000, name: 'Rusty Curse' },
    { id: 'rookie', at: 25000, name: 'Rookie Reset' },
  ]);

  // Which sky / ground colours make the brightest, most readable scene.
  const MAP_VIEW_HIGHLIGHTS = {
    alpine: { label: 'Snowy peaks', accent: '#4d8fe0', bg: ['#eaf5ff', '#c7def5'] },
    tropical: { label: 'Turquoise sea', accent: '#12a89c', bg: ['#e2fbf6', '#a4e6e0'] },
    desert: { label: 'Red-rock mesas', accent: '#d9752f', bg: ['#fff1df', '#f1c395'] },
  };

  let currentThemeId = 'alpine';
  function currentTheme() {
    return MAP_PALETTES[currentThemeId] || MAP_PALETTES.alpine;
  }

  function loadProfile() {
    let cash = 0;
    try {
      const value = Number(window.localStorage.getItem(CASH_KEY));
      if (Number.isFinite(value) && value > 0) cash = Math.floor(value);
    } catch {
      cash = 0;
    }

    const owned = ['rookie'];
    try {
      const raw = window.localStorage.getItem(OWNED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const id of parsed) {
            if (CLASS_BY_ID[id] && !owned.includes(id)) owned.push(id);
          }
        }
      }
    } catch {
      /* ignore malformed storage */
    }

    let equipped = 'rookie';
    try {
      const saved = window.localStorage.getItem(CLASS_KEY);
      if (saved && owned.includes(saved)) equipped = saved;
    } catch {
      /* ignore */
    }

    // Garage cars: the free Rusty is always owned.
    const carsOwned = ['rusty'];
    try {
      const raw = window.localStorage.getItem(CARS_OWNED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const id of parsed) {
            if (CAR_BY_ID[id] && !carsOwned.includes(id)) carsOwned.push(id);
          }
        }
      }
    } catch {
      /* ignore malformed storage */
    }

    let equippedCar = 'rusty';
    try {
      const saved = window.localStorage.getItem(CAR_KEY);
      if (saved && carsOwned.includes(saved)) equippedCar = saved;
    } catch {
      /* ignore */
    }

    // Maps: Alpine Pass (snow) is always free and owned.
    const mapsOwned = ['alpine'];
    try {
      const raw = window.localStorage.getItem(MAPS_OWNED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const id of parsed) {
            if (MAP_BY_ID[id] && !mapsOwned.includes(id)) mapsOwned.push(id);
          }
        }
      }
    } catch {
      /* ignore malformed storage */
    }

    let equippedMap = 'alpine';
    try {
      const saved = window.localStorage.getItem(MAP_KEY);
      if (saved && mapsOwned.includes(saved)) equippedMap = saved;
    } catch {
      /* ignore */
    }

    return { cash, owned, equipped, carsOwned, equippedCar, mapsOwned, equippedMap };
  }

  function persistProfile() {
    try {
      window.localStorage.setItem(CASH_KEY, String(Math.max(0, Math.round(state.cash))));
      window.localStorage.setItem(OWNED_KEY, JSON.stringify(state.owned));
      window.localStorage.setItem(CLASS_KEY, state.equipped);
      window.localStorage.setItem(CARS_OWNED_KEY, JSON.stringify(state.carsOwned));
      window.localStorage.setItem(CAR_KEY, state.equippedCar);
      window.localStorage.setItem(MAPS_OWNED_KEY, JSON.stringify(state.mapsOwned));
      window.localStorage.setItem(MAP_KEY, state.equippedMap);
    } catch {
      /* storage can be unavailable in private contexts */
    }
  }

  function formatCash(value) {
    return `$${Math.max(0, Math.round(value)).toLocaleString('en-US')}`;
  }

  // Testing aid: infinite money. Enabled by clicking the Bank chip in the
  // retry garage, or with ?infinite=1 / localStorage, and persisted.
  function loadInfinite() {
    try {
      const flag = new URLSearchParams(window.location.search).get('infinite');
      if (flag === '0' || flag === 'false') return false;
      if (flag === '1' || flag === 'true') return true;
      return window.localStorage.getItem(INFINITE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function formatBank() {
    return state.infiniteMoney ? '∞' : formatCash(state.cash);
  }

  function canAfford(price) {
    return state.infiniteMoney || state.cash >= price;
  }

  function spendCash(price) {
    if (!state.infiniteMoney) state.cash = Math.max(0, state.cash - price);
  }

  function updateBankDisplays() {
    if (dom.bank) dom.bank.textContent = formatBank();
    if (dom.infiniteToggle) {
      dom.infiniteToggle.classList.toggle('is-on', state.infiniteMoney);
      dom.infiniteToggle.setAttribute('aria-pressed', String(state.infiniteMoney));
      dom.infiniteToggle.title = state.infiniteMoney
        ? 'Infinite money is ON (testing) — click to turn off'
        : 'Testing: click to toggle infinite money';
    }
    updateRebirthUI();
  }

  /* ---------- Rebirth: own everything + $100,000, then wipe back to the start ---------- */

  function getRebirthProgress() {
    const carsOwned = CAR_DEFS.filter((def) => state.carsOwned.includes(def.id)).length;
    const classesOwned = CLASS_DEFS.filter((def) => state.owned.includes(def.id)).length;
    const mapsOwned = MAP_DEFS.filter((def) => state.mapsOwned.includes(def.id)).length;
    const carsTotal = CAR_DEFS.length;
    const classesTotal = CLASS_DEFS.length;
    const mapsTotal = MAP_DEFS.length;
    const ownsAll = carsOwned === carsTotal && classesOwned === classesTotal && mapsOwned === mapsTotal;
    const cashOk = state.infiniteMoney || state.cash >= REBIRTH_MIN_CASH;
    return {
      eligible: ownsAll && cashOk,
      ownsAll,
      cashOk,
      carsOwned,
      carsTotal,
      classesOwned,
      classesTotal,
      mapsOwned,
      mapsTotal,
    };
  }

  function updateRebirthUI() {
    if (!dom.rebirthBtn || !dom.rebirthStatus) return;
    const info = getRebirthProgress();
    const cashLabel = state.infiniteMoney ? '∞' : formatCash(state.cash);
    dom.rebirthBtn.disabled = !info.eligible;
    dom.rebirthBtn.classList.toggle('is-ready', info.eligible);
    if (dom.rebirthBox) dom.rebirthBox.classList.toggle('is-ready', info.eligible);
    dom.rebirthStatus.textContent = info.eligible
      ? 'Ready! Rebirth wipes everything and restarts you with Rusty, Rookie, Alpine Pass and $0.'
      : `To rebirth, own everything and hold ${formatCash(REBIRTH_MIN_CASH)}: cars ${info.carsOwned}/${info.carsTotal} · classes ${info.classesOwned}/${info.classesTotal} · maps ${info.mapsOwned}/${info.mapsTotal} · cash ${cashLabel} / ${formatCash(REBIRTH_MIN_CASH)}`;
    dom.rebirthBtn.title = info.eligible ? 'Rebirth — reset all progress to the start' : 'Rebirth locked';
    dom.rebirthBtn.setAttribute('aria-label', info.eligible
      ? 'Rebirth: reset all progress to the very start'
      : `Rebirth locked. Cars ${info.carsOwned} of ${info.carsTotal}, classes ${info.classesOwned} of ${info.classesTotal}, maps ${info.mapsOwned} of ${info.mapsTotal}, cash ${state.infiniteMoney ? 'infinite' : formatCash(state.cash)} of ${formatCash(REBIRTH_MIN_CASH)}.`);
  }

  function openRebirthConfirm() {
    const info = getRebirthProgress();
    if (!info.eligible) {
      updateRebirthUI();
      return false;
    }
    state.rebirthOpen = true;
    dom.rebirthConfirm.hidden = false;
    void dom.rebirthConfirm.offsetWidth;
    dom.rebirthConfirm.classList.add('is-visible');
    dom.rebirthConfirmBtn.focus({ preventScroll: true });
    return true;
  }

  function closeRebirthConfirm() {
    if (!state.rebirthOpen) return;
    state.rebirthOpen = false;
    dom.rebirthConfirm.classList.remove('is-visible');
    dom.rebirthConfirm.hidden = true;
    if (dom.rebirthBtn && !dom.rebirthBtn.disabled) dom.rebirthBtn.focus({ preventScroll: true });
  }

  function applyRebirth() {
    const info = getRebirthProgress();
    if (!info.eligible) {
      updateRebirthUI();
      return false;
    }
    state.rebirthOpen = false;
    dom.rebirthConfirm.classList.remove('is-visible');
    dom.rebirthConfirm.hidden = true;

    // Back to a brand-new profile: nothing bought, no cash, no best distance,
    // no testing boost and only the free starter items.
    state.cash = 0;
    state.best = 0;
    storeBest(0);
    state.owned = ['rookie'];
    state.equipped = 'rookie';
    state.carsOwned = ['rusty'];
    state.equippedCar = 'rusty';
    state.selectedCarId = 'rusty';
    state.mapsOwned = ['alpine'];
    state.equippedMap = 'alpine';
    state.selectedMapId = 'alpine';
    state.runClass = 'rookie';
    state.runCar = 'rusty';
    state.runMap = 'alpine';
    state.infiniteMoney = false;
    try {
      window.localStorage.setItem(INFINITE_KEY, '0');
    } catch {
      /* storage can be unavailable */
    }
    persistProfile();

    // Turn the ride-over card into a Rebirth summary.
    dom.overReason.textContent = 'Rebirth complete';
    dom.overTitle.textContent = 'Reborn.';
    dom.overDesc.textContent = 'Everything was wiped — every car, class, map, dollar and your personal best. You start again with Rusty, Rookie, Alpine Pass and $0.';
    dom.finalDistance.textContent = formatMeters(0);
    dom.finalPlace.innerHTML = '– <small>/ 6</small>';
    dom.best.textContent = 'Personal best: 0 m';
    dom.best.classList.remove('is-new');
    dom.earning.innerHTML = 'Earned <strong>+$0</strong> this ride';
    state.result = null;

    updateBankDisplays();
    renderClassUI();
    renderCarUI();
    renderMapUI();
    updateRebirthUI();
    setClassHint('Rebirth complete — you have nothing again. Pick a class to buy or equip for your next ride.', 'good');
    setGarageHint('Rebirth complete — Rusty is free again. Earn cash to buy faster cars.', 'good');
    setMapHint('Rebirth complete — Alpine Pass is equipped. Buy Tropic Coast and Dust Canyon again when you can.', 'good');
    dom.again.focus({ preventScroll: true });
    return true;
  }

  function toggleInfiniteMoney() {
    state.infiniteMoney = !state.infiniteMoney;
    try {
      window.localStorage.setItem(INFINITE_KEY, state.infiniteMoney ? '1' : '0');
    } catch {
      /* storage can be unavailable */
    }
    updateBankDisplays();
    renderClassUI();
    renderCarUI();
    renderMapUI();
    if (state.shopTab === 'classes') {
      setClassHint(
        state.infiniteMoney ? 'Infinite money ON — every class is free for testing.' : 'Unlocks are permanent. Pick a class to buy or equip for your next ride.',
        state.infiniteMoney ? 'good' : ''
      );
    } else if (state.shopTab === 'maps') {
      setMapHint(state.infiniteMoney ? 'Infinite money ON — every map is free for testing.' : defaultMapHint(), state.infiniteMoney ? 'good' : '');
    } else {
      setGarageHint(state.infiniteMoney ? 'Infinite money ON — every car is free for testing.' : defaultGarageHint(), state.infiniteMoney ? 'good' : '');
    }
  }

  const startProfile = loadProfile();

  /* ---------------------------------------------------------------------
     State
     --------------------------------------------------------------------- */

  const state = {
    active: false,
    initialized: false,
    mode: 'idle', // idle | countdown | racing | falling | crashed | gameover
    rafId: 0,
    lastTime: 0,
    visualTime: 0,
    raceTime: 0,
    countdownElapsed: 0,
    countdownStage: -1,
    goFade: 0,
    countdownLeaving: false,
    introDone: false,
    muted: loadMuted(),
    best: loadBest(),
    cash: startProfile.cash,
    owned: startProfile.owned,
    equipped: startProfile.equipped,
    runClass: startProfile.equipped,
    carsOwned: startProfile.carsOwned,
    equippedCar: startProfile.equippedCar,
    runCar: startProfile.equippedCar,
    selectedCarId: startProfile.equippedCar,
    mapsOwned: startProfile.mapsOwned,
    equippedMap: startProfile.equippedMap,
    runMap: startProfile.equippedMap,
    selectedMapId: startProfile.equippedMap,
    currentMap: '',
    shopTab: 'cars',
    carThumbs: {},
    mapThumbs: {},
    viewerOpen: false,
    viewerCarId: null,
    viewerAutoSpin: true,
    paused: false,
    superHalt: false,
    bumpCooldown: 0,
    bumpFxCooldown: 0,
    stageIndex: 0,
    revivesLeft: 0,
    infiniteMoney: loadInfinite(),
    timeSlowLeft: 0,
    timeSlowCooldown: 0,
    warpCooldown: 0,
    warpFlash: 0,
    saveSpot: null,
    saveCooldown: 0,
    blackHole: null,
    blackHoleUsed: false,
    trollSwapCooldown: 0,
    trollPortal: null,
    trollPortalCooldown: 0,
    trollCharge: 0,
    trollFreezeLeft: 0,
    trollCapLeft: 0,
    singularityBoost: 0,
    singularitySurgeLeft: 0,
    gravityWhipCooldown: 0,
    apocalypseUsed: false,
    apocalypseHole: null,
    onVoidBridge: false,
    sidLockedIn: false,
    sidLockAttempts: 0,
    sidTauntCooldown: 0,
    sidFriendCooldown: 0,
    sidFriendLockUsed: false,
    sidSabotage: null,
    sidBroActive: false,
    sidMusicBeat: 0,
    sidMusicStep: 0,
    ahmetWarpsLeft: AHMET_WARP_TOTAL,
    ahmetWarpCooldown: 0,
    ahmetCurseLeft: 0,
    ahmetCurseCooldown: 0,
    ahmetCurseRespawns: 0,
    ahmetNerdLeft: 0,
    ahmetNerdCooldown: 0,
    ahmetNerdLaneTimer: 0,
    ahmetNerdStop: null,
    ahmetNerdHold: null,
    ahmetLastSpeed: 0,
    billyAutoInfinite: false,
    billyAutoLeft: 0,
    billyGodMode: false,
    billyPromptOpen: false,
    billyAdminOpen: false,
    billyAdminLeft: 0,
    billyAdminClass: null,
    billyUltCooldown: 0,
    billySavedRevives: 0,
    billyTransformCount: 0,
    rebirthOpen: false,
    reviveUsed: false,
    abilityCooldown: 0,
    boostFx: 0,
    invuln: 0,
    toastTimer: 0,
    result: null,
    crashTimer: 0,
    shake: 0,
    fall: null,
    nextEntityId: 1,
    gateCount: 0,
    obstacleRows: 0,
    nextGateS: 0,
    nextObstacleS: 0,
    gates: [],
    obstacles: [],
    debris: [],
    bots: [],
    stats: { collisions: 0, botBreaks: 0, botCollisions: 0, lapses: 0, zoneOuts: 0 },
    chunks: new Map(),
    startArch: null,
    raceBanner: 0,
    hud: { distance: -1, place: '', speed: -1, gear: '', nearest: '', signalKey: '', signalLabel: '', abilityKey: '', classRowKey: '' },
    cam: { x: 0, y: 0, behind: 10, lookX: 0, lookY: 0, lookZ: 0, fov: 56, profileMode: '' },
  };

  const player = {
    s: 0,
    xOffset: LANE_CENTERS[PLAYER_LANE],
    lane: PLAYER_LANE,
    targetLane: PLAYER_LANE,
    speed: 0,
    steerDir: 0,
    steerVisual: 0,
    pitchDyn: 0,
    lastAccel: 0,
    car: null,
  };
  state.player = player;

  const keys = { up: false, down: false, left: false, right: false, stop: false };
  const touchHold = { up: false, down: false, left: false, right: false, stop: false };
  const dpadMap = {};

  const gfx = {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const KEY_MAP = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
    s: 'stop',
    S: 'stop',
  };

  function actionForEvent(event) {
    // Prefer the physical key so Super Halt works on any keyboard layout.
    if (event.code === 'KeyS') return 'stop';
    return KEY_MAP[event.key] || null;
  }

  function actionDown(action) {
    return Boolean(keys[action] || touchHold[action]);
  }

  /* ---------------------------------------------------------------------
     Canvas textures
     --------------------------------------------------------------------- */

  function makeCanvasTexture(width, height, draw, options = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    draw(context, width, height);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = options.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    if (options.repeatY) {
      texture.wrapT = THREE.RepeatWrapping;
    }
    if (options.anisotropy) texture.anisotropy = options.anisotropy;
    texture.needsUpdate = true;
    return texture;
  }

  function createRoadTexture(maxAnisotropy, road = MAP_PALETTES.alpine.road) {
    return makeCanvasTexture(1024, 512, (ctx, w, h) => {
      const rng = mulberry32(1337);
      ctx.fillStyle = road.base;
      ctx.fillRect(0, 0, w, h);

      // Asphalt grain and faint tonal patches.
      for (let i = 0; i < 28; i += 1) {
        const x = rng() * w;
        const y = rng() * h;
        const rw = 60 + rng() * 180;
        const rh = 30 + rng() * 90;
        ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.04)';
        ctx.fillRect(x - rw / 2, y - rh / 2, rw, rh);
      }
      for (let i = 0; i < 5200; i += 1) {
        const shade = 110 + Math.floor(rng() * 80);
        ctx.fillStyle = `rgba(${road.grain},${(0.035 + rng() * 0.05).toFixed(3)})`;
        const size = 1 + rng() * 2.2;
        ctx.fillRect(rng() * w, rng() * h, size, size);
      }

      // Sand/leaf-litter blown onto the shoulders in the sunny maps.
      if (road.dust) {
        const leftDust = ctx.createLinearGradient(0, 0, w * 0.085, 0);
        leftDust.addColorStop(0, road.dust);
        leftDust.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = leftDust;
        ctx.fillRect(0, 0, w * 0.085, h);
        const rightDust = ctx.createLinearGradient(w, 0, w * 0.915, 0);
        rightDust.addColorStop(0, road.dust);
        rightDust.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rightDust;
        ctx.fillRect(w * 0.915, 0, w * 0.085, h);
      }

      // Subtle darker wheel tracks inside every lane.
      for (const laneX of LANE_CENTERS) {
        for (const side of [-0.72, 0.72]) {
          const px = ((laneX + side + ROAD_HALF) / (ROAD_HALF * 2)) * w;
          ctx.fillStyle = 'rgba(0,0,0,0.055)';
          ctx.fillRect(px - 15, 0, 30, h);
        }
      }

      // Solid edge lines.
      const edgeWidth = 0.26 / (ROAD_HALF * 2) * w;
      ctx.fillStyle = road.line;
      for (const edgeX of [-14, 14]) {
        const px = ((edgeX + ROAD_HALF) / (ROAD_HALF * 2)) * w;
        ctx.fillRect(px - edgeWidth / 2, 0, edgeWidth, h);
      }

      // Dashed lane separators: two 4 m dashes per 20 m tile.
      const dashWidth = 0.22 / (ROAD_HALF * 2) * w;
      const dashLen = h * 0.2;
      ctx.fillStyle = road.dash;
      for (const laneX of [-10, -6, -2, 2, 6, 10]) {
        const px = ((laneX + ROAD_HALF) / (ROAD_HALF * 2)) * w;
        ctx.fillRect(px - dashWidth / 2, 0, dashWidth, dashLen);
        ctx.fillRect(px - dashWidth / 2, h * 0.5, dashWidth, dashLen);
      }

      // Light wear over the paint.
      for (let i = 0; i < 1100; i += 1) {
        ctx.fillStyle = `rgba(${road.wear},${(0.12 + rng() * 0.22).toFixed(3)})`;
        const size = 1 + rng() * 3;
        ctx.fillRect(rng() * w, rng() * h, size, size);
      }
    }, { repeatY: true, anisotropy: maxAnisotropy });
  }

  function createBrandTexture(text, color, maxAnisotropy) {
    return makeCanvasTexture(1024, 192, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.font = '800 112px "Avenir Next", "Helvetica Neue", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '10px';
      ctx.fillText(text, w / 2 + 5, h / 2 + 6);
    }, { anisotropy: maxAnisotropy });
  }

  function createBannerTexture(maxAnisotropy, mapLabel = 'ALPINE PASS') {
    return makeCanvasTexture(1536, 300, (ctx, w, h) => {
      ctx.fillStyle = '#0b1220';
      ctx.fillRect(0, 0, w, h);

      // Checkered racing strips at each end.
      const cell = 30;
      for (let side = 0; side < 2; side += 1) {
        const x0 = side === 0 ? 0 : w - cell * 5;
        for (let row = 0; row < Math.ceil(h / cell); row += 1) {
          for (let col = 0; col < 5; col += 1) {
            ctx.fillStyle = (row + col) % 2 === 0 ? '#f7f7f2' : '#111827';
            ctx.fillRect(x0 + col * cell, row * cell, cell, cell);
          }
        }
      }

      ctx.fillStyle = '#ff5a36';
      ctx.fillRect(w / 2 - 330, 32, 660, 4);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 128px "Avenir Next", "Helvetica Neue", Arial, sans-serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '8px';
      ctx.fillText('BILLY GAMES', w / 2 + 4, 124);

      ctx.fillStyle = '#ff7e60';
      ctx.font = '700 38px "Avenir Next", "Helvetica Neue", Arial, sans-serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '14px';
      ctx.fillText(`ENDLESS RIDING  ·  ${mapLabel}`, w / 2 + 7, 226);

      ctx.fillStyle = '#f7f7f2';
      ctx.fillRect(206, 268, w - 412, 4);
    }, { anisotropy: maxAnisotropy });
  }

  function createLabelTexture(text, color, maxAnisotropy, width = 1024, height = 160, fontSize = 104) {
    return makeCanvasTexture(width, height, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.font = `800 ${fontSize}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '10px';
      ctx.fillText(text, w / 2 + 5, h / 2 + 6);
    }, { anisotropy: maxAnisotropy });
  }

  function createCheckerTexture(maxAnisotropy) {
    return makeCanvasTexture(960, 80, (ctx, w, h) => {
      const cols = 24;
      const rows = 2;
      const cw = w / cols;
      const ch = h / rows;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          ctx.fillStyle = (r + c) % 2 === 0 ? '#f8f7f2' : '#13161c';
          ctx.fillRect(c * cw, r * ch, cw + 0.5, ch + 0.5);
        }
      }
    }, { anisotropy: maxAnisotropy });
  }

  function createStripeTexture(maxAnisotropy) {
    return makeCanvasTexture(512, 96, (ctx, w, h) => {
      ctx.fillStyle = '#ff7a1f';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fbf6ea';
      for (let x = -h; x < w + h; x += 92) {
        ctx.beginPath();
        ctx.moveTo(x, h);
        ctx.lineTo(x + 44, h);
        ctx.lineTo(x + 44 + h, 0);
        ctx.lineTo(x + h, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.1)';
      ctx.fillRect(0, h - 9, w, 9);
    }, { anisotropy: maxAnisotropy });
  }

  function createRustTexture(maxAnisotropy) {
    const texture = makeCanvasTexture(512, 512, (ctx, w, h) => {
      const rng = mulberry32(7331);
      const base = ctx.createLinearGradient(0, 0, w, h);
      base.addColorStop(0, '#8e572f');
      base.addColorStop(0.5, '#6f4225');
      base.addColorStop(1, '#966039');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // Patches of orange rust, dark oxidation and exposed primer.
      const tones = ['#b7682c', '#c97b34', '#5a341d', '#a35222', '#d18f42', '#6a5748', '#7d4420'];
      for (let i = 0; i < 260; i += 1) {
        const x = rng() * w;
        const y = rng() * h;
        const r = 5 + rng() * 30;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        const tone = tones[Math.floor(rng() * tones.length)];
        g.addColorStop(0, tone);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.25 + rng() * 0.45;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(x, y, r * (0.8 + rng() * 0.8), r * (0.5 + rng() * 0.6), rng() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (let i = 0; i < 140; i += 1) {
        ctx.strokeStyle = rng() > 0.5 ? 'rgba(45,25,12,0.35)' : 'rgba(225,170,105,0.25)';
        ctx.lineWidth = 1 + rng() * 2.5;
        const x = rng() * w;
        const y = rng() * h;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (rng() - 0.5) * 90, y + (rng() - 0.5) * 24);
        ctx.stroke();
      }
    }, { anisotropy: maxAnisotropy });
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.needsUpdate = true;
    return texture;
  }

  function createGlowTexture() {
    return makeCanvasTexture(256, 256, (ctx, w, h) => {
      const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.22, 'rgba(255,255,255,0.62)');
      gradient.addColorStop(0.55, 'rgba(255,255,255,0.16)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    }, { linear: true });
  }

  function createSunTexture() {
    return makeCanvasTexture(256, 256, (ctx, w, h) => {
      const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gradient.addColorStop(0, 'rgba(255,255,250,1)');
      gradient.addColorStop(0.16, 'rgba(255,250,232,0.95)');
      gradient.addColorStop(0.36, 'rgba(255,241,208,0.42)');
      gradient.addColorStop(0.7, 'rgba(255,232,190,0.1)');
      gradient.addColorStop(1, 'rgba(255,232,190,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    }, { linear: true });
  }

  function createCloudTexture() {
    return makeCanvasTexture(512, 256, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const puffs = [
        [0.5, 0.57, 0.22],
        [0.33, 0.61, 0.17],
        [0.67, 0.6, 0.18],
        [0.2, 0.66, 0.11],
        [0.8, 0.66, 0.11],
        [0.5, 0.45, 0.15],
      ];
      for (const [px, py, pr] of puffs) {
        ctx.save();
        ctx.translate(px * w, py * h);
        ctx.scale(1.8, 1);
        const r = pr * w;
        const g = ctx.createRadialGradient(0, -r * 0.08, 0, 0, 0, r);
        g.addColorStop(0, 'rgba(255,255,255,0.95)');
        g.addColorStop(0.5, 'rgba(252,253,255,0.6)');
        g.addColorStop(1, 'rgba(246,251,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });
  }

  function createEnvironmentTexture() {
    const texture = makeCanvasTexture(1024, 512, (ctx, w, h) => {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#2f6db3');
      sky.addColorStop(0.34, '#7fb6e8');
      sky.addColorStop(0.48, '#d9edfc');
      sky.addColorStop(0.52, '#f7ead8');
      sky.addColorStop(0.56, '#7b8795');
      sky.addColorStop(1, '#39424e');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Warm sun bloom.
      const sun = ctx.createRadialGradient(w * 0.28, h * 0.38, 0, w * 0.28, h * 0.38, w * 0.2);
      sun.addColorStop(0, 'rgba(255,252,240,1)');
      sun.addColorStop(0.18, 'rgba(255,246,220,0.85)');
      sun.addColorStop(0.5, 'rgba(255,238,205,0.22)');
      sun.addColorStop(1, 'rgba(255,238,205,0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, w, h);

      // Cool sky bounce on the opposite side.
      const bounce = ctx.createRadialGradient(w * 0.82, h * 0.4, 0, w * 0.82, h * 0.4, w * 0.24);
      bounce.addColorStop(0, 'rgba(198,227,255,0.55)');
      bounce.addColorStop(1, 'rgba(198,227,255,0)');
      ctx.fillStyle = bounce;
      ctx.fillRect(0, 0, w, h);
    });
    texture.mapping = THREE.EquirectangularReflectionMapping;
    return texture;
  }

  /* ---------------------------------------------------------------------
     Geometry helpers
     --------------------------------------------------------------------- */

  const _mat4 = new THREE.Matrix4();
  const _quat = new THREE.Quaternion();
  const _euler = new THREE.Euler();
  const _vec = new THREE.Vector3();
  const _scale = new THREE.Vector3();
  const _colorTmpA = new THREE.Color();
  const _colorTmpB = new THREE.Color();

  function xform(geometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    _euler.set(rx, ry, rz);
    _quat.setFromEuler(_euler);
    _mat4.compose(_vec.set(x, y, z), _quat, _scale.set(sx, sy, sz));
    geometry.applyMatrix4(_mat4);
    return geometry;
  }

  function paintGeometry(geometry, color) {
    let g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    if (g.attributes.uv) g.deleteAttribute('uv');
    if (g.attributes.uv1) g.deleteAttribute('uv1');
    if (g.attributes.uv2) g.deleteAttribute('uv2');
    if (!g.attributes.normal) g.computeVertexNormals();
    const count = g.attributes.position.count;
    const colors = new Float32Array(count * 3);
    const c = color instanceof THREE.Color ? color : new THREE.Color(color);
    for (let i = 0; i < count; i += 1) {
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return g;
  }

  function colored(geometry, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    const g = paintGeometry(geometry, color);
    xform(g, x, y, z, rx, ry, rz, sx, sy, sz);
    return g;
  }

  function mergeColored(parts) {
    const merged = mergeGeometries(parts, false);
    for (const part of parts) part.dispose();
    return merged;
  }

  /* ---------------------------------------------------------------------
     Terrain columns
     --------------------------------------------------------------------- */

  const LEFT_COLS = [
    { x: -15.02, y: -0.06, amp: 0.02 },
    { x: -17.3, y: 2.2, amp: 0.5 },
    { x: -21.8, y: 7.2, amp: 1.3 },
    { x: -28.8, y: 14.0, amp: 2.2 },
    { x: -39.5, y: 22.5, amp: 3.2 },
    { x: -56, y: 34, amp: 4.4 },
  ];

  const RIGHT_COLS = [
    { x: 15.02, y: -0.06, amp: 0.02 },
    { x: 16.0, y: -2.7, amp: 0.35 },
    { x: 18.5, y: -9.2, amp: 1.1 },
    { x: 22.8, y: -18.2, amp: 2.0 },
    { x: 30.5, y: -29.0, amp: 2.8 },
    { x: 42, y: -40, amp: 3.4 },
    { x: 62, y: -49, amp: 4.0 },
  ];

  const COLORS = {
    snowA: new THREE.Color('#f3f8fd'),
    snowB: new THREE.Color('#d5e4f1'),
    rockA: new THREE.Color('#4f5765'),
    rockB: new THREE.Color('#707a88'),
    rockC: new THREE.Color('#8b96a3'),
    coolRock: new THREE.Color('#43566e'),
    pineA: new THREE.Color('#1f5c48'),
    pineB: new THREE.Color('#174738'),
    trunk: new THREE.Color('#5f4838'),
    cloud: new THREE.Color('#f7fbff'),
    post: new THREE.Color('#f7f6f0'),
    cap: new THREE.Color('#ff4a2a'),
    steel: new THREE.Color('#1a2433'),
    steelLight: new THREE.Color('#2a374b'),
    accent: new THREE.Color('#ff5a36'),
  };

  // Re-tints the shared terrain palette for the active map.
  function applyPalette(theme) {
    const t = theme.terrain;
    COLORS.snowA.set(t.coverA);
    COLORS.snowB.set(t.coverB);
    COLORS.rockA.set(t.rockA);
    COLORS.rockB.set(t.rockB);
    COLORS.rockC.set(t.rockC);
    COLORS.coolRock.set(t.coolRock);
    COLORS.pineA.set(t.pineA);
    COLORS.pineB.set(t.pineB);
    COLORS.trunk.set(t.trunk);
    COLORS.cloud.set(t.cloud);
    COLORS.post.set(t.post);
    COLORS.cap.set(t.cap);
  }

  function colHeight(s, cols, i, seed) {
    const col = cols[i];
    return col.y + col.amp * (
      Math.sin(s * 0.105 + i * 1.9 + seed) * 0.62 +
      Math.sin(s * 0.047 + i * 2.7 + seed * 0.6 + 1.3) * 0.38
    );
  }

  function terrainOffsetY(s, side, xOff) {
    const cols = side === 'left' ? LEFT_COLS : RIGHT_COLS;
    const seed = side === 'left' ? 0.7 : 3.1;
    if (side === 'left') {
      if (xOff >= cols[0].x) return colHeight(s, cols, 0, seed);
      for (let i = 0; i < cols.length - 1; i += 1) {
        if (xOff <= cols[i].x && xOff >= cols[i + 1].x) {
          const t = (cols[i].x - xOff) / (cols[i].x - cols[i + 1].x);
          return lerp(colHeight(s, cols, i, seed), colHeight(s, cols, i + 1, seed), t);
        }
      }
      return colHeight(s, cols, cols.length - 1, seed);
    }
    if (xOff <= cols[0].x) return colHeight(s, cols, 0, seed);
    for (let i = 0; i < cols.length - 1; i += 1) {
      if (xOff >= cols[i].x && xOff <= cols[i + 1].x) {
        const t = (xOff - cols[i].x) / (cols[i + 1].x - cols[i].x);
        return lerp(colHeight(s, cols, i, seed), colHeight(s, cols, i + 1, seed), t);
      }
    }
    return colHeight(s, cols, cols.length - 1, seed);
  }

  function terrainColor(s, side, i, out) {
    const seed = side === 'left' ? 0.3 : 2.6;
    const n = Math.sin(s * 0.083 + i * 2.17 + seed) * 0.55 +
      Math.sin(s * 0.029 + i * 3.9 + seed * 1.7 + 1.1) * 0.45;
    const n2 = Math.sin(s * 0.047 + i * 4.3 + seed * 0.7 + 2.2);

    out.copy(COLORS.rockA).lerp(COLORS.rockB, clamp(0.5 + 0.5 * n2, 0, 1));
    if (i >= 3) out.lerp(COLORS.rockC, 0.18 + 0.22 * n2);
    if (side === 'right') out.lerp(COLORS.coolRock, 0.18 + 0.09 * i);

    let snow;
    if (i === 0) {
      snow = 1;
    } else if (i === 1) {
      snow = side === 'left' ? clamp(0.8 + 0.22 * n, 0, 1) : clamp(0.52 + 0.28 * n, 0, 1);
    } else if (side === 'left') {
      snow = clamp(0.34 + 0.58 * n + (i >= 4 ? 0.22 : 0), 0, 1) * 0.82;
    } else {
      snow = clamp(0.18 + 0.48 * n - (i >= 4 ? 0.06 : 0), 0, 1) * 0.82;
    }
    snow = clamp(snow, 0, 1);

    _colorTmpB.copy(COLORS.snowB).lerp(COLORS.snowA, clamp(0.5 + 0.5 * n, 0, 1));
    out.lerp(_colorTmpB, snow);
    return out;
  }

  function buildTerrainGeometry(stations, cols, side) {
    const rows = stations.length;
    const n = cols.length;
    const seed = side === 'left' ? 0.7 : 3.1;
    const positions = [];
    const colors = [];
    const indices = [];
    const color = new THREE.Color();

    for (let r = 0; r < rows; r += 1) {
      const s = stations[r];
      const cx = roadX(s);
      const cy = roadY(s);
      for (let c = 0; c < n; c += 1) {
        const col = cols[c];
        const rel = colHeight(s, cols, c, seed);
        positions.push(cx + col.x, cy + rel, -s);
        terrainColor(s, side, c, color);
        colors.push(color.r, color.g, color.b);
      }
    }

    for (let r = 0; r < rows - 1; r += 1) {
      for (let c = 0; c < n - 1; c += 1) {
        const a = r * n + c;
        const b = a + 1;
        const d = (r + 1) * n + c;
        const e = d + 1;
        if (side === 'left') {
          indices.push(a, d, b, b, d, e);
        } else {
          indices.push(a, b, d, b, e, d);
        }
      }
    }

    let geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry = geometry.toNonIndexed();
    geometry.computeVertexNormals();
    return geometry;
  }

  /* ---------------------------------------------------------------------
     Car model
     --------------------------------------------------------------------- */

  const CAR_GEOMETRY_PRESETS = {
    bot: { wing: 'gt', splitter: true, skirts: true, diffuser: true, rack: false, scoop: false, fin: false, canards: false, sideStripes: false, deckDecal: false, diffuserFins: false },
    rusty: { wing: 'none', splitter: false, skirts: false, diffuser: true, rack: true, scoop: false, fin: false, canards: false, sideStripes: false, deckDecal: true, diffuserFins: false },
    spark: { wing: 'lip', splitter: false, skirts: false, diffuser: true, rack: false, scoop: false, fin: false, canards: false, sideStripes: false, deckDecal: true, diffuserFins: false },
    neon: { wing: 'lip', splitter: true, skirts: true, diffuser: true, rack: false, scoop: false, fin: false, canards: false, sideStripes: true, deckDecal: true, diffuserFins: false },
    gt: { wing: 'gt', splitter: true, skirts: true, diffuser: true, rack: false, scoop: false, fin: false, canards: false, sideStripes: true, deckDecal: false, diffuserFins: false },
    wide: { wing: 'gt2', splitter: true, skirts: true, diffuser: true, rack: false, scoop: true, fin: false, canards: true, sideStripes: true, deckDecal: false, diffuserFins: false },
    phantom: { wing: 'hyper', splitter: true, skirts: true, diffuser: true, rack: false, scoop: true, fin: true, canards: true, sideStripes: true, deckDecal: false, diffuserFins: false },
    hyper: { wing: 'hyperMax', splitter: true, skirts: true, diffuser: true, rack: false, scoop: true, fin: true, canards: true, sideStripes: true, deckDecal: false, diffuserFins: true },
  };

  function buildCarGeometries(styleKey = 'bot') {
    const opts = CAR_GEOMETRY_PRESETS[styleKey] || CAR_GEOMETRY_PRESETS.bot;

    // Body: low wedge silhouette, extruded across the width and tapered at both ends.
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.22, 0.3);
    bodyShape.lineTo(2.16, 0.3);
    bodyShape.lineTo(2.32, 0.46);
    bodyShape.lineTo(2.08, 0.63);
    bodyShape.lineTo(1.05, 0.75);
    bodyShape.lineTo(0.6, 0.8);
    bodyShape.lineTo(0.18, 0.84);
    bodyShape.lineTo(-1.22, 0.9);
    bodyShape.lineTo(-2.02, 0.85);
    bodyShape.lineTo(-2.28, 0.7);
    bodyShape.lineTo(-2.28, 0.4);
    bodyShape.closePath();

    const body = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 1.76,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 3,
      curveSegments: 4,
      steps: 1,
    });
    body.rotateY(Math.PI / 2);
    body.computeBoundingBox();
    body.translate(-(body.boundingBox.min.x + body.boundingBox.max.x) / 2, 0, 0);
    let pos = body.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const z = pos.getZ(i);
      const k = 1 - 0.115 * Math.pow(Math.min(1, Math.abs(z) / 2.4), 2.2);
      pos.setX(i, pos.getX(i) * k);
    }
    body.computeVertexNormals();

    // Glass canopy: a single dark, tapered greenhouse.
    const glassShape = new THREE.Shape();
    glassShape.moveTo(0.64, 0.76);
    glassShape.lineTo(0.12, 1.17);
    glassShape.lineTo(-0.62, 1.19);
    glassShape.lineTo(-1.42, 0.87);
    glassShape.closePath();

    const glass = new THREE.ExtrudeGeometry(glassShape, {
      depth: 1.28,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 2,
      curveSegments: 4,
      steps: 1,
    });
    glass.rotateY(Math.PI / 2);
    glass.computeBoundingBox();
    glass.translate(-(glass.boundingBox.min.x + glass.boundingBox.max.x) / 2, 0, 0);
    pos = glass.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const z = pos.getZ(i);
      const k = 1 - 0.19 * Math.pow(Math.min(1, Math.abs(z) / 1.4), 1.8);
      pos.setX(i, pos.getX(i) * k);
    }
    glass.computeVertexNormals();

    const box = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) =>
      xform(new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz);

    const carbonParts = [];

    // Base aero / bumpers.
    if (opts.splitter) carbonParts.push(box(1.84, 0.045, 0.34, 0, 0.275, -2.13));
    if (opts.skirts) {
      carbonParts.push(box(0.07, 0.1, 2.1, -0.985, 0.33, 0.05));
      carbonParts.push(box(0.07, 0.1, 2.1, 0.985, 0.33, 0.05));
    }
    carbonParts.push(box(1.56, 0.09, 0.2, 0, 0.325, 2.4));
    carbonParts.push(box(1.68, 0.17, 0.1, 0, 0.47, 2.41));
    carbonParts.push(box(1.12, 0.14, 0.08, 0, 0.48, -2.33));

    if (opts.diffuserFins) {
      for (const x of [-0.58, -0.2, 0.2, 0.58]) {
        carbonParts.push(box(0.055, 0.19, 0.36, x, 0.36, 2.42));
      }
    }

    if (opts.canards) {
      carbonParts.push(box(0.4, 0.035, 0.23, -0.94, 0.55, -2.05, 0.12, 0.2, 0.16));
      carbonParts.push(box(0.4, 0.035, 0.23, 0.94, 0.55, -2.05, 0.12, -0.2, -0.16));
    }

    if (opts.scoop) {
      carbonParts.push(box(0.44, 0.14, 0.62, 0, 1.24, 0.26));
    }

    if (opts.fin) {
      carbonParts.push(box(0.04, 0.34, 0.72, 0, 1.14, 1.5, 0.12, 0, 0));
    }

    if (opts.rack) {
      carbonParts.push(box(0.05, 0.045, 0.86, -0.6, 1.255, 0.27));
      carbonParts.push(box(0.05, 0.045, 0.86, 0.6, 1.255, 0.27));
      carbonParts.push(box(1.26, 0.045, 0.05, 0, 1.27, -0.02));
      carbonParts.push(box(1.26, 0.045, 0.05, 0, 1.27, 0.56));
    }

    const accentParts = [
      box(0.24, 0.075, 0.11, -1.06, 0.89, -0.44),
      box(0.24, 0.075, 0.11, 1.06, 0.89, -0.44),
    ];

    if (opts.sideStripes) {
      accentParts.push(box(0.03, 0.075, 2.2, -0.994, 0.53, 0.02));
      accentParts.push(box(0.03, 0.075, 2.2, 0.994, 0.53, 0.02));
    }

    let decal = { mode: 'wing', y: 1.193, z: 2.04 };

    if (opts.wing === 'lip') {
      carbonParts.push(box(1.48, 0.055, 0.26, 0, 0.955, 2.02, -0.12, 0, 0));
      decal = { mode: 'deck' };
    } else if (opts.wing === 'gt') {
      carbonParts.push(box(1.98, 0.055, 0.38, 0, 1.16, 2.04));
      carbonParts.push(box(0.06, 0.3, 0.16, -0.6, 1.0, 1.99));
      carbonParts.push(box(0.06, 0.3, 0.16, 0.6, 1.0, 1.99));
      accentParts.push(box(0.055, 0.18, 0.42, -1.0, 1.195, 2.04));
      accentParts.push(box(0.055, 0.18, 0.42, 1.0, 1.195, 2.04));
      decal = { mode: 'wing', y: 1.193, z: 2.04 };
    } else if (opts.wing === 'gt2') {
      carbonParts.push(box(2.12, 0.06, 0.42, 0, 1.2, 2.06));
      carbonParts.push(box(0.07, 0.34, 0.18, -0.68, 1.02, 2.0));
      carbonParts.push(box(0.07, 0.34, 0.18, 0.68, 1.02, 2.0));
      accentParts.push(box(0.06, 0.22, 0.48, -1.07, 1.24, 2.06));
      accentParts.push(box(0.06, 0.22, 0.48, 1.07, 1.24, 2.06));
      decal = { mode: 'wing', y: 1.235, z: 2.06 };
    } else if (opts.wing === 'hyper') {
      carbonParts.push(box(2.22, 0.05, 0.46, 0, 1.32, 2.08));
      carbonParts.push(box(0.06, 0.46, 0.16, -0.58, 1.09, 2.0));
      carbonParts.push(box(0.06, 0.46, 0.16, 0.58, 1.09, 2.0));
      accentParts.push(box(0.05, 0.24, 0.52, -1.12, 1.34, 2.08));
      accentParts.push(box(0.05, 0.24, 0.52, 1.12, 1.34, 2.08));
      decal = { mode: 'wing', y: 1.35, z: 2.08 };
    } else if (opts.wing === 'hyperMax') {
      carbonParts.push(box(2.34, 0.055, 0.5, 0, 1.35, 2.1));
      carbonParts.push(box(0.065, 0.5, 0.17, -0.6, 1.1, 2.01));
      carbonParts.push(box(0.065, 0.5, 0.17, 0.6, 1.1, 2.01));
      accentParts.push(box(0.055, 0.27, 0.56, -1.18, 1.38, 2.1));
      accentParts.push(box(0.055, 0.27, 0.56, 1.18, 1.38, 2.1));
      decal = { mode: 'wing', y: 1.383, z: 2.1 };
    }

    const carbon = mergeGeometries(carbonParts, false);
    carbonParts.forEach((g) => g.dispose());

    const accent = mergeGeometries(accentParts, false);
    accentParts.forEach((g) => g.dispose());

    const headParts = [
      box(0.34, 0.055, 0.05, -0.56, 0.59, -2.355, 0, 0, -0.04),
      box(0.34, 0.055, 0.05, 0.56, 0.59, -2.355, 0, 0, 0.04),
    ];
    const head = mergeGeometries(headParts, false);
    headParts.forEach((g) => g.dispose());

    const tailParts = [
      box(1.62, 0.065, 0.05, 0, 0.755, 2.46),
      box(0.06, 0.15, 0.05, -0.79, 0.69, 2.455),
      box(0.06, 0.15, 0.05, 0.79, 0.69, 2.455),
    ];
    const tail = mergeGeometries(tailParts, false);
    tailParts.forEach((g) => g.dispose());

    const exhaustParts = [
      xform(new THREE.CylinderGeometry(0.065, 0.078, 0.18, 10), -0.4, 0.33, 2.46, Math.PI / 2, 0, 0),
      xform(new THREE.CylinderGeometry(0.065, 0.078, 0.18, 10), 0.4, 0.33, 2.46, Math.PI / 2, 0, 0),
    ];
    const exhaust = mergeGeometries(exhaustParts, false);
    exhaustParts.forEach((g) => g.dispose());

    const tire = new THREE.CylinderGeometry(0.37, 0.37, 0.27, 20);
    tire.rotateZ(Math.PI / 2);

    const rimParts = [
      xform(new THREE.CylinderGeometry(0.225, 0.225, 0.278, 14), 0, 0, 0, 0, 0, Math.PI / 2),
      box(0.286, 0.07, 0.405, 0, 0, 0),
      box(0.286, 0.405, 0.07, 0, 0, 0),
    ];
    const rim = mergeGeometries(rimParts, false);
    rimParts.forEach((g) => g.dispose());

    const flame = new THREE.ConeGeometry(0.085, 0.72, 8);
    flame.rotateX(Math.PI / 2);
    flame.translate(0, 0, 0.36);

    return { body, glass, carbon, accent, head, tail, exhaust, tire, rim, flame, decal };
  }

  function getCarGeo(styleKey) {
    const key = CAR_GEOMETRY_PRESETS[styleKey] ? styleKey : 'bot';
    if (!gfx.carGeos.has(key)) gfx.carGeos.set(key, buildCarGeometries(key));
    return gfx.carGeos.get(key);
  }

  function createCar(def) {
    const geo = getCarGeo(def.geometryKey || 'bot');
    const mats = gfx.carMats;
    const car = {
      root: new THREE.Group(),
      tilt: new THREE.Group(),
      wheels: [],
      flames: null,
      tailMat: null,
      isPlayer: Boolean(def.isPlayer),
    };
    car.root.rotation.order = 'YXZ';
    car.root.add(car.tilt);
    const carScale = def.carScale || [1, 1, 1];
    car.tilt.scale.set(carScale[0], carScale[1], carScale[2]);

    const paintCfg = def.paint || {};
    const paintParams = {
      color: new THREE.Color(def.body),
      metalness: paintCfg.metalness ?? 0.38,
      roughness: paintCfg.roughness ?? 0.28,
      clearcoat: paintCfg.clearcoat ?? 1,
      clearcoatRoughness: paintCfg.clearcoatRoughness ?? 0.07,
      envMapIntensity: paintCfg.envMapIntensity ?? 1.12,
    };
    if (paintCfg.rust && gfx.rustTexture) {
      paintParams.map = gfx.rustTexture;
      paintParams.color.set(0xffffff);
      paintParams.metalness = 0.05;
      paintParams.roughness = 0.95;
      paintParams.clearcoat = 0;
      paintParams.clearcoatRoughness = 0.9;
      paintParams.envMapIntensity = 0.25;
    }
    const paintMat = new THREE.MeshPhysicalMaterial(paintParams);
    const accentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(def.accent),
      metalness: 0.35,
      roughness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.0,
    });
    const rimMat = def.rimColor
      ? new THREE.MeshStandardMaterial({ color: new THREE.Color(def.rimColor), metalness: 0.86, roughness: 0.3, envMapIntensity: 1.05 })
      : mats.rim;

    const add = (geometry, material, cast = false, receive = false) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      car.tilt.add(mesh);
      return mesh;
    };

    add(geo.body, paintMat, true);
    add(geo.glass, mats.glass);
    add(geo.carbon, mats.carbon, true);
    add(geo.accent, accentMat);
    add(geo.head, mats.headlight);
    add(geo.exhaust, mats.exhaust);

    car.tailMat = def.isPlayer
      ? new THREE.MeshBasicMaterial({ color: 0xa9160e, toneMapped: false })
      : mats.tailLight;
    add(geo.tail, car.tailMat);

    // Brand wordmark: on the rear wing for winged cars, on the rear deck otherwise.
    const sideMat = mats.decalCache.get(def.textColor || CAR_TEXT_COLORS.light);
    if (geo.decal.mode === 'wing') {
      const wingDecal = add(
        new THREE.PlaneGeometry(1.56, 0.27),
        mats.decalCache.get(CAR_TEXT_COLORS.light),
        false
      );
      wingDecal.position.set(0, geo.decal.y, geo.decal.z);
      wingDecal.rotation.x = -Math.PI / 2;
      wingDecal.renderOrder = 2;
    } else {
      const deckDecal = add(new THREE.PlaneGeometry(1.32, 0.21), sideMat, false);
      deckDecal.position.set(0, 0.889, 1.66);
      deckDecal.rotation.x = -Math.PI / 2;
      deckDecal.renderOrder = 2;
    }

    for (const side of [-1, 1]) {
      const decal = add(new THREE.PlaneGeometry(1.42, 0.215), sideMat, false);
      decal.position.set(side * 0.987, 0.64, 0.32);
      decal.rotation.y = side * Math.PI / 2;
      decal.renderOrder = 2;
    }

    const wheelDefs = [
      [-0.89, 0.37, -1.45],
      [0.89, 0.37, -1.45],
      [-0.89, 0.37, 1.47],
      [0.89, 0.37, 1.47],
    ];
    for (const [wx, wy, wz] of wheelDefs) {
      const pivot = new THREE.Group();
      pivot.position.set(wx, wy, wz);
      const tireMesh = new THREE.Mesh(geo.tire, mats.tire);
      tireMesh.castShadow = true;
      const rimMesh = new THREE.Mesh(geo.rim, rimMat);
      pivot.add(tireMesh, rimMesh);
      car.tilt.add(pivot);
      car.wheels.push(pivot);
    }

    // Optional glow package: underglow halo + front/rear light strips.
    if (def.glowColor) {
      const glow = new THREE.Color(def.glowColor);
      const glowMat = new THREE.MeshBasicMaterial({ color: glow, toneMapped: false });

      const rearStrip = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.035, 0.05), glowMat);
      rearStrip.position.set(0, 0.875, 2.39);
      car.tilt.add(rearStrip);

      const frontStrip = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.04, 0.06), glowMat);
      frontStrip.position.set(0, 0.6, -2.33);
      car.tilt.add(frontStrip);

      const underMat = new THREE.MeshBasicMaterial({
        map: gfx.glowTexture,
        color: glow,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const under = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.2), underMat);
      under.rotation.x = -Math.PI / 2;
      under.position.set(0, 0.048, 0.05);
      under.renderOrder = 1;
      car.tilt.add(under);
    }

    // Optional cat kit for the 9 Lives class car: ears, tabby stripes, tail,
    // whiskers and a little pink nose.
    if (def.cat) {
      const innerEarMat = new THREE.MeshPhysicalMaterial({
        color: 0xff9db2, roughness: 0.55, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.2,
      });
      const stripeMat = new THREE.MeshStandardMaterial({ color: 0x2b1b12, roughness: 0.55, metalness: 0.3 });
      const whiskerMat = new THREE.MeshBasicMaterial({ color: 0xfff8ea });
      const noseMat = new THREE.MeshStandardMaterial({ color: 0xff7a92, roughness: 0.45, metalness: 0.05 });

      for (const side of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.44, 4), paintMat);
        ear.position.set(side * 0.46, 1.4, -0.14);
        ear.rotation.set(0, Math.PI / 4, side * -0.2);
        ear.castShadow = true;
        car.tilt.add(ear);
        const inner = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.25, 4), innerEarMat);
        inner.position.set(side * 0.455, 1.385, -0.21);
        inner.rotation.set(0.1, Math.PI / 4, side * -0.2);
        car.tilt.add(inner);
      }
      for (const x of [-0.27, 0, 0.27]) {
        const stripe = add(new THREE.BoxGeometry(0.11, 0.026, 0.62), stripeMat);
        stripe.position.set(x, 1.232, -0.2);
      }
      // Question-mark tail curling up from the boot, with a dark tip.
      const tailParts = [
        [0.46, 0.98, 2.45, 0.64, 0.62, 0.075],
        [0.46, 1.44, 2.58, 0.5, -0.15, 0.068],
        [0.46, 1.77, 2.46, 0.34, -0.75, 0.062],
      ];
      for (const [tx, ty, tz, len, rx, rad] of tailParts) {
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 1.08, len, 7), paintMat);
        seg.position.set(tx, ty, tz);
        seg.rotation.x = rx;
        seg.castShadow = true;
        car.tilt.add(seg);
      }
      const tailTip = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), stripeMat);
      tailTip.position.set(0.46, 1.93, 2.28);
      car.tilt.add(tailTip);

      for (const side of [-1, 1]) {
        for (const [wy, tilt] of [[0.7, 0.16], [0.62, 0.02], [0.54, -0.14]]) {
          const whisker = add(new THREE.BoxGeometry(0.58, 0.022, 0.022), whiskerMat);
          whisker.position.set(side * 1.12, wy, -1.98);
          whisker.rotation.set(0, side * -0.22, side * tilt);
        }
      }
      const nose = add(new THREE.IcosahedronGeometry(0.075, 0), noseMat);
      nose.position.set(0, 0.6, -2.36);
    }

    if (def.isPlayer) {
      const flameColors = def.flames || { outer: '#ff9f3d', inner: '#9fdcff' };
      const flames = new THREE.Group();
      const outerMat = new THREE.MeshBasicMaterial({
        color: flameColors.outer,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const innerMat = new THREE.MeshBasicMaterial({
        color: flameColors.inner,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      for (const side of [-1, 1]) {
        const outer = new THREE.Mesh(geo.flame, outerMat);
        outer.position.set(side * 0.4, 0.33, 2.55);
        outer.scale.set(1, 1, 1);
        const inner = new THREE.Mesh(geo.flame, innerMat);
        inner.position.set(side * 0.4, 0.33, 2.55);
        inner.scale.set(0.5, 0.5, 0.55);
        flames.add(outer, inner);
      }
      flames.visible = false;
      car.tilt.add(flames);
      car.flames = flames;
      car.flameMaterials = [outerMat, innerMat];
    }

    return car;
  }

  function playerCarDef(carDef) {
    return {
      geometryKey: carDef.geometryKey,
      body: carDef.body,
      accent: carDef.accent,
      textColor: carDef.textColor,
      paint: carDef.paint,
      rimColor: carDef.rimColor,
      carScale: carDef.carScale,
      glowColor: carDef.glowColor,
      flames: carDef.flames,
      cat: Boolean(carDef.cat),
      isPlayer: true,
    };
  }


  function poseCar(car, s, xOffset, opts = {}) {
    const pitch = Math.atan(roadDY(s));
    const yaw = -Math.atan(roadDX(s));
    car.root.position.set(roadX(s) + xOffset, roadY(s), -s);
    car.root.rotation.set(pitch + (opts.extraPitch || 0), yaw + (opts.extraYaw || 0), opts.extraRoll || 0);
    car.tilt.rotation.set(opts.tiltPitch || 0, opts.tiltYaw || 0, opts.tiltRoll || 0);
  }

  function spinWheels(car, speed, dt) {
    if (!car.wheels) return;
    const delta = (speed / 0.37) * dt * 0.55;
    for (const wheel of car.wheels) wheel.rotation.x -= delta;
  }

  function placeOnRoad(object, s, xOffset = 0, extraPitch = 0, extraYaw = 0) {
    object.position.set(roadX(s) + xOffset, roadY(s), -s);
    object.rotation.order = 'YXZ';
    object.rotation.set(Math.atan(roadDY(s)) + extraPitch, -Math.atan(roadDX(s)) + extraYaw, 0);
  }

  /* ---------------------------------------------------------------------
     Scenery chunks
     --------------------------------------------------------------------- */

  function buildTreeParts(parts, rng, s, xOff) {
    const rel = terrainOffsetY(s, 'left', xOff);
    const bx = roadX(s) + xOff;
    const by = roadY(s) + rel - 0.25;
    const bz = -s;
    const h = 4.6 + rng() * 4.0;
    const trunkH = h * 0.27;
    const radius = h * 0.27;
    const green = rng() > 0.5 ? COLORS.pineA : COLORS.pineB;

    parts.push(colored(
      new THREE.CylinderGeometry(0.12, 0.2, trunkH, 5),
      COLORS.trunk,
      bx, by + trunkH * 0.45, bz, 0, rng() * 6.28, 0
    ));

    const h1 = h * 0.56;
    const y1 = by + trunkH + h1 * 0.42;
    parts.push(colored(new THREE.ConeGeometry(radius, h1, 6), green, bx, y1, bz, 0, rng() * 6.28, 0));

    const h2 = h * 0.46;
    const r2 = radius * 0.62;
    const y2 = y1 + h1 * 0.5 + h2 * 0.36;
    parts.push(colored(new THREE.ConeGeometry(r2, h2, 6), green, bx, y2, bz, 0, rng() * 6.28, 0));

    const h3 = h * 0.22;
    const y3 = y2 + h2 * 0.5 - h3 * 0.28;
    parts.push(colored(new THREE.ConeGeometry(r2 * 0.56, h3, 6), COLORS.snowA, bx, y3, bz, 0, rng() * 6.28, 0));
  }

  function buildPalmParts(parts, rng, s, xOff) {
    const rel = terrainOffsetY(s, 'left', xOff);
    const bx = roadX(s) + xOff;
    const by = roadY(s) + rel - 0.25;
    const bz = -s;
    const h = 4.7 + rng() * 2.6;
    const lean = (rng() - 0.5) * 0.62;
    const trunkColor = rng() > 0.5 ? '#9a7647' : '#84623c';

    parts.push(colored(
      new THREE.CylinderGeometry(0.13, 0.25, h, 6),
      trunkColor,
      bx - Math.sin(lean) * h * 0.5, by + Math.cos(lean) * h * 0.5, bz,
      0, rng() * 6.28, lean
    ));

    const topX = bx - Math.sin(lean) * h;
    const topY = by + Math.cos(lean) * h;
    const leafColors = ['#2f9350', '#3aa85b', '#247c45'];
    const leafCount = 7;
    for (let i = 0; i < leafCount; i += 1) {
      const a = (i / leafCount) * Math.PI * 2 + (rng() - 0.5) * 0.5;
      const droop = 0.45 + rng() * 0.45;
      const len = 2.3 + rng() * 0.8;
      const dirX = Math.cos(droop) * Math.cos(a);
      const dirY = -Math.sin(droop);
      const dirZ = -Math.cos(droop) * Math.sin(a);
      parts.push(colored(
        new THREE.ConeGeometry(0.3 + rng() * 0.06, len, 4),
        leafColors[(i + Math.floor(rng() * 2)) % leafColors.length],
        topX + dirX * len * 0.46, topY + dirY * len * 0.46 + 0.06, bz + dirZ * len * 0.46,
        0, a, -(Math.PI / 2 + droop),
        1, 1, 0.72
      ));
    }
    // A few upright young fronds in the middle of the crown.
    for (let i = 0; i < 3; i += 1) {
      const a = rng() * Math.PI * 2;
      parts.push(colored(
        new THREE.ConeGeometry(0.16, 1.5 + rng() * 0.5, 4),
        leafColors[i % leafColors.length],
        topX + Math.cos(a) * 0.16, topY + 0.55, bz + Math.sin(a) * 0.16,
        0.28 * Math.sin(a), a, 0.28 * Math.cos(a)
      ));
    }
    // Coconuts tucked under the fronds.
    for (let i = 0; i < 2; i += 1) {
      parts.push(colored(
        new THREE.IcosahedronGeometry(0.17, 0),
        '#6b4a2f',
        topX + (i === 0 ? 0.2 : -0.18), topY - 0.14, bz + (i === 0 ? 0.08 : -0.1),
        rng() * 3, rng() * 3, 0
      ));
    }
  }

  function buildCactusParts(parts, rng, s, xOff) {
    const rel = terrainOffsetY(s, 'left', xOff);
    const bx = roadX(s) + xOff;
    const by = roadY(s) + rel - 0.2;
    const bz = -s;
    const h = 2.3 + rng() * 2.3;
    const radius = 0.24 + rng() * 0.08;
    const green = rng() > 0.5 ? (rng() > 0.5 ? '#3f8450' : '#4b9157') : '#357449';

    parts.push(colored(new THREE.CylinderGeometry(radius * 0.88, radius, h, 7), green, bx, by + h / 2, bz, 0, rng() * 3, 0));
    parts.push(colored(new THREE.IcosahedronGeometry(radius * 0.92, 0), green, bx, by + h, bz, 0, rng() * 3, 0));

    const arms = 1 + (rng() > 0.42 ? 1 : 0);
    let side = rng() > 0.5 ? 1 : -1;
    for (let i = 0; i < arms; i += 1) {
      const armY = by + h * (0.36 + rng() * 0.26);
      const armOut = 0.5 + rng() * 0.28;
      const armLen = 0.85 + rng() * 0.9;
      const armR = radius * 0.62;
      parts.push(colored(new THREE.CylinderGeometry(armR, armR, armOut, 6), green, bx + side * armOut / 2, armY, bz, 0, 0, Math.PI / 2));
      parts.push(colored(new THREE.CylinderGeometry(armR * 0.9, armR, armLen, 6), green, bx + side * armOut, armY + armLen / 2 - 0.04, bz, 0, 0, 0));
      parts.push(colored(new THREE.IcosahedronGeometry(armR * 0.95, 0), green, bx + side * armOut, armY + armLen - 0.02, bz, 0, 0, 0));
      side = -side;
    }
    // A desert bloom on some cacti.
    if (rng() > 0.58) {
      parts.push(colored(
        new THREE.IcosahedronGeometry(0.13, 0),
        rng() > 0.5 ? '#ff6f91' : '#ffd166',
        bx, by + h + radius * 0.86, bz,
        rng() * 3, rng() * 3, 0
      ));
    }
  }

  function buildFloraParts(parts, rng, s, xOff) {
    const flora = currentTheme().flora;
    if (flora === 'palm') buildPalmParts(parts, rng, s, xOff);
    else if (flora === 'cactus') buildCactusParts(parts, rng, s, xOff);
    else buildTreeParts(parts, rng, s, xOff);
  }

  // Turquoise sea shelves far below the cliff on the tropical map.
  function buildSeaStrips(parts, s0) {
    const mid = s0 + CHUNK_LEN / 2;
    const cx = roadX(mid);
    const cy = roadY(mid);
    const yaw = -Math.atan(roadDX(mid));
    const length = CHUNK_LEN + 10;
    const strips = [
      { x: 41, w: 18, y: -31.4, color: '#5adccf' },
      { x: 60, w: 24, y: -31.85, color: '#2ab6c5' },
      { x: 102, w: 72, y: -32.3, color: '#1a87ab' },
    ];
    for (const strip of strips) {
      parts.push(colored(
        new THREE.BoxGeometry(strip.w, 0.28, length),
        strip.color,
        cx + strip.x, cy + strip.y, -mid,
        0, yaw, 0
      ));
    }
    // White surf line where the sea meets the cliff foot.
    parts.push(colored(
      new THREE.BoxGeometry(0.9, 0.34, length),
      '#e9fdf9',
      cx + 34.5, cy - 31.3, -mid,
      0, yaw, 0
    ));
  }

  function buildPost(parts, s, xOff) {
    const x = roadX(s) + xOff;
    const y = roadY(s);
    const z = -s;
    const yaw = -Math.atan(roadDX(s));
    parts.push(colored(
      new THREE.BoxGeometry(0.15, 1.05, 0.15),
      COLORS.post,
      x, y + 0.5, z, 0, yaw, 0
    ));
    parts.push(colored(
      new THREE.BoxGeometry(0.175, 0.24, 0.175),
      COLORS.cap,
      x, y + 1.13, z, 0, yaw, 0
    ));
  }

  function buildValleyCloud(parts, rng, s) {
    const cx = roadX(s) + 40 + rng() * 18;
    const cy = roadY(s) - 31 - rng() * 7;
    const cz = -s + (rng() - 0.5) * 12;
    const puffs = 3 + Math.floor(rng() * 2);
    for (let i = 0; i < puffs; i += 1) {
      const r = 4.2 + rng() * 3.6;
      parts.push(colored(
        new THREE.IcosahedronGeometry(r, 1),
        COLORS.cloud,
        cx + (rng() - 0.5) * 12,
        cy + (rng() - 0.5) * 3.4,
        cz + (rng() - 0.5) * 9,
        rng() * 3, rng() * 3, rng() * 3,
        1.45, 0.52, 1.05
      ));
    }
  }

  function buildChunk(index) {
    const s0 = index * CHUNK_LEN;
    const stations = [];
    for (let i = 0; i <= CHUNK_SEG; i += 1) stations.push(s0 + (i * CHUNK_LEN) / CHUNK_SEG);

    // Textured road ribbon.
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let r = 0; r < stations.length; r += 1) {
      const s = stations[r];
      const cx = roadX(s);
      const cy = roadY(s);
      positions.push(cx - ROAD_HALF, cy, -s, cx + ROAD_HALF, cy, -s);
      const v = (s - s0) / 20;
      uvs.push(0, v, 1, v);
    }
    for (let r = 0; r < stations.length - 1; r += 1) {
      const L = r * 2;
      const R = L + 1;
      const L2 = L + 2;
      const R2 = L + 3;
      indices.push(L, R, L2, R, R2, L2);
    }
    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    roadGeo.setIndex(indices);
    roadGeo.computeVertexNormals();
    const roadMesh = new THREE.Mesh(roadGeo, gfx.roadMaterial);
    roadMesh.receiveShadow = true;

    // Everything else (cliffs, trees, posts, clouds) is merged into one
    // vertex-coloured mesh for a low draw-call count.
    const parts = [];
    parts.push(buildTerrainGeometry(stations, LEFT_COLS, 'left'));
    parts.push(buildTerrainGeometry(stations, RIGHT_COLS, 'right'));

    const rng = chunkRng(index);

    const theme = currentTheme();

    // Boulders at the foot of the left wall hide the terrain seam (snowy in
    // the Alps, mossy in the tropics, sun-baked sandstone in the desert).
    for (let i = 0; i < 3; i += 1) {
      const s = s0 + (i + 0.3 + rng() * 0.5) * (CHUNK_LEN / 3);
      const xOff = -16.0 - rng() * 2.4;
      const rel = terrainOffsetY(s, 'left', xOff);
      const r = 0.8 + rng() * 0.8;
      parts.push(colored(
        new THREE.DodecahedronGeometry(r, 0),
        rng() > 0.6 ? COLORS.rockB : COLORS.snowB,
        roadX(s) + xOff, roadY(s) + rel + r * 0.25, -s,
        rng() * 3, rng() * 3, rng() * 3,
        1.25, 0.72, 1.05
      ));
    }

    // Map-specific flora on the mountainside to the left.
    const floraCount = theme.flora === 'cactus' ? 3 + Math.floor(rng() * 3) : 5 + Math.floor(rng() * 4);
    for (let i = 0; i < floraCount; i += 1) {
      const s = s0 + rng() * CHUNK_LEN;
      const xOff = theme.flora === 'cactus' ? -(17.8 + rng() * 19) : -(18.2 + rng() * 21);
      buildFloraParts(parts, rng, s, xOff);
    }

    // Reflector posts mark every lane edge and the open cliff lip.
    for (let k = 0; k < 5; k += 1) {
      const s = s0 + 4 + k * 8;
      buildPost(parts, s, 14.66);
    }
    buildPost(parts, s0 + 12, -14.66);
    buildPost(parts, s0 + 32, -14.66);

    // Low cloud banks drifting under the cliff on the snow map, or the sea
    // shelving away below the cliff on the tropical map.
    if (theme.valleyClouds) buildValleyCloud(parts, rng, s0 + 20);
    if (theme.sea) buildSeaStrips(parts, s0);

    const sceneryGeo = mergeColored(parts);
    const sceneryMesh = new THREE.Mesh(sceneryGeo, gfx.sceneryMaterial);
    sceneryMesh.receiveShadow = true;

    const group = new THREE.Group();
    group.add(roadMesh, sceneryMesh);
    gfx.world.add(group);

    return { index, group, roadMesh, sceneryMesh };
  }

  function disposeChunk(chunk) {
    gfx.world.remove(chunk.group);
    chunk.roadMesh.geometry.dispose();
    chunk.sceneryMesh.geometry.dispose();
  }

  function resetChunks() {
    for (const chunk of state.chunks.values()) disposeChunk(chunk);
    state.chunks.clear();
    ensureChunks();
  }

  function ensureChunks() {
    const center = state.player ? state.player.s : 0;
    const first = Math.floor((center - VIEW_BEHIND) / CHUNK_LEN);
    const last = Math.floor((center + VIEW_AHEAD) / CHUNK_LEN);

    for (let i = first; i <= last; i += 1) {
      if (!state.chunks.has(i)) {
        state.chunks.set(i, buildChunk(i));
      }
    }

    for (const [i, chunk] of state.chunks) {
      if (i < first || i > last) {
        disposeChunk(chunk);
        state.chunks.delete(i);
      }
    }
  }

  /* ---------------------------------------------------------------------
     Sky, backdrop and lights
     --------------------------------------------------------------------- */

  function disposeBackdrop() {
    if (!gfx.backdrop) return;
    gfx.scene.remove(gfx.backdrop);
    gfx.backdrop.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    });
    gfx.backdrop = null;
  }

  function buildBackdrop() {
    const theme = currentTheme();
    const bd = theme.backdrop;
    const group = new THREE.Group();
    group.renderOrder = -5;

    // Sun bloom + disc (position, size and warmth vary per map).
    const sunPos = new THREE.Vector3(bd.sunPos[0], bd.sunPos[1], bd.sunPos[2]);
    const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: gfx.sunTexture,
      color: new THREE.Color(bd.sunColor),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false,
      toneMapped: false,
    }));
    sunSprite.position.copy(sunPos);
    sunSprite.scale.set(bd.sunScale, bd.sunScale, 1);
    group.add(sunSprite);

    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(bd.sunScale * 0.092, 32),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(bd.sunDisc), fog: false, toneMapped: false, depthWrite: false })
    );
    sunDisc.position.copy(sunPos).add(new THREE.Vector3(0, 0, 4));
    group.add(sunDisc);

    // Distant skyline (not affected by scene fog so it stays crisp).
    const mountainParts = [];
    const baseY = -200;

    if (bd.skyline === 'peaks') {
      // Snow-capped alpine range.
      const peaks = [
        { x: -405, z: -640, r: 188, h: 268 },
        { x: -248, z: -590, r: 162, h: 300 },
        { x: -92, z: -625, r: 152, h: 335 },
        { x: 60, z: -600, r: 168, h: 272 },
        { x: 214, z: -582, r: 158, h: 306 },
        { x: 378, z: -622, r: 178, h: 256 },
      ];
      const rockA = new THREE.Color(bd.rockA);
      const rockB = new THREE.Color(bd.rockB);
      const capA = new THREE.Color(bd.capA);
      const capB = new THREE.Color(bd.capB);
      for (let i = 0; i < peaks.length; i += 1) {
        const p = peaks[i];
        const rot = i * 0.7;
        mountainParts.push(colored(
          new THREE.ConeGeometry(p.r, p.h, 6, 1, false),
          i % 2 === 0 ? rockA : rockB,
          p.x, baseY + p.h / 2, p.z, 0, rot, 0
        ));
        const capH = p.h * 0.43;
        const capR = p.r * 0.435;
        mountainParts.push(colored(
          new THREE.ConeGeometry(capR, capH, 6, 1, false),
          i % 2 === 0 ? capA : capB,
          p.x, baseY + p.h - capH / 2 + 0.4, p.z, 0, rot, 0
        ));
      }
    } else if (bd.skyline === 'islands') {
      // Lush volcanic islands rising out of the tropical sea.
      const islands = [
        { x: -350, z: -625, r: 200, h: 165 },
        { x: -160, z: -650, r: 165, h: 225 },
        { x: 55, z: -630, r: 185, h: 160 },
        { x: 255, z: -640, r: 170, h: 210 },
        { x: 440, z: -620, r: 150, h: 150 },
      ];
      const rockA = new THREE.Color(bd.rockA);
      const rockB = new THREE.Color(bd.rockB);
      const capA = new THREE.Color(bd.capA);
      const capB = new THREE.Color(bd.capB);
      for (let i = 0; i < islands.length; i += 1) {
        const p = islands[i];
        const rot = i * 0.6;
        mountainParts.push(colored(
          new THREE.ConeGeometry(p.r, p.h, 7, 1, false),
          i % 2 === 0 ? rockA : rockB,
          p.x, baseY + p.h / 2, p.z, 0, rot, 0
        ));
        const capH = p.h * 0.42;
        const capR = p.r * 0.42;
        mountainParts.push(colored(
          new THREE.ConeGeometry(capR, capH, 7, 1, false),
          i % 2 === 0 ? capA : capB,
          p.x, baseY + p.h - capH / 2 + 0.5, p.z, 0, rot + 0.2, 0
        ));
      }
    } else {
      // Flat-topped red-rock mesas and buttes for the desert.
      const mesas = [
        { x: -350, z: -625, r: 152, h: 170, tone: 0 },
        { x: -145, z: -650, r: 122, h: 216, tone: 1 },
        { x: 52, z: -628, r: 172, h: 150, tone: 0 },
        { x: 258, z: -640, r: 138, h: 202, tone: 1 },
        { x: 436, z: -620, r: 146, h: 164, tone: 0 },
      ];
      const rockA = new THREE.Color(bd.rockA);
      const rockB = new THREE.Color(bd.rockB);
      const capA = new THREE.Color(bd.capA);
      const capB = new THREE.Color(bd.capB);
      for (let i = 0; i < mesas.length; i += 1) {
        const p = mesas[i];
        const rot = i * 0.8;
        const baseH = p.h * 0.64;
        const topH = p.h * 0.36;
        mountainParts.push(colored(
          new THREE.CylinderGeometry(p.r * 0.74, p.r, baseH, 7),
          p.tone === 0 ? rockA : rockB,
          p.x, baseY + baseH / 2, p.z, 0, rot, 0
        ));
        mountainParts.push(colored(
          new THREE.CylinderGeometry(p.r * 0.5, p.r * 0.72, topH, 7),
          p.tone === 0 ? capA : capB,
          p.x, baseY + baseH + topH / 2, p.z, 0, rot + 0.25, 0
        ));
      }
    }

    const mountainMesh = new THREE.Mesh(
      mergeColored(mountainParts),
      new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false })
    );
    mountainMesh.frustumCulled = false;
    mountainMesh.renderOrder = -4;
    group.add(mountainMesh);

    // Soft, far-away clouds behind the skyline.
    const cloudMat = new THREE.SpriteMaterial({
      map: gfx.cloudTexture,
      color: new THREE.Color(bd.cloudColor),
      transparent: true,
      opacity: bd.cloudOpacity,
      depthWrite: false,
      depthTest: true,
      fog: false,
      toneMapped: false,
    });
    for (const [x, y, z, sx, sy] of bd.clouds) {
      const cloud = new THREE.Sprite(cloudMat);
      cloud.position.set(x, y, z);
      cloud.scale.set(sx, sy, 1);
      group.add(cloud);
    }

    gfx.scene.add(group);
    gfx.backdrop = group;
  }

  function buildSkyDome() {
    const material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        topColor: { value: new THREE.Color('#2c6ab0') },
        midColor: { value: new THREE.Color('#86bdec') },
        horizonColor: { value: new THREE.Color('#dcecf8') },
        lowColor: { value: new THREE.Color('#c4d7e7') },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        uniform vec3 lowColor;
        varying vec3 vDir;
        void main() {
          float h = normalize(vDir).y;
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.24, h));
          col = mix(col, topColor, smoothstep(0.14, 0.72, h));
          col = mix(lowColor, col, smoothstep(-0.28, 0.0, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 18), material);
    mesh.frustumCulled = false;
    mesh.renderOrder = -10;
    gfx.scene.add(mesh);
    gfx.skyDome = mesh;
  }

  // Switches the whole world to a map's palette. Chunks, obstacles and gates
  // are rebuilt per race by resetRace(); this handles the persistent scene
  // pieces (sky, fog, lights, backdrop, road texture, banner, rock styles).
  function applyMapTheme(mapId) {
    const def = MAP_BY_ID[mapId] || MAP_BY_ID.alpine;
    const theme = MAP_PALETTES[def.id];

    const setTheme = (id) => {
      currentThemeId = id;
      const t = MAP_PALETTES[id];
      applyPalette(t);

      if (gfx.skyDome) {
        const u = gfx.skyDome.material.uniforms;
        u.topColor.value.set(t.sky.top);
        u.midColor.value.set(t.sky.mid);
        u.horizonColor.value.set(t.sky.horizon);
        u.lowColor.value.set(t.sky.low);
      }
      if (gfx.scene.fog) {
        gfx.scene.fog.color.set(t.fog.color);
        gfx.scene.fog.near = t.fog.near;
        gfx.scene.fog.far = t.fog.far;
      }
      if (gfx.hemi) {
        gfx.hemi.color.set(t.hemi.sky);
        gfx.hemi.groundColor.set(t.hemi.ground);
        gfx.hemi.intensity = t.hemi.intensity;
      }
      if (gfx.sunLight) {
        gfx.sunLight.color.set(t.sun.color);
        gfx.sunLight.intensity = t.sun.intensity;
      }
      if (gfx.roadMaterial && gfx.roadTextures && gfx.roadTextures[id]) {
        if (gfx.roadMaterial.map !== gfx.roadTextures[id]) {
          gfx.roadMaterial.map = gfx.roadTextures[id];
          gfx.roadMaterial.needsUpdate = true;
        }
      }
      if (gfx.bannerMaterial && gfx.bannerMaterials && gfx.bannerMaterials[id]) {
        if (gfx.bannerMaterial.map !== gfx.bannerMaterials[id]) {
          gfx.bannerMaterial.map = gfx.bannerMaterials[id];
          gfx.bannerMaterial.needsUpdate = true;
        }
      }
      if (gfx.obstacles && gfx.obstacles.rockSets && gfx.obstacles.rockSets[id]) {
        gfx.obstacles.rockGeos = gfx.obstacles.rockSets[id];
      }
      if (gfx.gate) {
        if (id === 'tropical') {
          // Flash flood: a surging wall of foamy water instead of boulders.
          if (!gfx.gate.floodClusterGeos) gfx.gate.floodClusterGeos = buildFloodClusterGeos();
          gfx.gate.clusterGeos = gfx.gate.floodClusterGeos;
        } else {
          if (!gfx.gate.clusterSets[id]) {
            gfx.gate.clusterSets[id] = buildGateClusterGeos(GATE_CLUSTER_COLORS[id] || GATE_CLUSTER_COLORS.alpine);
          }
          gfx.gate.clusterGeos = gfx.gate.clusterSets[id];
        }
        const hazard = HAZARD_BY_MAP[id] || HAZARD_BY_MAP.alpine;
        if (gfx.gate.labelMaterial && gfx.hazardTextures && gfx.hazardTextures[id]) {
          gfx.gate.labelMaterial.map = gfx.hazardTextures[id];
          gfx.gate.labelMaterial.needsUpdate = true;
        }
        if (dom.signalTitle) dom.signalTitle.textContent = hazard.title;
      }
      disposeBackdrop();
      buildBackdrop();
      state.currentMap = id;
    };

    setTheme(def.id);
    return def;
  }

  /* ---------------------------------------------------------------------
     Start arch + avalanche gates + obstacles
     --------------------------------------------------------------------- */

  function buildStartArch() {
    const group = new THREE.Group();
    const parts = [
      xform(new THREE.BoxGeometry(0.5, 8.9, 0.5), -16.2, 4.45, 0),
      xform(new THREE.BoxGeometry(0.5, 8.9, 0.5), 16.2, 4.45, 0),
      xform(new THREE.BoxGeometry(0.95, 0.55, 0.95), -16.2, 0.27, 0),
      xform(new THREE.BoxGeometry(0.95, 0.55, 0.95), 16.2, 0.27, 0),
      xform(new THREE.BoxGeometry(34.2, 0.52, 0.62), 0, 8.9, 0),
      xform(new THREE.BoxGeometry(0.08, 3.0, 0.08), -13.7, 7.55, 0, 0, 0, -0.62),
      xform(new THREE.BoxGeometry(0.08, 3.0, 0.08), 13.7, 7.55, 0, 0, 0, 0.62),
    ];
    const frameGeo = mergeGeometries(parts, false);
    parts.forEach((g) => g.dispose());
    const frame = new THREE.Mesh(frameGeo, gfx.startFrameMat);
    group.add(frame);

    const accentParts = [
      xform(new THREE.BoxGeometry(0.56, 0.4, 0.56), -16.2, 1.25, 0),
      xform(new THREE.BoxGeometry(0.56, 0.4, 0.56), 16.2, 1.25, 0),
      xform(new THREE.BoxGeometry(0.56, 0.4, 0.56), -16.2, 7.75, 0),
      xform(new THREE.BoxGeometry(0.56, 0.4, 0.56), 16.2, 7.75, 0),
    ];
    const accentGeo = mergeGeometries(accentParts, false);
    accentParts.forEach((g) => g.dispose());
    group.add(new THREE.Mesh(accentGeo, gfx.startAccentMat));

    gfx.bannerMaterial = new THREE.MeshBasicMaterial({ map: gfx.bannerTexture, toneMapped: false });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(12.8, 2.3), gfx.bannerMaterial);
    banner.position.set(0, 7.92, 0.35);
    group.add(banner);

    const line = new THREE.Mesh(
      new THREE.PlaneGeometry(29.8, 2.2),
      new THREE.MeshBasicMaterial({ map: gfx.checkerTexture, toneMapped: false })
    );
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.05, 0);
    line.renderOrder = 1;
    group.add(line);

    placeOnRoad(group, START_LINE_S, 0);
    gfx.scene.add(group);
    gfx.startArch = group;
  }

  // Three rock clusters spanning the road width; each map has its own palette
  // (snow-packed in the Alps, mossy green in the tropics, sandstone in the desert).
  function buildGateClusterGeos(colors) {
    const clusterGeos = [];
    const zones = [
      { xMin: -13.8, xMax: -4.6, count: 11, maxH: 3.9 },
      { xMin: -4.9, xMax: 4.9, count: 13, maxH: 4.7 },
      { xMin: 4.6, xMax: 13.8, count: 11, maxH: 3.9 },
    ];
    for (let z = 0; z < zones.length; z += 1) {
      const zone = zones[z];
      const rng = mulberry32(9001 + z * 733);
      const parts = [];
      for (let i = 0; i < zone.count; i += 1) {
        const x = lerp(zone.xMin, zone.xMax, (i + rng() * 0.8) / zone.count);
        const edge = 1 - Math.abs(x) / 14.2;
        const r = 1.15 + rng() * 1.35;
        const hy = 0.4 + edge * (0.6 + rng() * 1.5) + (i % 3 === 0 ? 1.1 : 0);
        const zOff = (rng() - 0.5) * 6.2;
        const colorHex = rng() < 0.16 ? colors[3 + Math.floor(rng() * 2)] : colors[Math.floor(rng() * 3)];
        parts.push(colored(
          new THREE.IcosahedronGeometry(1, 0),
          colorHex,
          x, hy, zOff,
          rng() * 3, rng() * 3, rng() * 3,
          r * 1.15, r * 0.82, r * 1.0
        ));
      }
      // A couple of high boulders to give the wall a proper crown.
      for (let k = 0; k < 2; k += 1) {
        const x = (z - 1) * 4.2 + (rng() - 0.5) * 3.4;
        const r = 1.5 + rng() * 0.6;
        parts.push(colored(
          new THREE.IcosahedronGeometry(1, 0),
          colors[Math.floor(rng() * 3)],
          x, zone.maxH - 0.4 + rng() * 0.3, (rng() - 0.5) * 3.2,
          rng() * 3, rng() * 3, rng() * 3,
          r * 1.2, r * 0.95, r
        ));
      }
      clusterGeos.push(mergeColored(parts));
    }
    return clusterGeos;
  }

  // Tropical version of the road barrier: a foaming wall of water that surges
  // across all seven lanes when the flood signal turns red.
  function buildFloodClusterGeos() {
    const foam = ['#f4feff', '#c9f6fb'];
    const water = ['#7fe4ef', '#3fc6d8', '#1fa3bd', '#127f9c'];
    const clusterGeos = [];
    const zones = [
      { xMin: -13.8, xMax: -4.6, count: 12, maxH: 3.2 },
      { xMin: -4.9, xMax: 4.9, count: 14, maxH: 3.8 },
      { xMin: 4.6, xMax: 13.8, count: 12, maxH: 3.2 },
    ];
    for (let z = 0; z < zones.length; z += 1) {
      const zone = zones[z];
      const rng = mulberry32(12011 + z * 617);
      const parts = [];
      for (let i = 0; i < zone.count; i += 1) {
        const x = lerp(zone.xMin, zone.xMax, (i + rng() * 0.8) / zone.count);
        const edge = 1 - Math.abs(x) / 14.2;
        const r = 1.25 + rng() * 1.15;
        const hy = 0.35 + edge * (0.45 + rng() * 0.85);
        const zOff = (rng() - 0.5) * 6.4;
        parts.push(colored(
          new THREE.IcosahedronGeometry(1, 0),
          water[Math.floor(rng() * water.length)],
          x, hy, zOff,
          rng() * 3, rng() * 3, rng() * 3,
          r * 1.5, r * 0.58, r * 1.12
        ));
        // Foam crest riding on the swell.
        if (i % 2 === 0) {
          parts.push(colored(
            new THREE.IcosahedronGeometry(1, 0),
            foam[Math.floor(rng() * foam.length)],
            x + (rng() - 0.5) * 0.7, hy + r * 0.48, zOff + (rng() - 0.5) * 0.6,
            rng() * 3, rng() * 3, rng() * 3,
            r * 1.15, r * 0.3, r * 0.92
          ));
        }
      }
      // Tall curling crests to sell the surge.
      for (let k = 0; k < 3; k += 1) {
        const x = lerp(zone.xMin + 1.6, zone.xMax - 1.6, rng());
        const r = 0.8 + rng() * 0.5;
        const hy = zone.maxH * (0.45 + rng() * 0.32);
        parts.push(colored(
          new THREE.IcosahedronGeometry(1, 0),
          k === 0 ? foam[0] : water[Math.floor(rng() * 2)],
          x, hy, (rng() - 0.5) * 3.2,
          0.5 + rng(), rng() * 3, (rng() - 0.5) * 0.9,
          r * 1.05, r * 1.75, r * 0.95
        ));
      }
      clusterGeos.push(mergeColored(parts));
    }
    return clusterGeos;
  }

  // Time Master world props: a cyan time-bubble checkpoint and a purple
  // black hole with swirling accretion rings.
  function buildTimeAssets() {
    const bubble = new THREE.Group();
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x7fe9ff, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(1.55, 24, 16), shellMat);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xb9f4ff, transparent: true, opacity: 0.85, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.045, 8, 44), ringMat);
    ring.rotation.x = Math.PI / 2;
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xaef3ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending,
      depthWrite: false, toneMapped: false,
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), coreMat);
    const glowMat = new THREE.MeshBasicMaterial({
      map: gfx.glowTexture, color: 0x59dfff, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.8), glowMat);
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = -1.1;
    bubble.add(shell, ring, core, glow);
    bubble.visible = false;
    gfx.scene.add(bubble);
    gfx.timeBubble = bubble;

    const hole = new THREE.Group();
    const voidMat = new THREE.MeshBasicMaterial({ color: 0x030208, toneMapped: false });
    const voidSphere = new THREE.Mesh(new THREE.SphereGeometry(2.35, 28, 20), voidMat);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xa76bff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x5fe6ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.17, 10, 64), ringMatA);
    ringA.rotation.x = Math.PI / 2.35;
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(4.55, 0.09, 8, 64), ringMatB);
    ringB.rotation.x = Math.PI / 1.8;
    ringB.rotation.y = 0.5;
    const haloMat = new THREE.MeshBasicMaterial({
      map: gfx.glowTexture, color: 0x7f4dff, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(13, 13), haloMat);
    hole.add(voidSphere, ringA, ringB, halo);
    hole.visible = false;
    gfx.scene.add(hole);
    gfx.blackHole = hole;

    // Troll portal marker: lime/purple rotating rings, a soft beam and a ground glow.
    const portal = new THREE.Group();
    const portalRingMatA = new THREE.MeshBasicMaterial({ color: 0xb6ff5a, transparent: true, opacity: 0.92, toneMapped: false });
    const portalRingMatB = new THREE.MeshBasicMaterial({
      color: 0xa05cff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const portalRingA = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.09, 8, 44), portalRingMatA);
    portalRingA.rotation.x = Math.PI / 2;
    const portalRingB = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.065, 8, 36), portalRingMatB);
    portalRingB.rotation.x = Math.PI / 2;
    const portalBeamMat = new THREE.MeshBasicMaterial({
      color: 0x9dff6a, transparent: true, opacity: 0.17, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    });
    const portalBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.38, 3.2, 20, 1, true), portalBeamMat);
    portalBeam.position.y = 1.6;
    const portalGlowMat = new THREE.MeshBasicMaterial({
      map: gfx.glowTexture, color: 0x8dff6a, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const portalGlow = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.2), portalGlowMat);
    portalGlow.rotation.x = -Math.PI / 2;
    portalGlow.position.y = 0.06;
    portal.add(portalRingA, portalRingB, portalBeam, portalGlow);
    portal.visible = false;
    gfx.scene.add(portal);
    gfx.trollPortal = portal;
  }

  // The Singularity props: an orbiting purple-black aura, a modular dark-energy
  // bridge, and the massive Apocalypse wormhole left on the road.
  function buildSingularityAssets() {
    const aura = new THREE.Group();
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xb07cff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x5fe6ff, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.07, 8, 48), ringMatA);
    ringA.rotation.x = Math.PI / 2;
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.055, 8, 44), ringMatB);
    ringB.rotation.x = Math.PI / 2.6;
    ringB.rotation.y = 0.4;
    const swirl = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 9.6), new THREE.MeshBasicMaterial({
      map: gfx.glowTexture, color: 0x8a4dff, transparent: true, opacity: 0.42,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    }));
    swirl.rotation.x = -Math.PI / 2;
    swirl.position.y = -0.55;
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), new THREE.MeshBasicMaterial({ color: 0x07030f, toneMapped: false }));
    aura.add(ringA, ringB, swirl, core);
    for (let i = 0; i < 4; i += 1) {
      const shard = new THREE.Mesh(new THREE.TetrahedronGeometry(0.22, 0), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x5fe6ff : 0x1a0b3a, toneMapped: false }));
      shard.userData.phase = (i / 4) * Math.PI * 2;
      aura.add(shard);
    }
    aura.visible = false;
    gfx.scene.add(aura);
    gfx.singAura = aura;

    const bridge = new THREE.Group();
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x1a0e3a, emissive: 0x5b2cff, emissiveIntensity: 0.35, metalness: 0.55, roughness: 0.38,
    });
    const railMat = new THREE.MeshBasicMaterial({ color: 0xb07cff, toneMapped: false });
    const railMatB = new THREE.MeshBasicMaterial({ color: 0x5fe6ff, toneMapped: false });
    const deckGeo = new THREE.BoxGeometry(12.2, 0.24, 8.35);
    const railGeo = new THREE.BoxGeometry(0.22, 0.1, 8.35);
    const stripeGeo = new THREE.BoxGeometry(0.08, 0.06, 8.35);
    const segments = [];
    for (let i = 0; i < 26; i += 1) {
      const seg = new THREE.Group();
      const deck = new THREE.Mesh(deckGeo, deckMat);
      deck.position.y = -0.1;
      deck.receiveShadow = true;
      const railL = new THREE.Mesh(railGeo, railMat);
      railL.position.set(-6.0, 0.06, 0);
      const railR = new THREE.Mesh(railGeo, railMatB);
      railR.position.set(6.0, 0.06, 0);
      const stripeA = new THREE.Mesh(stripeGeo, railMat);
      stripeA.position.set(-2.0, 0.04, 0);
      const stripeB = new THREE.Mesh(stripeGeo, railMatB);
      stripeB.position.set(2.0, 0.04, 0);
      seg.add(deck, railL, railR, stripeA, stripeB);
      bridge.add(seg);
      segments.push(seg);
    }
    bridge.visible = false;
    gfx.scene.add(bridge);
    gfx.voidBridge = { group: bridge, segments };

    const hole = new THREE.Group();
    const voidMat = new THREE.MeshBasicMaterial({ color: 0x020106, toneMapped: false });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(4.6, 30, 22), voidMat);
    const holeRingMatA = new THREE.MeshBasicMaterial({
      color: 0xc084fc, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const holeRingMatB = new THREE.MeshBasicMaterial({
      color: 0xff5fd2, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const holeRingMatC = new THREE.MeshBasicMaterial({
      color: 0x5fe6ff, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.28, 10, 72), holeRingMatA);
    r1.rotation.x = Math.PI / 2.3;
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(9.4, 0.16, 8, 72), holeRingMatB);
    r2.rotation.x = Math.PI / 1.9;
    r2.rotation.y = 0.5;
    const r3 = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.1, 8, 64), holeRingMatC);
    r3.rotation.x = Math.PI / 2.7;
    r3.rotation.y = -0.4;
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({
      map: gfx.glowTexture, color: 0x8b4dff, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    }));
    hole.add(sphere, r1, r2, r3, halo);
    hole.visible = false;
    gfx.scene.add(hole);
    gfx.apocalypseHole = hole;
  }

  function buildGateAssets() {
    const frameParts = [
      xform(new THREE.BoxGeometry(0.55, 9.5, 0.55), -16.05, 4.75, 0),
      xform(new THREE.BoxGeometry(0.55, 9.5, 0.55), 16.05, 4.75, 0),
      xform(new THREE.BoxGeometry(0.9, 0.5, 0.9), -16.05, 0.25, 0),
      xform(new THREE.BoxGeometry(0.9, 0.5, 0.9), 16.05, 0.25, 0),
      xform(new THREE.BoxGeometry(33.2, 0.56, 0.62), 0, 9.45, 0),
      xform(new THREE.BoxGeometry(5.95, 2.25, 0.45), 0, 8.02, 0.12),
    ];
    const frameGeo = mergeGeometries(frameParts, false);
    frameParts.forEach((g) => g.dispose());

    const accentParts = [
      xform(new THREE.BoxGeometry(0.6, 0.4, 0.6), -16.05, 1.3, 0),
      xform(new THREE.BoxGeometry(0.6, 0.4, 0.6), 16.05, 1.3, 0),
      xform(new THREE.BoxGeometry(6.16, 0.09, 0.5), 0, 9.05, 0.13),
      xform(new THREE.BoxGeometry(6.16, 0.09, 0.5), 0, 6.98, 0.13),
    ];
    const accentGeo = mergeGeometries(accentParts, false);
    accentParts.forEach((g) => g.dispose());

    const lampGeo = new THREE.CircleGeometry(0.5, 28);
    const lineGeo = new THREE.PlaneGeometry(29.8, 0.86);
    lineGeo.rotateX(-Math.PI / 2);

    gfx.gate = {
      frameGeo,
      accentGeo,
      lampGeo,
      lineGeo,
      clusterSets: {},
      clusterGeos: [],
      labelMaterial: new THREE.MeshBasicMaterial({
        map: gfx.gateLabelTexture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
      clusterMaterial: new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
      clusterMotion: [
        { home: new THREE.Vector3(0, 0, 0), from: new THREE.Vector3(-32, 13, 1.5), rot: 0.9, delay: 0.0 },
        { home: new THREE.Vector3(0, 0.15, -1.2), from: new THREE.Vector3(-20, 18, -1.2), rot: -0.65, delay: 0.1 },
        { home: new THREE.Vector3(0, 0, 0.4), from: new THREE.Vector3(-9, 22, 0.8), rot: 0.5, delay: 0.2 },
      ],
    };
  }

  function createGate(s) {
    const assets = gfx.gate;
    // Gates start in a random phase and cycle from the moment they are
    // generated far up the road, so their lights stay independent of exactly
    // when the pack arrives.
    const roll = Math.random();
    const initialPhase = roll < 0.46 ? 'green' : roll < 0.68 ? 'amber' : 'red';
    const initialTime = initialPhase === 'green'
      ? rand(1.0, GATE_GREEN_MAX)
      : initialPhase === 'amber'
        ? rand(0.5, GATE_AMBER)
        : rand(0.7, GATE_RED_MAX);
    const gate = {
      id: state.nextEntityId,
      s,
      group: new THREE.Group(),
      phase: initialPhase,
      timeLeft: initialTime,
      amount: 0,
      clusterMeshes: [],
      lampMats: [],
      glowMat: null,
      lineMat: null,
      phaseColor: '',
    };
    state.nextEntityId += 1;

    const frame = new THREE.Mesh(assets.frameGeo, gfx.gateFrameMat);
    const accent = new THREE.Mesh(assets.accentGeo, gfx.gateAccentMat);
    gate.group.add(frame, accent);

    const label = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.62), assets.labelMaterial);
    label.position.set(0, 8.55, 0.37);
    label.renderOrder = 2;
    gate.group.add(label);

    const lampSpecs = [
      { x: -1.58, off: '#5a2520', on: '#ff3b2f', phase: 'red' },
      { x: 0, off: '#5a4520', on: '#ffbd3e', phase: 'amber' },
      { x: 1.58, off: '#1e4a2d', on: '#42e876', phase: 'green' },
    ];
    for (const spec of lampSpecs) {
      const mat = new THREE.MeshBasicMaterial({ color: spec.off, toneMapped: false });
      const lamp = new THREE.Mesh(assets.lampGeo, mat);
      lamp.position.set(spec.x, 7.68, 0.37);
      lamp.renderOrder = 3;
      gate.group.add(lamp);
      gate.lampMats.push({ mat, off: spec.off, on: spec.on, phase: spec.phase });
    }

    gate.glowMat = new THREE.SpriteMaterial({
      map: gfx.glowTexture,
      color: 0x42e876,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
    });
    const glow = new THREE.Sprite(gate.glowMat);
    glow.position.set(1.58, 7.68, 0.9);
    glow.scale.set(4.8, 4.8, 1);
    gate.group.add(glow);
    gate.glow = glow;

    gate.lineMat = new THREE.MeshBasicMaterial({ color: 0xf6f2e5, toneMapped: false });
    const line = new THREE.Mesh(assets.lineGeo, gate.lineMat);
    line.position.set(0, 0.052, -0.35);
    line.renderOrder = 1;
    gate.group.add(line);

    const avalanche = new THREE.Group();
    avalanche.position.set(0, 0, -5.4);
    avalanche.visible = false;
    for (let i = 0; i < assets.clusterGeos.length; i += 1) {
      const mesh = new THREE.Mesh(assets.clusterGeos[i], assets.clusterMaterial);
      mesh.position.copy(assets.clusterMotion[i].home);
      mesh.rotation.y = (i - 1) * 0.04;
      mesh.visible = false;
      avalanche.add(mesh);
      gate.clusterMeshes.push(mesh);
    }
    gate.avalanche = avalanche;
    gate.group.add(avalanche);

    placeOnRoad(gate.group, s, 0);
    gfx.world.add(gate.group);
    paintGate(gate);
    return gate;
  }

  function paintGate(gate) {
    if (gate.phaseColor === gate.phase) return;
    gate.phaseColor = gate.phase;
    for (const lamp of gate.lampMats) {
      lamp.mat.color.set(lamp.phase === gate.phase ? lamp.on : lamp.off);
    }
    if (gate.phase === 'red') {
      gate.glowMat.color.set(0xff3b2f);
      gate.glow.position.x = -1.58;
      gate.lineMat.color.set(0xff4a3d);
    } else if (gate.phase === 'amber') {
      gate.glowMat.color.set(0xffbd3e);
      gate.glow.position.x = 0;
      gate.lineMat.color.set(0xffbf42);
    } else {
      gate.glowMat.color.set(0x42e876);
      gate.glow.position.x = 1.58;
      gate.lineMat.color.set(0xf6f2e5);
    }
  }

  function nextGateDuration(gate, phase) {
    if (phase === 'green') return rand(GATE_GREEN_MIN, GATE_GREEN_MAX);
    if (phase === 'amber') return GATE_AMBER;
    return rand(GATE_RED_MIN, GATE_RED_MAX);
  }

  function advanceGatePhase(gate) {
    if (gate.phase === 'green') gate.phase = 'amber';
    else if (gate.phase === 'amber') gate.phase = 'red';
    else gate.phase = 'green';
    gate.timeLeft += nextGateDuration(gate, gate.phase);
    paintGate(gate);
  }

  function buildRockGeoSet(themeId) {
    const palette = ROCK_PALETTES[themeId] || ROCK_PALETTES.alpine;
    const rockGeos = [];
    for (let v = 0; v < 3; v += 1) {
      const rng = mulberry32(4100 + v * 97);
      const parts = [];
      const boulders = 2 + v;
      for (let i = 0; i < boulders; i += 1) {
        const r = (i === 0 ? 1.05 : 0.62 + rng() * 0.35);
        const x = i === 0 ? 0 : (i === 1 ? -0.65 : 0.62) + (rng() - 0.5) * 0.2;
        const z = i === 0 ? 0 : (rng() - 0.5) * 0.9;
        const base = i === 0 ? 0.82 : 0.5;
        const tone = palette.base[rng() > 0.5 ? 0 : 1];
        parts.push(colored(
          new THREE.DodecahedronGeometry(r, 0),
          tone,
          x, base, z,
          rng() * 3, rng() * 3, rng() * 3,
          1.05, 0.95, 1.0
        ));
        // Snow / moss / sunlit-sandstone cap.
        parts.push(colored(
          new THREE.IcosahedronGeometry(r * palette.topScale, 1),
          palette.top[rng() > 0.35 ? 0 : 1],
          x * 0.96, base + r * palette.topScale * 1.13, z,
          0, rng() * 3, 0,
          1.12, 0.36, 1.0
        ));
      }
      rockGeos.push(mergeColored(parts));
    }
    return rockGeos;
  }

  function buildObstacleAssets() {
    // Three rock variants per map (theme applied in applyMapTheme).
    const rockSets = {};
    for (const def of MAP_DEFS) rockSets[def.id] = buildRockGeoSet(def.id);

    // Roadblock pieces.
    const frameParts = [
      xform(new THREE.BoxGeometry(0.12, 0.98, 0.12), -1.22, 0.5, 0, -0.3, 0, 0),
      xform(new THREE.BoxGeometry(0.12, 0.98, 0.12), 1.22, 0.5, 0, -0.3, 0, 0),
      xform(new THREE.BoxGeometry(0.12, 0.98, 0.12), -1.22, 0.5, 0, 0.3, 0, 0),
      xform(new THREE.BoxGeometry(0.12, 0.98, 0.12), 1.22, 0.5, 0, 0.3, 0, 0),
      xform(new THREE.BoxGeometry(0.3, 0.07, 0.8), -1.22, 0.035, 0),
      xform(new THREE.BoxGeometry(0.3, 0.07, 0.8), 1.22, 0.035, 0),
      xform(new THREE.CylinderGeometry(0.12, 0.14, 0.1, 10), 0, 1.27, 0),
    ];
    const frameGeo = mergeGeometries(frameParts, false);
    frameParts.forEach((g) => g.dispose());

    const plankParts = [
      xform(new THREE.BoxGeometry(3.1, 0.34, 0.09), 0, 1.05, 0.07),
      xform(new THREE.BoxGeometry(3.1, 0.22, 0.08), 0, 0.64, 0.07),
    ];
    const plankGeo = mergeGeometries(plankParts, false);
    plankParts.forEach((g) => g.dispose());

    gfx.obstacles = {
      rockGeos: rockSets.alpine,
      rockSets,
      rockMat: new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
      blockFrameGeo: frameGeo,
      blockPlankGeo: plankGeo,
      blockPlankMat: new THREE.MeshStandardMaterial({
        map: gfx.stripeTexture,
        roughness: 0.65,
        metalness: 0.05,
      }),
      beaconGeo: new THREE.SphereGeometry(0.115, 12, 10),
      beaconMat: new THREE.MeshBasicMaterial({ color: 0xffc53d, toneMapped: false }),
      // Shared chunk shapes for the break-apart debris when a bot smashes a hazard.
      debrisRockGeo: new THREE.DodecahedronGeometry(0.24, 0),
      debrisPlankGeo: new THREE.BoxGeometry(0.62, 0.12, 0.16),
    };
  }

  function createObstacle(type, s, lane) {
    const laneX = LANE_CENTERS[lane];
    const obstacle = {
      id: state.nextEntityId,
      type,
      s,
      lane,
      halfWidth: type === 'rock' ? 1.18 : 1.52,
      halfLength: type === 'rock' ? 1.25 : 0.52,
      object: null,
    };
    state.nextEntityId += 1;

    if (type === 'rock') {
      const geo = gfx.obstacles.rockGeos[Math.floor(Math.random() * gfx.obstacles.rockGeos.length)];
      const mesh = new THREE.Mesh(geo, gfx.obstacles.rockMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      obstacle.object = mesh;
    } else {
      const group = new THREE.Group();
      const frame = new THREE.Mesh(gfx.obstacles.blockFrameGeo, gfx.gateFrameMat);
      frame.castShadow = true;
      const planks = new THREE.Mesh(gfx.obstacles.blockPlankGeo, gfx.obstacles.blockPlankMat);
      planks.castShadow = true;
      const beacon = new THREE.Mesh(gfx.obstacles.beaconGeo, gfx.obstacles.beaconMat);
      beacon.position.set(0, 1.4, 0);
      group.add(frame, planks, beacon);
      obstacle.object = group;
    }

    placeOnRoad(obstacle.object, s, laneX);
    gfx.world.add(obstacle.object);
    state.obstacles.push(obstacle);
    return obstacle;
  }

  function removeObstacle(obstacle) {
    gfx.world.remove(obstacle.object);
    const i = state.obstacles.indexOf(obstacle);
    if (i !== -1) state.obstacles.splice(i, 1);
  }

  // Bots smash lane hazards instead of crashing: the hazard bursts into
  // debris and the bot loses a big chunk of speed for a moment.
  function spawnBreakDebris(obstacle, dark = false) {
    if (!gfx.obstacles) return;
    const count = obstacle.type === 'rock' ? 8 : 9;
    const baseX = roadX(obstacle.s) + LANE_CENTERS[obstacle.lane];
    const baseY = roadY(obstacle.s);
    const baseZ = -obstacle.s;
    for (let i = 0; i < count; i += 1) {
      let color;
      let geo;
      if (obstacle.type === 'rock') {
        if (dark) {
          const palette = ['#2a1259', '#5b2cff', '#c084fc', '#0b0618', '#8b5cf6'];
          color = new THREE.Color(palette[Math.floor(Math.random() * palette.length)]);
        } else {
          const palette = [COLORS.rockB, COLORS.rockC, COLORS.coolRock];
          color = palette[Math.floor(Math.random() * palette.length)].clone().offsetHSL(0, 0, (Math.random() - 0.5) * 0.08);
        }
        geo = gfx.obstacles.debrisRockGeo;
      } else {
        const palette = dark
          ? ['#5b2cff', '#c084fc', '#1a0b3a', '#ff5fd2']
          : ['#ff7a1f', '#fbf6ea', '#ff5a36', '#2a374b'];
        color = new THREE.Color(palette[Math.floor(Math.random() * palette.length)]);
        geo = gfx.obstacles.debrisPlankGeo;
      }
      const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, flatShading: true }));
      const spread = obstacle.halfWidth * 0.85;
      mesh.position.set(
        baseX + (Math.random() - 0.5) * spread * 2,
        baseY + 0.35 + Math.random() * 0.85,
        baseZ + (Math.random() - 0.5) * 1.1
      );
      const scale = 0.65 + Math.random() * 0.9;
      mesh.scale.set(scale * (0.8 + Math.random() * 0.5), scale * (0.55 + Math.random() * 0.4), scale * (0.8 + Math.random() * 0.4));
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      gfx.scene.add(mesh);
      state.debris.push({
        mesh,
        vx: (Math.random() - 0.5) * 9,
        vy: 4 + Math.random() * 6.5,
        vz: (Math.random() - 0.5) * 9,
        rx: (Math.random() - 0.5) * 11,
        ry: (Math.random() - 0.5) * 11,
        rz: (Math.random() - 0.5) * 11,
        life: 0,
        maxLife: 0.7 + Math.random() * 0.35,
        baseScale: scale,
      });
    }
  }

  function breakObstacle(obstacle, dark = false) {
    spawnBreakDebris(obstacle, dark);
    removeObstacle(obstacle);
  }

  function updateDebris(dt) {
    for (let i = state.debris.length - 1; i >= 0; i -= 1) {
      const piece = state.debris[i];
      piece.life += dt;
      if (piece.life >= piece.maxLife) {
        gfx.scene.remove(piece.mesh);
        piece.mesh.material.dispose();
        state.debris.splice(i, 1);
        continue;
      }
      piece.vy -= 24 * dt;
      piece.mesh.position.x += piece.vx * dt;
      piece.mesh.position.y += piece.vy * dt;
      piece.mesh.position.z += piece.vz * dt;
      piece.mesh.rotation.x += piece.rx * dt;
      piece.mesh.rotation.y += piece.ry * dt;
      piece.mesh.rotation.z += piece.rz * dt;
      const fade = clamp(1 - (piece.life / piece.maxLife) * (piece.life / piece.maxLife), 0, 1);
      piece.mesh.scale.setScalar(piece.baseScale * fade);
    }
  }

  function clearDebris() {
    for (const piece of state.debris) {
      gfx.scene.remove(piece.mesh);
      piece.mesh.material.dispose();
    }
    state.debris.length = 0;
  }

  function removeGate(gate) {
    gfx.world.remove(gate.group);
    gate.lampMats.forEach((l) => l.mat.dispose());
    gate.glowMat.dispose();
    gate.lineMat.dispose();
    const i = state.gates.indexOf(gate);
    if (i !== -1) state.gates.splice(i, 1);
  }

  /* ---------------------------------------------------------------------
     Course generation & difficulty ramp
     --------------------------------------------------------------------- */

  function difficultyAt(s) {
    return clamp((s - 80) / 2400, 0, 1);
  }

  function generateGatesAhead() {
    const limit = state.player.s + GATE_LOOKAHEAD;
    while (state.nextGateS < limit) {
      const s = state.nextGateS;
      const gate = createGate(s);
      state.gates.push(gate);
      state.gateCount += 1;
      const t = difficultyAt(s);
      const baseGap = lerp(372, 262, t) * rand(0.92, 1.06);
      state.nextGateS = s + baseGap;
    }
  }

  function generateObstaclesAhead() {
    const limit = state.player.s + VIEW_AHEAD;
    while (state.nextObstacleS < limit) {
      let s = state.nextObstacleS;

      // Keep the area before and after each avalanche gantry clear, and
      // don't let an obstacle row land inside an existing gate.
      let moved = true;
      let guard = 0;
      while (moved && guard < 6) {
        moved = false;
        guard += 1;
        for (const gate of state.gates) {
          if (s > gate.s - GATE_OBSTACLE_BUFFER && s < gate.s + GATE_OBSTACLE_BUFFER) {
            s = gate.s + GATE_OBSTACLE_BUFFER + rand(0, 8);
            moved = true;
          }
        }
      }
      if (s >= limit) {
        state.nextObstacleS = s;
        break;
      }

      const t = difficultyAt(s);
      let count = 1;
      if (Math.random() < clamp(t * 1.25, 0, 0.86)) count += 1;
      if (t > 0.5 && Math.random() < (t - 0.35) * 1.15) count += 1;
      count = clamp(count, 1, 3);

      const lanes = shuffle(Array.from({ length: LANE_COUNT }, (_, i) => i));
      const blocked = lanes.slice(0, count);
      const rockChance = 0.5 + 0.08 * t;

      for (const lane of blocked) {
        const type = Math.random() < rockChance ? 'rock' : 'roadblock';
        createObstacle(type, s, lane);
      }

      state.obstacleRows += 1;
      const baseGap = lerp(132, 56, Math.pow(t, 0.86));
      state.nextObstacleS = s + baseGap * rand(0.86, 1.16);
    }
  }

  function ensureCourse() {
    const minRacerS = Math.min(
      state.player.s,
      ...state.bots.map((bot) => bot.s)
    );

    generateGatesAhead();
    generateObstaclesAhead();

    // Keep recently passed rows alive for a while (matching the cliff/rear
    // scenery range) so a Revive respawn can still see and avoid them. While
    // falling the player keeps sliding forward, so measure retention from
    // the fall start instead: a Revive lands 50 m before it (and may step
    // back further to clear an avalanche gantry), so that stretch must stay.
    let retainRef = minRacerS;
    if (state.mode === 'falling' && state.fall) {
      retainRef = Math.min(retainRef, state.fall.sStart - REVIVE_DISTANCE + 30);
    }
    for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
      if (state.obstacles[i].s < retainRef - 80) removeObstacle(state.obstacles[i]);
    }
    for (let i = state.gates.length - 1; i >= 0; i -= 1) {
      if (state.gates[i].s < retainRef - 75) removeGate(state.gates[i]);
    }

    ensureChunks();
  }

  /* ---------------------------------------------------------------------
     Audio: synthesized sports-car engine and impact sounds
     --------------------------------------------------------------------- */

  const audio = {
    ctx: null,
    master: null,
    engineBus: null,
    engineFilter: null,
    slots: [],
    noiseSource: null,
    noiseFilter: null,
    noiseGain: null,
    noiseBuffer: null,
    carSound: null,
    ready: false,
  };

  function makeNoiseBuffer(ctx, seconds) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  function applyCarAudioConfig() {
    const cfg = audio.carSound;
    if (!audio.ready || !cfg) return;
    const t = audio.ctx.currentTime;
    for (let i = 0; i < audio.slots.length; i += 1) {
      const slot = audio.slots[i];
      const slotCfg = cfg.slots[i] || { type: 'sine', gain: 0, mult: 1, detune: 0 };
      slot.osc.type = slotCfg.type;
      slot.osc.detune.setValueAtTime(slotCfg.detune || 0, t);
      slot.gain.gain.setTargetAtTime(slotCfg.gain || 0, t, 0.02);
    }
    audio.noiseFilter.frequency.setTargetAtTime(cfg.noise.freq, t, 0.02);
    audio.noiseFilter.Q.setValueAtTime(cfg.noise.q, t);
  }

  function configureCarAudio(sound) {
    audio.carSound = sound || CAR_BY_ID.rusty.sound;
    applyCarAudioConfig();
  }

  function initAudio() {
    if (audio.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    try {
      const ctx = new AC();
      audio.ctx = ctx;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 5;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.2;
      compressor.connect(ctx.destination);

      const master = ctx.createGain();
      master.gain.value = state.muted ? 0 : 0.72;
      master.connect(compressor);
      audio.master = master;

      const engineBus = ctx.createGain();
      engineBus.gain.value = 0;
      engineBus.connect(master);
      audio.engineBus = engineBus;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      filter.Q.value = 1.2;
      filter.connect(engineBus);
      audio.engineFilter = filter;

      const shaper = ctx.createWaveShaper();
      const n = 1024;
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i += 1) {
        const x = (i * 2) / (n - 1) - 1;
        curve[i] = Math.tanh(x * 2.4) * 0.85;
      }
      shaper.curve = curve;
      shaper.connect(filter);

      // Four configurable oscillator slots, retuned for whichever car is equipped.
      for (let i = 0; i < 4; i += 1) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = 85;
        const g = ctx.createGain();
        g.gain.value = 0;
        osc.connect(g);
        g.connect(shaper);
        osc.start();
        audio.slots.push({ osc, gain: g });
      }

      // Looping noise bed: exhaust rumble, rattle, intake hiss or turbo whistle.
      audio.noiseBuffer = makeNoiseBuffer(ctx, 2);
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = audio.noiseBuffer;
      noiseSource.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 900;
      noiseFilter.Q.value = 0.7;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0;
      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(shaper);
      noiseSource.start();
      audio.noiseSource = noiseSource;
      audio.noiseFilter = noiseFilter;
      audio.noiseGain = noiseGain;

      audio.ready = true;
      applyCarAudioConfig();
    } catch (error) {
      console.warn('Endless Riding: audio unavailable.', error);
      audio.ready = false;
    }
  }

  function ensureAudio() {
    initAudio();
    if (audio.ctx && audio.ctx.state === 'suspended') {
      audio.ctx.resume().catch(() => {});
    }
  }

  function engineTone(freq, filterFreq, gain, noiseLevel = 0) {
    if (!audio.ready) return;
    const cfg = audio.carSound || CAR_BY_ID.rusty.sound;
    const t = audio.ctx.currentTime;
    for (let i = 0; i < audio.slots.length; i += 1) {
      const slot = audio.slots[i];
      const mult = (cfg.slots[i] && cfg.slots[i].mult) || 1;
      slot.osc.frequency.setTargetAtTime(freq * mult, t, 0.035);
    }
    audio.engineFilter.frequency.setTargetAtTime(filterFreq, t, 0.05);
    audio.engineBus.gain.setTargetAtTime(gain, t, 0.06);
    audio.noiseGain.gain.setTargetAtTime(Math.max(0, noiseLevel), t, 0.08);
  }

  function silenceEngine() {
    if (!audio.ready) return;
    const t = audio.ctx.currentTime;
    audio.engineBus.gain.setTargetAtTime(0, t, 0.08);
    audio.noiseGain.gain.setTargetAtTime(0, t, 0.08);
  }

  function setAudioMuted(muted) {
    if (!audio.ready) return;
    audio.master.gain.setTargetAtTime(muted ? 0 : 0.72, audio.ctx.currentTime, 0.03);
  }

  function beep(freq, duration, gain = 0.26, type = 'triangle', when = 0) {
    if (!audio.ready) return;
    const ctx = audio.ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g);
    g.connect(audio.master);
    osc.start(t);
    osc.stop(t + duration + 0.04);
  }

  function playCountdownTone(number) {
    if (number === 3) beep(523.25, 0.16, 0.24);
    else if (number === 2) beep(523.25, 0.16, 0.24);
    else if (number === 1) beep(523.25, 0.16, 0.24);
  }

  function playGoTone() {
    if (!audio.ready) return;
    beep(880, 0.42, 0.28);
    beep(1318.5, 0.36, 0.14, 'triangle', 0.03);
  }

  function noiseSweep({ type, from, to, q, gain, duration, delay = 0 }) {
    if (!audio.ready) return;
    const ctx = audio.ctx;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = audio.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(audio.master);
    src.start(t, Math.random() * 0.8);
    src.stop(t + duration + 0.05);
  }

  function toneSweep({ type, from, to, gain, duration, delay = 0 }) {
    if (!audio.ready) return;
    const ctx = audio.ctx;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g);
    g.connect(audio.master);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  function playCrashSound(kind) {
    if (!audio.ready) return;
    silenceEngine();
    if (kind === 'cliff') {
      noiseSweep({ type: 'bandpass', from: 520, to: 90, q: 0.7, gain: 0.45, duration: 1.1 });
      toneSweep({ type: 'sine', from: 420, to: 64, gain: 0.2, duration: 1.0 });
      return;
    }
    if (kind === 'avalanche' || kind === 'landslide' || kind === 'flood') {
      if (kind === 'flood') {
        // Rushing wall of water.
        noiseSweep({ type: 'lowpass', from: 1700, to: 170, q: 0.6, gain: 0.84, duration: 1.12 });
        noiseSweep({ type: 'bandpass', from: 900, to: 240, q: 0.85, gain: 0.42, duration: 0.9, delay: 0.05 });
        toneSweep({ type: 'sine', from: 108, to: 36, gain: 0.58, duration: 0.56 });
        return;
      }
      if (kind === 'landslide') {
        // Heavy cascade of rock and rubble.
        noiseSweep({ type: 'lowpass', from: 1250, to: 110, q: 0.8, gain: 0.82, duration: 1.0 });
        noiseSweep({ type: 'bandpass', from: 760, to: 170, q: 0.7, gain: 0.34, duration: 0.62, delay: 0.07 });
        toneSweep({ type: 'sine', from: 82, to: 29, gain: 0.64, duration: 0.54 });
        return;
      }
      noiseSweep({ type: 'lowpass', from: 1800, to: 150, q: 0.8, gain: 0.8, duration: 0.95 });
      toneSweep({ type: 'sine', from: 95, to: 32, gain: 0.65, duration: 0.5 });
      return;
    }
    // Rock or roadblock: tyre thud, crunch and a short metallic clang.
    noiseSweep({ type: 'bandpass', from: 1400, to: 180, q: 0.8, gain: 0.74, duration: 0.55 });
    toneSweep({ type: 'sine', from: 128, to: 38, gain: 0.68, duration: 0.36 });
    toneSweep({ type: 'sawtooth', from: kind === 'rock' ? 430 : 610, to: 140, gain: 0.11, duration: 0.22 });
  }

  function playReviveSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'sine', from: 220, to: 660, gain: 0.11, duration: 0.32 });
    beep(659.25, 0.2, 0.16, 'sine');
    beep(880, 0.24, 0.15, 'sine', 0.08);
    beep(1174.66, 0.3, 0.13, 'triangle', 0.17);
  }

  function playBumpSound() {
    if (!audio.ready) return;
    // Lower, softer version of the crash crunch: metal-to-metal scuff.
    noiseSweep({ type: 'bandpass', from: 950, to: 240, q: 0.9, gain: 0.34, duration: 0.24 });
    toneSweep({ type: 'sine', from: 118, to: 58, gain: 0.32, duration: 0.2 });
    toneSweep({ type: 'square', from: 260, to: 150, gain: 0.05, duration: 0.14 });
  }

  function playObstacleBreakSound(type) {
    if (!audio.ready) return;
    noiseSweep({
      type: 'bandpass',
      from: type === 'rock' ? 1400 : 1800,
      to: 190,
      q: 0.8,
      gain: 0.26,
      duration: 0.36,
    });
    toneSweep({ type: 'sine', from: type === 'rock' ? 110 : 150, to: 46, gain: 0.22, duration: 0.24 });
  }

  function playStageSound() {
    if (!audio.ready) return;
    beep(523.25, 0.16, 0.13, 'triangle');
    beep(783.99, 0.2, 0.12, 'triangle', 0.09);
    toneSweep({ type: 'sine', from: 220, to: 660, gain: 0.08, duration: 0.32 });
  }

  function playTimeSlowSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'sawtooth', from: 620, to: 130, gain: 0.12, duration: 0.65 });
    noiseSweep({ type: 'bandpass', from: 1800, to: 280, q: 1.1, gain: 0.2, duration: 0.7 });
    beep(392, 0.22, 0.09, 'sine', 0.05);
  }

  function playWarpSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'triangle', from: 240, to: 1500, gain: 0.16, duration: 0.24 });
    noiseSweep({ type: 'bandpass', from: 700, to: 3600, q: 1.6, gain: 0.26, duration: 0.28 });
    beep(1318.5, 0.18, 0.1, 'sine', 0.16);
  }

  function playSaveBubbleSound(recall = false) {
    if (!audio.ready) return;
    if (recall) {
      toneSweep({ type: 'triangle', from: 880, to: 1320, gain: 0.14, duration: 0.26 });
      beep(880, 0.18, 0.11, 'sine');
      beep(1174.66, 0.22, 0.1, 'sine', 0.08);
      beep(1760, 0.26, 0.08, 'sine', 0.16);
    } else {
      beep(659.25, 0.2, 0.1, 'sine');
      beep(987.77, 0.24, 0.09, 'triangle', 0.09);
    }
  }

  function playBlackHoleSound() {
    if (!audio.ready) return;
    noiseSweep({ type: 'lowpass', from: 1600, to: 70, q: 0.9, gain: 0.62, duration: 1.15 });
    toneSweep({ type: 'sawtooth', from: 160, to: 28, gain: 0.3, duration: 0.95 });
    toneSweep({ type: 'sine', from: 70, to: 26, gain: 0.55, duration: 0.7 });
  }

  function playTrollSwapSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'square', from: 520, to: 130, gain: 0.1, duration: 0.3 });
    noiseSweep({ type: 'bandpass', from: 800, to: 3200, q: 1.4, gain: 0.22, duration: 0.28 });
    beep(987.77, 0.16, 0.08, 'triangle', 0.2);
  }

  function playTrollPortalSound(trigger = false) {
    if (!audio.ready) return;
    if (trigger) {
      toneSweep({ type: 'sawtooth', from: 920, to: 160, gain: 0.14, duration: 0.42 });
      toneSweep({ type: 'triangle', from: 180, to: 760, gain: 0.1, duration: 0.36, delay: 0.08 });
      beep(246.94, 0.24, 0.12, 'square', 0.2);
    } else {
      toneSweep({ type: 'sine', from: 240, to: 880, gain: 0.1, duration: 0.3 });
      beep(659.25, 0.18, 0.08, 'triangle', 0.12);
    }
  }

  function playTrollChargeSound(level) {
    if (!audio.ready) return;
    const notes = level === 1 ? [329.63, 440] : level === 2 ? [392, 523.25, 659.25] : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => beep(freq, 0.16 + i * 0.02, 0.12, 'triangle', i * 0.07));
    if (level >= 2) noiseSweep({ type: 'bandpass', from: 500, to: 2400 + level * 500, q: 1.2, gain: 0.14, duration: 0.4 });
  }

  function playVoidBridgeSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'sine', from: 170, to: 640, gain: 0.12, duration: 0.4 });
    noiseSweep({ type: 'bandpass', from: 420, to: 1900, q: 1.1, gain: 0.2, duration: 0.45 });
    beep(392, 0.2, 0.08, 'triangle', 0.16);
  }

  function playGravityWhipSound(any) {
    if (!audio.ready) return;
    if (!any) {
      beep(220, 0.18, 0.08, 'sine');
      return;
    }
    toneSweep({ type: 'sawtooth', from: 760, to: 85, gain: 0.16, duration: 0.62 });
    noiseSweep({ type: 'bandpass', from: 2500, to: 240, q: 1.3, gain: 0.32, duration: 0.6 });
    toneSweep({ type: 'sine', from: 62, to: 28, gain: 0.5, duration: 0.5 });
  }

  function playApocalypseSound() {
    if (!audio.ready) return;
    noiseSweep({ type: 'lowpass', from: 1900, to: 55, q: 0.9, gain: 0.72, duration: 1.3 });
    toneSweep({ type: 'sawtooth', from: 155, to: 24, gain: 0.32, duration: 1.1 });
    toneSweep({ type: 'sine', from: 64, to: 22, gain: 0.58, duration: 0.85 });
    beep(1318.5, 0.2, 0.08, 'sine', 0.1);
  }

  function playSingularitySurgeSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'triangle', from: 300, to: 920, gain: 0.14, duration: 0.36 });
    noiseSweep({ type: 'bandpass', from: 500, to: 2600, q: 1.2, gain: 0.2, duration: 0.42 });
    beep(659.25, 0.18, 0.1, 'triangle', 0.12);
    beep(987.77, 0.22, 0.09, 'triangle', 0.2);
  }

  function playSidTauntSound(locked) {
    if (!audio.ready) return;
    beep(locked ? 1046.5 : 880, 0.16, 0.12, 'square');
    beep(locked ? 1318.5 : 698.46, 0.2, 0.11, 'square', 0.09);
    if (locked) beep(1568, 0.24, 0.1, 'triangle', 0.18);
    noiseSweep({ type: 'bandpass', from: 1400, to: 500, q: 1.2, gain: 0.12, duration: 0.22 });
  }

  function playSidLockFail() {
    if (!audio.ready) return;
    beep(196, 0.12, 0.06, 'square');
    beep(164, 0.15, 0.05, 'square', 0.09);
  }

  function playSidLockedJingle() {
    if (!audio.ready) return;
    toneSweep({ type: 'sawtooth', from: 180, to: 900, gain: 0.12, duration: 0.42 });
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => beep(freq, 0.18, 0.1, 'triangle', 0.12 + i * 0.08));
    noiseSweep({ type: 'bandpass', from: 600, to: 3200, q: 1.4, gain: 0.16, duration: 0.5 });
  }

  function playSidTeleportSound(out) {
    if (!audio.ready) return;
    toneSweep({ type: 'triangle', from: out ? 320 : 900, to: out ? 1200 : 260, gain: 0.12, duration: 0.28 });
    toneSweep({ type: 'sine', from: out ? 180 : 620, to: out ? 640 : 160, gain: 0.08, duration: 0.26, delay: 0.04 });
    beep(out ? 987.77 : 392, 0.16, 0.07, 'square', 0.16);
  }

  function playSidRamSound() {
    if (!audio.ready) return;
    noiseSweep({ type: 'lowpass', from: 1800, to: 120, q: 0.8, gain: 0.5, duration: 0.7 });
    toneSweep({ type: 'sawtooth', from: 320, to: 48, gain: 0.24, duration: 0.6 });
    toneSweep({ type: 'sine', from: 90, to: 30, gain: 0.45, duration: 0.45 });
    beep(1568, 0.16, 0.08, 'square', 0.05);
  }

  function playAhmetCurseSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'sawtooth', from: 110, to: 520, gain: 0.16, duration: 0.55 });
    toneSweep({ type: 'square', from: 220, to: 1040, gain: 0.07, duration: 0.5, delay: 0.05 });
    noiseSweep({ type: 'bandpass', from: 300, to: 2400, q: 1.1, gain: 0.16, duration: 0.6 });
    [392, 523.25, 659.25, 783.99].forEach((freq, i) => beep(freq, 0.16, 0.085, 'triangle', 0.16 + i * 0.07));
  }

  function playAhmetNerdSound() {
    if (!audio.ready) return;
    [659.25, 783.99, 987.77, 1318.5].forEach((freq, i) => beep(freq, 0.14, 0.075, 'sine', i * 0.075));
    toneSweep({ type: 'triangle', from: 420, to: 1680, gain: 0.06, duration: 0.34, delay: 0.1 });
    noiseSweep({ type: 'highpass', from: 1800, to: 4200, q: 0.7, gain: 0.05, duration: 0.32 });
  }

  function playBillyDeepseekSound() {
    if (!audio.ready) return;
    beep(659.25, 0.09, 0.07, 'sine');
    beep(880, 0.1, 0.07, 'sine', 0.07);
    beep(1318.5, 0.16, 0.075, 'triangle', 0.14);
    toneSweep({ type: 'sine', from: 520, to: 1760, gain: 0.045, duration: 0.22 });
  }

  function playBillyGodSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'triangle', from: 330, to: 1320, gain: 0.07, duration: 0.45 });
    toneSweep({ type: 'sine', from: 660, to: 2640, gain: 0.04, duration: 0.45, delay: 0.05 });
    noiseSweep({ type: 'highpass', from: 2200, to: 5200, q: 0.6, gain: 0.045, duration: 0.4 });
  }

  function playBillyAdminSound() {
    if (!audio.ready) return;
    toneSweep({ type: 'sawtooth', from: 140, to: 560, gain: 0.12, duration: 0.42 });
    [261.63, 392, 523.25, 783.99].forEach((freq, i) => beep(freq, 0.18, 0.08, 'square', 0.1 + i * 0.055));
    noiseSweep({ type: 'bandpass', from: 500, to: 2600, q: 1.0, gain: 0.1, duration: 0.45 });
  }

  function playSuperHaltSound() {
    if (!audio.ready) return;
    // Tyre chirp and a low, heavy thump as the super halt bites.
    noiseSweep({ type: 'bandpass', from: 2600, to: 620, q: 1.8, gain: 0.34, duration: 0.55 });
    noiseSweep({ type: 'lowpass', from: 280, to: 70, q: 0.7, gain: 0.3, duration: 0.34 });
    toneSweep({ type: 'triangle', from: 180, to: 82, gain: 0.1, duration: 0.3 });
  }

  function playBoostSound(isLimitBreaker) {
    if (!audio.ready) return;
    noiseSweep({
      type: 'bandpass',
      from: 650,
      to: isLimitBreaker ? 3300 : 2500,
      q: 0.9,
      gain: 0.3,
      duration: 0.42,
    });
    toneSweep({
      type: isLimitBreaker ? 'sawtooth' : 'triangle',
      from: 170,
      to: isLimitBreaker ? 820 : 640,
      gain: 0.13,
      duration: 0.38,
    });
  }

  /* ---------------------------------------------------------------------
     UI helpers
     --------------------------------------------------------------------- */

  function refreshDpadVisual(action) {
    const btn = dpadMap[action];
    if (!btn) return;
    if (action === 'up' || action === 'down' || action === 'stop') {
      const held = Boolean(keys[action] || touchHold[action]);
      btn.classList.toggle('is-pressed', held);
      if (action === 'stop') btn.setAttribute('aria-pressed', String(held));
    } else {
      btn.classList.toggle('is-pressed', Boolean(keys[action]));
    }
  }

  function clearInputs() {
    for (const action of ['up', 'down', 'left', 'right', 'stop']) {
      keys[action] = false;
      touchHold[action] = false;
      refreshDpadVisual(action);
      const btn = dpadMap[action];
      if (btn) btn.classList.remove('is-pressed', 'is-halting');
    }
    state.superHalt = false;
  }

  function setCountdownNumber(text, isGo = false, animate = true) {
    dom.countdownNumber.textContent = text;
    dom.countdownNumber.classList.toggle('is-go', isGo);
    if (animate && !reducedMotion.matches && typeof dom.countdownNumber.animate === 'function') {
      dom.countdownNumber.animate(
        [
          { transform: 'scale(1.3)', opacity: 0 },
          { transform: 'scale(0.97)', opacity: 1, offset: 0.62 },
          { transform: 'scale(1)', opacity: 1 },
        ],
        { duration: 460, easing: 'cubic-bezier(0.2, 0.82, 0.25, 1)' }
      );
    }
  }

  function setSignalChip(kind, label, aria) {
    const key = `${kind}|${label}`;
    if (state.hud.signalKey === key) return;
    state.hud.signalKey = key;
    dom.signalChip.dataset.state = kind;
    dom.signalStatus.textContent = label;
    dom.signalChip.setAttribute('aria-label', aria || `${currentHazard().title} signal: ${label}`);
  }

  function setOverlayContent(result) {
    const hazardCopy = {};
    for (const hazard of Object.values(HAZARD_BY_MAP)) hazardCopy[hazard.id] = hazard.result;
    const copy = {
      rock: {
        badge: 'Hit a rock',
        title: 'Wiped out.',
        desc: 'A boulder sitting in your lane ended the climb.',
      },
      roadblock: {
        badge: 'Hit a roadblock',
        title: 'Wiped out.',
        desc: 'A barricade stopped you in your tracks.',
      },
      cliff: {
        badge: 'Off the cliff',
        title: 'Over the edge.',
        desc: 'You steered one lane too far and dropped off the cliffside.',
      },
      ...hazardCopy,
    }[result.reason] || {
      badge: 'Ride over',
      title: 'Wiped out.',
      desc: 'Your ride up the mountain came to an abrupt end.',
    };

    dom.overReason.textContent = copy.badge;
    dom.overTitle.textContent = copy.title;
    dom.overDesc.textContent = copy.desc;
    dom.finalDistance.textContent = formatMeters(result.distance);
    dom.finalPlace.innerHTML = `${ordinal(result.place)} <small>/ 6</small>`;
    dom.best.textContent = result.newBest
      ? 'New personal best!'
      : `Personal best: ${formatMeters(result.best)}`;
    dom.best.classList.toggle('is-new', result.newBest);
    dom.earning.innerHTML = `Earned <strong>+${formatCash(result.earned || 0)}</strong> this ride`;
  }

  /* ---------- Class shop (shown on the retry screen) ---------- */

  function renderClassUI() {
    updateBankDisplays();

    dom.classGrid.innerHTML = CLASS_DEFS.map((def) => {
      const owned = state.owned.includes(def.id);
      const equipped = state.equipped === def.id;
      const affordable = canAfford(def.price);
      const priceLabel = equipped ? 'Equipped' : owned ? 'Equip' : formatCash(def.price);
      const classes = [
        'class-card',
        owned ? 'is-owned' : '',
        equipped ? 'is-equipped' : '',
        !owned && !affordable ? 'is-unaffordable' : '',
      ].filter(Boolean).join(' ');

      let ariaLabel;
      if (equipped) ariaLabel = `${def.name} class, equipped.`;
      else if (owned) ariaLabel = `${def.name} class, owned. Activate to equip it.`;
      else if (affordable) ariaLabel = `${def.name} class, ${formatCash(def.price)}. Activate to buy and equip it.`;
      else ariaLabel = `${def.name} class, ${formatCash(def.price)}. You need ${formatCash(def.price - state.cash)} more cash.`;

      return `
        <button class="${classes}" type="button" data-class="${def.id}" aria-pressed="${equipped}" aria-label="${ariaLabel}">
          <span class="class-card-top">
            <span class="class-art class-art--${def.art}">${def.icon}</span>
            <span class="class-info">
              <span class="class-name">${def.name}</span>
              <span class="class-tag">${def.tag}</span>
            </span>
          </span>
          <span class="class-desc">${def.desc}</span>
          <span class="class-price">${priceLabel}</span>
        </button>
      `;
    }).join('');
  }

  function setClassHint(text, tone) {
    dom.classHint.textContent = text;
    dom.classHint.classList.toggle('is-warn', tone === 'warn');
    dom.classHint.classList.toggle('is-good', tone === 'good');
  }

  function shakeClassCard(el) {
    if (!el || reducedMotion.matches || typeof el.animate !== 'function') return;
    el.animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-4px)' },
        { transform: 'translateX(4px)' },
        { transform: 'translateX(-2px)' },
        { transform: 'translateX(0)' },
      ],
      { duration: 280, easing: 'ease' }
    );
  }

  function selectClass(id, sourceEl) {
    const def = CLASS_BY_ID[id];
    if (!def) return;

    if (!state.owned.includes(id)) {
      if (!canAfford(def.price)) {
        setClassHint(`You need ${formatCash(def.price - state.cash)} more for ${def.name}.`, 'warn');
        shakeClassCard(sourceEl);
        return;
      }
      spendCash(def.price);
      state.owned.push(id);
      state.equipped = id;
      persistProfile();
      renderClassUI();
      setClassHint(`${def.name} unlocked and equipped for your next ride.`, 'good');
      return;
    }

    if (state.equipped !== id) {
      state.equipped = id;
      persistProfile();
      renderClassUI();
    }
    setClassHint(
      id === 'rookie'
        ? 'Rookie equipped for your next ride. No special abilities.'
        : `${def.name} equipped for your next ride.`,
      'good'
    );
  }

  /* ---------- Car garage: thumbnails, picker, 360° viewer ---------- */

  const CAR_SHORT_NAMES = {
    rusty: 'Rusty',
    spark: 'Spark',
    neon: 'Neon',
    apex: 'Apex',
    vortex: 'Vortex',
    phantom: 'Phantom',
    hyper: 'Hyper',
  };

  const CAR_BACKDROPS = {
    rusty: ['#f7ecdf', '#d6b99d'],
    spark: ['#fff6cb', '#ffd45e'],
    neon: ['#d8fbf5', '#7ce1f0'],
    apex: ['#dce8ff', '#8fb1ff'],
    vortex: ['#ffe3dd', '#ffad99'],
    phantom: ['#efe6ff', '#c5a6ff'],
    hyper: ['#e4f8ff', '#ffe3a1'],
  };

  function carGradient(def) {
    const colors = CAR_BACKDROPS[def.id] || ['#eef1f5', '#d7dde7'];
    return `linear-gradient(145deg, ${colors[0]} 0%, ${colors[1]} 100%)`;
  }

  function carOwnership(def) {
    const owned = state.carsOwned.includes(def.id);
    const equipped = state.equippedCar === def.id;
    const affordable = canAfford(def.price);
    const info = { owned, equipped, affordable, stateText: '', stateCls: '', buttonText: '', buttonCls: '', aria: '' };

    if (equipped) {
      info.stateText = 'Equipped';
      info.stateCls = 'is-equipped';
      info.buttonText = 'Equipped';
      info.buttonCls = 'is-equipped';
      info.aria = `${def.name} is equipped for your next ride.`;
    } else if (owned) {
      info.stateText = 'Owned';
      info.stateCls = 'is-owned';
      info.buttonText = 'Equip';
      info.buttonCls = 'is-owned';
      info.aria = `Equip ${def.name} for your next ride.`;
    } else {
      info.stateText = formatCash(def.price);
      info.stateCls = affordable ? '' : 'is-unaffordable';
      info.buttonText = `Buy · ${formatCash(def.price)}`;
      info.buttonCls = affordable ? '' : 'is-unaffordable';
      info.aria = affordable
        ? `Buy ${def.name} for ${formatCash(def.price)}.`
        : `${def.name} costs ${formatCash(def.price)}. You need ${formatCash(def.price - state.cash)} more cash.`;
    }
    return info;
  }

  function defaultGarageHint() {
    const def = CAR_BY_ID[state.equippedCar] || CAR_BY_ID.rusty;
    return `${def.name} is equipped. Pick another, buy it, or tap View 360°.`;
  }

  function setGarageHint(text, tone) {
    dom.garageHint.textContent = text;
    dom.garageHint.classList.toggle('is-warn', tone === 'warn');
    dom.garageHint.classList.toggle('is-good', tone === 'good');
  }

  const SHOP_TAB_IDS = ['classes', 'cars', 'maps'];

  function setShopTab(tab, focusTab = false) {
    state.shopTab = SHOP_TAB_IDS.includes(tab) ? tab : 'cars';
    const tabs = { classes: dom.shopTabClasses, cars: dom.shopTabCars, maps: dom.shopTabMaps };
    const panels = { classes: dom.shopPanelClasses, cars: dom.shopPanelCars, maps: dom.shopPanelMaps };

    for (const id of SHOP_TAB_IDS) {
      const active = state.shopTab === id;
      tabs[id].classList.toggle('is-active', active);
      tabs[id].setAttribute('aria-selected', String(active));
      tabs[id].tabIndex = active ? 0 : -1;
      panels[id].hidden = !active;
    }

    // All tabs share the same bank, so refresh the visible one's prices and states.
    if (state.shopTab === 'classes') renderClassUI();
    else if (state.shopTab === 'maps') renderMapUI();
    else renderCarUI();

    if (focusTab) tabs[state.shopTab].focus({ preventScroll: true });
  }

  function generateCarThumbnails() {
    let renderer = null;
    try {
      const width = 480;
      const height = 270;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(1);
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = false;

      const scene = new THREE.Scene();
      scene.environment = gfx.scene.environment;
      scene.environmentIntensity = 0.95;

      const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 80);
      camera.position.set(4.35, 2.2, 5.75);
      camera.lookAt(0, 0.58, 0.06);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x7e8798, 1.1));
      const key = new THREE.DirectionalLight(0xfff3df, 2.35);
      key.position.set(-4, 6, 5);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xbfddff, 1.15);
      fill.position.set(5, 2, -4);
      scene.add(fill);

      const shadowMat = new THREE.MeshBasicMaterial({
        map: gfx.glowTexture,
        color: 0x0b1220,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        toneMapped: false,
      });
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 5.8), shadowMat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(0, 0.015, 0.08);
      scene.add(shadow);

      const pivot = new THREE.Group();
      scene.add(pivot);

      for (const def of CAR_DEFS) {
        const car = createCar(playerCarDef(def));
        car.root.visible = true;
        if (car.flames) car.flames.visible = false;
        if (car.tailMat) car.tailMat.color.setHex(0xff3a2c);
        pivot.add(car.root);
        pivot.rotation.y = -0.2;
        renderer.render(scene, camera);
        state.carThumbs[def.id] = canvas.toDataURL('image/png');
        pivot.remove(car.root);
      }
    } catch (error) {
      console.warn('Endless Riding: car thumbnails unavailable.', error);
    } finally {
      if (renderer) {
        renderer.dispose();
        if (typeof renderer.forceContextLoss === 'function') renderer.forceContextLoss();
      }
    }
  }

  function renderCarUI() {
    if (!CAR_BY_ID[state.selectedCarId]) {
      state.selectedCarId = CAR_BY_ID[state.equippedCar] ? state.equippedCar : 'rusty';
    }
    const def = CAR_BY_ID[state.selectedCarId];
    const info = carOwnership(def);
    const thumb = state.carThumbs[def.id] || '';

    dom.carFeatureMedia.style.background = carGradient(def);
    if (thumb) {
      dom.carFeatureImg.src = thumb;
      dom.carFeatureImg.hidden = false;
    } else {
      dom.carFeatureImg.hidden = true;
    }
    dom.carFeatureTier.textContent = def.tier;
    dom.carFeatureName.textContent = def.name;
    dom.carFeatureState.textContent = info.stateText;
    dom.carFeatureState.className = `car-state ${info.stateCls}`;
    dom.carFeatureDesc.textContent = def.desc;
    dom.carFeatureSpeed.textContent = `${def.topSpeedKmh} km/h`;
    dom.carFeatureSound.textContent = def.soundName;

    dom.carFeatureBuy.textContent = info.buttonText;
    dom.carFeatureBuy.disabled = info.equipped;
    dom.carFeatureBuy.className = `car-buy-btn ${info.buttonCls}`;
    dom.carFeatureBuy.setAttribute('aria-label', info.aria);
    dom.carViewBtn.setAttribute('aria-label', `View ${def.name} in 360 degrees`);

    dom.carStrip.innerHTML = CAR_DEFS.map((car) => {
      const carInfo = carOwnership(car);
      const selected = car.id === state.selectedCarId;
      const carThumb = state.carThumbs[car.id] || '';
      const metaCls = carInfo.equipped ? 'is-equipped' : carInfo.owned ? 'is-owned' : carInfo.affordable ? '' : 'is-unaffordable';
      const tileMeta = carInfo.equipped ? 'In use' : carInfo.owned ? 'Owned' : formatCash(car.price);
      return `
        <button class="car-tile ${selected ? 'is-selected' : ''} ${carInfo.equipped ? 'is-equipped' : ''} ${carInfo.owned ? 'is-owned' : ''}"
          type="button" role="option" aria-selected="${selected}" data-car="${car.id}"
          aria-label="${car.name}, ${car.topSpeedKmh} km/h, ${carInfo.owned ? carInfo.stateText.toLowerCase() : formatCash(car.price)}">
          <span class="car-tile-thumb" style="background:${carGradient(car)}">
            ${carThumb ? `<img src="${carThumb}" alt="" draggable="false">` : ''}
            ${carInfo.equipped ? '<i class="car-tile-check" aria-hidden="true">✓</i>' : ''}
          </span>
          <span class="car-tile-name">${CAR_SHORT_NAMES[car.id] || car.name}</span>
          <span class="car-tile-meta ${metaCls}">${tileMeta}</span>
        </button>
      `;
    }).join('');
  }

  function selectCar(id) {
    if (!CAR_BY_ID[id] || state.selectedCarId === id) return;
    const def = CAR_BY_ID[id];
    state.selectedCarId = id;
    setGarageHint(`Previewing ${def.name}. ${def.topSpeedKmh} km/h · ${def.soundName}.`, '');
    renderCarUI();
    const tile = dom.carStrip.querySelector(`.car-tile[data-car="${id}"]`);
    if (tile) tile.focus({ preventScroll: true });
  }

  function setViewerTip(text, tone) {
    dom.carViewerTip.textContent = text;
    dom.carViewerTip.classList.toggle('is-warn', tone === 'warn');
    dom.carViewerTip.classList.toggle('is-good', tone === 'good');
  }

  function updateViewerSpinButton() {
    const on = Boolean(state.viewerAutoSpin);
    dom.carViewerSpin.textContent = `Auto-spin: ${on ? 'on' : 'off'}`;
    dom.carViewerSpin.setAttribute('aria-pressed', String(on));
    dom.carViewerSpin.classList.toggle('is-on', on);
  }

  function updateCarViewerInfo(tipText = null, tipTone = '') {
    const def = CAR_BY_ID[state.viewerCarId];
    if (!def) return;
    const info = carOwnership(def);

    dom.carViewerStage.style.background = carGradient(def);
    dom.carViewerTier.textContent = def.tier;
    dom.carViewerName.textContent = def.name;
    dom.carViewerState.textContent = info.stateText;
    dom.carViewerState.className = `car-state ${info.stateCls}`;
    dom.carViewerDesc.textContent = def.desc;
    dom.carViewerSpeed.textContent = `${def.topSpeedKmh} km/h`;
    dom.carViewerSound.textContent = def.soundName;

    dom.carViewerBuy.textContent = info.buttonText;
    dom.carViewerBuy.disabled = info.equipped;
    dom.carViewerBuy.className = `car-buy-btn car-viewer-buy ${info.buttonCls}`;
    dom.carViewerBuy.setAttribute('aria-label', info.aria);

    if (tipText !== null) {
      setViewerTip(tipText, tipTone);
    } else {
      setViewerTip('Drag left or right for a full 360° look. Tap Auto-spin to stop or start the turn.', '');
    }
  }

  function handleCarAction(id, sourceEl, fromViewer = false) {
    const def = CAR_BY_ID[id];
    if (!def) return;

    const owned = state.carsOwned.includes(id);
    if (!owned) {
      if (!canAfford(def.price)) {
        const message = `You need ${formatCash(def.price - state.cash)} more for ${def.name}.`;
        if (fromViewer) setViewerTip(message, 'warn');
        else setGarageHint(message, 'warn');
        shakeClassCard(sourceEl);
        return;
      }
      spendCash(def.price);
      state.carsOwned.push(id);
      state.equippedCar = id;
      state.selectedCarId = id;
      persistProfile();
      updateBankDisplays();
      renderCarUI();
      const message = `${def.name} is yours and equipped for your next ride.`;
      if (fromViewer) updateCarViewerInfo(message, 'good');
      else setGarageHint(message, 'good');
      return;
    }

    if (state.equippedCar !== id) {
      state.equippedCar = id;
      state.selectedCarId = id;
      persistProfile();
      renderCarUI();
      const message = `${def.name} equipped for your next ride.`;
      if (fromViewer) updateCarViewerInfo(message, 'good');
      else setGarageHint(message, 'good');
      return;
    }

    const message = `${def.name} is already equipped.`;
    if (fromViewer) setViewerTip(message, '');
    else setGarageHint(message, '');
  }

  /* ---------- 360° car viewer ---------- */

  function initCarViewer() {
    if (gfx.viewer) return gfx.viewer;
    try {
      const renderer = new THREE.WebGLRenderer({
        canvas: dom.carViewerCanvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;

      const scene = new THREE.Scene();
      scene.environment = gfx.scene.environment;
      scene.environmentIntensity = 1.0;

      const camera = new THREE.PerspectiveCamera(30, 1.2, 0.1, 100);
      camera.position.set(0, 2.95, 9.6);
      camera.lookAt(0, 0.45, 0);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x7d8798, 1.05));
      const key = new THREE.DirectionalLight(0xfff3e0, 2.5);
      key.position.set(4.5, 7.5, 5.5);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -4.3;
      key.shadow.camera.right = 4.3;
      key.shadow.camera.top = 4.3;
      key.shadow.camera.bottom = -4.3;
      key.shadow.camera.near = 0.5;
      key.shadow.camera.far = 26;
      key.shadow.bias = -0.0005;
      key.shadow.normalBias = 0.03;
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xb9dcff, 1.35);
      rim.position.set(-5, 3.5, -5);
      scene.add(rim);

      const podiumMat = new THREE.MeshPhysicalMaterial({
        color: 0x162132,
        metalness: 0.45,
        roughness: 0.3,
        clearcoat: 0.8,
        clearcoatRoughness: 0.18,
        envMapIntensity: 0.9,
      });
      const podium = new THREE.Mesh(new THREE.CylinderGeometry(2.62, 2.82, 0.14, 72), podiumMat);
      podium.position.y = -0.01;
      podium.receiveShadow = true;
      scene.add(podium);

      const ringMat = new THREE.MeshBasicMaterial({ color: 0xff5a36, transparent: true, opacity: 0.9, toneMapped: false });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.026, 10, 96), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.064;
      scene.add(ring);

      const pivot = new THREE.Group();
      pivot.position.y = 0.06;
      scene.add(pivot);

      gfx.viewer = {
        renderer,
        scene,
        camera,
        pivot,
        ring,
        ringMat,
        podium,
        podiumMat,
        car: null,
        carId: null,
        angle: -0.55,
        autoSpin: true,
        dragging: false,
        lastX: 0,
        rafId: 0,
        lastTime: 0,
      };
      return gfx.viewer;
    } catch (error) {
      console.warn('Endless Riding: 360 viewer unavailable.', error);
      return null;
    }
  }

  function resizeCarViewer() {
    const v = gfx.viewer;
    if (!v) return;
    const width = dom.carViewerStage.clientWidth;
    const height = dom.carViewerStage.clientHeight;
    if (!width || !height) return;
    v.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    v.renderer.setSize(width, height, false);
    const aspect = width / height;
    v.camera.aspect = aspect;
    v.camera.position.set(0, 2.95, aspect < 1.08 ? 9.6 * (1.08 / aspect) : 9.6);
    v.camera.lookAt(0, 0.45, 0);
    v.camera.updateProjectionMatrix();
  }

  function loadCarIntoViewer(id) {
    const v = gfx.viewer;
    const def = CAR_BY_ID[id];
    if (!v || !def || v.carId === id) return;
    if (v.car) v.pivot.remove(v.car.root);
    const car = createCar(playerCarDef(def));
    car.root.visible = true;
    if (car.flames) car.flames.visible = false;
    if (car.tailMat) car.tailMat.color.setHex(0xff3a2c);
    v.pivot.add(car.root);
    v.car = car;
    v.carId = id;
    v.angle = -0.55;
    v.pivot.rotation.y = v.angle;
    v.ringMat.color.set(def.accent || '#ff5a36');
  }

  function carViewerFrame(now) {
    const v = gfx.viewer;
    if (!state.viewerOpen || !v) return;
    v.rafId = window.requestAnimationFrame(carViewerFrame);
    if (!v.lastTime) v.lastTime = now;
    let dt = (now - v.lastTime) / 1000;
    v.lastTime = now;
    if (!Number.isFinite(dt) || dt < 0) dt = 0;
    dt = Math.min(dt, 0.05);
    if (v.autoSpin && !v.dragging) v.angle += dt * 0.52;
    v.pivot.rotation.y = v.angle;
    v.renderer.render(v.scene, v.camera);
  }

  function openCarViewer(carId, opener) {
    if (state.mode !== 'gameover' || !CAR_BY_ID[carId]) return;
    state.viewerOpen = true;
    state.viewerCarId = carId;
    state.viewerAutoSpin = !reducedMotion.matches;
    state.viewerOpener = opener || document.activeElement;

    dom.carViewer.hidden = false;
    dom.gameover.inert = true;
    updateCarViewerInfo();
    updateViewerSpinButton();

    // Force a reflow so the fade/scale-in transition runs even if rAF is throttled.
    void dom.carViewer.offsetWidth;
    dom.carViewer.classList.add('is-visible');

    const v = initCarViewer();
    if (v) {
      loadCarIntoViewer(carId);
      resizeCarViewer();
      v.autoSpin = state.viewerAutoSpin;
      v.dragging = false;
      v.lastTime = 0;
      window.cancelAnimationFrame(v.rafId);
      v.rafId = window.requestAnimationFrame(carViewerFrame);
    }

    dom.carViewerClose.focus({ preventScroll: true });
  }

  function closeCarViewer(restoreFocus = true) {
    if (!state.viewerOpen) return;
    state.viewerOpen = false;
    const v = gfx.viewer;
    if (v) {
      window.cancelAnimationFrame(v.rafId);
      v.rafId = 0;
      v.dragging = false;
    }
    dom.carViewer.classList.remove('is-visible');
    dom.carViewer.hidden = true;
    dom.gameover.inert = false;

    if (!restoreFocus) return;
    const opener = state.viewerOpener;
    if (opener && document.contains(opener) && typeof opener.focus === 'function') {
      opener.focus({ preventScroll: true });
    } else if (state.mode === 'gameover') {
      dom.again.focus({ preventScroll: true });
    }
  }

  /* ---------- Map picker: Alpine Pass / Tropic Coast / Dust Canyon ---------- */

  function mapOwnership(def) {
    const owned = state.mapsOwned.includes(def.id);
    const equipped = state.equippedMap === def.id;
    const affordable = canAfford(def.price);
    const info = { owned, equipped, affordable, stateText: '', stateCls: '', buttonText: '', buttonCls: '', aria: '' };

    if (equipped) {
      info.stateText = 'Equipped';
      info.stateCls = 'is-equipped';
      info.buttonText = 'Equipped';
      info.buttonCls = 'is-equipped';
      info.aria = `${def.name} is equipped for your next ride.`;
    } else if (owned) {
      info.stateText = 'Owned';
      info.stateCls = 'is-owned';
      info.buttonText = 'Equip';
      info.buttonCls = 'is-owned';
      info.aria = `Equip ${def.name} for your next ride.`;
    } else {
      info.stateText = formatCash(def.price);
      info.stateCls = affordable ? '' : 'is-unaffordable';
      info.buttonText = `Buy · ${formatCash(def.price)}`;
      info.buttonCls = affordable ? '' : 'is-unaffordable';
      info.aria = affordable
        ? `Buy ${def.name} for ${formatCash(def.price)}.`
        : `${def.name} costs ${formatCash(def.price)}. You need ${formatCash(def.price - state.cash)} more cash.`;
    }
    return info;
  }

  function defaultMapHint() {
    const def = MAP_BY_ID[state.equippedMap] || MAP_BY_ID.alpine;
    return `${def.name} is equipped. Pick a map to preview, buy it, or tap Try Again to drive it.`;
  }

  function setMapHint(text, tone) {
    dom.mapHint.textContent = text;
    dom.mapHint.classList.toggle('is-warn', tone === 'warn');
    dom.mapHint.classList.toggle('is-good', tone === 'good');
  }

  function generateMapThumbnails() {
    try {
      const W = 640;
      const H = 360;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      const horizon = Math.round(H * 0.57);
      const cx = W * 0.5;

      const lerp = (a, b, t) => a + (b - a) * t;
      const vgrad = (stops, y0 = 0, y1 = H) => {
        const g = ctx.createLinearGradient(0, y0, 0, y1);
        for (const [p, c] of stops) g.addColorStop(p, c);
        return g;
      };
      const glow = (x, y, r, inner, outer) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, inner);
        g.addColorStop(0.3, inner);
        g.addColorStop(1, outer);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      };
      const poly = (pts, fill) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      };
      const drawRoad = (base, line, dash) => {
        const topHalf = W * 0.052;
        const botHalf = W * 0.4;
        const topY = horizon + 4;
        poly([[cx - topHalf, topY], [cx + topHalf, topY], [cx + botHalf, H], [cx - botHalf, H]], base);
        poly([[cx - W * 0.012, topY], [cx + W * 0.012, topY], [cx + W * 0.1, H], [cx - W * 0.1, H]], 'rgba(255,255,255,0.035)');
        ctx.lineCap = 'round';
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(cx + side * topHalf * 0.94, topY);
          ctx.lineTo(cx + side * botHalf * 0.975, H);
          ctx.strokeStyle = line;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
        for (const off of [-10, -6, -2, 2, 6, 10]) {
          const frac = off / 14;
          const tx = cx + frac * topHalf;
          const bx = cx + frac * botHalf;
          for (const [t0, t1] of [[0.06, 0.17], [0.27, 0.41], [0.52, 0.7], [0.8, 1.0]]) {
            ctx.beginPath();
            ctx.moveTo(lerp(tx, bx, t0), lerp(topY, H, t0));
            ctx.lineTo(lerp(tx, bx, t1), lerp(topY, H, t1));
            ctx.strokeStyle = dash;
            ctx.lineWidth = 1.1 + t1 * 2.7;
            ctx.stroke();
          }
        }
      };
      const peak = (x, topY, halfW, baseY, c1, c2) => {
        poly([[x - halfW, baseY], [x, topY], [x + halfW, baseY]], c1);
        poly([[x, topY], [x + halfW, baseY], [x + halfW * 0.16, baseY]], c2);
      };
      const pine = (x, baseY, h, c1, c2) => {
        ctx.fillStyle = c2;
        ctx.fillRect(x - h * 0.035, baseY - h * 0.2, h * 0.07, h * 0.22);
        for (let i = 0; i < 3; i += 1) {
          const y = baseY - h * 0.12 - i * h * 0.23;
          const half = h * (0.25 - i * 0.055);
          poly([[x - half, y], [x + half, y], [x, y - h * 0.42]], i % 2 ? c1 : c2);
        }
      };
      const palm = (x, baseY, h, lean, trunkC, leafC, leafC2) => {
        const tx = x + lean * h;
        const ty = baseY - h;
        ctx.strokeStyle = trunkC;
        ctx.lineWidth = Math.max(3, h * 0.065);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, baseY);
        ctx.quadraticCurveTo(x + lean * h * 0.2, baseY - h * 0.55, tx, ty);
        ctx.stroke();
        for (let i = 0; i < 7; i += 1) {
          const a = (i / 7) * Math.PI * 2 - 0.4;
          const len = h * (0.38 + (i % 2) * 0.08);
          ctx.strokeStyle = i % 2 ? leafC : leafC2;
          ctx.lineWidth = Math.max(2.6, h * 0.058);
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.quadraticCurveTo(
            tx + Math.cos(a) * len * 0.6,
            ty + Math.sin(a) * len * 0.28 - len * 0.14,
            tx + Math.cos(a) * len,
            ty + Math.sin(a) * len * 0.55 + len * 0.2
          );
          ctx.stroke();
        }
        ctx.fillStyle = '#6b4a2f';
        ctx.beginPath();
        ctx.arc(tx - 3, ty + 5, Math.max(2.6, h * 0.04), 0, Math.PI * 2);
        ctx.fill();
      };
      const cactus = (x, baseY, h, color, dark) => {
        const w = Math.max(6, h * 0.14);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x - w / 2, baseY);
        ctx.lineTo(x - w / 2, baseY - h + w / 2);
        ctx.arc(x, baseY - h + w / 2, w / 2, Math.PI, 0);
        ctx.lineTo(x + w / 2, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = w * 0.62;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - w * 0.1, baseY - h * 0.46);
        ctx.lineTo(x - w * 1.35, baseY - h * 0.46);
        ctx.lineTo(x - w * 1.35, baseY - h * 0.74);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + w * 0.1, baseY - h * 0.34);
        ctx.lineTo(x + w * 1.3, baseY - h * 0.34);
        ctx.lineTo(x + w * 1.3, baseY - h * 0.6);
        ctx.stroke();
        ctx.strokeStyle = dark;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, baseY - h * 0.88);
        ctx.lineTo(x, baseY - h * 0.12);
        ctx.stroke();
      };
      const mesa = (x, topY, halfW, baseY, rock, cap) => {
        poly([[x - halfW * 1.18, baseY], [x - halfW * 0.64, topY + (baseY - topY) * 0.36], [x + halfW * 0.64, topY + (baseY - topY) * 0.36], [x + halfW * 1.18, baseY]], rock);
        poly([[x - halfW * 0.64, topY + (baseY - topY) * 0.36], [x - halfW * 0.6, topY], [x + halfW * 0.6, topY], [x + halfW * 0.64, topY + (baseY - topY) * 0.36]], cap);
        poly([[x + halfW * 0.16, topY + (baseY - topY) * 0.36], [x + halfW * 0.64, topY + (baseY - topY) * 0.36], [x + halfW * 1.18, baseY], [x + halfW * 0.32, baseY]], 'rgba(70,30,18,0.16)');
      };

      for (const def of MAP_DEFS) {
        ctx.clearRect(0, 0, W, H);
        if (def.id === 'alpine') {
          ctx.fillStyle = vgrad([[0, '#2c6ab0'], [0.52, '#86bdec'], [1, '#e9f4fc']]);
          ctx.fillRect(0, 0, W, H);
          glow(W * 0.22, H * 0.27, W * 0.23, 'rgba(255,250,236,0.96)', 'rgba(255,244,214,0)');
          ctx.fillStyle = '#fffdf5';
          ctx.beginPath();
          ctx.arc(W * 0.22, H * 0.27, H * 0.07, 0, Math.PI * 2);
          ctx.fill();

          const peaks = [[0.08, 0.36, 0.17], [0.29, 0.26, 0.2], [0.52, 0.37, 0.16], [0.72, 0.28, 0.2], [0.93, 0.39, 0.15]];
          for (const [px, pt, phw] of peaks) {
            const x = px * W;
            const topY = pt * H;
            const halfW = phw * W;
            const baseY = horizon + 8;
            peak(x, topY, halfW, baseY, '#acc8e4', '#e4f0fb');
            poly([[x - halfW * 0.33, topY + (baseY - topY) * 0.36], [x, topY], [x + halfW * 0.33, topY + (baseY - topY) * 0.36], [x, topY + (baseY - topY) * 0.44]], '#ffffff');
          }
          // Soft distant clouds.
          for (const [px, py, s] of [[0.47, 0.17, 1], [0.86, 0.22, 0.8], [0.64, 0.1, 0.65]]) {
            glow(px * W, py * H, W * 0.075 * s, 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0)');
          }

          // Left snowy mountainside.
          poly([[0, horizon - H * 0.16], [W * 0.16, horizon - H * 0.12], [W * 0.4, horizon + H * 0.02], [W * 0.5, H], [0, H]], vgrad([[0, '#f1f8fe'], [0.5, '#c9dfef'], [1, '#8fb0cf']], horizon - 70, H));
          poly([[W * 0.03, horizon + 18], [W * 0.26, horizon + 50], [W * 0.2, H], [0, H]], 'rgba(255,255,255,0.24)');
          poly([[0, horizon + 2], [W * 0.2, horizon + 26], [W * 0.15, horizon + 40], [0, horizon + 20]], 'rgba(90,120,150,0.16)');
          for (const [px, dy, h] of [[0.045, -12, 56], [0.115, -18, 68], [0.19, -6, 60], [0.085, 26, 76], [0.165, 34, 64], [0.25, 22, 56], [0.05, 74, 90], [0.13, 88, 82], [0.2, 104, 72]]) {
            pine(px * W, horizon + dy, h, '#256a52', '#184b3b');
          }

          // Right cliff dropping into the valley.
          poly([[W * 0.57, horizon + H * 0.05], [W, horizon + H * 0.01], [W, H], [W * 0.63, H]], vgrad([[0, '#d8e9f7'], [1, '#8eb1d3']], horizon, H));
          glow(W * 0.86, H * 0.78, W * 0.14, 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0)');

          // Snowy shoulders + road.
          poly([[cx - W * 0.06, horizon + 4], [cx + W * 0.06, horizon + 4], [cx + W * 0.455, H], [cx - W * 0.455, H]], '#ecf4fb');
          drawRoad('#30353e', 'rgba(247,246,239,0.95)', 'rgba(247,246,239,0.92)');
          // Reflector posts on the cliff side.
          for (const [t, side] of [[0.2, 1], [0.45, 1], [0.72, 1], [0.34, -1], [0.62, -1]]) {
            const y = lerp(horizon + 8, H, t);
            const half = lerp(W * 0.052, W * 0.4, t);
            const px = cx + side * (half + 7 + t * 9);
            const ph = 7 + t * 12;
            ctx.fillStyle = '#f7f6f0';
            ctx.fillRect(px - 1.2 - t, y - ph, 2.4 + t * 2, ph);
            ctx.fillStyle = '#ff4a2a';
            ctx.fillRect(px - 1.6 - t, y - ph, 3.2 + t * 2, 2.6 + t * 2);
          }
        } else if (def.id === 'tropical') {
          ctx.fillStyle = vgrad([[0, '#0f7ac6'], [0.5, '#5cc8f0'], [1, '#e2f9ff']]);
          ctx.fillRect(0, 0, W, H);
          glow(W * 0.76, H * 0.24, W * 0.24, 'rgba(255,249,220,0.95)', 'rgba(255,242,194,0)');
          ctx.fillStyle = '#fffbe8';
          ctx.beginPath();
          ctx.arc(W * 0.76, H * 0.24, H * 0.075, 0, Math.PI * 2);
          ctx.fill();

          // Ocean band along the horizon.
          ctx.fillStyle = vgrad([[0, '#7ae5d8'], [0.4, '#2ab6c5'], [1, '#1785aa']], horizon - 14, H);
          ctx.fillRect(0, horizon - 12, W, H - horizon + 12);
          ctx.fillStyle = 'rgba(255,255,255,0.4)';
          ctx.fillRect(0, horizon - 12, W, 2);

          // Distant green islands.
          peak(W * 0.14, horizon - H * 0.1, W * 0.15, horizon + 2, '#2f7f6b', '#3a9380');
          peak(W * 0.165, horizon - H * 0.14, W * 0.075, horizon - H * 0.012, '#4c9c5a', '#3a8a50');
          peak(W * 0.9, horizon - H * 0.075, W * 0.12, horizon + 2, '#2f7f6b', '#3a9380');
          peak(W * 0.885, horizon - H * 0.11, W * 0.06, horizon - H * 0.015, '#4c9c5a', '#3a8a50');
          peak(W * 0.59, horizon - H * 0.045, W * 0.09, horizon + 2, '#358a76', '#429a86');

          // Wave sparkles.
          ctx.strokeStyle = 'rgba(255,255,255,0.3)';
          ctx.lineWidth = 2;
          for (const [px, py, w] of [[0.66, 0.63, 0.08], [0.84, 0.68, 0.1], [0.72, 0.78, 0.13], [0.9, 0.86, 0.08], [0.6, 0.7, 0.05]]) {
            ctx.beginPath();
            ctx.moveTo(px * W - w * W * 0.5, py * H);
            ctx.quadraticCurveTo(px * W, py * H - 5, px * W + w * W * 0.5, py * H);
            ctx.stroke();
          }

          // Lush jungle headland on the left.
          poly([[0, horizon - H * 0.15], [W * 0.17, horizon - H * 0.11], [W * 0.4, horizon + H * 0.01], [W * 0.52, H], [0, H]], vgrad([[0, '#3a9a52'], [0.55, '#2b8447'], [1, '#1d643c']], horizon - 60, H));
          poly([[W * 0.02, horizon + 8], [W * 0.24, horizon + 40], [W * 0.2, horizon + 96], [W * 0.06, horizon + 80]], 'rgba(118,201,107,0.34)');
          poly([[W * 0.03, horizon + 96], [W * 0.22, horizon + 118], [W * 0.16, H], [0, H]], 'rgba(15,76,46,0.28)');

          // Sand shoulder along the cliff edge.
          poly([[cx - W * 0.062, horizon + 4], [cx + W * 0.062, horizon + 4], [cx + W * 0.455, H], [cx - W * 0.455, H]], '#f2dcae');
          // Surf along the cliff foot, right of the sand.
          poly([[cx + W * 0.062, horizon + 4], [cx + W * 0.085, horizon + 6], [cx + W * 0.5, H], [cx + W * 0.455, H]], 'rgba(255,255,255,0.72)');
          drawRoad('#34383a', 'rgba(250,246,232,0.95)', 'rgba(250,246,232,0.92)');

          // Palms on the headland.
          palm(W * 0.05, horizon + 34, 84, 0.1, '#7c5a37', '#2f9350', '#3aa85b');
          palm(W * 0.15, horizon + 22, 104, -0.08, '#8a6840', '#3aa85b', '#247c45');
          palm(W * 0.235, horizon + 56, 96, 0.14, '#7c5a37', '#2f9350', '#43b062');
          palm(W * 0.085, horizon + 92, 122, 0.06, '#8a6840', '#2f9350', '#3aa85b');
          palm(W * 0.2, horizon + 116, 108, -0.1, '#7c5a37', '#3aa85b', '#247c45');
          palm(W * 0.31, horizon + 74, 88, 0.1, '#8a6840', '#2f9350', '#3aa85b');
        } else {
          ctx.fillStyle = vgrad([[0, '#3568a8'], [0.38, '#d99162'], [0.62, '#ffd28e'], [1, '#ffe5b4']]);
          ctx.fillRect(0, 0, W, H);
          glow(W * 0.7, H * 0.37, W * 0.28, 'rgba(255,218,160,0.95)', 'rgba(255,190,110,0)');
          ctx.fillStyle = '#fff0cc';
          ctx.beginPath();
          ctx.arc(W * 0.7, H * 0.37, H * 0.105, 0, Math.PI * 2);
          ctx.fill();

          // Distant mesas.
          mesa(W * 0.12, horizon - H * 0.075, W * 0.09, horizon + 6, '#a65536', '#cf8253');
          mesa(W * 0.31, horizon - H * 0.04, W * 0.07, horizon + 6, '#b3603c', '#d99162');
          mesa(W * 0.86, horizon - H * 0.09, W * 0.1, horizon + 6, '#a65536', '#cf8253');
          mesa(W * 0.64, horizon - H * 0.035, W * 0.06, horizon + 6, '#b3603c', '#d99162');

          // Left canyon wall.
          poly([[0, horizon - H * 0.07], [W * 0.17, horizon - H * 0.045], [W * 0.41, horizon + H * 0.02], [W * 0.51, H], [0, H]], vgrad([[0, '#d58a56'], [0.45, '#bf7046'], [1, '#964d32']], horizon - 40, H));
          poly([[W * 0.02, horizon + 6], [W * 0.3, horizon + 46], [W * 0.25, horizon + 72], [W * 0.02, horizon + 34]], 'rgba(255,205,150,0.36)');
          poly([[W * 0.01, horizon + 80], [W * 0.26, horizon + 114], [W * 0.2, H], [0, H]], 'rgba(110,52,30,0.3)');

          // Right canyon wall + dunes.
          poly([[W * 0.57, horizon + H * 0.05], [W, horizon + H * 0.005], [W, H], [W * 0.62, H]], vgrad([[0, '#e0a26a'], [0.5, '#c88052'], [1, '#9f5a3a']], horizon, H));
          poly([[W * 0.68, horizon + 76], [W, horizon + 40], [W, H], [W * 0.73, H]], 'rgba(244,196,134,0.55)');

          // Sandy shoulders + road.
          poly([[cx - W * 0.06, horizon + 4], [cx + W * 0.06, horizon + 4], [cx + W * 0.455, H], [cx - W * 0.455, H]], '#e9c089');
          drawRoad('#3b3430', 'rgba(244,231,204,0.93)', 'rgba(244,231,204,0.9)');

          // Cacti and scrub on the canyon wall.
          cactus(W * 0.075, horizon + 54, 62, '#3f8450', '#2c6339');
          cactus(W * 0.17, horizon + 84, 74, '#4b9157', '#326b40');
          cactus(W * 0.075, horizon + 128, 88, '#357449', '#285d36');
          cactus(W * 0.225, horizon + 134, 64, '#3f8450', '#2c6339');
          cactus(W * 0.9, H - 22, 66, '#3f8450', '#2c6339');
          for (const [px, py, r] of [[0.13, horizon + 150, 9], [0.26, horizon + 96, 7], [0.045, horizon + 100, 8], [0.945, horizon + 122, 8]]) {
            ctx.fillStyle = '#7f8a4e';
            ctx.beginPath();
            ctx.arc(px * W, py, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#98a25e';
            ctx.beginPath();
            ctx.arc(px * W - r * 0.3, py - r * 0.25, r * 0.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Soft vignette so the tile reads well on any background.
        const vig = ctx.createLinearGradient(0, 0, 0, H);
        vig.addColorStop(0, 'rgba(0,0,0,0.05)');
        vig.addColorStop(0.25, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(0,0,0,0.12)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);

        state.mapThumbs[def.id] = canvas.toDataURL('image/png');
      }
    } catch (error) {
      console.warn('Endless Riding: map previews unavailable.', error);
    }
  }

  function renderMapUI() {
    updateBankDisplays();
    let def = MAP_BY_ID[state.selectedMapId] || MAP_BY_ID[state.equippedMap] || MAP_BY_ID.alpine;
    state.selectedMapId = def.id;
    const info = mapOwnership(def);
    const hl = MAP_VIEW_HIGHLIGHTS[def.id] || MAP_VIEW_HIGHLIGHTS.alpine;
    const thumb = state.mapThumbs[def.id] || '';

    dom.mapFeatureMedia.style.background = `linear-gradient(145deg, ${hl.bg[0]} 0%, ${hl.bg[1]} 100%)`;
    if (thumb) {
      dom.mapFeatureImg.src = thumb;
      dom.mapFeatureImg.hidden = false;
    } else {
      dom.mapFeatureImg.hidden = true;
    }
    dom.mapFeatureTier.textContent = def.tier;
    dom.mapFeatureName.textContent = def.name;
    dom.mapFeatureState.textContent = info.stateText;
    dom.mapFeatureState.className = `car-state ${info.stateCls}`;
    dom.mapFeatureDesc.textContent = def.desc;
    dom.mapFeatureSurface.textContent = def.surface;
    dom.mapFeaturePrice.textContent = def.price === 0 ? 'Free' : formatCash(def.price);

    dom.mapFeatureBuy.textContent = info.buttonText;
    dom.mapFeatureBuy.disabled = info.equipped;
    dom.mapFeatureBuy.className = `car-buy-btn ${info.buttonCls}`;
    dom.mapFeatureBuy.setAttribute('aria-label', info.aria);

    dom.mapStrip.innerHTML = MAP_DEFS.map((map) => {
      const mapInfo = mapOwnership(map);
      const selected = map.id === state.selectedMapId;
      const mapThumb = state.mapThumbs[map.id] || '';
      const metaCls = mapInfo.equipped ? 'is-equipped' : mapInfo.owned ? 'is-owned' : mapInfo.affordable ? '' : 'is-unaffordable';
      const tileMeta = mapInfo.equipped ? 'In use' : mapInfo.owned ? 'Owned' : formatCash(map.price);
      const bg = (MAP_VIEW_HIGHLIGHTS[map.id] || MAP_VIEW_HIGHLIGHTS.alpine).bg;
      return `
        <button class="map-tile ${selected ? 'is-selected' : ''} ${mapInfo.equipped ? 'is-equipped' : ''} ${mapInfo.owned ? 'is-owned' : ''}"
          type="button" role="option" aria-selected="${selected}" data-map="${map.id}"
          aria-label="${map.name}, ${map.price === 0 ? 'free' : formatCash(map.price)}, ${mapInfo.owned ? mapInfo.stateText.toLowerCase() : (mapInfo.affordable ? 'available to buy' : 'not enough cash')}">
          <span class="map-tile-thumb" style="background:linear-gradient(145deg, ${bg[0]} 0%, ${bg[1]} 100%)">
            ${mapThumb ? `<img src="${mapThumb}" alt="" draggable="false">` : ''}
            ${mapInfo.equipped ? '<i class="map-tile-check" aria-hidden="true">✓</i>' : ''}
          </span>
          <span class="map-tile-name">${map.name}</span>
          <span class="map-tile-meta ${metaCls}">${tileMeta}</span>
        </button>
      `;
    }).join('');
  }

  function selectMap(id) {
    if (!MAP_BY_ID[id] || state.selectedMapId === id) return;
    const def = MAP_BY_ID[id];
    state.selectedMapId = id;
    setMapHint(`Previewing ${def.name}. ${def.price === 0 ? 'Free' : formatCash(def.price)} · ${def.surface}.`, '');
    renderMapUI();
    const tile = dom.mapStrip.querySelector(`.map-tile[data-map="${id}"]`);
    if (tile) tile.focus({ preventScroll: true });
  }

  function handleMapAction(id, sourceEl) {
    const def = MAP_BY_ID[id];
    if (!def) return;

    const owned = state.mapsOwned.includes(id);
    if (!owned) {
      if (!canAfford(def.price)) {
        setMapHint(`You need ${formatCash(def.price - state.cash)} more for ${def.name}.`, 'warn');
        shakeClassCard(sourceEl);
        return;
      }
      spendCash(def.price);
      state.mapsOwned.push(id);
      state.equippedMap = id;
      state.selectedMapId = id;
      persistProfile();
      renderMapUI();
      setMapHint(`${def.name} is yours and equipped for your next ride.`, 'good');
      return;
    }

    if (state.equippedMap !== id) {
      state.equippedMap = id;
      state.selectedMapId = id;
      persistProfile();
      renderMapUI();
      setMapHint(`${def.name} equipped for your next ride.`, 'good');
      return;
    }

    setMapHint(`${def.name} is already equipped.`, '');
  }

  /* ---------- In-race toast & class HUD ---------- */

  function showToast(kind, text) {
    dom.toast.dataset.kind = kind;
    dom.toastIcon.innerHTML = kind === 'revive'
      ? CLASS_ICONS.revive
      : kind === 'limit_breaker'
        ? CLASS_ICONS.broken
        : kind === 'bump'
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2 2.6 19.8h18.8L12 3.2Z"></path><path d="M12 9.4v4.6"></path><circle cx="12" cy="16.8" r="0.9" fill="currentColor" stroke="none"></circle></svg>'
          : kind === 'stage'
            ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.4 2 4.4 13.6h5.5L8.4 22l9.6-12.4h-5.8L13.4 2Z"></path></svg>'
            : CLASS_ICONS.stars;
    dom.toastText.textContent = text;
    dom.toast.hidden = false;
    dom.toast.classList.remove('is-visible', 'is-pop');
    void dom.toast.offsetWidth;
    dom.toast.classList.add('is-visible', 'is-pop');
    state.toastTimer = 1.75;
  }

  function hideToast() {
    state.toastTimer = 0;
    dom.toast.classList.remove('is-visible', 'is-pop');
    dom.toast.hidden = true;
  }

  function updateToast(dt) {
    if (state.toastTimer <= 0) return;
    state.toastTimer -= dt;
    if (state.toastTimer <= 0) hideToast();
  }

  function updateClassHud() {
    const cls = state.runClass;
    const compact = window.matchMedia('(max-width: 360px)').matches;

    if (cls === 'revive') {
      dom.speedClassRow.hidden = false;
      dom.speedClassRow.classList.remove('is-limit');
      dom.speedClassRow.classList.toggle('is-spent', state.reviveUsed);
      dom.speedClassIcon.innerHTML = CLASS_ICONS.revive;
      dom.speedClassText.textContent = state.reviveUsed ? 'Revive used' : 'Revive ready';
    } else if (cls === 'sid') {
      const bro = state.sidBroActive;
      dom.speedClassRow.hidden = false;
      dom.speedClassRow.classList.remove('is-limit');
      dom.speedClassRow.classList.toggle('is-spent', !bro && state.revivesLeft <= 0);
      dom.speedClassIcon.innerHTML = CLASS_ICONS.sid;
      dom.speedClassText.textContent = bro
        ? (compact ? 'Bro I Suck · 2×' : 'Bro I Suck · +100% speed')
        : state.revivesLeft > 0
          ? (compact ? 'Revive ready' : 'Sid · revive ready')
          : 'Revive used';
    } else if (cls === 'ahmet') {
      const curse = state.ahmetCurseLeft > 0;
      const nerd = state.ahmetNerdLeft > 0;
      dom.speedClassRow.hidden = false;
      dom.speedClassRow.classList.remove('is-limit');
      dom.speedClassRow.classList.remove('is-spent');
      dom.speedClassIcon.innerHTML = CLASS_ICONS.ahmet;
      dom.speedClassText.textContent = curse
        ? (compact ? 'Curse · ∞ lives' : 'The Ahmet Curse · ∞ lives')
        : nerd
          ? (compact ? 'Big brain · auto' : 'You’re a Nerd · autopilot')
          : state.ahmetWarpsLeft > 0
            ? (compact ? `Ahmet · ${state.ahmetWarpsLeft} warps` : `Ahmet · ${state.ahmetWarpsLeft} warps left`)
            : 'Ahmet · abilities ready';
    } else if (cls === 'billy') {
      dom.speedClassRow.hidden = false;
      dom.speedClassRow.classList.remove('is-limit');
      dom.speedClassRow.classList.remove('is-spent');
      dom.speedClassIcon.innerHTML = CLASS_ICONS.billy;
      dom.speedClassText.textContent = 'Billy · admin ready';
    } else if (cls === 'nine_lives') {
      const left = Math.max(0, state.revivesLeft);
      dom.speedClassRow.hidden = false;
      dom.speedClassRow.classList.remove('is-limit');
      dom.speedClassRow.classList.toggle('is-spent', left <= 0);
      dom.speedClassIcon.innerHTML = CLASS_ICONS.cat;
      dom.speedClassText.textContent = left <= 0
        ? '9 Lives spent'
        : compact
          ? `9 Lives · ${left}`
          : `9 Lives · ${left} ${left === 1 ? 'revive' : 'revives'} left`;
    } else if (cls === 'limit_breaker') {
      dom.speedClassRow.hidden = false;
      dom.speedClassRow.classList.remove('is-spent');
      dom.speedClassRow.classList.add('is-limit');
      dom.speedClassIcon.innerHTML = CLASS_ICONS.broken;
      dom.speedClassText.textContent = compact
        ? 'Limit broken'
        : 'Limit broken · +100 km/h';
    } else {
      dom.speedClassRow.hidden = true;
    }

    updateAbilityHud(true);
    updateTimeDock();
    updateTrollDock();
    updateSingularityDock();
    updateSingularityHud();
    updateSidDock();
    updateAhmetDock();
    updateBillyDock();
  }

  function updateAbilityHud(force = false) {
    const cls = state.runClass;
    const ability = isAbilityClass(cls);
    dom.abilityBtn.hidden = !ability;

    if (!ability) {
      state.hud.abilityKey = '';
      return;
    }

    const cd = Math.max(0, state.abilityCooldown);
    const cooling = cd > 0.02;
    const racing = state.mode === 'racing';
    const usable = racing && !cooling;
    const label = cls === 'limit_breaker' ? 'Limit Breaker' : 'Max Speed';
    const seconds = cooling ? Math.ceil(cd) : 0;

    dom.abilityBtn.dataset.class = cls;
    dom.abilityBtn.disabled = !usable;
    dom.abilityBtn.classList.toggle('is-cooling', cooling);
    dom.abilityBtn.classList.toggle('is-waiting', !cooling && !racing);
    dom.abilityBtn.classList.toggle('is-ready', usable);
    dom.abilityRing.style.strokeDashoffset = String(
      ABILITY_RING_CIRCUMFERENCE * (1 - (cooling ? cd / ABILITY_COOLDOWN : 0))
    );

    const key = `${cls}|${cooling ? seconds : 0}|${usable ? 'ready' : racing ? 'cool' : 'idle'}`;
    if (!force && key === state.hud.abilityKey) return;
    state.hud.abilityKey = key;

    if (cooling) {
      dom.abilityCd.textContent = String(seconds);
      dom.abilityBtn.setAttribute('aria-label', `${label} cooling down, ${seconds} seconds left`);
      dom.abilityBtn.title = `${label} — ready in ${seconds}s`;
    } else if (!racing) {
      dom.abilityCd.textContent = '';
      dom.abilityBtn.setAttribute('aria-label', `${label} — ready when the race starts`);
      dom.abilityBtn.title = `${label} — ready at GO`;
    } else {
      dom.abilityCd.textContent = '';
      dom.abilityBtn.setAttribute('aria-label', `${label} ready. Press B or tap the star button to activate.`);
      dom.abilityBtn.title = `${label} (B)`;
    }
  }

  function showRunOver(result) {
    if (state.mode === 'gameover') return;

    // Award prize money once, at the final end of the ride.
    const earned = computeRunEarnings(result);
    state.cash += earned;
    result.earned = earned;
    result.bank = state.cash;
    persistProfile();

    state.mode = 'gameover';
    state.result = result;
    updatePauseButton();
    state.selectedCarId = CAR_BY_ID[state.equippedCar] ? state.equippedCar : 'rusty';
    state.selectedMapId = MAP_BY_ID[state.runMap] ? state.runMap : 'alpine';
    cleanupTimeAbilities(true);
    cleanupTrollAbilities();
    cleanupSingularityAbilities(false);
    cleanupSidAbilities(false);
    cleanupAhmetAbilities();
    cleanupBillyAbilities();
    hideToast();
    silenceEngine();
    clearInputs();
    setOverlayContent(result);
    renderClassUI();
    renderCarUI();
    renderMapUI();
    setShopTab('cars');
    setClassHint('Unlocks are permanent. Pick a class to buy or equip for your next ride.', '');
    setGarageHint(defaultGarageHint(), '');
    setMapHint(defaultMapHint(), '');
    dom.gameover.scrollTop = 0;
    dom.hud.inert = true;
    dom.gameover.hidden = false;

    window.requestAnimationFrame(() => {
      if (state.mode === 'gameover') dom.gameover.classList.add('is-visible');
    });

    dom.again.focus({ preventScroll: true });
  }

  /* ---------------------------------------------------------------------
     Result handling
     --------------------------------------------------------------------- */

  function botOut(bot) {
    return Boolean(bot.sucked || bot.flung);
  }

  function computePlaceAt(s, margin = 0.01) {
    let place = 1 + state.bots.filter((bot) => !botOut(bot) && bot.s > s + margin).length;
    return place;
  }

  function computeRunEarnings(result) {
    const distance = Math.max(0, result.distance);
    return Math.floor(distance) * MONEY_PER_METER;
  }

  function makeResult(reason, distance) {
    const dist = Math.max(0, distance);
    const place = computePlaceAt(dist);
    const newBest = dist > state.best + 0.5;
    if (newBest) {
      state.best = Math.round(dist);
      storeBest(state.best);
    }
    return {
      reason,
      distance: Math.round(dist),
      place,
      total: state.bots.length + 1,
      newBest,
      best: state.best,
    };
  }

  /* ---------------------------------------------------------------------
     Race lifecycle
     --------------------------------------------------------------------- */

  function makeBot(profile, index) {
    const car = createCar({
      body: profile.body,
      accent: profile.accent,
      textColor: profile.textColor,
      isPlayer: false,
    });
    gfx.scene.add(car.root);
    return {
      id: index,
      profile,
      car,
      lane: 0,
      targetLane: 0,
      xOffset: 0,
      s: 0,
      speed: 0,
      launchDelay: 0,
      thinkTimer: 0,
      laneCooldown: 0,
      steerVisual: 0,
      pitchDyn: 0,
      laneBias: Array.from({ length: LANE_COUNT }, () => rand(-1, 1)),
      bumpCooldown: 0,
      stunTimer: 0,
      lapseTimer: rand(2.5, 5.5),
      lapseLeft: 0,
      hazardRollS: 0,
      sucked: false,
      suckT: 0,
      suckStartS: 0,
      suckStartX: 0,
      suckAngle: 0,
      flung: false,
      flingKind: '',
      flingTime: 0,
      flingStartS: 0,
      flingStartX: 0,
      flingAngle: 0,
      flingLaunched: false,
      flingBaseX: 0,
      flingBaseY: 0,
      flingBaseZ: 0,
      flingBaseT: 0,
      sidStunLeft: 0,
      isPlayer: false,
    };
  }

  function updatePauseButton() {
    if (!dom.pauseBtn) return;
    const canPause = state.active && (state.mode === 'countdown' || state.mode === 'racing')
      && !state.billyPromptOpen && !state.billyAdminOpen;
    dom.pauseBtn.disabled = state.paused || !canPause;
    dom.pauseBtn.classList.toggle('is-paused', state.paused);
    dom.pauseBtn.setAttribute('aria-pressed', String(state.paused));
    const label = state.paused ? 'Resume game' : 'Pause game';
    dom.pauseBtn.setAttribute('aria-label', label);
    dom.pauseBtn.title = state.paused ? 'Resume (P)' : 'Pause (P)';
  }

  function pauseGame() {
    if (!state.active || state.paused) return false;
    if (state.mode !== 'countdown' && state.mode !== 'racing') return false;

    state.paused = true;
    clearInputs();
    silenceEngine();
    dom.stopBtn.classList.remove('is-halting');

    dom.pauseOverlay.hidden = false;
    void dom.pauseOverlay.offsetWidth;
    dom.pauseOverlay.classList.add('is-visible');
    dom.hud.inert = true;
    updatePauseButton();
    dom.pauseResume.focus({ preventScroll: true });
    return true;
  }

  function resumeGame() {
    if (!state.paused) return;
    state.paused = false;
    dom.pauseOverlay.classList.remove('is-visible');
    dom.pauseOverlay.hidden = true;
    dom.hud.inert = false;
    state.lastTime = performance.now();
    ensureAudio();
    updatePauseButton();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }

  function togglePause() {
    if (state.paused) resumeGame();
    else pauseGame();
  }

  /* ---------- Time Master: slow time, warp, save spot, black hole ---------- */

  function updateTimeMasterTimers(dt) {
    if (state.timeSlowCooldown > 0) state.timeSlowCooldown = Math.max(0, state.timeSlowCooldown - dt);
    if (state.warpCooldown > 0) state.warpCooldown = Math.max(0, state.warpCooldown - dt);
    if (state.saveCooldown > 0) state.saveCooldown = Math.max(0, state.saveCooldown - dt);
    if (state.warpFlash > 0) state.warpFlash = Math.max(0, state.warpFlash - dt);
    if (state.timeSlowLeft > 0) state.timeSlowLeft = Math.max(0, state.timeSlowLeft - dt);
    if (state.blackHole) {
      state.blackHole.timeLeft -= dt;
      if (state.blackHole.timeLeft <= 0) endBlackHole();
    }
  }

  function endBlackHole(opts = {}) {
    if (!state.blackHole) return;
    state.blackHole = null;
    const silent = Boolean(opts.silent);
    const regrid = Boolean(opts.regrid);
    const lanes = shuffle(Array.from({ length: LANE_COUNT }, (_, i) => i));
    let k = 0;

    state.bots.forEach((bot, i) => {
      if (!bot.sucked) return;
      bot.sucked = false;
      bot.suckT = 0;
      bot.car.root.visible = true;
      bot.car.root.scale.setScalar(1);
      bot.car.root.rotation.set(0, 0, 0);
      bot.car.tilt.rotation.set(0, 0, 0);
      if (regrid) {
        bot.speed = 0;
        return;
      }
      // Spat back out behind the player, spread across the lanes.
      let lane = lanes[k % lanes.length];
      k += 1;
      if (lane === player.targetLane) lane = (lane + 1) % LANE_COUNT;
      bot.lane = lane;
      bot.targetLane = lane;
      bot.xOffset = LANE_CENTERS[lane];
      bot.steerDir = 0;
      bot.steerVisual = 0;
      bot.pitchDyn = 0;
      bot.s = Math.max(0, player.s - 26 - i * 8);
      bot.speed = 11 + rand(0, 4);
      bot.bumpCooldown = 0.7;
      bot.stunTimer = 0.55;
      bot.laneCooldown = rand(0.25, 0.55);
      bot.lapseLeft = 0;
      bot.lapseTimer = rand(4, 8);
      bot.hazardRollS = 0;
      bot.thinkTimer = rand(0.05, 0.2);
      poseCar(bot.car, bot.s, bot.xOffset, {});
      for (const wheel of bot.car.wheels) wheel.rotation.x = 0;
    });

    if (gfx.blackHole) gfx.blackHole.visible = false;
    if (dom.shell) dom.shell.classList.remove('is-blackhole');
    if (!silent) {
      showToast('stage', 'Black hole collapsed — rivals spat out behind you!');
      playStageSound();
    }
  }

  // Cancels every active Time Master effect (Try Again, Rookie Reset, game over).
  function cleanupTimeAbilities(regrid = false) {
    state.timeSlowLeft = 0;
    state.warpFlash = 0;
    state.saveSpot = null;
    if (state.blackHole) endBlackHole({ silent: true, regrid });
    if (gfx.timeBubble) gfx.timeBubble.visible = false;
    if (gfx.blackHole) gfx.blackHole.visible = false;
    if (dom.shell) dom.shell.classList.remove('is-time-slow', 'is-blackhole', 'is-warping');
  }

  // T / clock button: everything except the player runs at 35% speed.
  function activateTimeSlow() {
    if (state.runClass !== 'time_master' || state.mode !== 'racing') return false;
    if (state.timeSlowLeft > 0 || state.timeSlowCooldown > 0) return false;
    state.timeSlowLeft = TIME_SLOW_DURATION;
    state.timeSlowCooldown = TIME_SLOW_COOLDOWN;
    playTimeSlowSound();
    showToast('stage', `Slow Time! Rivals and signals crawl for ${TIME_SLOW_DURATION} s.`);
    updateTimeVisuals(0);
    updateTimeDock();
    return true;
  }

  // W / warp button: teleport 100 m ahead and become untouchable briefly.
  function activateTimeWarp() {
    if (state.runClass !== 'time_master' || state.mode !== 'racing') return false;
    if (state.warpCooldown > 0) return false;
    state.warpCooldown = TIME_WARP_COOLDOWN;
    state.warpFlash = 0.4;
    state.invuln = Math.max(state.invuln, TIME_WARP_INVULN);
    const target = player.s + TIME_WARP_DISTANCE;
    player.s = target;

    // Shatter any hazard sitting right at the landing point so the warp can
    // never drop the player inside an obstacle.
    for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
      const obs = state.obstacles[i];
      if (Math.abs(obs.s - target) < obs.halfLength + CAR_HALF_LENGTH + 2 &&
          Math.abs(player.xOffset - LANE_CENTERS[obs.lane]) < obs.halfWidth + CAR_HALF_WIDTH + 0.45) {
        breakObstacle(obs);
      }
    }
    ensureCourse();
    poseCar(player.car, player.s, player.xOffset, {});
    for (const wheel of player.car.wheels) wheel.rotation.x = 0;
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    updateHud(true);
    playWarpSound();
    showToast('stage', `Warp! +${TIME_WARP_DISTANCE} m — nothing can touch you.`);
    updateTimeVisuals(0);
    updateTimeDock();
    return true;
  }

  function recallToSaveSpot() {
    const spot = state.saveSpot;
    if (!spot) return false;
    const fromDanger = state.mode !== 'racing';
    state.saveSpot = null;
    state.saveCooldown = TIME_SAVE_COOLDOWN;
    state.mode = 'racing';
    state.fall = null;
    state.crashTimer = 0;
    state.result = null;
    state.shake = Math.max(state.shake, 0.25);
    state.invuln = Math.max(state.invuln, TIME_SAVE_INVULN);
    state.boostFx = 0;
    state.superHalt = false;

    const p = player;
    p.s = spot.s;
    p.lane = spot.lane;
    p.targetLane = spot.lane;
    p.xOffset = spot.xOffset;
    p.speed = 0;
    p.steerDir = 0;
    p.steerVisual = 0;
    p.pitchDyn = 0;
    p.lastAccel = 0;
    p.car.tilt.visible = true;
    if (p.car.flames) p.car.flames.visible = false;
    poseCar(p.car, p.s, p.xOffset, {});
    for (const wheel of p.car.wheels) wheel.rotation.x = 0;

    clearInputs();
    updatePauseButton();
    updateCamera(0, true);
    updateClassHud();
    updateHud(true);
    playSaveBubbleSound(true);
    showToast('revive', fromDanger ? 'Time bubble! Saved from danger.' : 'Time bubble! Snapped back to your save spot.');
    updateTimeVisuals(0);
    updateTimeDock();
    return true;
  }

  // B / bubble button: first press drops a bubble, second press snaps back to it.
  function activateTimeSaveSpot() {
    if (state.runClass !== 'time_master') return false;
    if (state.saveSpot) {
      if (state.mode !== 'racing' && state.mode !== 'falling' && state.mode !== 'crashed') return false;
      return recallToSaveSpot();
    }
    if (state.mode !== 'racing' || state.saveCooldown > 0) return false;
    const lane = clamp(player.targetLane, 0, 5);
    state.saveSpot = { s: player.s, xOffset: LANE_CENTERS[lane], lane };
    playSaveBubbleSound(false);
    showToast('stage', 'Time bubble set! Press B again to snap back to it.');
    updateTimeVisuals(0);
    updateTimeDock();
    return true;
  }

  // H / black hole button: once per ride, swallow every rival for 10 seconds.
  function activateBlackHole() {
    if (state.runClass !== 'time_master' || state.mode !== 'racing') return false;
    const adminUlt = billyAdminUltActive('time_master');
    if (adminUlt) {
      // Admin Abuse: once-per-ride ultimates become a 10 s cooldown.
      if (state.billyUltCooldown > 0 || state.blackHole) return false;
      state.billyUltCooldown = BILLY_ULT_COOLDOWN;
    } else {
      if (state.blackHoleUsed || state.blackHole) return false;
      state.blackHoleUsed = true;
    }
    state.blackHole = { timeLeft: TIME_BLACKHOLE_DURATION };
    state.bots.forEach((bot, i) => {
      if (bot.sucked) return;
      bot.sucked = true;
      bot.suckT = 0;
      bot.suckStartS = bot.s;
      bot.suckStartX = bot.xOffset;
      bot.suckAngle = (i / state.bots.length) * Math.PI * 2 + rand(-0.4, 0.4);
      bot.speed = 0;
      bot.steerDir = 0;
      bot.steerVisual = 0;
    });
    state.shake = Math.max(state.shake, 0.35);
    state.hud.nearest = '';
    playBlackHoleSound();
    showToast('stage', `Black Hole! All rivals sucked in for ${TIME_BLACKHOLE_DURATION} seconds!`);
    updateTimeVisuals(0);
    updateTimeDock();
    return true;
  }

  function updateTimeVisuals(dt) {
    const time = state.visualTime;

    if (gfx.timeBubble) {
      const spot = state.saveSpot;
      if (spot) {
        gfx.timeBubble.visible = true;
        gfx.timeBubble.position.set(roadX(spot.s) + spot.xOffset, roadY(spot.s) + 1.15, -spot.s);
        const pulse = 1 + Math.sin(time * 4.2) * 0.05;
        const children = gfx.timeBubble.children;
        children[0].scale.setScalar(pulse);
        children[1].scale.setScalar(pulse * 1.04);
        children[1].rotation.z = time * 1.2;
        children[2].position.y = Math.sin(time * 3) * 0.18;
      } else {
        gfx.timeBubble.visible = false;
      }
    }

    if (gfx.blackHole) {
      if (state.blackHole) {
        const s = player.s + 26;
        gfx.blackHole.visible = true;
        gfx.blackHole.position.set(roadX(s), roadY(s) + 3.6, -s);
        gfx.blackHole.rotation.y = time * 0.45;
        gfx.blackHole.scale.setScalar(0.92 + Math.sin(time * 3.1) * 0.06);
        gfx.blackHole.children[1].rotation.z = time * 2.6;
        gfx.blackHole.children[2].rotation.z = -time * 1.9;
      } else {
        gfx.blackHole.visible = false;
      }
    }

    if (dom.shell) {
      dom.shell.classList.toggle('is-time-slow', state.timeSlowLeft > 0);
      dom.shell.classList.toggle('is-blackhole', Boolean(state.blackHole));
      dom.shell.classList.toggle('is-warping', state.warpFlash > 0);
    }
  }

  function updateTimeDock() {
    if (!dom.timeDock) return;
    const isTimeMaster = state.runClass === 'time_master';
    dom.timeDock.hidden = !isTimeMaster;
    if (!isTimeMaster) return;

    const racing = state.mode === 'racing';
    const blocked = state.paused || !state.active;

    // Slow Time (T)
    const slowActive = state.timeSlowLeft > 0;
    const slowCooling = state.timeSlowCooldown > 0;
    dom.timeSlowBtn.disabled = blocked || !racing || slowCooling;
    dom.timeSlowBtn.classList.toggle('is-active', slowActive);
    dom.timeSlowBtn.classList.toggle('is-counting', slowActive || slowCooling);
    dom.timeSlowBtn.classList.toggle('is-cooling', slowCooling && !slowActive);
    dom.timeSlowCd.textContent = slowActive ? String(Math.ceil(state.timeSlowLeft)) : slowCooling ? String(Math.ceil(state.timeSlowCooldown)) : '';
    dom.timeSlowBtn.setAttribute('aria-label', slowActive
      ? `Slow time active, ${Math.ceil(state.timeSlowLeft)} seconds left`
      : slowCooling ? `Slow time cooling down, ${Math.ceil(state.timeSlowCooldown)} seconds left` : 'Slow time (T)');

    // Warp (W)
    const warpCooling = state.warpCooldown > 0;
    dom.timeWarpBtn.disabled = blocked || !racing || warpCooling;
    dom.timeWarpBtn.classList.toggle('is-counting', warpCooling);
    dom.timeWarpCd.textContent = warpCooling ? String(Math.ceil(state.warpCooldown)) : '';
    dom.timeWarpBtn.setAttribute('aria-label', warpCooling ? `Warp cooling down, ${Math.ceil(state.warpCooldown)} seconds left` : 'Warp 100 metres (W)');

    // Save Spot (B)
    const armed = Boolean(state.saveSpot);
    const saveCounting = !armed && state.saveCooldown > 0;
    const canRecall = armed && (state.mode === 'racing' || state.mode === 'falling' || state.mode === 'crashed');
    dom.timeSaveBtn.disabled = blocked || !(canRecall || (racing && state.saveCooldown <= 0));
    dom.timeSaveBtn.classList.toggle('is-armed', canRecall);
    dom.timeSaveBtn.classList.toggle('is-counting', saveCounting);
    dom.timeSaveCd.textContent = saveCounting ? String(Math.ceil(state.saveCooldown)) : '';
    dom.timeSaveBtn.setAttribute('aria-label', armed ? 'Recall to save spot (B)' : 'Set save spot (B)');
    dom.timeSaveBtn.title = armed ? 'Recall to save spot — B' : 'Set save spot — B';

    // Black Hole (H) — Admin Abuse turns the once-per-ride use into a 10 s cooldown.
    const holeActive = Boolean(state.blackHole);
    const adminUlt = billyAdminUltActive('time_master');
    const holeUsed = adminUlt ? false : state.blackHoleUsed;
    const ultCooling = adminUlt && state.billyUltCooldown > 0;
    dom.timeHoleBtn.disabled = blocked || !racing || holeUsed || ultCooling || (adminUlt && holeActive);
    dom.timeHoleBtn.classList.toggle('is-active', holeActive);
    dom.timeHoleBtn.classList.toggle('is-spent', holeUsed && !holeActive);
    dom.timeHoleBtn.classList.toggle('is-counting', holeActive || (holeUsed && !holeActive) || (ultCooling && !holeActive));
    dom.timeHoleCd.textContent = holeActive
      ? String(Math.ceil(state.blackHole.timeLeft))
      : holeUsed ? '×'
        : ultCooling ? String(Math.ceil(state.billyUltCooldown)) : '';
    dom.timeHoleBtn.setAttribute('aria-label', holeActive
      ? `Black hole active, ${Math.ceil(state.blackHole.timeLeft)} seconds left`
      : adminUlt
        ? (ultCooling ? `Black hole cooling down, ${Math.ceil(state.billyUltCooldown)} seconds left` : 'Black hole — 10 second cooldown (H)')
        : holeUsed ? 'Black hole already used this ride' : 'Black hole — once per ride (H)');
  }

  /* ---------- Troll: prank swap, portal trap, three-step charge ---------- */

  function shatterLandingObstacles(targetS, ahead = 2) {
    for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
      const obs = state.obstacles[i];
      if (obs.s > targetS - obs.halfLength - CAR_HALF_LENGTH - ahead &&
          obs.s < targetS + obs.halfLength + CAR_HALF_LENGTH + ahead &&
          Math.abs(player.xOffset - LANE_CENTERS[obs.lane]) < obs.halfWidth + CAR_HALF_WIDTH + 0.45) {
        breakObstacle(obs);
      }
    }
  }

  function updateTrollTimers(dt) {
    if (state.trollSwapCooldown > 0) state.trollSwapCooldown = Math.max(0, state.trollSwapCooldown - dt);
    if (state.trollPortalCooldown > 0) state.trollPortalCooldown = Math.max(0, state.trollPortalCooldown - dt);
    if (state.trollFreezeLeft > 0) state.trollFreezeLeft = Math.max(0, state.trollFreezeLeft - dt);
    if (state.trollCapLeft > 0) {
      state.trollCapLeft = Math.max(0, state.trollCapLeft - dt);
      // The rainbow charge lasts exactly as long as the 50 km/h cap.
      if (state.trollCapLeft === 0 && state.trollCharge >= 3) state.trollCharge = 0;
    }
  }

  function cleanupTrollAbilities() {
    state.trollSwapCooldown = 0;
    state.trollPortal = null;
    state.trollPortalCooldown = 0;
    state.trollCharge = 0;
    state.trollFreezeLeft = 0;
    state.trollCapLeft = 0;
    if (gfx.trollPortal) gfx.trollPortal.visible = false;
  }

  // E: every rival is knocked 100 m back while the Troll jumps 1000 m ahead.
  function activateTrollSwap() {
    if (state.runClass !== 'troll' || state.mode !== 'racing' || state.trollSwapCooldown > 0) return false;
    state.trollSwapCooldown = TROLL_SWAP_COOLDOWN;
    state.warpFlash = 0.4;
    state.invuln = Math.max(state.invuln, 1.2);
    const target = player.s + TROLL_SWAP_AHEAD;

    for (const bot of state.bots) {
      if (bot.sucked) continue;
      bot.s = Math.max(0, bot.s - TROLL_SWAP_BACK);
      bot.speed = Math.min(bot.speed, 24);
      bot.stopLimit = null;
      bot.thinkTimer = rand(0.05, 0.16);
    }

    player.s = target;
    shatterLandingObstacles(target, 10);
    ensureCourse();
    poseCar(player.car, player.s, player.xOffset, {});
    for (const wheel of player.car.wheels) wheel.rotation.x = 0;
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    updateHud(true);
    playTrollSwapSound();
    showToast('stage', `Prank Swap! Rivals knocked back ${TROLL_SWAP_BACK} m, you jumped ${TROLL_SWAP_AHEAD} m ahead!`);
    updateTimeVisuals(0);
    updateTrollVisuals(0);
    updateTrollDock();
    return true;
  }

  // Q: first press drops a portal marker; second press yanks every rival to it
  // while the Troll ends up right back where they were (with a short shield).
  function triggerTrollPortal() {
    const portal = state.trollPortal;
    if (!portal) return false;
    state.trollPortal = null;
    state.trollPortalCooldown = TROLL_PORTAL_COOLDOWN;
    state.warpFlash = 0.35;
    state.invuln = Math.max(state.invuln, 1.0);
    const lanes = shuffle(Array.from({ length: LANE_COUNT }, (_, i) => i));

    state.bots.forEach((bot, i) => {
      if (bot.sucked) return;
      const lane = lanes[i % lanes.length];
      bot.lane = lane;
      bot.targetLane = lane;
      bot.xOffset = LANE_CENTERS[lane];
      bot.steerDir = 0;
      bot.steerVisual = 0;
      bot.pitchDyn = 0;
      bot.s = Math.max(0, portal.s - i * 2.2 + rand(-0.6, 0.6));
      bot.speed = 10 + rand(0, 3);
      bot.stopLimit = null;
      bot.laneCooldown = rand(0.25, 0.5);
      bot.thinkTimer = rand(0.05, 0.16);
      bot.stunTimer = 0.3;
      bot.bumpCooldown = 0.4;
      bot.lapseLeft = 0;
      bot.hazardRollS = 0;
      poseCar(bot.car, bot.s, bot.xOffset, {});
      for (const wheel of bot.car.wheels) wheel.rotation.x = 0;
    });

    ensureCourse();
    poseCar(player.car, player.s, player.xOffset, {});
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    updateHud(true);
    playTrollPortalSound(true);
    showToast('stage', 'Prank Portal! Rivals yanked to your marker — you are back where you were.');
    updateTimeVisuals(0);
    updateTrollVisuals(0);
    updateTrollDock();
    return true;
  }

  function activateTrollPortal() {
    if (state.runClass !== 'troll' || state.mode !== 'racing') return false;
    if (state.trollPortal) return triggerTrollPortal();
    if (state.trollPortalCooldown > 0) return false;
    const lane = clamp(Math.round(player.xOffset / LANE_WIDTH + 3), 0, LANE_COUNT - 1);
    state.trollPortal = { s: player.s, xOffset: player.xOffset, lane };
    playTrollPortalSound(false);
    showToast('stage', 'Portal set! Press Q again to yank every rival back to it.');
    updateTrollVisuals(0);
    updateTrollDock();
    return true;
  }

  // R: three-step charged move.
  //   1/3 spawns obstacles in front of every rival,
  //   2/3 freezes all rivals for 10 s,
  //   3/3 caps every rival at 50 km/h for 15 s and turns the button rainbow.
  function activateTrollCharge() {
    if (state.runClass !== 'troll' || state.mode !== 'racing') return false;
    if (state.trollCharge >= 3) return false;
    state.trollCharge += 1;
    const level = state.trollCharge;

    if (level === 1) {
      let spawned = 0;
      state.bots.forEach((bot, i) => {
        if (bot.sucked) return;
        let lane = bot.targetLane;
        if (Math.abs(bot.xOffset - LANE_CENTERS[lane]) > 2.1) {
          lane = clamp(Math.round(bot.xOffset / LANE_WIDTH + 3), 0, LANE_COUNT - 1);
        }
        const s = bot.s + 7 + (i % 2) * 2;
        // Never drop our own trap right on top of the player.
        if (Math.abs(s - player.s) < 12 && Math.abs(LANE_CENTERS[lane] - player.xOffset) < 2.6) {
          lane = (lane + 3) % LANE_COUNT;
        }
        createObstacle(i % 2 === 0 ? 'roadblock' : 'rock', s, lane);
        spawned += 1;
      });
      playTrollChargeSound(1);
      showToast('stage', `Troll Charge 1/3 — obstacles spawned in front of ${spawned} rivals!`);
    } else if (level === 2) {
      state.trollFreezeLeft = TROLL_FREEZE_DURATION;
      for (const bot of state.bots) {
        bot.speed = 0;
        bot.steerDir = 0;
        bot.lapseLeft = 0;
      }
      playTrollChargeSound(2);
      showToast('stage', `Troll Charge 2/3 — all rivals stopped for ${TROLL_FREEZE_DURATION} seconds!`);
    } else {
      state.trollCapLeft = TROLL_CAP_DURATION;
      for (const bot of state.bots) {
        if (bot.speed > TROLL_CAP_SPEED) bot.speed = TROLL_CAP_SPEED;
      }
      playTrollChargeSound(3);
      showToast('stage', `Troll Charge 3/3 — rivals capped at ${TROLL_CAP_KMH} km/h for ${TROLL_CAP_DURATION} seconds!`);
    }

    updateTrollVisuals(0);
    updateTrollDock();
    return true;
  }

  function updateTrollVisuals(dt) {
    const time = state.visualTime;
    if (gfx.trollPortal) {
      const p = state.trollPortal;
      if (p) {
        gfx.trollPortal.visible = true;
        gfx.trollPortal.position.set(roadX(p.s) + p.xOffset, roadY(p.s), -p.s);
        gfx.trollPortal.children[0].rotation.z = time * 1.9;
        gfx.trollPortal.children[1].rotation.z = -time * 2.7;
        gfx.trollPortal.children[0].scale.setScalar(1 + Math.sin(time * 5.2) * 0.06);
        gfx.trollPortal.children[1].scale.setScalar(1 + Math.sin(time * 5.2 + 1.2) * 0.12);
        gfx.trollPortal.children[2].material.opacity = 0.14 + 0.07 * Math.sin(time * 4.4);
      } else {
        gfx.trollPortal.visible = false;
      }
    }
  }

  function updateTrollDock() {
    if (!dom.trollDock) return;
    const isTroll = state.runClass === 'troll';
    dom.trollDock.hidden = !isTroll;
    if (!isTroll) return;

    const racing = state.mode === 'racing';
    const blocked = state.paused || !state.active;

    // Prank Swap (E)
    const swapCooling = state.trollSwapCooldown > 0;
    dom.trollSwapBtn.disabled = blocked || !racing || swapCooling;
    dom.trollSwapBtn.classList.toggle('is-counting', swapCooling);
    dom.trollSwapCd.textContent = swapCooling ? String(Math.ceil(state.trollSwapCooldown)) : '';
    dom.trollSwapBtn.setAttribute('aria-label', swapCooling
      ? `Prank Swap cooling down, ${Math.ceil(state.trollSwapCooldown)} seconds left`
      : 'Prank Swap: rivals back 100 m, you forward 1000 m (E)');

    // Portal trap (Q)
    const armed = Boolean(state.trollPortal);
    const portalCooling = !armed && state.trollPortalCooldown > 0;
    dom.trollPortalBtn.disabled = blocked || !racing || portalCooling;
    dom.trollPortalBtn.classList.toggle('is-armed', armed);
    dom.trollPortalBtn.classList.toggle('is-counting', portalCooling);
    dom.trollPortalCd.textContent = portalCooling ? String(Math.ceil(state.trollPortalCooldown)) : '';
    dom.trollPortalBtn.setAttribute('aria-label', armed
      ? 'Trigger portal: yank rivals back to your marker (Q)'
      : portalCooling ? `Portal recharging, ${Math.ceil(state.trollPortalCooldown)} seconds left` : 'Set portal (Q)');
    dom.trollPortalBtn.title = armed ? 'Trigger portal — yank rivals back (Q)' : 'Set portal — Q';

    // Charged move (R)
    const charge = state.trollCharge;
    const rainbow = charge >= 3 && state.trollCapLeft > 0;
    dom.trollChargeBtn.disabled = blocked || !racing || rainbow;
    dom.trollChargeBtn.classList.toggle('is-c1', charge >= 1);
    dom.trollChargeBtn.classList.toggle('is-c2', charge >= 2);
    dom.trollChargeBtn.classList.toggle('is-c3', charge >= 3);
    dom.trollChargeBtn.classList.toggle('is-rainbow', rainbow);
    dom.trollChargeBtn.classList.toggle('is-counting', rainbow);
    dom.trollChargeCd.textContent = rainbow ? String(Math.ceil(state.trollCapLeft)) : '';
    dom.trollChargeBtn.setAttribute('aria-label', rainbow
      ? `Troll charge 3 of 3, rainbow active, ${Math.ceil(state.trollCapLeft)} seconds left`
      : `Troll charge ${charge} of 3 (R)`);
  }

  /* ---------- The Singularity: aura, void bridge, gravity whip, apocalypse warp ---------- */

  function updateSingularityTimers(dt) {
    if (state.gravityWhipCooldown > 0) state.gravityWhipCooldown = Math.max(0, state.gravityWhipCooldown - dt);
    if (state.singularitySurgeLeft > 0) {
      state.singularitySurgeLeft = Math.max(0, state.singularitySurgeLeft - dt);
      if (state.singularitySurgeLeft > 0) state.boostFx = Math.max(state.boostFx, 0.55);
    }
  }

  function gainSingularityBoost(amount) {
    if (state.runClass !== 'singularity') return;
    state.singularityBoost = Math.min(100, state.singularityBoost + amount);
    if (state.singularityBoost >= 100) {
      state.singularityBoost = 0;
      state.singularitySurgeLeft = Math.max(state.singularitySurgeLeft, SINGULARITY_SURGE_DURATION);
      state.boostFx = Math.max(state.boostFx, 0.8);
      playSingularitySurgeSound();
      showToast('stage', `Boost full! Singularity Surge — ${Math.round((SINGULARITY_SURGE_MULT - 1) * 100)}% faster for ${SINGULARITY_SURGE_DURATION} s!`);
    }
  }

  // Passive: Event Horizon Aura shreds every hazard within 20 m into dark matter,
  // charging the boost bar.
  function updateSingularityAura() {
    if (state.runClass !== 'singularity' || state.mode !== 'racing') return;
    const r2 = SINGULARITY_AURA_RADIUS * SINGULARITY_AURA_RADIUS;
    for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
      const obs = state.obstacles[i];
      const ds = obs.s - player.s;
      const dx = LANE_CENTERS[obs.lane] - player.xOffset;
      if (!(ds * ds + dx * dx <= r2)) continue;
      breakObstacle(obs, true);
      gainSingularityBoost(SINGULARITY_BOOST_PER_HAZARD);
    }
  }

  function startBotFling(bot, kind, index) {
    if (bot.sucked || bot.flung) return;
    bot.flung = true;
    bot.flingKind = kind;
    bot.flingTime = 0;
    bot.flingStartS = bot.s;
    bot.flingStartX = bot.xOffset;
    bot.flingAngle = (index / Math.max(1, state.bots.length)) * Math.PI * 2 + rand(-0.4, 0.4);
    bot.flingLaunched = false;
    bot.flingBaseX = 0;
    bot.flingBaseY = 0;
    bot.flingBaseZ = 0;
    bot.flingBaseT = 0;
    bot.speed = 0;
    bot.steerDir = 0;
    bot.steerVisual = 0;
    bot.stopLimit = null;
    bot.lapseLeft = 0;
  }

  function swallowBot(bot, index) {
    startBotFling(bot, 'swallow', index);
  }

  function respawnWhippedBot(bot, index) {
    bot.flung = false;
    bot.flingKind = '';
    bot.flingTime = 0;
    bot.flingLaunched = false;
    bot.car.root.visible = true;
    bot.car.root.scale.setScalar(1);
    bot.car.root.rotation.set(0, 0, 0);
    bot.car.tilt.rotation.set(0, 0, 0);
    let lane = (index * 2 + 1) % LANE_COUNT;
    if (lane === player.targetLane) lane = (lane + 1) % LANE_COUNT;
    bot.lane = lane;
    bot.targetLane = lane;
    bot.xOffset = LANE_CENTERS[lane];
    bot.s = Math.max(0, player.s - 62 - index * 8);
    bot.speed = 9 + rand(0, 3);
    bot.bumpCooldown = 0.6;
    bot.stunTimer = 0.2;
    bot.laneCooldown = rand(0.25, 0.5);
    bot.thinkTimer = rand(0.05, 0.16);
    bot.lapseLeft = 0;
    bot.lapseTimer = rand(4, 8);
    bot.hazardRollS = 0;
    bot.launchDelay = 0;
    bot.stopLimit = null;
    poseCar(bot.car, bot.s, bot.xOffset, {});
    for (const wheel of bot.car.wheels) wheel.rotation.x = 0;
  }

  function clearFlingStates(respawnBots = false) {
    state.bots.forEach((bot, i) => {
      if (!bot.flung) return;
      // Rivals deleted by DeepSeek ("smite") and Sid's Lock-In Ram ("ram")
      // stay gone unless their own class cleanup asks for them back.
      if (respawnBots && bot.flingKind !== 'ram' && bot.flingKind !== 'smite') {
        respawnWhippedBot(bot, i);
        return;
      }
      bot.flung = false;
      bot.flingKind = '';
      bot.flingTime = 0;
      bot.flingLaunched = false;
      bot.car.root.visible = true;
      bot.car.root.scale.setScalar(1);
      bot.car.root.rotation.set(0, 0, 0);
      bot.car.tilt.rotation.set(0, 0, 0);
    });
  }

  function cleanupSingularityAbilities(respawnBots = false) {
    state.singularityBoost = 0;
    state.singularitySurgeLeft = 0;
    state.gravityWhipCooldown = 0;
    state.apocalypseUsed = false;
    state.apocalypseHole = null;
    state.onVoidBridge = false;
    clearFlingStates(respawnBots);
    if (gfx.singAura) gfx.singAura.visible = false;
    if (gfx.voidBridge) gfx.voidBridge.group.visible = false;
    if (gfx.apocalypseHole) gfx.apocalypseHole.visible = false;
    if (dom.shell) dom.shell.classList.remove('is-singularity-surge');
  }

  // G: Gravity Whip — yanks every rival within 250 m toward the rear bumper,
  // steals half of their speed as a surge, then flings them off the cliff.
  function activateGravityWhip() {
    if (state.runClass !== 'singularity' || state.mode !== 'racing' || state.gravityWhipCooldown > 0) return false;
    state.gravityWhipCooldown = GRAVITY_WHIP_COOLDOWN;
    state.warpFlash = 0.35;
    let stolen = 0;
    let count = 0;

    state.bots.forEach((bot, i) => {
      if (bot.sucked || bot.flung) return;
      if (Math.abs(bot.s - player.s) > GRAVITY_WHIP_RANGE) return;
      const take = bot.speed * 0.5;
      stolen += take;
      bot.speed -= take;
      startBotFling(bot, 'whip', i);
      count += 1;
    });

    if (stolen > 0) {
      const cap = getMaxSpeed() * SINGULARITY_SURGE_MULT;
      player.speed = Math.min(cap, player.speed + stolen);
      state.singularitySurgeLeft = Math.max(state.singularitySurgeLeft, GRAVITY_WHIP_SURGE);
      state.boostFx = Math.max(state.boostFx, 0.9);
    }

    playGravityWhipSound(count > 0);
    if (count > 0) {
      showToast('stage', `Gravity Whip! ${count} rival${count === 1 ? '' : 's'} yanked to your bumper, robbed of half their speed and flung off the cliff!`);
    } else {
      showToast('stage', 'Gravity Whip! No rivals were within range.');
    }
    updateTimeVisuals(0);
    updateSingularityVisuals(0);
    updateSingularityDock();
    updateSingularityHud();
    return true;
  }

  // X: Apocalypse Warp — tears a wormhole forward 300 m and leaves a huge
  // black hole behind that swallows every rival who tries to follow.
  function activateApocalypseWarp() {
    if (state.runClass !== 'singularity' || state.mode !== 'racing') return false;
    const adminUlt = billyAdminUltActive('singularity');
    if (adminUlt) {
      // Admin Abuse: Apocalypse Warp becomes a 10 s cooldown instead of once per ride.
      if (state.billyUltCooldown > 0) return false;
      state.billyUltCooldown = BILLY_ULT_COOLDOWN;
    } else {
      if (state.apocalypseUsed) return false;
      state.apocalypseUsed = true;
    }
    state.warpFlash = 0.5;
    state.invuln = Math.max(state.invuln, 1.3);
    const origin = player.s;
    const target = origin + APOCALYPSE_WARP_DISTANCE;

    player.s = target;
    shatterLandingObstacles(target, 12);
    ensureCourse();
    state.apocalypseHole = { s: origin + 2 };
    const hs = state.apocalypseHole.s;
    state.bots.forEach((bot, i) => {
      if (bot.sucked || bot.flung) return;
      if (bot.s > hs - APOCALYPSE_HOLE_TRIGGER_BACK && bot.s < hs + APOCALYPSE_HOLE_TRIGGER_AHEAD) {
        swallowBot(bot, i);
      }
    });

    poseCar(player.car, player.s, player.xOffset, {});
    for (const wheel of player.car.wheels) wheel.rotation.x = 0;
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    state.hud.nearest = '';
    updateHud(true);
    playApocalypseSound();
    showToast('stage', 'Apocalypse Warp! Wormhole torn open — every rival behind will be swallowed!');
    updateTimeVisuals(0);
    updateSingularityVisuals(0);
    updateSingularityDock();
    updateSingularityHud();
    return true;
  }

  function updateSingularityVisuals(dt) {
    const time = state.visualTime;
    const isSing = state.runClass === 'singularity';
    const activeScene = isSing && state.mode !== 'gameover' && state.mode !== 'idle';
    const surge = state.singularitySurgeLeft > 0;

    if (gfx.singAura) {
      if (activeScene) {
        gfx.singAura.visible = true;
        gfx.singAura.position.set(roadX(player.s) + player.xOffset, roadY(player.s) + 1.0, -player.s);
        const auraScale = (surge ? 1.12 : 1) + Math.sin(time * 4.6) * 0.045;
        gfx.singAura.children[0].rotation.z = time * 2.3;
        gfx.singAura.children[1].rotation.z = -time * 3.1;
        gfx.singAura.children[2].rotation.z = time * 0.6;
        gfx.singAura.children[2].scale.setScalar(auraScale);
        for (let i = 3; i < gfx.singAura.children.length; i += 1) {
          const shard = gfx.singAura.children[i];
          const ph = shard.userData.phase + (time / 0.01) * 0.026;
          const rad = 2.25 + Math.sin(time * 3 + i) * 0.25;
          shard.position.set(Math.cos(ph) * rad, Math.sin(ph * 1.7 + i) * 0.45 + 0.15, Math.sin(ph) * rad);
          shard.rotation.set(time * 2 + i, time * 3, 0);
        }
      } else {
        gfx.singAura.visible = false;
      }
    }

    let onBridge = false;
    if (gfx.voidBridge) {
      const bridge = gfx.voidBridge;
      onBridge = isSing && state.mode !== 'gameover' && state.mode !== 'idle' && player.targetLane >= LANE_COUNT;
      bridge.group.visible = onBridge;
      if (onBridge) {
        const baseSeg = Math.floor(player.s / 8);
        for (let i = 0; i < bridge.segments.length; i += 1) {
          const s = (baseSeg + i - 6) * 8;
          const seg = bridge.segments[i];
          seg.position.set(roadX(s) + 21, roadY(s) - 0.16, -s);
          seg.rotation.y = -Math.atan(roadDX(s));
        }
      }
    }
    state.onVoidBridge = onBridge;

    if (gfx.apocalypseHole) {
      const hole = state.apocalypseHole;
      if (hole) {
        gfx.apocalypseHole.visible = true;
        gfx.apocalypseHole.position.set(roadX(hole.s), roadY(hole.s) + 4.6, -hole.s);
        gfx.apocalypseHole.rotation.y = time * 0.35;
        gfx.apocalypseHole.scale.setScalar(0.94 + Math.sin(time * 2.8) * 0.06);
        gfx.apocalypseHole.children[1].rotation.z = time * 2.1;
        gfx.apocalypseHole.children[2].rotation.z = -time * 1.6;
        gfx.apocalypseHole.children[3].rotation.z = time * 2.7;
      } else {
        gfx.apocalypseHole.visible = false;
      }
    }

    if (dom.shell) dom.shell.classList.toggle('is-singularity-surge', Boolean(surge) && activeScene);
  }

  function updateSingularityDock() {
    if (!dom.singDock) return;
    const isSing = state.runClass === 'singularity';
    dom.singDock.hidden = !isSing;
    if (!isSing) return;

    const racing = state.mode === 'racing';
    const blocked = state.paused || !state.active;

    const whipCooling = state.gravityWhipCooldown > 0;
    dom.singWhipBtn.disabled = blocked || !racing || whipCooling;
    dom.singWhipBtn.classList.toggle('is-counting', whipCooling);
    dom.singWhipCd.textContent = whipCooling ? String(Math.ceil(state.gravityWhipCooldown)) : '';
    dom.singWhipBtn.setAttribute('aria-label', whipCooling
      ? `Gravity Whip cooling down, ${Math.ceil(state.gravityWhipCooldown)} seconds left`
      : 'Gravity Whip (G)');

    const adminUlt = billyAdminUltActive('singularity');
    const ultCooling = adminUlt && state.billyUltCooldown > 0;
    const used = adminUlt ? false : state.apocalypseUsed;
    dom.singWarpBtn.disabled = blocked || !racing || used || ultCooling;
    dom.singWarpBtn.classList.toggle('is-spent', used);
    dom.singWarpBtn.classList.toggle('is-counting', used || ultCooling);
    dom.singWarpCd.textContent = used ? '×' : ultCooling ? String(Math.ceil(state.billyUltCooldown)) : '';
    dom.singWarpBtn.setAttribute('aria-label', ultCooling
      ? `Apocalypse Warp cooling down, ${Math.ceil(state.billyUltCooldown)} seconds left`
      : used
        ? 'Apocalypse Warp already used this ride'
        : adminUlt ? 'Apocalypse Warp — 10 second cooldown (X)' : 'Apocalypse Warp — once per ride (X)');
  }

  function updateSingularityHud() {
    if (!dom.speedBoostRow) return;
    const isSing = state.runClass === 'singularity';
    dom.speedBoostRow.hidden = !isSing;
    if (!isSing) return;
    const surge = state.singularitySurgeLeft > 0;
    const pct = surge ? 100 : Math.round(state.singularityBoost);
    dom.boostFill.style.width = `${pct}%`;
    dom.boostTrack.setAttribute('aria-valuenow', String(pct));
    dom.speedBoostRow.classList.toggle('is-surge', surge);
    dom.boostValue.textContent = surge ? `SURGE ${Math.ceil(state.singularitySurgeLeft)}s` : `${pct}%`;
  }

  /* ---------- Sid: taunt, Lock In Music, I'm Not Ur Friend, Bro I Suck ---------- */

  function updateSidTimers(dt) {
    if (state.sidTauntCooldown > 0) state.sidTauntCooldown = Math.max(0, state.sidTauntCooldown - dt);
    if (state.sidFriendCooldown > 0) state.sidFriendCooldown = Math.max(0, state.sidFriendCooldown - dt);

    if (state.sidSabotage) {
      if (state.mode !== 'racing') {
        // Fell or crashed mid-prank: the prank is simply cancelled.
        state.sidSabotage = null;
      } else {
        const sab = state.sidSabotage;
        sab.timeLeft -= dt;
        sab.spawnTimer -= dt;
        let guard = 0;
        while (sab.spawnTimer <= 0 && sab.timeLeft > 0 && guard < 4) {
          sab.spawnTimer += SID_SABOTAGE_INTERVAL;
          spawnSidSabotageObstacle(sab);
          guard += 1;
        }
        if (sab.timeLeft <= 0) finishSidSabotage();
      }
    }

    // Locked-in music: a soft looping synth melody while Lock In Music is active.
    if (state.sidLockedIn && audio.ready && audio.ctx && audio.ctx.state === 'running' && state.mode === 'racing') {
      state.sidMusicBeat -= dt;
      if (state.sidMusicBeat <= 0) {
        state.sidMusicBeat += 0.22;
        const seq = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 880];
        const idx = state.sidMusicStep % seq.length;
        beep(seq[idx], 0.17, 0.032, 'triangle');
        if (idx % 4 === 0) beep(seq[idx] / 2, 0.22, 0.028, 'sine');
        state.sidMusicStep += 1;
      }
    } else {
      state.sidMusicBeat = 0;
    }
  }

  function cleanupSidAbilities(respawnBots = false) {
    if (state.sidSabotage) {
      if (respawnBots && state.mode === 'racing') restoreSidSabotageSpot(state.sidSabotage);
      state.sidSabotage = null;
    }
    state.sidLockedIn = false;
    state.sidLockAttempts = 0;
    state.sidTauntCooldown = 0;
    state.sidFriendCooldown = 0;
    state.sidFriendLockUsed = false;
    state.sidBroActive = false;
    state.sidMusicBeat = 0;
    state.sidMusicStep = 0;
    state.bots.forEach((bot, i) => {
      bot.sidStunLeft = 0;
      if (respawnBots && bot.flung && bot.flingKind === 'ram') respawnWhippedBot(bot, i);
    });
    if (dom.shell) dom.shell.classList.remove('is-sid-locked');
  }

  // Z: Haha EZ U Suck — taunts and stuns recently passed rivals for 10 seconds.
  // While LOCKED IN it needs no pass and stuns every rival on the track.
  function sidTauntTargets() {
    if (state.sidLockedIn) return state.bots.filter((bot) => !botOut(bot));
    return state.bots.filter((bot) => !botOut(bot) && bot.s < player.s - 0.5 && player.s - bot.s <= SID_TAUNT_RANGE);
  }

  function activateSidTaunt() {
    if (state.runClass !== 'sid' || state.mode !== 'racing' || state.sidTauntCooldown > 0) return false;
    const targets = sidTauntTargets();
    const locked = state.sidLockedIn;
    if (!targets.length) {
      showToast('stage', locked ? 'No rivals left to taunt!' : 'Pass a rival first, then press Z to taunt them!');
      updateSidDock();
      return false;
    }
    for (const bot of targets) {
      bot.sidStunLeft = SID_TAUNT_STUN;
      bot.speed = 0;
      bot.steerDir = 0;
      bot.steerVisual = 0;
      bot.lapseLeft = 0;
      bot.stopLimit = null;
    }
    state.sidTauntCooldown = SID_TAUNT_COOLDOWN;
    playSidTauntSound(locked);
    if (locked) {
      showToast('stage', `Haha EZ u suck! LOCKED IN — taunted and stunned ${targets.length} rival${targets.length === 1 ? '' : 's'} for ${SID_TAUNT_STUN} seconds (no pass needed)!`);
    } else {
      showToast('stage', `Haha EZ u suck! Taunted and stunned ${targets.length} passed rival${targets.length === 1 ? '' : 's'} for ${SID_TAUNT_STUN} seconds!`);
    }
    updateSidDock();
    return true;
  }

  function spawnSidSabotageObstacle(sab) {
    const bot = sab.bot;
    if (!bot || botOut(bot)) return;
    let lane = clamp(bot.targetLane, 0, LANE_COUNT - 1);
    if (Math.abs(bot.xOffset - LANE_CENTERS[lane]) > 2.2) {
      lane = clamp(Math.round(bot.xOffset / LANE_WIDTH + 3), 0, LANE_COUNT - 1);
    }
    const s = bot.s + 5.5 + rand(0, 2);
    // Don't drop the player's own trap on top of them.
    if (Math.abs(s - player.s) < 12 && Math.abs(LANE_CENTERS[lane] - player.xOffset) < 2.6) {
      lane = (lane + 3) % LANE_COUNT;
    }
    createObstacle(sab.count % 2 === 0 ? 'roadblock' : 'rock', s, lane);
    sab.count += 1;
  }

  function restoreSidSabotageSpot(sab) {
    if (!sab || !sab.ret) return;
    const r = sab.ret;
    state.invuln = Math.max(state.invuln, 1.2);
    state.warpFlash = 0.35;
    const p = player;
    p.s = r.s;
    p.targetLane = r.targetLane;
    p.lane = r.lane;
    p.xOffset = r.xOffset;
    p.speed = 0;
    p.steerDir = 0;
    p.steerVisual = 0;
    p.pitchDyn = 0;
    p.lastAccel = 0;
    p.car.tilt.visible = true;
    if (p.car.flames) p.car.flames.visible = false;
    poseCar(p.car, p.s, p.xOffset, {});
    for (const wheel of p.car.wheels) wheel.rotation.x = 0;
    shatterLandingObstacles(p.s, 6);
    ensureCourse();
    clearInputs();
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    state.hud.nearest = '';
    updateHud(true);
  }

  function finishSidSabotage() {
    const sab = state.sidSabotage;
    if (!sab) return;
    state.sidSabotage = null;
    if (state.mode !== 'racing') return;
    restoreSidSabotageSpot(sab);
    playSidTeleportSound(false);
    showToast('stage', 'Back to where you were! Sid is nobody’s friend.');
    updateTimeVisuals(0);
    updateSidDock();
  }

  // Lock-in variation of I'm Not Ur Friend: ram a random rival off the cliff,
  // removing them from the ride. Only usable once per ride.
  function sidLockInRam() {
    const candidates = state.bots.filter((bot) => !botOut(bot));
    if (!candidates.length) {
      showToast('stage', 'No rivals left to ram!');
      return false;
    }
    const bot = candidates[Math.floor(Math.random() * candidates.length)];
    const bi = state.bots.indexOf(bot);
    if (billyAdminUltActive('sid')) {
      // Admin Abuse: Lock-In Ram becomes a 10 s cooldown instead of once per ride.
      state.billyUltCooldown = BILLY_ULT_COOLDOWN;
    } else {
      state.sidFriendLockUsed = true;
    }
    state.warpFlash = 0.45;
    state.invuln = Math.max(state.invuln, 1.0);
    startBotFling(bot, 'ram', bi);
    playSidRamSound();
    showToast('stage', `LOCK-IN RAM! ${bot.profile.name} was launched off the cliff and removed from the ride!`);
    updateTimeVisuals(0);
    updateSidDock();
    updateHud(true);
    updateNearestHud(0, true);
    return true;
  }

  // I: I'm Not Ur Friend. Normal: teleport beside a random rival and spam
  // obstacles in front of them for 15 s, then teleport back. Locked in: ram.
  function activateSidFriend() {
    if (state.runClass !== 'sid' || state.mode !== 'racing' || state.sidSabotage) return false;
    if (state.sidLockedIn) {
      if (billyAdminUltActive('sid')) {
        if (state.billyUltCooldown > 0) return false;
      } else if (state.sidFriendLockUsed) {
        showToast('stage', 'Lock-In Ram has already been used this ride!');
        return false;
      }
      return sidLockInRam();
    }
    if (state.sidFriendCooldown > 0) return false;
    const candidates = state.bots.filter((bot) => !botOut(bot));
    if (!candidates.length) {
      showToast('stage', 'Nobody to mess with right now!');
      return false;
    }
    const bot = candidates[Math.floor(Math.random() * candidates.length)];
    const botLane = clamp(bot.targetLane, 0, LANE_COUNT - 1);
    const adjLane = botLane === 0 ? 1 : botLane - 1;
    const origin = { s: player.s, xOffset: player.xOffset, targetLane: player.targetLane, lane: player.lane };
    state.sidFriendCooldown = SID_FRIEND_COOLDOWN;
    state.sidSabotage = { bot, ret: origin, timeLeft: SID_FRIEND_DURATION, spawnTimer: 0.12, count: 0 };
    state.warpFlash = 0.35;
    state.invuln = Math.max(state.invuln, 1.2);

    const p = player;
    p.s = Math.max(0, bot.s);
    p.targetLane = adjLane;
    p.lane = adjLane;
    p.xOffset = LANE_CENTERS[adjLane];
    p.speed = 0;
    p.steerDir = 0;
    p.steerVisual = 0;
    p.pitchDyn = 0;
    p.lastAccel = 0;
    p.car.tilt.visible = true;
    if (p.car.flames) p.car.flames.visible = false;
    poseCar(p.car, p.s, p.xOffset, {});
    for (const wheel of p.car.wheels) wheel.rotation.x = 0;
    shatterLandingObstacles(p.s, 8);
    ensureCourse();
    clearInputs();
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    state.hud.nearest = '';
    updateHud(true);
    playSidTeleportSound(true);
    showToast('stage', `Teleported next to ${bot.profile.name}! Spamming obstacles at them for ${SID_FRIEND_DURATION} seconds…`);
    updateTimeVisuals(0);
    updateSidDock();
    return true;
  }

  // L: Lock In Music — every click/press has a 1% chance to lock in.
  function sidAttemptLockIn() {
    if (state.runClass !== 'sid' || state.mode !== 'racing' || state.sidLockedIn) return false;
    state.sidLockAttempts += 1;
    if (Math.random() < SID_LOCKIN_CHANCE) {
      state.sidLockedIn = true;
      state.sidMusicBeat = 0;
      state.sidMusicStep = 0;
      playSidLockedJingle();
      showToast('stage', `LOCKED IN on attempt ${state.sidLockAttempts}! Sid's abilities are buffed for the rest of the ride!`);
      updateSidDock();
      return true;
    }
    playSidLockFail();
    showToast('stage', `Lock In Music… attempt ${state.sidLockAttempts}: nope! 1% chance per click — keep clicking!`);
    updateSidDock();
    return false;
  }

  function updateSidDock() {
    if (!dom.sidDock) return;
    const isSid = state.runClass === 'sid';
    dom.sidDock.hidden = !isSid;
    if (dom.shell) {
      dom.shell.classList.toggle('is-sid-locked', isSid && state.sidLockedIn && state.mode !== 'gameover' && state.mode !== 'idle');
    }
    if (!isSid) return;

    const racing = state.mode === 'racing';
    const blocked = state.paused || !state.active;
    const locked = state.sidLockedIn;

    // Haha EZ U Suck (Z)
    const tauntCooling = state.sidTauntCooldown > 0;
    const targets = racing ? sidTauntTargets() : [];
    dom.sidTauntBtn.disabled = blocked || !racing || tauntCooling;
    dom.sidTauntBtn.classList.toggle('is-counting', tauntCooling);
    dom.sidTauntBtn.classList.toggle('is-armed', !tauntCooling && racing && targets.length > 0);
    dom.sidTauntCd.textContent = tauntCooling ? String(Math.ceil(state.sidTauntCooldown)) : '';
    dom.sidTauntBtn.setAttribute('aria-label', tauntCooling
      ? `Haha EZ U Suck cooling down, ${Math.ceil(state.sidTauntCooldown)} seconds left`
      : locked ? 'Haha EZ U Suck — locked in: stun every rival with no pass needed (Z)' : 'Haha EZ U Suck — taunt passed rivals (Z)');

    // Lock In Music (L)
    dom.sidLockBtn.disabled = blocked || !racing || locked;
    dom.sidLockBtn.classList.toggle('is-locked', locked);
    dom.sidLockCd.textContent = '';
    dom.sidLockBtn.setAttribute('aria-label', locked
      ? 'Locked in! Sid abilities are buffed'
      : 'Lock In Music — 1% chance per click (L)');
    dom.sidLockBtn.title = locked ? 'Locked in!' : 'Lock In Music — 1% chance per click — L';

    // I'm Not Ur Friend (I)
    if (locked) {
      const adminUlt = billyAdminUltActive('sid');
      const ramCooling = adminUlt && state.billyUltCooldown > 0;
      const used = adminUlt ? false : state.sidFriendLockUsed;
      const busy = Boolean(state.sidSabotage);
      dom.sidFriendBtn.disabled = blocked || !racing || used || busy || ramCooling;
      dom.sidFriendBtn.classList.toggle('is-active', false);
      dom.sidFriendBtn.classList.toggle('is-spent', used);
      dom.sidFriendBtn.classList.toggle('is-counting', used || ramCooling);
      dom.sidFriendCd.textContent = used ? '×' : ramCooling ? String(Math.ceil(state.billyUltCooldown)) : '';
      dom.sidFriendBtn.setAttribute('aria-label', used
        ? 'Lock-In Ram already used this ride'
        : ramCooling
          ? `Lock-In Ram cooling down, ${Math.ceil(state.billyUltCooldown)} seconds left`
          : adminUlt
            ? 'Lock-In Ram — 10 second cooldown (I)'
            : 'Lock-In Ram: teleport to a rival and ram them off the cliff (I)');
      dom.sidFriendBtn.title = used ? 'Lock-In Ram already used' : ramCooling ? 'Lock-In Ram cooling down' : adminUlt ? 'Lock-In Ram — 10 s cooldown — I' : 'Lock-In Ram — once per ride — I';
    } else {
      const sab = state.sidSabotage;
      const cooling = state.sidFriendCooldown > 0;
      dom.sidFriendBtn.disabled = blocked || !racing || Boolean(sab) || cooling;
      dom.sidFriendBtn.classList.toggle('is-active', Boolean(sab));
      dom.sidFriendBtn.classList.toggle('is-spent', false);
      dom.sidFriendBtn.classList.toggle('is-counting', Boolean(sab) || (cooling && !sab));
      dom.sidFriendCd.textContent = sab ? String(Math.ceil(sab.timeLeft)) : cooling ? String(Math.ceil(state.sidFriendCooldown)) : '';
      dom.sidFriendBtn.setAttribute('aria-label', sab
        ? `Sabotaging ${sab.bot.profile.name}, ${Math.ceil(sab.timeLeft)} seconds left`
        : cooling ? `I'm Not Ur Friend cooling down, ${Math.ceil(state.sidFriendCooldown)} seconds left` : "I'm Not Ur Friend: teleport to a random rival and spam obstacles for 15 seconds (I)");
      dom.sidFriendBtn.title = sab ? `Sabotaging ${sab.bot.profile.name}` : "I'm Not Ur Friend — I";
    }
  }

  /* ---------- Ahmet: I am goated at gaming, The Ahmet Curse, You're a Nerd ---------- */

  function ahmetInfiniteLives() {
    return state.runClass === 'ahmet' && state.ahmetCurseLeft > 0;
  }

  function updateAhmetTimers(dt) {
    if (state.ahmetWarpCooldown > 0) state.ahmetWarpCooldown = Math.max(0, state.ahmetWarpCooldown - dt);
    if (state.ahmetCurseCooldown > 0) state.ahmetCurseCooldown = Math.max(0, state.ahmetCurseCooldown - dt);
    if (state.ahmetNerdCooldown > 0) state.ahmetNerdCooldown = Math.max(0, state.ahmetNerdCooldown - dt);
    if (state.ahmetCurseLeft > 0) {
      state.ahmetCurseLeft = Math.max(0, state.ahmetCurseLeft - dt);
      if (state.ahmetCurseLeft === 0) {
        if (state.mode === 'racing') showToast('stage', 'The Ahmet Curse fades — the 30 second flow state is over.');
        updateClassHud();
      }
    }
    if (state.ahmetNerdLeft > 0) {
      state.ahmetNerdLeft = Math.max(0, state.ahmetNerdLeft - dt);
      if (state.ahmetNerdLeft === 0) {
        state.ahmetNerdStop = null;
        state.ahmetNerdHold = null;
        if (state.mode === 'racing') showToast('stage', 'You’re a Nerd fades — manual driving is back!');
        updateClassHud();
      }
    }
  }

  function cleanupAhmetAbilities() {
    state.ahmetWarpsLeft = AHMET_WARP_TOTAL;
    state.ahmetWarpCooldown = 0;
    state.ahmetCurseLeft = 0;
    state.ahmetCurseCooldown = 0;
    state.ahmetCurseRespawns = 0;
    state.ahmetNerdLeft = 0;
    state.ahmetNerdCooldown = 0;
    state.ahmetNerdLaneTimer = 0;
    state.ahmetNerdStop = null;
    state.ahmetNerdHold = null;
    state.ahmetLastSpeed = 0;
    if (dom.shell) dom.shell.classList.remove('is-ahmet-curse', 'is-ahmet-nerd');
  }

  // V: I am goated at gaming — 50 warps of 500 m each. The first ten are
  // instant; starting with warp 11 each warp has a cooldown.
  function activateAhmetWarp() {
    if (state.runClass !== 'ahmet' || state.mode !== 'racing') return false;
    if (state.ahmetWarpsLeft <= 0 || state.ahmetWarpCooldown > 0) return false;
    state.ahmetWarpsLeft -= 1;
    const used = AHMET_WARP_TOTAL - state.ahmetWarpsLeft;
    const cooldownStarts = used > AHMET_WARP_FREE_WARPS;
    if (cooldownStarts) state.ahmetWarpCooldown = AHMET_WARP_COOLDOWN;
    state.warpFlash = 0.4;
    state.invuln = Math.max(state.invuln, AHMET_WARP_INVULN);
    const target = player.s + AHMET_WARP_DISTANCE;
    player.s = target;

    // Refill the course first (rows that were behind the new position can now
    // be generated at the landing spot), then shatter any hazard there so the
    // warp never drops Ahmet inside a rock or roadblock.
    ensureCourse();
    shatterLandingObstacles(target, 6);
    poseCar(player.car, player.s, player.xOffset, {});
    for (const wheel of player.car.wheels) wheel.rotation.x = 0;
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    state.hud.nearest = '';
    updateHud(true);
    playWarpSound();
    if (state.ahmetWarpsLeft <= 0) {
      showToast('stage', `I am goated at gaming! Final warp #${used} · +${AHMET_WARP_DISTANCE} m — all ${AHMET_WARP_TOTAL} warps spent!`);
    } else if (cooldownStarts) {
      showToast('stage', `I am goated at gaming! Warp #${used} · +${AHMET_WARP_DISTANCE} m · ${state.ahmetWarpsLeft} left · cooldown ${AHMET_WARP_COOLDOWN} s`);
    } else {
      const freeLeft = AHMET_WARP_FREE_WARPS - used;
      showToast('stage', `I am goated at gaming! Warp #${used} · +${AHMET_WARP_DISTANCE} m · ${freeLeft} free warp${freeLeft === 1 ? '' : 's'} before cooldown · ${state.ahmetWarpsLeft} left`);
    }
    updateAhmetDock();
    return true;
  }

  // C: The Ahmet Curse — 30 second flow state: +200% speed (3x) and infinite
  // lives. During the flow state a respawn only costs 100 km/h of momentum.
  function activateAhmetCurse() {
    if (state.runClass !== 'ahmet' || state.mode !== 'racing') return false;
    if (state.ahmetCurseLeft > 0 || state.ahmetCurseCooldown > 0) return false;
    state.ahmetCurseLeft = AHMET_CURSE_DURATION;
    state.ahmetCurseCooldown = AHMET_CURSE_COOLDOWN;
    state.ahmetCurseRespawns = 0;
    state.shake = Math.max(state.shake, 0.3);
    state.boostFx = 0.85;
    playAhmetCurseSound();
    showToast('stage', `THE AHMET CURSE! Flow state for ${AHMET_CURSE_DURATION} s: +200% speed and infinite lives!`);
    updateClassHud();
    updateHud(true);
    updateAhmetDock();
    return true;
  }

  // N: You're a Nerd — 20 seconds of infinite knowledge. An autopilot takes
  // over: it dodges every hazard, stops for red lights and never leaves the road.
  function activateAhmetNerd() {
    if (state.runClass !== 'ahmet' || state.mode !== 'racing') return false;
    if (state.ahmetNerdLeft > 0 || state.ahmetNerdCooldown > 0) return false;
    if (player.targetLane >= LANE_COUNT) {
      player.targetLane = LANE_COUNT - 1;
      player.lane = LANE_COUNT - 1;
      player.xOffset = Math.min(player.xOffset, LANE_CENTERS[LANE_COUNT - 1]);
    }
    state.ahmetNerdLeft = AHMET_NERD_DURATION;
    state.ahmetNerdCooldown = AHMET_NERD_COOLDOWN;
    state.ahmetNerdLaneTimer = 0;
    state.ahmetNerdStop = null;
    state.ahmetNerdHold = null;
    playAhmetNerdSound();
    showToast('stage', `You’re a Nerd! Infinite knowledge for ${AHMET_NERD_DURATION} s — autopilot dodges hazards and stops at red lights; you cannot fall off!`);
    updateClassHud();
    updateAhmetDock();
    return true;
  }

  function ahmetNerdNearestGate() {
    for (const gate of state.gates) {
      if (gate.s - player.s > -6) {
        if (gate.s - (player.s + CAR_FRONT) > -0.35) return gate;
        return null;
      }
    }
    return null;
  }

  // Sum of inverse distances to hazards inside a small window around the car.
  function ahmetNerdLaneRisk(lane, ahead, behind) {
    let risk = 0;
    const from = player.s - behind;
    const to = player.s + ahead;
    for (const obs of state.obstacles) {
      if (obs.lane !== lane) continue;
      if (obs.s + obs.halfLength + CAR_HALF_LENGTH > from &&
          obs.s - obs.halfLength - CAR_HALF_LENGTH < to) {
        const gap = Math.max(0.5, obs.s - player.s);
        risk += 1 / gap;
      }
    }
    return risk;
  }

  // Pick the lane that stays clear the furthest up the road.
  function ahmetNerdChooseLane(horizon) {
    const current = clamp(player.targetLane, 0, LANE_COUNT - 1);
    let bestLane = current;
    let bestScore = -Infinity;
    for (let lane = 0; lane < LANE_COUNT; lane += 1) {
      let nearest = Infinity;
      for (const obs of state.obstacles) {
        if (obs.lane !== lane) continue;
        if (obs.s + obs.halfLength + CAR_HALF_LENGTH <= player.s - 1.5) continue;
        const gap = obs.s - obs.halfLength - CAR_HALF_LENGTH - player.s;
        if (gap < nearest) nearest = gap;
      }
      let clear;
      if (nearest === Infinity) clear = horizon + 50;
      else clear = Math.max(-12, Math.min(nearest, horizon));

      // Slower traffic directly ahead is treated as a soft hazard.
      for (const bot of state.bots) {
        if (botOut(bot)) continue;
        const bgap = bot.s - CAR_HALF_LENGTH - 1.2 - player.s;
        if (bgap < -4 || bgap > 70) continue;
        if (Math.abs(bot.xOffset - LANE_CENTERS[lane]) > 3.1) continue;
        if (bot.speed < player.speed - 1.5) clear = Math.min(clear, bgap);
      }

      const laneCost = Math.abs(lane - current) * 2.4 + (lane === LANE_COUNT - 1 ? 0.5 : 0);
      const score = clear - laneCost;
      if (score > bestScore) {
        bestScore = score;
        bestLane = lane;
      }
    }
    return bestLane;
  }

  // Autopilot for You're a Nerd: returns throttle/brake inputs and picks lanes.
  function ahmetNerdControl(dt) {
    const maxSpeed = getMaxSpeed();
    const brake = PLAYER_BRAKE * clamp(maxSpeed / PLAYER_MAX_SPEED, 1, 1.9);
    let stopLimitS = null;
    let desiredSpeed = maxSpeed;

    const gate = ahmetNerdNearestGate();
    if (gate) {
      const bumperDist = gate.s - (player.s + CAR_FRONT);
      const speed = Math.max(player.speed, 0.001);
      const stopDist = (speed * speed) / (2 * brake) + speed * 0.12;
      let mustStop = false;
      if (gate.phase === 'red') {
        mustStop = true;
      } else if (gate.phase === 'amber') {
        // Pull up at the line if there is room; otherwise commit and clear.
        mustStop = bumperDist > stopDist + 0.5;
      } else if (player.speed >= 1.5) {
        // Infinite knowledge: read the green timer. If the light will be red
        // by the time we get there, stop now only when waiting for the red
        // phase would leave too little road to brake — otherwise keep pace
        // and brake when it actually turns amber/red. (A car already stopped
        // at the line simply sets off as soon as the light is green.)
        const tArrive = bumperDist / speed;
        const timeToRed = gate.timeLeft + GATE_AMBER;
        const canClearBeforeRed = tArrive < timeToRed - 0.25;
        if (!canClearBeforeRed) {
          const distAtRed = bumperDist - player.speed * timeToRed;
          const canWaitForRed = distAtRed > stopDist + 3;
          mustStop = !canWaitForRed;
        }
      }
      if (mustStop) {
        const targetS = gate.s - CAR_FRONT - 0.62;
        stopLimitS = targetS;
        const dist = targetS - player.s;
        const effective = dist - player.speed * 0.06;
        const vLimit = effective > 0 ? Math.sqrt(2 * brake * effective) : 0;
        // Never speed up toward a stop line: hold the speed we had when the
        // stop was first planned (throttle keeps it steady until braking).
        if (state.ahmetNerdHold === null) state.ahmetNerdHold = player.speed;
        desiredSpeed = Math.min(desiredSpeed, state.ahmetNerdHold, vLimit + 0.01);
      }
    }
    if (stopLimitS === null) state.ahmetNerdHold = null;

    // Lane planning: step one lane at a time toward the clearest lane, and
    // only enter a lane that is safe for the next fraction of a second.
    state.ahmetNerdLaneTimer = Math.max(0, state.ahmetNerdLaneTimer - dt);
    const horizon = Math.min(VIEW_AHEAD - 16, Math.max(70, player.speed * 1.7 + 45));
    const desiredLane = ahmetNerdChooseLane(horizon);
    if (state.ahmetNerdLaneTimer <= 0) {
      let current = clamp(player.targetLane, 0, LANE_COUNT - 1);
      if (player.targetLane !== current) {
        player.targetLane = current;
        player.lane = current;
      }
      if (desiredLane !== current) {
        const aheadWin = player.speed * 0.42 + 14;
        const curRisk = ahmetNerdLaneRisk(current, aheadWin, 8);
        const dir0 = Math.sign(desiredLane - current);
        let dir = dir0;
        let candidate = current + dir;
        let candRisk = candidate >= 0 && candidate < LANE_COUNT
          ? ahmetNerdLaneRisk(candidate, aheadWin, 8)
          : Infinity;
        if (!(candRisk === 0 || candRisk < curRisk)) {
          // The lane on the way to the best lane is blocked right now: try
          // the other side before giving up this tick.
          const other = current - dir;
          if (other >= 0 && other < LANE_COUNT) {
            const otherRisk = ahmetNerdLaneRisk(other, aheadWin, 8);
            if (otherRisk === 0 || otherRisk < curRisk) {
              candidate = other;
              candRisk = otherRisk;
              dir = -dir;
            }
          }
        }
        if (candidate >= 0 && candidate < LANE_COUNT && (candRisk === 0 || candRisk < curRisk)) {
          player.targetLane = candidate;
          player.steerDir = dir;
          state.ahmetNerdLaneTimer = 0.19;
        }
      }
    }

    const up = player.speed < desiredSpeed - 0.2;
    const down = player.speed > desiredSpeed + 0.35;
    return { up, down, stopLimitS };
  }

  function updateAhmetDock() {
    if (!dom.ahmetDock) return;
    const isAhmet = state.runClass === 'ahmet';
    dom.ahmetDock.hidden = !isAhmet;
    if (dom.shell) {
      dom.shell.classList.toggle('is-ahmet-curse', isAhmet && state.ahmetCurseLeft > 0);
      dom.shell.classList.toggle('is-ahmet-nerd', isAhmet && state.ahmetNerdLeft > 0);
    }
    if (!isAhmet) return;

    const racing = state.mode === 'racing';
    const blocked = state.paused || !state.active;

    // I am goated at gaming (V)
    const warpsLeft = state.ahmetWarpsLeft;
    const warpCooling = state.ahmetWarpCooldown > 0;
    dom.ahmetWarpBtn.disabled = blocked || !racing || warpsLeft <= 0 || warpCooling;
    dom.ahmetWarpBtn.classList.toggle('is-counting', warpCooling);
    dom.ahmetWarpBtn.classList.toggle('is-spent', warpsLeft <= 0);
    dom.ahmetWarpCd.textContent = warpCooling ? String(Math.ceil(state.ahmetWarpCooldown)) : '';
    if (dom.ahmetWarpLeft) dom.ahmetWarpLeft.textContent = String(warpsLeft);
    dom.ahmetWarpBtn.setAttribute('aria-label', warpsLeft <= 0
      ? 'I am goated at gaming: no warps left'
      : warpCooling
        ? `I am goated at gaming cooling down, ${Math.ceil(state.ahmetWarpCooldown)} seconds left, ${warpsLeft} warps left`
        : `I am goated at gaming: warp 500 metres, ${warpsLeft} warps left (V)`);

    // The Ahmet Curse (C)
    const curseActive = state.ahmetCurseLeft > 0;
    const curseCooling = state.ahmetCurseCooldown > 0;
    const curseBusy = curseActive || curseCooling;
    dom.ahmetCurseBtn.disabled = blocked || !racing || curseBusy;
    dom.ahmetCurseBtn.classList.toggle('is-active', curseActive);
    dom.ahmetCurseBtn.classList.toggle('is-counting', curseBusy);
    dom.ahmetCurseCd.textContent = curseActive
      ? String(Math.ceil(state.ahmetCurseLeft))
      : curseCooling ? String(Math.ceil(state.ahmetCurseCooldown)) : '';
    dom.ahmetCurseBtn.setAttribute('aria-label', curseActive
      ? `The Ahmet Curse active, ${Math.ceil(state.ahmetCurseLeft)} seconds left`
      : curseCooling ? `The Ahmet Curse cooling down, ${Math.ceil(state.ahmetCurseCooldown)} seconds left` : 'The Ahmet Curse: 30 seconds of 3× speed and infinite lives (C)');

    // You're a Nerd (N)
    const nerdActive = state.ahmetNerdLeft > 0;
    const nerdCooling = state.ahmetNerdCooldown > 0;
    const nerdBusy = nerdActive || nerdCooling;
    dom.ahmetNerdBtn.disabled = blocked || !racing || nerdBusy;
    dom.ahmetNerdBtn.classList.toggle('is-active', nerdActive);
    dom.ahmetNerdBtn.classList.toggle('is-counting', nerdBusy);
    dom.ahmetNerdCd.textContent = nerdActive
      ? String(Math.ceil(state.ahmetNerdLeft))
      : nerdCooling ? String(Math.ceil(state.ahmetNerdCooldown)) : '';
    dom.ahmetNerdBtn.setAttribute('aria-label', nerdActive
      ? `You're a Nerd active, ${Math.ceil(state.ahmetNerdLeft)} seconds left`
      : nerdCooling ? `You're a Nerd cooling down, ${Math.ceil(state.ahmetNerdCooldown)} seconds left` : "You're a Nerd: 20 seconds of autopilot knowledge (N)");
  }

  /* ---------- Billy: Hey Deepseek, Admin Abuse, 10 s ultimates ---------- */

  function billyAdminUltActive(classId) {
    return state.billyAdminLeft > 0 && state.billyAdminClass === classId && state.runClass === classId;
  }

  // Shared by Ahmet's "You're a Nerd" and Billy's DeepSeek autopilot.
  function autopilotActive() {
    if (state.runClass === 'ahmet' && state.ahmetNerdLeft > 0) return true;
    return state.billyAutoInfinite || state.billyAutoLeft > 0;
  }

  function updateBillyTimers(dt) {
    if (state.billyAutoLeft > 0 && !state.billyAutoInfinite) {
      state.billyAutoLeft = Math.max(0, state.billyAutoLeft - dt);
      if (state.billyAutoLeft === 0) {
        state.ahmetNerdStop = null;
        state.ahmetNerdHold = null;
        if (state.mode === 'racing') showToast('stage', 'DeepSeek autopilot fades — manual driving is back!');
        updateClassHud();
      }
    }
    if (state.billyUltCooldown > 0) state.billyUltCooldown = Math.max(0, state.billyUltCooldown - dt);
    if (state.billyAdminLeft > 0) {
      state.billyAdminLeft = Math.max(0, state.billyAdminLeft - dt);
      if (state.billyAdminLeft === 0) endBillyAdminAbuse();
    }
  }

  function cleanupBillyAbilities() {
    const wasModal = state.billyPromptOpen || state.billyAdminOpen;
    state.billyAutoInfinite = false;
    state.billyAutoLeft = 0;
    state.billyGodMode = false;
    state.billyPromptOpen = false;
    state.billyAdminOpen = false;
    state.billyAdminLeft = 0;
    state.billyAdminClass = null;
    state.billyUltCooldown = 0;
    state.billySavedRevives = 0;
    state.billyTransformCount = 0;
    state.ahmetNerdStop = null;
    state.ahmetNerdHold = null;
    if (dom.billyPrompt) {
      dom.billyPrompt.classList.remove('is-visible');
      dom.billyPrompt.hidden = true;
    }
    if (dom.billyAdmin) {
      dom.billyAdmin.classList.remove('is-visible');
      dom.billyAdmin.hidden = true;
    }
    if (dom.shell) dom.shell.classList.remove('is-billy-autopilot', 'is-billy-god', 'is-billy-admin');
    if (wasModal && state.mode !== 'gameover') dom.hud.inert = false;
  }

  /* ---------- DeepSeek prompt (Y) ---------- */

  function openBillyPrompt() {
    if (state.runClass !== 'billy' || state.mode !== 'racing' || state.paused) return false;
    if (state.billyPromptOpen || state.billyAdminOpen) return false;
    state.billyPromptOpen = true;
    clearInputs();
    silenceEngine();
    state.superHalt = false;
    dom.stopBtn.classList.remove('is-halting');
    dom.billyPromptInput.value = '';
    dom.billyPromptHint.textContent = 'Enter applies · Esc cancels · the ride is frozen while you type';
    dom.billyPromptHint.classList.remove('is-warn');
    dom.billyPrompt.hidden = false;
    dom.hud.inert = true;
    void dom.billyPrompt.offsetWidth;
    dom.billyPrompt.classList.add('is-visible');
    dom.billyPromptInput.focus({ preventScroll: true });
    updateBillyDock();
    return true;
  }

  function closeBillyPrompt() {
    if (!state.billyPromptOpen) return;
    state.billyPromptOpen = false;
    dom.billyPrompt.classList.remove('is-visible');
    dom.billyPrompt.hidden = true;
    dom.hud.inert = false;
    state.lastTime = performance.now();
    ensureAudio();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    updateBillyDock();
    updatePauseButton();
  }

  function submitBillyPrompt() {
    if (!state.billyPromptOpen) return;
    const text = dom.billyPromptInput.value;
    const res = applyDeepSeekCommand(text);
    if (!res.ok) {
      dom.billyPromptHint.textContent = res.message;
      dom.billyPromptHint.classList.add('is-warn');
      dom.billyPromptInput.focus({ preventScroll: true });
      return;
    }
    closeBillyPrompt();
    playBillyDeepseekSound();
    showToast('stage', res.message);
    updateClassHud();
    updateHud(true);
    updateAbilityHud(true);
    updateBillyDock();
  }

  /* ---------- Admin Abuse picker (U) ---------- */

  const BILLY_CLASS_ALIASES = Object.freeze({
    'rookie': 'rookie',
    'revive': 'revive',
    'revive class': 'revive',
    'max speed': 'max_speed',
    'max_speed': 'max_speed',
    'limit breaker': 'limit_breaker',
    'limit_breaker': 'limit_breaker',
    '9 lives': 'nine_lives',
    'nine lives': 'nine_lives',
    'nine_lives': 'nine_lives',
    'time master': 'time_master',
    'time_master': 'time_master',
    'troll': 'troll',
    'the singularity': 'singularity',
    'singularity': 'singularity',
    'sid': 'sid',
    'ahmet': 'ahmet',
  });

  function renderBillyAdminGrid() {
    if (!dom.billyAdminGrid) return;
    const ultimateIds = new Set(['time_master', 'singularity', 'sid']);
    dom.billyAdminGrid.innerHTML = CLASS_DEFS
      .filter((def) => def.id !== BILLY_ADMIN_EXCLUDED)
      .map((def) => {
        const ult = ultimateIds.has(def.id);
        return `
          <button class="class-card admin-class-card${ult ? ' is-ultimate' : ''}" type="button" data-admin-class="${def.id}" aria-label="Become ${def.name} for ${BILLY_ADMIN_DURATION} seconds${ult ? ', ultimate has a 10 second cooldown' : ''}">
            <span class="class-card-top">
              <span class="class-art class-art--${def.art}">${def.icon}</span>
              <span class="class-info">
                <span class="class-name">${def.name}</span>
                <span class="class-tag">${def.tag}</span>
              </span>
            </span>
            <span class="class-desc">${def.desc}</span>
            <span class="class-price">${ult ? 'Ultimate · 10 s CD' : 'Pick class'}</span>
          </button>
        `;
      })
      .join('');
  }

  function openBillyAdmin() {
    if (state.runClass !== 'billy' || state.mode !== 'racing' || state.paused) return false;
    if (state.billyAdminOpen || state.billyPromptOpen) return false;
    state.billyAdminOpen = true;
    clearInputs();
    silenceEngine();
    state.superHalt = false;
    dom.stopBtn.classList.remove('is-halting');
    renderBillyAdminGrid();
    dom.billyAdmin.hidden = false;
    dom.hud.inert = true;
    void dom.billyAdmin.offsetWidth;
    dom.billyAdmin.classList.add('is-visible');
    const first = dom.billyAdminGrid.querySelector('.admin-class-card');
    if (first) first.focus({ preventScroll: true });
    else dom.billyAdminClose.focus({ preventScroll: true });
    updateBillyDock();
    return true;
  }

  function closeBillyAdmin() {
    if (!state.billyAdminOpen) return;
    state.billyAdminOpen = false;
    dom.billyAdmin.classList.remove('is-visible');
    dom.billyAdmin.hidden = true;
    dom.hud.inert = false;
    state.lastTime = performance.now();
    ensureAudio();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    updateBillyDock();
    updatePauseButton();
  }

  function chooseBillyAdminClass(id) {
    if (!state.billyAdminOpen || state.runClass !== 'billy' || state.mode !== 'racing') return false;
    const ok = startBillyAdminTransform(id);
    if (!ok) return false;
    closeBillyAdmin();
    const def = CLASS_BY_ID[id];
    showToast('stage', `Admin Abuse! Billy is now ${def ? def.name : id} for ${BILLY_ADMIN_DURATION} seconds — ultimates have a ${BILLY_ULT_COOLDOWN} s cooldown!`);
    return true;
  }

  // Turns Billy into the chosen class for 60 seconds. Every class's transient
  // state is reset so the borrowed kit starts fresh.
  function startBillyAdminTransform(id) {
    const def = CLASS_BY_ID[id];
    if (!def || id === BILLY_ADMIN_EXCLUDED || state.mode !== 'racing') return false;
    state.billySavedRevives = state.revivesLeft;

    cleanupTimeAbilities(false);
    cleanupTrollAbilities();
    cleanupAhmetAbilities();

    state.billyAdminClass = id;
    state.billyAdminLeft = BILLY_ADMIN_DURATION;
    state.billyUltCooldown = 0;
    state.billyTransformCount += 1;
    state.runClass = id;
    state.reviveUsed = false;
    state.abilityCooldown = 0;
    state.boostFx = 0;
    state.timeSlowLeft = 0;
    state.timeSlowCooldown = 0;
    state.warpCooldown = 0;
    state.warpFlash = 0;
    state.saveSpot = null;
    state.saveCooldown = 0;
    state.blackHole = null;
    state.blackHoleUsed = false;
    state.trollSwapCooldown = 0;
    state.trollPortal = null;
    state.trollPortalCooldown = 0;
    state.trollCharge = 0;
    state.trollFreezeLeft = 0;
    state.trollCapLeft = 0;
    state.singularityBoost = 0;
    state.singularitySurgeLeft = 0;
    state.gravityWhipCooldown = 0;
    state.apocalypseUsed = false;
    state.apocalypseHole = null;
    state.onVoidBridge = false;
    state.sidLockedIn = false;
    state.sidLockAttempts = 0;
    state.sidTauntCooldown = 0;
    state.sidFriendCooldown = 0;
    state.sidFriendLockUsed = false;
    state.sidSabotage = null;
    state.sidBroActive = false;

    if (id === 'nine_lives') {
      setRunCar('cat');
      state.revivesLeft = 9;
    } else {
      if (state.runCar === 'cat') setRunCar(CAR_BY_ID[state.equippedCar] ? state.equippedCar : 'rusty');
      state.revivesLeft = (id === 'revive' || id === 'sid') ? 1 : 0;
    }
    if (state.mode === 'racing' && player.targetLane >= LANE_COUNT) {
      player.targetLane = 5;
      player.lane = 5;
      player.xOffset = LANE_CENTERS[5];
    }
    clearInputs();
    if (audio.ready) playBillyAdminSound();
    updateClassHud();
    updateAbilityHud(true);
    updateHud(true);
    updatePauseButton();
    return true;
  }

  function endBillyAdminAbuse() {
    const prev = state.billyAdminClass;
    if (!prev) {
      state.billyAdminLeft = 0;
      return false;
    }
    if (prev === 'time_master') {
      cleanupTimeAbilities(false);
      state.timeSlowCooldown = 0;
      state.warpCooldown = 0;
      state.saveCooldown = 0;
      state.warpFlash = 0;
      state.saveSpot = null;
      state.blackHoleUsed = false;
    } else if (prev === 'troll') {
      cleanupTrollAbilities();
    } else if (prev === 'singularity') {
      cleanupSingularityAbilities(true);
    } else if (prev === 'sid') {
      cleanupSidAbilities(true);
      state.sidTauntCooldown = 0;
      state.sidFriendCooldown = 0;
      state.sidLockAttempts = 0;
    } else if (prev === 'ahmet') {
      cleanupAhmetAbilities();
    }
    if (state.mode === 'racing' && player.targetLane >= LANE_COUNT) {
      player.targetLane = 5;
      player.lane = 5;
      player.xOffset = LANE_CENTERS[5];
    }
    if (state.runCar === 'cat') {
      setRunCar(CAR_BY_ID[state.equippedCar] ? state.equippedCar : 'rusty');
    }
    state.runClass = 'billy';
    state.billyAdminClass = null;
    state.billyAdminLeft = 0;
    state.billyUltCooldown = 0;
    state.revivesLeft = Math.max(0, state.billySavedRevives || 0);
    state.billySavedRevives = 0;
    state.reviveUsed = state.revivesLeft <= 0;
    state.abilityCooldown = 0;
    state.boostFx = 0;
    updateClassHud();
    updateAbilityHud(true);
    updateHud(true);
    updatePauseButton();
    if (state.mode === 'racing') {
      showToast('stage', 'Admin Abuse ended — Billy is back!');
      if (audio.ready) playStageSound();
    }
    return true;
  }

  /* ---------- DeepSeek command parser ---------- */

  function normalizeBillyCommand(raw) {
    return String(raw || '')
      .toLowerCase()
      .replace(/(\d),(?=\d)/g, '$1')
      .replace(/[^a-z0-9∞+\-\s.]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseBillyAmount(text) {
    const m = text.match(/(-?\d+(?:\.\d+)?)\s*(k|m|b|t|thousand|million|billion|trillion)?\b/i);
    if (!m) return null;
    let n = Number(m[1]);
    const suffix = (m[2] || '').toLowerCase();
    if (suffix === 'k' || suffix === 'thousand') n *= 1e3;
    else if (suffix === 'm' || suffix === 'million') n *= 1e6;
    else if (suffix === 'b' || suffix === 'billion') n *= 1e9;
    else if (suffix === 't' || suffix === 'trillion') n *= 1e12;
    return Number.isFinite(n) ? Math.round(n) : null;
  }

  function billyWarpForward(distance) {
    const delta = Math.max(0, Number(distance) || 0);
    if (delta <= 0) return false;
    const target = player.s + delta;
    player.s = target;
    state.warpFlash = 0.4;
    state.invuln = Math.max(state.invuln, 1.0);
    ensureCourse();
    shatterLandingObstacles(target, 8);
    poseCar(player.car, player.s, player.xOffset, {});
    for (const wheel of player.car.wheels) wheel.rotation.x = 0;
    updateCamera(0, true);
    state.hud.distance = -1;
    state.hud.place = '';
    state.hud.nearest = '';
    updateHud(true);
    updateTimeVisuals(0);
    return true;
  }

  function applyDeepSeekCommand(raw) {
    const text = normalizeBillyCommand(raw);
    if (!text) return { ok: false, message: 'Type a command first — try “autopilot infinite”.' };
    if (text === 'nothing' || text === 'do nothing' || text === 'cancel') return { ok: true, message: 'DeepSeek: did nothing. As requested.' };

    const infinite = /\b(infinite|infinity|forever|endless|permanent|permanently|always|unlimited)\b/.test(text) || text.includes('∞');
    const off = /\b(off|stop|disable|cancel|remove|end)\b/.test(text);

    // Class transformation: "become <class>" / "be <class>" / "class <class>".
    const transformMatch = text.match(/^(?:become|be|transform into|turn into|play as|class|switch to)\s+(.+)$/);
    if (transformMatch) {
      const target = transformMatch[1].trim();
      const id = BILLY_CLASS_ALIASES[target];
      if (id) {
        startBillyAdminTransform(id);
        return { ok: true, message: `DeepSeek: Billy is now ${CLASS_BY_ID[id].name} for ${BILLY_ADMIN_DURATION} seconds — ultimates have a ${BILLY_ULT_COOLDOWN} s cooldown!` };
      }
    }

    // 1. Autopilot / nerd abilities.
    if (/\bauto\s*pilot\b/.test(text) || /\bnerd\b/.test(text) || text.includes('infinite knowledge') || text.includes('big brain') || text.includes('take the wheel') || text.includes('drive for me')) {
      if (off) {
        state.billyAutoInfinite = false;
        state.billyAutoLeft = 0;
        state.ahmetNerdStop = null;
        state.ahmetNerdHold = null;
        return { ok: true, message: 'DeepSeek: autopilot off — manual driving is back.' };
      }
      if (infinite) {
        state.billyAutoInfinite = true;
        state.billyAutoLeft = 0;
        state.ahmetNerdStop = null;
        state.ahmetNerdHold = null;
        return { ok: true, message: 'DeepSeek: infinite autopilot granted — dodges hazards, stops at red lights and never falls for the rest of the ride!' };
      }
      if (state.billyAutoInfinite) return { ok: true, message: 'DeepSeek: infinite autopilot is already active.' };
      const n = parseBillyAmount(text);
      const secs = n !== null && n >= 1 ? Math.min(600, n) : BILLY_AUTO_DEFAULT_SECONDS;
      state.billyAutoLeft = Math.max(state.billyAutoLeft, secs);
      state.ahmetNerdStop = null;
      state.ahmetNerdHold = null;
      return { ok: true, message: `DeepSeek: nerd abilities granted — autopilot for ${secs} seconds!` };
    }

    // 2. God mode / invincibility / infinite lives.
    if (/\bgod\s*mode\b/.test(text) || /\b(invincible|invulnerable|invulnerability|immortal)\b/.test(text) || text.includes('infinite lives') || text.includes('infinite life') || text.includes('cannot die') || text.includes('no dying') || text.includes('no death')) {
      if (off) {
        state.billyGodMode = false;
        return { ok: true, message: 'DeepSeek: god mode off.' };
      }
      state.billyGodMode = true;
      playBillyGodSound();
      return { ok: true, message: 'DeepSeek: god mode on — nothing can crash or knock Billy off the road for the rest of the ride!' };
    }

    // 3. Warp / jump / skip.
    const warpWords = /\b(warp|teleport|jump|skip|blink|zoom|advance|forward)\b/.test(text);
    if (warpWords || /^[+\-]?\d+(\.\d+)?$/.test(text)) {
      let amount = parseBillyAmount(text);
      if (amount === null) amount = 500;
      const delta = Math.abs(amount) || 500;
      billyWarpForward(delta);
      return { ok: true, message: `DeepSeek: warped +${delta.toLocaleString('en-US')} m!` };
    }

    // 4. Money.
    if (/\b(money|cash|dollars?|rich|bank|funds)\b/.test(text) || text.includes('$')) {
      if (infinite) {
        state.infiniteMoney = true;
        updateBankDisplays();
        return { ok: true, message: 'DeepSeek: infinite money enabled!' };
      }
      const n = parseBillyAmount(text);
      const amount = n === null ? 1000000 : Math.abs(n);
      state.cash = Math.min(Number.MAX_SAFE_INTEGER, state.cash + amount);
      persistProfile();
      updateBankDisplays();
      return { ok: true, message: `DeepSeek: added ${formatCash(amount)}!` };
    }

    // 5. Slow time.
    if (/\b(slow\s*time|slow\s*motion|bullet\s*time|slow\s*down)\b/.test(text)) {
      state.timeSlowLeft = TIME_SLOW_DURATION;
      state.timeSlowCooldown = 0;
      updateTimeVisuals(0);
      return { ok: true, message: `DeepSeek: slow time! The world crawls for ${TIME_SLOW_DURATION} seconds.` };
    }

    // 6. Freeze rivals.
    if (/\bfreeze\b/.test(text) || /\b(stop|freeze)\s+(rivals?|bots?|cars?)\b/.test(text) || text.includes('ice age')) {
      if (off) {
        state.trollFreezeLeft = 0;
        return { ok: true, message: 'DeepSeek: rivals unfrozen.' };
      }
      state.trollFreezeLeft = 10;
      return { ok: true, message: 'DeepSeek: every rival is frozen solid for 10 seconds!' };
    }

    // 7. Remove rivals.
    if ((/\b(kill|remove|delete|smite|destroy|ban|yeet|erase)\b/.test(text) && /\b(rivals?|bots?|cars?|opponents?|enemies)\b/.test(text)) || /\bbegone\b/.test(text)) {
      let count = 0;
      state.bots.forEach((bot, i) => {
        if (botOut(bot)) return;
        startBotFling(bot, 'smite', i);
        count += 1;
      });
      updateNearestHud(0, true);
      updateHud(true);
      return { ok: true, message: count ? `DeepSeek: ${count} rival${count === 1 ? '' : 's'} flung off the cliff!` : 'DeepSeek: there are no rivals left to remove.' };
    }

    // 8. Clear obstacles.
    if (/\b(clear|remove|delete|destroy|clean)\b/.test(text) && /\b(obstacles?|hazards?|rocks?|roadblocks?|road)\b/.test(text)) {
      let count = 0;
      for (const obs of state.obstacles.slice()) {
        breakObstacle(obs);
        count += 1;
      }
      return { ok: true, message: count ? `DeepSeek: cleared ${count} hazard${count === 1 ? '' : 's'} off the road!` : 'DeepSeek: the road is already clear.' };
    }

    // 9. Extra revive.
    if (/\b(revive|extra life|extra lives|heal)\b/.test(text)) {
      state.revivesLeft += 1;
      state.reviveUsed = false;
      updateClassHud();
      return { ok: true, message: `DeepSeek: +1 revive granted (${state.revivesLeft} ready)!` };
    }

    // 10. Refresh cooldowns.
    if (/\b(reset|clear|refresh|no)\b/.test(text) && /\bcooldowns?\b/.test(text)) {
      state.abilityCooldown = 0;
      state.timeSlowCooldown = 0;
      state.warpCooldown = 0;
      state.saveCooldown = 0;
      state.gravityWhipCooldown = 0;
      state.sidTauntCooldown = 0;
      state.sidFriendCooldown = 0;
      state.ahmetWarpCooldown = 0;
      state.ahmetCurseCooldown = 0;
      state.ahmetNerdCooldown = 0;
      state.trollSwapCooldown = 0;
      state.trollPortalCooldown = 0;
      state.trollFreezeLeft = 0;
      state.trollCapLeft = 0;
      state.billyUltCooldown = 0;
      return { ok: true, message: 'DeepSeek: all cooldowns refreshed!' };
    }

    // 11. Top speed / boost.
    if (/\b(boost|nitro|speed|fast|max speed|turbo|afterburner)\b/.test(text)) {
      player.speed = getMaxSpeed();
      state.lastAccel = 0;
      state.boostFx = 0.85;
      state.shake = Math.max(state.shake, 0.2);
      return { ok: true, message: 'DeepSeek: full speed unlocked — Billy is at top speed!' };
    }

    // 12. Plain class names (Time Master, Troll, The Singularity, Sid, Ahmet, 9 Lives, ...).
    if (['rookie', 'limit breaker', '9 lives', 'nine lives', 'time master', 'time_master', 'troll', 'singularity', 'the singularity', 'sid', 'ahmet', 'revive class'].includes(text)) {
      const id = BILLY_CLASS_ALIASES[text];
      if (id) {
        startBillyAdminTransform(id);
        return { ok: true, message: `DeepSeek: Billy is now ${CLASS_BY_ID[id].name} for ${BILLY_ADMIN_DURATION} seconds — ultimates have a ${BILLY_ULT_COOLDOWN} s cooldown!` };
      }
    }

    return { ok: false, message: 'DeepSeek didn’t recognise that — try “autopilot infinite”, “nerd”, “god mode”, “warp 5000”, “slow time”, “money 1000000”, “clear obstacles”, “extra life” or “become time master”.' };
  }

  function updateBillyDock() {
    if (!dom.billyDock) return;
    const isBilly = state.runClass === 'billy';
    dom.billyDock.hidden = !isBilly;
    const auto = state.billyAutoInfinite || state.billyAutoLeft > 0;
    if (dom.shell) {
      dom.shell.classList.toggle('is-billy-autopilot', auto);
      dom.shell.classList.toggle('is-billy-god', state.billyGodMode);
      dom.shell.classList.toggle('is-billy-admin', state.billyAdminLeft > 0);
    }
    if (!isBilly) return;

    const racing = state.mode === 'racing';
    const blocked = state.paused || !state.active || state.billyPromptOpen || state.billyAdminOpen;
    dom.billyDeepseekBtn.disabled = blocked || !racing;
    dom.billyAdminBtn.disabled = blocked || !racing;
    dom.billyDeepseekBtn.classList.toggle('is-active', auto);
    dom.billyAdminBtn.classList.toggle('is-active', state.billyGodMode);
    dom.billyDeepseekBtn.setAttribute('aria-label', auto
      ? (state.billyAutoInfinite ? 'Hey Deepseek active: infinite autopilot running (Y)' : `Hey Deepseek active: autopilot ${Math.ceil(state.billyAutoLeft)} seconds left (Y)`)
      : 'Hey Deepseek: type a command and it happens (Y)');
    dom.billyAdminBtn.setAttribute('aria-label', state.billyGodMode
      ? 'Admin Abuse: god mode on, choose any class for 60 seconds (U)'
      : 'Admin Abuse: choose any class for 60 seconds (U)');

    if (dom.speedClassRow && !dom.speedClassRow.hidden) {
      dom.speedClassText.textContent = auto
        ? (state.billyAutoInfinite ? 'DeepSeek autopilot · ∞' : `DeepSeek autopilot · ${Math.ceil(state.billyAutoLeft)}s`)
        : state.billyGodMode
          ? 'God mode · invincible'
          : 'Billy · admin ready';
    }
  }

  /* ---------- Distance stages ---------- */

  // Applies the visual stack for the current stage: Nightfall (darker scene),
  // Eternal Fog (dense scene fog + hidden backdrop + fog veil), Color
  // Inversion (inverted canvas) and everything before it staying active.
  function applyStageEffects() {
    const idx = state.stageIndex || 0;
    const dark = idx >= 1;
    const fog = idx >= 2;
    const invert = idx >= 3;

    if (dom.shell) {
      dom.shell.classList.toggle('is-stage-dark', dark);
      dom.shell.classList.toggle('is-stage-fog', fog);
      dom.shell.classList.toggle('is-stage-invert', invert);
    }

    const theme = currentTheme();
    if (gfx.scene && gfx.scene.fog) {
      gfx.scene.fog.color.set(theme.fog.color);
      if (fog) {
        gfx.scene.fog.near = 14;
        gfx.scene.fog.far = 118;
      } else {
        gfx.scene.fog.near = theme.fog.near;
        gfx.scene.fog.far = theme.fog.far;
      }
    }
    if (gfx.backdrop) gfx.backdrop.visible = !fog;
  }

  // Swaps the player onto another garage car (or the 9 Lives cat car) mid-run.
  function setRunCar(carId) {
    const def = ALL_CARS_BY_ID[carId];
    if (!def || !gfx.garageCars[carId]) return false;
    state.runCar = carId;
    for (const [id, garageCar] of Object.entries(gfx.garageCars)) {
      garageCar.root.visible = id === carId;
      if (garageCar.flames) garageCar.flames.visible = false;
    }
    player.car = gfx.garageCars[carId];
    poseCar(player.car, player.s, player.xOffset, {});
    player.car.tilt.visible = true;
    configureCarAudio(def.sound);
    const max = getMaxSpeed();
    if (player.speed > max) player.speed = max;
    if (state.hud) state.hud.speed = -1;
    return true;
  }

  function updateStageProgression() {
    let advanced = false;
    while (state.stageIndex < STAGES.length - 1 && player.s >= STAGES[state.stageIndex + 1].at) {
      state.stageIndex += 1;
      const stage = STAGES[state.stageIndex];
      let message = '';

      if (stage.id === 'dark') {
        message = 'Stage 2 · Nightfall — the road goes dark!';
      } else if (stage.id === 'fog') {
        message = 'Stage 3 · Eternal Fog — visibility drops!';
      } else if (stage.id === 'invert') {
        message = 'Stage 4 · Color Inversion — everything flips!';
      } else if (stage.id === 'convert') {
        // Car Conversion: swap to a random car from the player's garage.
        const owned = state.carsOwned.filter((id) => CAR_BY_ID[id]);
        const others = owned.filter((id) => id !== state.runCar);
        const pool = others.length ? others : (owned.length ? owned : ['rusty']);
        const pick = pool[Math.floor(Math.random() * pool.length)];
        setRunCar(pick);
        message = `Stage 5 · Car Conversion — you got ${CAR_BY_ID[pick].name}!`;
      } else if (stage.id === 'rusty') {
        setRunCar('rusty');
        message = 'Stage 6 · Rusty Curse — instant Rusty!';
      } else if (stage.id === 'rookie') {
        // Billy overrides Rookie Reset: the trillion-dollar admin keeps his
        // class — and any Admin Abuse transformation — instead of being
        // swapped to Rookie. Every other class still gets reset as usual.
        const billyOverride = state.runClass === 'billy'
          || (state.billyAdminLeft > 0 && Boolean(state.billyAdminClass));
        if (billyOverride) {
          const borrowed = state.runClass !== 'billy' && CLASS_BY_ID[state.billyAdminClass]
            ? CLASS_BY_ID[state.billyAdminClass].name
            : null;
          message = borrowed
            ? `Stage 7 · Rookie Reset — Billy overrides it! Still ${borrowed} for now.`
            : 'Stage 7 · Rookie Reset — Billy overrides it! Still Billy.';
        } else {
          // Rookie Reset: lose the class (and any cat car / revives) for this run.
          cleanupTimeAbilities(false);
          cleanupTrollAbilities();
          cleanupSingularityAbilities(true);
          cleanupSidAbilities(true);
          cleanupAhmetAbilities();
          cleanupBillyAbilities();
          if (player.targetLane >= LANE_COUNT) {
            player.targetLane = 5;
            player.lane = 5;
            player.xOffset = LANE_CENTERS[5];
          }
          state.runClass = 'rookie';
          state.abilityCooldown = 0;
          state.boostFx = 0;
          state.revivesLeft = 0;
          if (state.runCar === 'cat') {
            setRunCar(CAR_BY_ID[state.equippedCar] ? state.equippedCar : 'rusty');
          }
          updateClassHud();
          updateAbilityHud(true);
          message = 'Stage 7 · Rookie Reset — swapped to Rookie class!';
        }
      }

      applyStageEffects();
      playStageSound();
      showToast('stage', message);
      advanced = true;
    }
    return advanced;
  }

  function resetRace() {
    window.clearTimeout(state.overTimer || 0);
    clearInputs();
    if (state.viewerOpen) closeCarViewer(false);
    state.paused = false;
    dom.pauseOverlay.classList.remove('is-visible');
    dom.pauseOverlay.hidden = true;
    state.rebirthOpen = false;
    if (dom.rebirthConfirm) {
      dom.rebirthConfirm.classList.remove('is-visible');
      dom.rebirthConfirm.hidden = true;
    }

    dom.gameover.classList.remove('is-visible');
    dom.gameover.hidden = true;
    dom.hud.inert = false;

    dom.countdown.hidden = false;
    dom.countdown.classList.remove('is-leaving', 'is-go');
    // (countdown tip is written after the run map is resolved below)

    state.mode = 'countdown';
    state.raceTime = 0;
    state.countdownElapsed = 0;
    state.countdownStage = 0;
    state.goFade = 0;
    state.countdownLeaving = false;
    state.crashTimer = 0;
    state.shake = 0;
    state.fall = null;
    state.result = null;
    state.nextEntityId = 1;
    state.gateCount = 0;
    state.obstacleRows = 0;
    state.visualTime = 0;
    state.runClass = CLASS_BY_ID[state.equipped] ? state.equipped : 'rookie';
    state.stageIndex = 0;
    // 9 Lives always starts in its special cat car; every other class drives
    // the equipped garage car.
    state.runCar = state.runClass === 'nine_lives'
      ? 'cat'
      : (CAR_BY_ID[state.equippedCar] ? state.equippedCar : 'rusty');
    state.selectedCarId = CAR_BY_ID[state.equippedCar] ? state.equippedCar : 'rusty';
    state.runMap = MAP_BY_ID[state.equippedMap] ? state.equippedMap : 'alpine';
    state.selectedMapId = state.runMap;
    // Always re-apply the map so any stage fog/backdrop changes are cleared.
    applyMapTheme(state.runMap);
    applyStageEffects();
    cleanupTimeAbilities(true);
    cleanupTrollAbilities();
    cleanupSingularityAbilities(false);
    cleanupSidAbilities(false);
    cleanupAhmetAbilities();
    cleanupBillyAbilities();
    state.timeSlowLeft = 0;
    state.timeSlowCooldown = 0;
    state.warpCooldown = 0;
    state.warpFlash = 0;
    state.saveSpot = null;
    state.saveCooldown = 0;
    state.blackHoleUsed = false;
    const mapDef = MAP_BY_ID[state.runMap] || MAP_BY_ID.alpine;
    const hazardDef = HAZARD_BY_MAP[state.runMap] || HAZARD_BY_MAP.alpine;
    dom.countdownKicker.textContent = `${mapDef.name} · 7 lanes · 6 cars`;
    dom.countdownTip.innerHTML = `Hold <b>↑</b> to launch. Hold <b>↓ + S</b> (or the stop sign) to super halt. Dodge hazards, never cross a red ${hazardDef.title.toLowerCase()} signal, and keep away from the cliff.`;
    if (dom.signalTitle) dom.signalTitle.textContent = hazardDef.title;
    state.revivesLeft = maxRevivesForClass(state.runClass);
    state.reviveUsed = false;
    state.abilityCooldown = 0;
    state.boostFx = 0;
    state.invuln = 0;
    state.superHalt = false;
    state.bumpCooldown = 0;
    state.bumpFxCooldown = 0;
    state.stats = { collisions: 0, botBreaks: 0, botCollisions: 0, lapses: 0, zoneOuts: 0 };
    hideToast();
    configureCarAudio(ALL_CARS_BY_ID[state.runCar].sound);
    state.hud = {
      distance: -1,
      place: '',
      speed: -1,
      gear: '',
      nearest: '',
      signalKey: '',
      signalLabel: '',
      abilityKey: '',
      classRowKey: '',
    };

    // Clear entities.
    for (const obs of state.obstacles.slice()) {
      gfx.world.remove(obs.object);
    }
    state.obstacles.length = 0;
    clearDebris();
    for (const gate of state.gates.slice()) {
      removeGate(gate);
    }
    state.gates.length = 0;

    // Player: show the equipped garage car.
    for (const [id, garageCar] of Object.entries(gfx.garageCars)) {
      garageCar.root.visible = id === state.runCar;
      if (garageCar.flames) garageCar.flames.visible = false;
    }
    player.car = gfx.garageCars[state.runCar] || gfx.garageCars.rusty;
    player.s = 0;
    player.xOffset = LANE_CENTERS[PLAYER_LANE];
    player.lane = PLAYER_LANE;
    player.targetLane = PLAYER_LANE;
    player.speed = 0;
    player.steerDir = 0;
    player.steerVisual = 0;
    player.pitchDyn = 0;
    player.lastAccel = 0;
    poseCar(player.car, 0, player.xOffset, {});
    for (const wheel of player.car.wheels) wheel.rotation.x = 0;
    player.car.tilt.visible = true;
    if (player.car.flames) player.car.flames.visible = false;

    // Bots: five of the seven lanes, one clear lane in the middle.
    const gridLanes = shuffle([0, 1, 2, 5, 6]);
    state.bots.forEach((bot, i) => {
      bot.lane = gridLanes[i];
      bot.targetLane = gridLanes[i];
      bot.xOffset = LANE_CENTERS[gridLanes[i]];
      bot.s = 0;
      bot.speed = 0;
      bot.launchDelay = bot.profile.reaction + rand(0.02, 0.26);
      bot.thinkTimer = rand(0.05, 0.25);
      bot.laneCooldown = rand(0.1, 0.4);
      bot.steerVisual = 0;
      bot.pitchDyn = 0;
      bot.stopLimit = null;
      bot.bumpCooldown = 0;
      bot.stunTimer = 0;
      bot.lapseLeft = 0;
      bot.lapseTimer = rand(2.5, 5.5) - (1 - bot.profile.skill) * 1.2;
      bot.hazardRollS = 0;
      bot.sucked = false;
      bot.suckT = 0;
      bot.flung = false;
      bot.flingKind = '';
      bot.flingTime = 0;
      bot.flingLaunched = false;
      bot.sidStunLeft = 0;
      bot.car.root.visible = true;
      bot.car.root.scale.setScalar(1);
      bot.car.root.rotation.set(0, 0, 0);
      bot.car.tilt.rotation.set(0, 0, 0);
      bot.laneBias = Array.from({ length: LANE_COUNT }, () => rand(-1, 1));
      poseCar(bot.car, 0, bot.xOffset, {});
      for (const wheel of bot.car.wheels) wheel.rotation.x = 0;
    });

    // Reset the mountain and course.
    resetChunks();
    state.nextGateS = 300 + rand(0, 60);
    state.nextObstacleS = 90 + rand(0, 16);
    generateGatesAhead();
    generateObstaclesAhead();

    // HUD.
    dom.distance.textContent = '0 m';
    dom.place.innerHTML = '– <small>/ 6</small>';
    dom.speed.textContent = '0';
    dom.gear.textContent = 'N';
    dom.nearestValue.textContent = 'On the grid';
    dom.nearestColor.style.backgroundColor = '#ffffff';
    dom.nearestCard.setAttribute('aria-label', 'Nearest bot: on the starting grid.');
    dom.markers.forEach((marker, i) => {
      const bot = state.bots[i];
      marker.style.setProperty('--bot-color', bot ? bot.profile.css : '#fff');
      marker.style.left = '50%';
      marker.classList.remove('is-nearest');
    });
    setSignalChip('green', 'Loading…');
    state.hud.signalKey = '';

    setCountdownNumber('3', false, false);
    dom.countdown.classList.remove('is-leaving');
    updateClassHud();

    resizeRenderer();
    updateCamera(0, true);
    updateSignalHud(true);
    updateNearestHud(0, true);

    state.lastTime = performance.now();
    updatePauseButton();
    if (audio.ready) playCountdownTone(3);
  }

  function startRace() {
    state.mode = 'racing';
    state.raceTime = 0;
    state.goFade = 0.95;
    state.countdownLeaving = false;
    dom.countdown.classList.add('is-go');
    setCountdownNumber('GO!', true, true);
    if (audio.ready) playGoTone();
  }

  function updateCountdown(dt) {
    state.countdownElapsed += dt;
    const stage = state.countdownElapsed < COUNTDOWN_STEP ? 0
      : state.countdownElapsed < COUNTDOWN_STEP * 2 ? 1
        : state.countdownElapsed < COUNTDOWN_STEP * 3 ? 2 : 3;

    if (stage === state.countdownStage) return;
    state.countdownStage = stage;

    if (stage === 1) {
      setCountdownNumber('2');
      if (audio.ready) playCountdownTone(2);
    } else if (stage === 2) {
      setCountdownNumber('1');
      if (audio.ready) playCountdownTone(1);
    } else if (stage === 3) {
      startRace();
    }
  }

  function updateGoOverlay(dt) {
    if (state.goFade <= 0) return;
    state.goFade -= dt;
    if (!state.countdownLeaving && state.goFade < 0.38) {
      state.countdownLeaving = true;
      dom.countdown.classList.add('is-leaving');
    }
    if (state.goFade <= 0) {
      state.goFade = 0;
      dom.countdown.hidden = true;
    }
  }

  /* ---------------------------------------------------------------------
     Player controls, physics, fall
     --------------------------------------------------------------------- */

  // Lane centers for the seven road lanes plus the Void Bridge lanes beyond
  // the right cliff edge (16 m, 20 m and 24 m from the road centre).
  function laneCenterX(lane) {
    if (lane < LANE_COUNT) return LANE_CENTERS[Math.max(0, lane)];
    return LANE_CENTERS[LANE_COUNT - 1] + (lane - (LANE_COUNT - 1)) * LANE_WIDTH;
  }

  function changeLane(dir) {
    if (!state.active || state.mode !== 'racing') return;
    // You're a Nerd / DeepSeek autopilot: the autopilot owns the wheel (and
    // never leaves the road).
    if (autopilotActive()) return;
    const next = player.targetLane + dir;
    if (next < 0) {
      // Rock wall on the left: no lane to move into.
      return;
    }
    if (next >= LANE_COUNT) {
      // Bro I Suck passive (Sid after being revived): he cannot fall off the edge.
      if (state.runClass === 'sid' && state.sidBroActive) return;
      // Void Bridge passive: The Singularity can drive out over the canyon on
      // a spawned dark-energy bridge instead of falling off the cliff.
      if (state.runClass === 'singularity') {
        if (next > BRIDGE_MAX_LANE) return;
        player.targetLane = next;
        player.steerDir = dir;
        if (!state.onVoidBridge) {
          state.onVoidBridge = true;
          playVoidBridgeSound();
          showToast('stage', 'Void Bridge! Dark energy solidifies beneath your tires.');
        }
        return;
      }
      beginFall();
      return;
    }
    if (player.targetLane >= LANE_COUNT) state.onVoidBridge = false;
    player.targetLane = next;
    player.steerDir = dir;
  }

  function updatePlayer(dt) {
    let up = actionDown('up');
    let down = actionDown('down');
    const nerdActive = autopilotActive();
    if (nerdActive) {
      // You're a Nerd / DeepSeek autopilot: dodges hazards, stops at red lights, never falls.
      const ctl = ahmetNerdControl(dt);
      up = ctl.up;
      down = ctl.down;
      state.ahmetNerdStop = ctl.stopLimitS;
    } else {
      state.ahmetNerdStop = null;
    }
    // Super Halt: hold the stop key / stop-sign button while holding the brake.
    const superHalt = !nerdActive && down && actionDown('stop');
    state.superHalt = superHalt;
    const surge = state.singularitySurgeLeft > 0;
    const maxSpeed = getMaxSpeed() * (surge ? SINGULARITY_SURGE_MULT : 1);
    const frac = player.speed / maxSpeed;
    const brakePower = PLAYER_BRAKE * clamp(getMaxSpeed() / PLAYER_MAX_SPEED, 1, 1.9) * (superHalt ? SUPER_HALT_BRAKE_MULT : 1);
    // Faster garage cars also pull a little harder off the line, matching how bots scale.
    const accelScale = Math.pow(Math.max(1, getBaseMaxSpeed() / PLAYER_MAX_SPEED), 0.45) * (surge ? 1.22 : 1)
      * (state.runClass === 'sid' && state.sidBroActive ? 1.38 : 1)
      * (state.runClass === 'ahmet' && state.ahmetCurseLeft > 0 ? AHMET_CURSE_ACCEL_MULT : 1);

    let accel = 0;
    if (up) accel += PLAYER_ACCEL * accelScale * (1 - 0.55 * frac * frac) - 0.35;
    if (down) accel -= brakePower;
    if (!up && !down) {
      accel -= 1.15 + 0.022 * player.speed;
    } else if (up) {
      accel -= 0.018 * player.speed;
    }
    accel -= 9.81 * roadDY(player.s) * 0.5;

    let nextSpeed = player.speed + accel * dt;
    if (nextSpeed <= 0) {
      nextSpeed = 0;
      accel = 0;
    }
    player.speed = Math.min(nextSpeed, maxSpeed);
    player.lastAccel = accel;
    const beforeS = player.s;
    player.s += player.speed * dt;
    // You're a Nerd: never roll across the stop line while the light is red.
    if (nerdActive && state.ahmetNerdStop !== null && beforeS <= state.ahmetNerdStop && player.s > state.ahmetNerdStop) {
      player.s = state.ahmetNerdStop;
      player.speed = 0;
    }

    const targetOff = laneCenterX(player.targetLane);
    player.xOffset = damp(player.xOffset, targetOff, 9.5, dt);
    if (player.steerDir !== 0 && Math.abs(targetOff - player.xOffset) < 0.03) {
      player.steerDir = 0;
    }
    player.steerVisual = damp(player.steerVisual, player.steerDir, 9, dt);
    player.pitchDyn = damp(player.pitchDyn, clamp(accel * 0.0022, -0.06, 0.032), 7, dt);
  }

  function beginFall() {
    if (state.mode !== 'racing') return;
    // You're a Nerd / DeepSeek autopilot: infinite knowledge keeps the car on the road.
    if (autopilotActive() || state.billyGodMode) {
      if (player.targetLane >= LANE_COUNT) {
        player.targetLane = LANE_COUNT - 1;
        player.lane = LANE_COUNT - 1;
        player.xOffset = Math.min(player.xOffset, LANE_CENTERS[LANE_COUNT - 1]);
      }
      return;
    }
    const f = {
      s: player.s,
      sStart: player.s,
      xOffset: player.xOffset,
      speed: Math.max(player.speed, 6),
      ahmetCurse: ahmetInfiniteLives(),
      deathSpeed: player.speed,
      vx: 13.5,
      vy: 0,
      drop: 0,
      airTime: 0,
      airborne: false,
      roll: 0,
      yaw: 0,
      pitch: 0,
    };
    state.mode = 'falling';
    state.fall = f;
    updatePauseButton();
    state.shake = 0.25;
    state.result = null;
    state.invuln = 0;
    state.boostFx = 0;
    player.steerDir = 0;
    player.targetLane = LANE_COUNT;
    player.car.tilt.visible = true;
    if (player.car.flames) player.car.flames.visible = false;
    clearInputs();
    if (audio.ready) playCrashSound('cliff');
  }

  function updateFall(dt) {
    const f = state.fall;
    if (!f) return;

    f.speed = Math.max(0, f.speed - 5 * dt);
    f.s += f.speed * dt;

    if (!f.airborne) {
      f.xOffset += f.vx * dt;
      f.roll = damp(f.roll, 0.16, 7, dt);
      if (f.xOffset >= ROAD_HALF - 0.25) {
        f.airborne = true;
        f.airTime = 0;
        f.vy = 1.5;
        f.vx = 12.8;
      }
    } else {
      f.airTime += dt;
      f.xOffset += f.vx * dt;
      f.vx = Math.max(6, f.vx - 1.2 * dt);
      f.vy -= 24 * dt;
      f.drop += f.vy * dt;
      f.roll += 2.5 * dt;
      f.yaw += 1.1 * dt;
      f.pitch = damp(f.pitch, -0.45, 2.0, dt);
    }

    player.s = f.s;
    player.xOffset = f.xOffset;
    player.speed = f.speed;

    if (f.airborne && f.airTime > 0.96) {
      if (f.ahmetCurse) {
        revivePlayer(f.sStart, true, f.deathSpeed);
      } else if (state.revivesLeft > 0) {
        revivePlayer(f.sStart);
      } else {
        showRunOver(makeResult('cliff', f.sStart));
      }
    }
  }

  /* ---------- Revive (Ghost class; 9 Lives has nine charges) ---------- */

  function findReviveSpot(deathS) {
    let s0 = Math.max(0, deathS - REVIVE_DISTANCE);

    // Don't materialise inside an avalanche gantry's stop zone; step back
    // just in front of it instead.
    for (const gate of state.gates) {
      if (s0 > gate.s - 6 && s0 < gate.s + 16) {
        s0 = Math.max(0, gate.s - 16);
      }
    }

    const previousLane = clamp(player.targetLane, 0, 5);
    let bestLane = 3;
    let bestScore = Infinity;

    for (let lane = 0; lane <= 5; lane += 1) {
      let blocked = false;
      for (const obs of state.obstacles) {
        if (obs.lane !== lane) continue;
        if (Math.abs(obs.s - s0) < obs.halfLength + CAR_HALF_LENGTH + 7) {
          blocked = true;
          break;
        }
        if (obs.s > s0 - 11 && obs.s < s0 + 16) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;

      let score = Math.abs(lane - previousLane) * 2;
      if (lane === 5) score += 1.5;
      for (const bot of state.bots) {
        const gap = bot.s - s0;
        if (Math.abs(bot.xOffset - LANE_CENTERS[lane]) < 2.4 && gap > -10 && gap < 12) score += 25;
      }
      if (score < bestScore) {
        bestScore = score;
        bestLane = lane;
      }
    }

    return { s: s0, lane: bestLane };
  }

  function revivePlayer(deathS, ahmetCurse = false, momentumSpeed = 0) {
    if (!ahmetCurse && state.revivesLeft <= 0) return false;

    const spot = findReviveSpot(deathS);
    if (ahmetCurse) {
      // The Ahmet Curse grants infinite lives for its 30 second flow state.
      state.ahmetCurseRespawns += 1;
    } else {
      state.revivesLeft -= 1;
      state.reviveUsed = state.revivesLeft <= 0;
    }
    state.mode = 'racing';
    state.fall = null;
    state.result = null;
    state.shake = 0.28;
    state.invuln = REVIVE_INVULN;
    state.boostFx = 0;

    const p = player;
    p.s = spot.s;
    p.lane = spot.lane;
    p.targetLane = spot.lane;
    p.xOffset = LANE_CENTERS[spot.lane];
    // The Ahmet Curse: a respawn only loses 100 km/h of momentum instead of
    // resetting to a standstill.
    p.speed = ahmetCurse
      ? Math.min(Math.max(0, momentumSpeed - AHMET_CURSE_RESPAWN_LOSS_KMH / 3.6), getMaxSpeed())
      : 0;
    p.steerDir = 0;
    p.steerVisual = 0;
    p.pitchDyn = 0;
    p.lastAccel = 0;
    p.car.tilt.visible = true;
    if (p.car.flames) p.car.flames.visible = false;
    poseCar(p.car, p.s, p.xOffset, {});
    for (const wheel of p.car.wheels) wheel.rotation.x = 0;

    clearInputs();
    updateCamera(0, true);
    updateClassHud();
    updateHud(true);

    const back = Math.round(deathS - spot.s);
    if (ahmetCurse) {
      const keptKmh = Math.round(p.speed * 3.6);
      showToast('revive', `The Ahmet Curse! Infinite lives — ${Math.ceil(state.ahmetCurseLeft)} s left · respawned at ${keptKmh} km/h (only −100 km/h)!`);
    } else if (state.runClass === 'sid') {
      // Sid's revive triggers the "Bro I Suck" passive for the rest of the ride.
      state.sidBroActive = true;
      updateClassHud();
      showToast('revive', 'Sid revives! Bro I Suck activated: +100% speed and he cannot fall off the edge!');
    } else if (state.runClass === 'nine_lives') {
      const left = state.revivesLeft;
      showToast('revive', `${back > 1 ? `9 Lives! ${back} m back` : '9 Lives! Back on the road'} · ${left} left`);
    } else {
      showToast('revive', back > 1 ? `Revive! ${back} m back` : 'Revive! Back on the road');
    }
    if (audio.ready) playReviveSound();
    return true;
  }

  /* ---------- Max Speed / Limit Breaker ability ---------- */

  function activateAbility() {
    if (!state.active || state.mode !== 'racing') return;
    if (!isAbilityClass(state.runClass)) return;
    if (state.abilityCooldown > 0.001) return;

    ensureAudio();
    const limit = state.runClass === 'limit_breaker';
    const maxSpeed = getMaxSpeed();

    player.speed = maxSpeed;
    player.lastAccel = 0;
    state.abilityCooldown = ABILITY_COOLDOWN;
    state.boostFx = 0.85;
    state.shake = Math.max(state.shake, 0.2);

    showToast(
      limit ? 'limit_breaker' : 'max_speed',
      limit ? 'Limit Breaker! +100 km/h limit' : 'Max Speed!'
    );
    updateAbilityHud(true);
    updateHud(true);
    if (audio.ready) playBoostSound(limit);
  }

  function beginCrash(reason) {
    if (state.mode !== 'racing' || state.invuln > 0) return;
    // DeepSeek "god mode": nothing can crash Billy.
    if (state.billyGodMode) return;

    if (state.revivesLeft > 0) {
      revivePlayer(player.s);
      return;
    }
    if (ahmetInfiniteLives()) {
      revivePlayer(player.s, true, player.speed);
      return;
    }

    state.mode = 'crashed';
    state.crashTimer = 0.82;
    updatePauseButton();
    state.shake = 1;
    state.result = makeResult(reason, player.s);
    player.speed = 0;
    player.lastAccel = 0;
    player.steerDir = 0;
    player.car.tilt.visible = true;
    if (player.car.flames) player.car.flames.visible = false;
    clearInputs();
    if (audio.ready) playCrashSound(reason);
  }

  /* ---------------------------------------------------------------------
     Bots: racing line, traffic awareness, lights and lane changes
     --------------------------------------------------------------------- */

  function buildRacerList(excludeBot) {
    const list = [{
      id: 'player',
      s: player.s,
      speed: player.speed,
      xOffset: player.xOffset,
      targetLane: player.targetLane,
      lane: player.lane,
      isPlayer: true,
    }];
    for (const bot of state.bots) {
      if (bot === excludeBot) continue;
      list.push({
        id: bot.id,
        s: bot.s,
        speed: bot.speed,
        xOffset: bot.xOffset,
        targetLane: bot.targetLane,
        lane: bot.lane,
        isPlayer: false,
      });
    }
    return list;
  }

  function laneCarInfo(bot, lane, racers) {
    const laneX = LANE_CENTERS[lane];
    let aheadGap = Infinity;
    let aheadSpeed = 0;
    let behindGap = Infinity;
    for (const other of racers) {
      const occupies = Math.abs(other.xOffset - laneX) < 2.25 || other.targetLane === lane;
      if (!occupies) continue;
      const gap = other.s - bot.s;
      if (gap >= 0 && gap < aheadGap) {
        aheadGap = gap;
        aheadSpeed = other.speed;
      } else if (gap < 0 && -gap < behindGap) {
        behindGap = -gap;
      }
    }
    return { aheadGap, aheadSpeed, behindGap };
  }

  function evaluateBotLane(bot, lane, racers) {
    let score = 0;
    const speedScale = Math.max(1, getBaseMaxSpeed() / PLAYER_MAX_SPEED);
    const look = (115 + bot.speed * 0.95) * speedScale;

    for (const obs of state.obstacles) {
      if (obs.lane !== lane) continue;
      const d = obs.s - bot.s;
      if (d > -4 && d < look) {
        score -= d < 16 ? 6500 : (1700 - d * 2.4);
      }
    }

    const laneX = LANE_CENTERS[lane];
    for (const other of racers) {
      const occupies = Math.abs(other.xOffset - laneX) < 2.25 || other.targetLane === lane;
      if (!occupies) continue;
      const gap = other.s - bot.s;
      if (gap >= 0 && gap < 85) {
        const safe = 8 + Math.max(bot.speed, other.speed) * 0.46;
        if (gap < 7) score -= 1000;
        else if (gap < safe) {
          score -= other.speed < bot.speed - 0.3 ? (980 - gap * 8) : (280 - gap * 3.2);
        } else if (gap < 55) {
          score -= (55 - gap) * (other.speed < bot.speed - 0.5 ? 3.4 : 1.1);
        }
      } else if (gap < 0 && gap > -16) {
        score -= 160 + (-gap) * 7;
      }
    }

    score += bot.laneBias[lane] * 6;
    if (lane === PLAYER_LANE) score += 2;
    // Bots are a little wary of the cliff lane, depending on skill.
    if (lane === 6) score -= 5 + (1 - bot.profile.skill) * 18;
    return score;
  }

  function chooseBotLane(bot, racers) {
    let bestLane = bot.targetLane;
    let bestScore = evaluateBotLane(bot, bestLane, racers) + 46;

    for (let lane = 0; lane < LANE_COUNT; lane += 1) {
      if (lane === bot.targetLane) continue;
      const score = evaluateBotLane(bot, lane, racers);
      if (score > bestScore) {
        bestScore = score;
        bestLane = lane;
      }
    }
    return bestLane;
  }

  function laneIsEnterable(bot, lane, racers, immediate = false) {
    if (lane < 0 || lane >= LANE_COUNT) return false;
    const speedScale = Math.max(1, getBaseMaxSpeed() / PLAYER_MAX_SPEED);
    for (const obs of state.obstacles) {
      if (obs.lane !== lane) continue;
      const d = obs.s - bot.s;
      if (d > -4 && d < (immediate ? 15 : 24) * speedScale) return false;
    }
    const laneX = LANE_CENTERS[lane];
    for (const other of racers) {
      const occupies = Math.abs(other.xOffset - laneX) < 2.2 || other.targetLane === lane;
      if (!occupies) continue;
      const gap = other.s - bot.s;
      const aheadLimit = (immediate ? 7 : 11) * speedScale;
      const behindLimit = (immediate ? 5.5 : 7.5) * speedScale;
      if (gap > -behindLimit && gap < aheadLimit) return false;
    }
    return true;
  }

  function nearestGateForBot(bot) {
    for (const gate of state.gates) {
      if (gate.s - bot.s > -6) {
        if (gate.s - (bot.s + CAR_FRONT) > -0.35) return gate;
        return null;
      }
    }
    return null;
  }

  function updateBots(dt) {
    const p = player;
    const baseMax = getBaseMaxSpeed();
    const speedScale = Math.max(1, baseMax / PLAYER_MAX_SPEED);
    const dangerRange = 48 * speedScale;

    for (let bi = 0; bi < state.bots.length; bi += 1) {
      const bot = state.bots[bi];
      // Rivals flung by Gravity Whip / swallowed by the Apocalypse hole are
      // animated in updateBotCars; whipped bots rejoin behind the player later.
      if (bot.flung) {
        bot.flingTime += dt;
        if (bot.flingKind === 'whip' && bot.flingTime >= WHIP_FLING_TOTAL) respawnWhippedBot(bot, bi);
        continue;
      }
      // Rivals trapped in the black hole are driven by updateBotCars instead.
      if (bot.sucked) {
        bot.speed = 0;
        continue;
      }
      // Sid's Haha EZ U Suck: taunted rivals are stunned in place for 10 seconds.
      if (bot.sidStunLeft > 0) {
        bot.sidStunLeft = Math.max(0, bot.sidStunLeft - dt);
        bot.speed = 0;
        bot.steerDir = 0;
        continue;
      }
      if (state.raceTime < bot.launchDelay) {
        bot.speed = 0;
        continue;
      }
      // Apocalypse Warp: rivals reaching the stationary wormhole are swallowed.
      if (state.apocalypseHole) {
        const hs = state.apocalypseHole.s;
        if (bot.s > hs - APOCALYPSE_HOLE_TRIGGER_BACK && bot.s < hs + APOCALYPSE_HOLE_TRIGGER_AHEAD) {
          swallowBot(bot, bi);
          continue;
        }
      }
      // Troll Charge 2/3: rivals are completely stopped for 10 seconds.
      if (state.trollFreezeLeft > 0) {
        bot.speed = 0;
        bot.steerDir = 0;
        continue;
      }

      if (bot.bumpCooldown > 0) bot.bumpCooldown = Math.max(0, bot.bumpCooldown - dt);
      if (bot.stunTimer > 0) bot.stunTimer = Math.max(0, bot.stunTimer - dt);

      // Every so often a rival loses concentration for a moment: it holds
      // its lane and line instead of scanning for hazards, which is how bots
      // end up ploughing through rocks and barricades (and slowing down).
      if (bot.lapseLeft > 0) {
        bot.lapseLeft = Math.max(0, bot.lapseLeft - dt);
        if (bot.lapseLeft === 0) bot.lapseTimer = rand(5.5, 11) - (1 - bot.profile.skill) * 2.2;
      } else {
        bot.lapseTimer -= dt;
        if (bot.lapseTimer <= 0) {
          bot.lapseLeft = rand(0.8, 1.25) + (1 - bot.profile.skill) * 0.4;
          bot.lapseTimer = rand(5.5, 11) - (1 - bot.profile.skill) * 2.2;
          state.stats.lapses += 1;
        }
      }
      let lapsing = bot.lapseLeft > 0;

      const profile = bot.profile;
      // Bot pace scales with the player's garage car (but not with the
      // temporary Limit Breaker bonus), keeping every tier competitive.
      const botBrake = profile.brake * speedScale;
      const botAccel = profile.accel * Math.pow(speedScale, 0.45);

      // Keep the pack within reach without teleporting anyone: bots that
      // fall far behind find a little extra pace, leaders ease slightly.
      const delta = p.s - bot.s;
      let rubber = 0;
      if (delta > 30) rubber = clamp((delta - 30) / 160, 0, 1) * 0.075;
      else if (delta < -30) rubber = -clamp((-delta - 30) / 160, 0, 1) * 0.035;
      let topEff = (profile.topSpeed / PLAYER_MAX_SPEED) * baseMax * (1 + rubber);
      // Troll Charge 3/3: rivals cannot exceed 50 km/h while the rainbow is lit.
      if (state.trollCapLeft > 0) topEff = Math.min(topEff, TROLL_CAP_SPEED);

      bot.thinkTimer -= dt;
      bot.laneCooldown -= dt;

      // Immediate obstacle danger makes a bot look again right away.
      let dangerAhead = false;
      for (const obs of state.obstacles) {
        if (obs.lane !== bot.targetLane) continue;
        const d = obs.s - bot.s;
        if (d > 0 && d < dangerRange) {
          dangerAhead = true;
          break;
        }
      }
      if (dangerAhead && bot.laneCooldown <= 0 && !lapsing) bot.thinkTimer = Math.min(bot.thinkTimer, 0.02);

      if (bot.thinkTimer <= 0) {
        bot.thinkTimer = (0.15 + (1 - profile.skill) * 0.15) * rand(0.85, 1.15);
        if (bot.laneCooldown <= 0 && !lapsing) {
          // Spotting a hazard in our lane: most of the time the bot changes
          // lanes, but now and then it zones out, holds its line and ends up
          // ploughing through the hazard (breaking it, and slowing right down).
          let laneHazard = null;
          let laneHazardDist = Infinity;
          const lookDist = (115 + bot.speed * 0.95) * speedScale;
          for (const obs of state.obstacles) {
            if (obs.lane !== bot.targetLane) continue;
            const d = obs.s - bot.s;
            if (d > 8 && d < lookDist && d < laneHazardDist) {
              laneHazard = obs;
              laneHazardDist = d;
            }
          }
          if (laneHazard && bot.hazardRollS !== laneHazard.s) {
            bot.hazardRollS = laneHazard.s;
            // Lower-skill rivals are more likely to misjudge a hazard.
            const zoneOutChance = 0.13 + (1 - profile.skill) * 0.22;
            if (Math.random() < zoneOutChance) {
              bot.lapseLeft = clamp((laneHazardDist - 1) / Math.max(bot.speed, 10) + 0.25, 0.5, 5.0);
              bot.lapseTimer = Math.max(bot.lapseTimer, 3.5);
              lapsing = true;
              bot.thinkTimer = 0.12;
              state.stats.zoneOuts += 1;
            }
          }
          if (!lapsing) {
            const racers = buildRacerList(bot);
            const desired = chooseBotLane(bot, racers);
            if (desired !== bot.targetLane) {
              const dir = Math.sign(desired - bot.targetLane);
              const candidate = bot.targetLane + dir;
              if (laneIsEnterable(bot, candidate, racers, dangerAhead)) {
                bot.targetLane = candidate;
                bot.laneCooldown = (0.3 + (1 - profile.skill) * 0.3) * rand(0.9, 1.1);
                bot.steerDir = dir;
              }
            }
          }
        }
      }

      let desired = topEff;
      let stopLimit = null;
      const gate = nearestGateForBot(bot);

      if (gate && gate.phase !== 'green') {
        const bumperDist = gate.s - (bot.s + CAR_FRONT);
        let mustStop = false;
        if (gate.phase === 'red') {
          mustStop = true;
        } else if (gate.phase === 'amber') {
          const reaction = 0.08 + (1 - profile.skill) * 0.12;
          const stopDist = bot.speed * reaction + (bot.speed * bot.speed) / (2 * botBrake);
          mustStop = bumperDist > stopDist + 4.5;
        }
        if (mustStop) {
          const targetS = gate.s - CAR_FRONT - 0.62;
          const dist = targetS - bot.s;
          const effective = dist - bot.speed * 0.06;
          const vLimit = effective > 0 ? Math.sqrt(2 * botBrake * effective) : 0;
          desired = Math.min(desired, vLimit);
          stopLimit = targetS;
        }
      }

      // Traffic directly ahead in the chosen lane (ignored during a lapse).
      if (!lapsing) {
        const laneInfo = laneCarInfo(bot, bot.targetLane, buildRacerList(bot));
        if (laneInfo.aheadGap < Infinity) {
          const gap = laneInfo.aheadGap;
          const safe = 7.5 + bot.speed * 0.43;
          if (gap < safe) {
            const follow = Math.max(0, laneInfo.aheadSpeed - (safe - gap) * 1.35);
            desired = Math.min(desired, gap < 6 ? 0 : follow);
          }
        }
      }

      if (bot.speed < desired) {
        const taper = 1 - 0.48 * clamp(bot.speed / topEff, 0, 1);
        // Stunned bots (just smashed a hazard) take a moment to get back up to pace.
        const recovery = bot.stunTimer > 0 ? 0.34 : 1;
        bot.speed = Math.min(desired, bot.speed + botAccel * taper * recovery * dt);
      } else if (bot.speed > desired + 0.04) {
        const decel = bot.speed - desired > 1.6 ? botBrake : 5.2;
        bot.speed = Math.max(desired, bot.speed - decel * dt);
      }

      const prevS = bot.s;
      bot.s += bot.speed * dt;
      if (stopLimit !== null && prevS <= stopLimit + 0.05 && bot.s > stopLimit) {
        bot.s = stopLimit;
        bot.speed = 0;
      }

      const targetOff = LANE_CENTERS[bot.targetLane];
      bot.xOffset = damp(bot.xOffset, targetOff, profile.laneSpeed, dt);
      bot.lane = bot.targetLane;
      if (bot.steerDir && Math.abs(targetOff - bot.xOffset) < 0.04) bot.steerDir = 0;
      bot.steerVisual = damp(bot.steerVisual, bot.steerDir, 8, dt);
      bot.pitchDyn = damp(bot.pitchDyn, clamp((desired - bot.speed) * 0.002, -0.04, 0.03), 6, dt);
    }
  }

  function updateBotCars(dt) {
    for (let i = 0; i < state.bots.length; i += 1) {
      const bot = state.bots[i];
      if (bot.flung) {
        const t = bot.flingTime;
        if (bot.flingKind === 'whip') {
          if (t < WHIP_PULL_TIME) {
            // Violently reeled in toward the player's rear bumper.
            const k = clamp(t / WHIP_PULL_TIME, 0, 1);
            const ease = k * k;
            const targetS = Math.max(0, player.s - 5.4 - i * 1.45);
            const targetX = player.xOffset + (i - 2) * 1.55;
            const sx = roadX(bot.flingStartS) + bot.flingStartX;
            const sy = roadY(bot.flingStartS) + 0.3;
            const sz = -bot.flingStartS;
            const tx = roadX(targetS) + targetX;
            const ty = roadY(targetS) + 0.55;
            const tz = -targetS;
            const ang = bot.flingAngle + k * 7.5;
            const radius = (1 - ease) * 4.4;
            bot.car.root.visible = true;
            bot.car.root.scale.setScalar(1);
            bot.car.root.position.set(
              lerp(sx, tx, ease) + Math.cos(ang) * radius,
              lerp(sy, ty, ease) + Math.sin(k * Math.PI) * 1.5,
              lerp(sz, tz, ease) + Math.sin(ang) * radius * 0.5
            );
            bot.car.root.rotation.set(k * 7, ang * 1.6, k * 5);
            bot.car.tilt.rotation.set(0, 0, 0);
          } else if (t < WHIP_PULL_TIME + WHIP_LAUNCH_TIME) {
            if (!bot.flingLaunched) {
              bot.flingLaunched = true;
              const bs = Math.max(0, player.s - 5.4 - i * 1.45);
              bot.flingBaseX = roadX(bs) + player.xOffset + (i - 2) * 1.55;
              bot.flingBaseY = roadY(bs) + 0.85;
              bot.flingBaseZ = -bs;
              bot.flingBaseT = t;
            }
            const u = Math.max(0, t - bot.flingBaseT);
            bot.car.root.visible = true;
            bot.car.root.scale.setScalar(1);
            bot.car.root.position.set(
              bot.flingBaseX + 15.5 * u,
              bot.flingBaseY + 5.6 * u - 9.4 * u * u,
              bot.flingBaseZ - 7.5 * u
            );
            bot.car.root.rotation.set(u * 6 + bot.flingAngle, u * 5, u * 7 + 0.8);
            bot.car.tilt.rotation.set(0, 0, 0);
          } else {
            bot.car.root.visible = false;
          }
        } else if (bot.flingKind === 'ram' || bot.flingKind === 'smite') {
          // Sid's Lock-In Ram / DeepSeek smite: hurled sideways off the cliff for good.
          const sx = roadX(bot.flingStartS) + bot.flingStartX;
          const sy = roadY(bot.flingStartS) + 0.35;
          const sz = -bot.flingStartS;
          bot.car.root.visible = t < 1.65;
          bot.car.root.scale.setScalar(1);
          bot.car.root.position.set(sx + 17 * t, sy + 5.4 * t - 9.2 * t * t, sz - 7 * t);
          bot.car.root.rotation.set(t * 5.2 + bot.flingAngle, t * 4.2, t * 7.5 + 0.6);
          bot.car.tilt.rotation.set(0, 0, 0);
        } else {
          // Apocalypse swallow: spiral into the stationary wormhole.
          const hs = state.apocalypseHole ? state.apocalypseHole.s : bot.flingStartS;
          const hx = roadX(hs);
          const hy = roadY(hs) + 4.6;
          const hz = -hs;
          const sx = roadX(bot.flingStartS) + bot.flingStartX;
          const sy = roadY(bot.flingStartS) + 0.3;
          const sz = -bot.flingStartS;
          const k = clamp(t / 1.15, 0, 1);
          const ease = k * k;
          const ang = bot.flingAngle + k * 10;
          const radius = (1 - ease) * 7.5;
          bot.car.root.visible = k < 0.992;
          bot.car.root.position.set(
            lerp(sx, hx, ease) + Math.cos(ang) * radius,
            lerp(sy, hy, ease) + Math.sin(ang) * radius * 0.35 + Math.sin(k * Math.PI) * 1.5,
            lerp(sz, hz, ease) + Math.sin(ang) * radius * 0.55
          );
          bot.car.root.rotation.set(t * 6 + bot.flingAngle, ang * 1.5, t * 5);
          bot.car.tilt.rotation.set(0, 0, 0);
          bot.car.root.scale.setScalar(Math.max(0.03, 1 - ease * 0.96));
        }
        spinWheels(bot.car, 22, dt);
        continue;
      }
      if (bot.sucked) {
        // Spiral into the roaming black hole, shrinking until swallowed.
        const hole = state.blackHole;
        const holeS = player.s + 26;
        const hx = roadX(holeS);
        const hy = roadY(holeS) + 3.6;
        const hz = -holeS;
        const sx = roadX(bot.suckStartS) + bot.suckStartX;
        const sy = roadY(bot.suckStartS) + 0.3;
        const sz = -bot.suckStartS;
        bot.suckT = Math.min(1, bot.suckT + dt / (1.05 + (i % 3) * 0.13));
        const t = bot.suckT;
        const ease = t * t;
        const ang = bot.suckAngle + t * 9;
        const radius = (1 - ease) * 8;
        bot.car.root.visible = t < 0.992 && Boolean(hole);
        bot.car.root.position.set(
          lerp(sx, hx, ease) + Math.cos(ang) * radius,
          lerp(sy, hy, ease) + Math.sin(ang) * radius * 0.32 + Math.sin(t * Math.PI) * 1.4,
          lerp(sz, hz, ease) + Math.sin(ang) * radius * 0.55
        );
        bot.car.root.rotation.set(t * 5 + bot.suckAngle, ang * 1.5, t * 4);
        bot.car.tilt.rotation.set(0, 0, 0);
        bot.car.root.scale.setScalar(Math.max(0.04, 1 - ease * 0.94));
        spinWheels(bot.car, 24, dt);
        continue;
      }
      const frac = clamp(bot.speed / PLAYER_MAX_SPEED, 0, 1.15);
      const roll = bot.steerVisual * 0.078 * (0.4 + 0.6 * frac);
      const yaw = -bot.steerVisual * 0.072 * (0.4 + 0.6 * frac);
      poseCar(bot.car, bot.s, bot.xOffset, {
        tiltRoll: roll,
        tiltYaw: yaw,
        tiltPitch: bot.pitchDyn,
      });
      spinWheels(bot.car, bot.speed, dt);
    }
  }

  function isCliffView() {
    return Boolean(state.fall) && (
      state.mode === 'falling' ||
      (state.mode === 'gameover' && state.result && state.result.reason === 'cliff')
    );
  }

  function updatePlayerCar(dt) {
    const p = player;

    if (isCliffView()) {
      const f = state.fall;
      const basePitch = Math.atan(roadDY(f.s));
      const baseYaw = -Math.atan(roadDX(f.s));
      p.car.root.position.set(roadX(f.s) + f.xOffset, roadY(f.s) + f.drop, -f.s);
      p.car.root.rotation.set(basePitch + f.pitch, baseYaw + f.yaw, f.roll);
      p.car.tilt.rotation.set(0, 0, 0);
      spinWheels(p.car, f.speed, dt);
      return;
    }

    if (state.mode === 'crashed' || state.mode === 'gameover') {
      // Keep the car planted where it stopped; a tiny impact squat sells the hit.
      poseCar(p.car, p.s, p.xOffset, {
        tiltRoll: p.steerVisual * 0.07,
        tiltYaw: -p.steerVisual * 0.06,
        tiltPitch: state.mode === 'crashed' ? -0.035 : 0,
      });
      return;
    }

    const frac = clamp(p.speed / PLAYER_MAX_SPEED, 0, 1.15);
    const roll = p.steerVisual * 0.082 * (0.4 + 0.6 * frac);
    const yaw = -p.steerVisual * 0.075 * (0.4 + 0.6 * frac);
    let dynPitch = p.pitchDyn;
    if (state.mode === 'countdown') {
      dynPitch = actionDown('up') ? 0.012 : 0;
    }
    poseCar(p.car, p.s, p.xOffset, {
      tiltRoll: roll,
      tiltYaw: yaw,
      tiltPitch: dynPitch,
    });
    spinWheels(p.car, p.speed, dt);
  }

  /* ---------------------------------------------------------------------
     Gates, obstacles, collisions
     --------------------------------------------------------------------- */

  function updateGates(dt) {
    for (const gate of state.gates) {
      gate.timeLeft -= dt;
      let guard = 0;
      while (gate.timeLeft <= 0 && guard < 4) {
        guard += 1;
        advanceGatePhase(gate);
      }
    }
  }

  function updateGateVisuals(dt) {
    const time = state.visualTime;
    for (const gate of state.gates) {
      paintGate(gate);
      const target = gate.phase === 'red' ? 1 : 0;
      gate.amount = damp(gate.amount, target, gate.phase === 'red' ? 9 : 12, dt);
      const a = clamp(gate.amount, 0, 1);
      gate.avalanche.visible = a > 0.012;
      gate.glowMat.opacity = 0.42 + Math.sin(time * 5 + gate.id) * 0.1;

      const meshes = gate.clusterMeshes;
      const motion = gfx.gate.clusterMotion;
      for (let i = 0; i < meshes.length; i += 1) {
        const mesh = meshes[i];
        const m = motion[i];
        mesh.visible = a > 0.012;
        if (!mesh.visible) continue;
        const local = clamp((a - m.delay * 0.5) / (1 - m.delay * 0.5), 0, 1);
        const ease = 1 - Math.pow(1 - local, 3);
        const inv = 1 - ease;
        mesh.position.set(
          m.home.x + m.from.x * inv,
          m.home.y + m.from.y * inv + (a > 0.9 ? Math.sin(time * 4.6 + i * 1.9) * 0.1 * a : 0),
          m.home.z + m.from.z * inv
        );
        mesh.rotation.z = m.rot * inv;
        mesh.rotation.x = Math.sin(time * 2.2 + i) * 0.03 * a;
        const s = 0.74 + 0.26 * ease;
        mesh.scale.setScalar(s);
      }
    }
  }

  function checkCollisions(prevS) {
    const p = player;
    if (state.invuln > 0) return;
    // Out on the Void Bridge the player is past the road, lane hazards and
    // avalanche gantries entirely.
    if (state.runClass === 'singularity' && (p.targetLane >= LANE_COUNT || p.xOffset > ROAD_HALF + 0.25)) return;

    // Avalanche line: only crossing the stop line while the lamp is red is fatal.
    const frontPrev = prevS + CAR_FRONT;
    const frontNow = p.s + CAR_FRONT;
    for (const gate of state.gates) {
      if (frontPrev <= gate.s && frontNow > gate.s && gate.phase === 'red') {
        beginCrash(currentHazard().id);
        return;
      }
    }

    // Lane hazards.
    for (const obs of state.obstacles) {
      if (Math.abs(obs.s - p.s) > obs.halfLength + CAR_HALF_LENGTH + 1.5) continue;
      if (Math.abs(obs.s - p.s) < obs.halfLength + CAR_HALF_LENGTH * 0.84 &&
          Math.abs(p.xOffset - LANE_CENTERS[obs.lane]) < obs.halfWidth + CAR_HALF_WIDTH * 0.82) {
        beginCrash(obs.type);
        return;
      }
    }
  }

  /* ---------- Car-to-car contact & bots breaking hazards ---------- */

  function bumpReady(racer) {
    if (racer === player) {
      if (state.bumpCooldown > 0) return false;
      state.bumpCooldown = BUMP_COOLDOWN;
      return true;
    }
    if (racer.bumpCooldown > 0) return false;
    racer.bumpCooldown = BUMP_COOLDOWN;
    return true;
  }

  function playerBumpFeedback() {
    state.shake = Math.max(state.shake, 0.34);
    if (state.bumpFxCooldown > 0) return;
    state.bumpFxCooldown = BUMP_FX_COOLDOWN;
    playBumpSound();
    showToast('bump', 'Bumped! Both cars slowed.');
  }

  function resolveRacerCollisions() {
    const racers = [player, ...state.bots];
    const xMin = LANE_CENTERS[0];
    const xMax = LANE_CENTERS[LANE_COUNT - 1];

    for (let i = 0; i < racers.length; i += 1) {
      const a = racers[i];
      const aIsPlayer = a === player;
      for (let j = i + 1; j < racers.length; j += 1) {
        const b = racers[j];
        const bIsPlayer = b === player;
        if ((!aIsPlayer && botOut(a)) || (!bIsPlayer && botOut(b))) continue;
        // The player only trades paint while actually racing (not while
        // falling, crashing, or ghosted after a Revive) — and never game over.
        if (aIsPlayer || bIsPlayer) {
          if (state.mode !== 'racing' || state.invuln > 0) continue;
        }
        if (!aIsPlayer && state.raceTime < a.launchDelay) continue;
        if (!bIsPlayer && state.raceTime < b.launchDelay) continue;

        const ds = a.s - b.s;
        const dx = a.xOffset - b.xOffset;
        if (Math.abs(ds) >= CAR_COLLISION_LEN || Math.abs(dx) >= CAR_COLLISION_WID) continue;

        // Mostly alongside each other -> scrape sideways. Otherwise one ran
        // into the back of the other -> nose-to-tail bump.
        const sideBySide = Math.abs(ds) < CAR_HALF_LENGTH * 1.35 && Math.abs(dx) > 0.65;
        let aHit = false;
        let bHit = false;

        if (sideBySide) {
          const overlap = CAR_COLLISION_WID - Math.abs(dx);
          const dir = dx >= 0 ? 1 : -1;
          a.xOffset = clamp(a.xOffset + dir * (overlap * 0.5 + 0.03), xMin, xMax);
          b.xOffset = clamp(b.xOffset - dir * (overlap * 0.5 + 0.03), xMin, xMax);
          // Bots steer away from the contact instead of grinding into it.
          for (const racer of [a, b]) {
            if (racer === player) continue;
            const lane = clamp(Math.round(racer.xOffset / LANE_WIDTH + 3), 0, LANE_COUNT - 1);
            racer.targetLane = lane;
            racer.lane = lane;
            racer.laneCooldown = Math.max(racer.laneCooldown, 0.65);
            racer.thinkTimer = Math.max(racer.thinkTimer, 0.12);
          }
          aHit = bumpReady(a);
          bHit = bumpReady(b);
          if (aHit) a.speed *= aIsPlayer ? 0.76 : 0.7;
          if (bHit) b.speed *= bIsPlayer ? 0.76 : 0.7;
        } else {
          const front = ds >= 0 ? a : b;
          const rear = ds >= 0 ? b : a;
          const frontIsPlayer = front === player;
          const rearIsPlayer = rear === player;
          rear.s = front.s - CAR_COLLISION_LEN - 0.02;
          const frontHit = bumpReady(front);
          const rearHit = bumpReady(rear);
          if (rearHit) rear.speed *= rearIsPlayer ? 0.5 : 0.56;
          if (frontHit) front.speed *= frontIsPlayer ? 0.72 : 0.64;
          // Even if the front car is still on bump cooldown, both lose some pace.
          else if (rearHit) front.speed *= 0.9;
          aHit = (front === a && frontHit) || (rear === a && rearHit);
          bHit = (front === b && frontHit) || (rear === b && rearHit);
        }

        if (!aHit && !bHit) continue;

        if (aIsPlayer || bIsPlayer) {
          state.stats.collisions += 1;
          if ((aIsPlayer && aHit) || (bIsPlayer && bHit)) playerBumpFeedback();
        } else {
          state.stats.botCollisions += 1;
        }
      }
    }
  }

  function resolveBotObstacleHits() {
    for (const bot of state.bots) {
      if (botOut(bot)) continue;
      if (state.mode === 'racing' && state.raceTime < bot.launchDelay) continue;
      if (bot.speed < 1.2) continue;
      for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
        const obs = state.obstacles[i];
        if (Math.abs(obs.s - bot.s) > obs.halfLength + CAR_HALF_LENGTH * 0.9) continue;
        if (Math.abs(bot.xOffset - LANE_CENTERS[obs.lane]) > obs.halfWidth + CAR_HALF_WIDTH * 0.72) continue;

        // The rival ploughs straight through the hazard: it shatters and the
        // bot loses most of its speed and needs a moment to recover.
        const impactSpeed = bot.speed;
        bot.speed *= 0.3;
        bot.stunTimer = Math.max(bot.stunTimer, 0.9 + (1 - bot.profile.skill) * 0.45);
        bot.bumpCooldown = Math.max(bot.bumpCooldown, 0.2);
        bot.pitchDyn = -0.055;
        bot.lapseLeft = 0;
        bot.lapseTimer = rand(5.5, 11);
        state.stats.botBreaks += 1;
        breakObstacle(obs);
        if (audio.ready && impactSpeed > 6 && Math.abs(obs.s - player.s) < 70) {
          playObstacleBreakSound(obs.type);
        }
        break;
      }
    }
  }

  /* ---------------------------------------------------------------------
     HUD
     --------------------------------------------------------------------- */

  function updateSignalHud(force = false) {
    if (state.mode === 'idle') return;
    const hazard = currentHazard();

    let gate = null;
    for (const g of state.gates) {
      if (g.s > state.player.s - 4) {
        gate = g;
        break;
      }
    }

    if (!gate) {
      setSignalChip('none', 'All clear', `${hazard.title} signal: all clear`);
      return;
    }

    const dist = Math.max(0, Math.round(gate.s - (state.player.s + CAR_FRONT)));
    let kind;
    let label;
    let aria;
    if (gate.phase === 'red') {
      kind = 'red';
      label = dist > 0 ? `RED · STOP · ${dist} m` : 'RED · STOP';
      aria = `${hazard.title} signal red. Stop before the line in ${dist} meters.`;
    } else if (gate.phase === 'amber') {
      kind = 'amber';
      label = `AMBER · ${dist} m`;
      aria = `${hazard.title} signal amber. Stop before the line in ${dist} meters if you can.`;
    } else {
      kind = 'green';
      label = `GREEN · ${dist} m`;
      aria = `${hazard.title} signal green. Clear to go, ${dist} meters ahead.`;
    }
    if (force) {
      state.hud.signalKey = '';
    }
    setSignalChip(kind, label, aria);
  }

  function updateNearestHud(dt, force = false) {
    if (!state.bots.length) return;
    const refS = player.s;
    const active = state.bots.filter((bot) => !botOut(bot));

    if (!active.length) {
      for (const marker of dom.markers) {
        marker.style.left = '50%';
        marker.classList.remove('is-nearest');
        marker.style.opacity = '0';
      }
      const text = state.blackHole ? 'Black hole!' : state.apocalypseHole ? 'Event horizon!' : 'No rivals';
      if (force || text !== state.hud.nearest) {
        state.hud.nearest = text;
        dom.nearestValue.textContent = text;
        dom.nearestColor.style.backgroundColor = '#b07cff';
      }
      const ariaText = state.apocalypseHole ? 'Apocalypse wormhole: every rival is gone.' : 'Black hole: all rivals are trapped.';
      if (dom.nearestCard.getAttribute('aria-label') !== ariaText) {
        dom.nearestCard.setAttribute('aria-label', ariaText);
      }
      return;
    }

    let nearest = active[0];
    let nearestGap = nearest.s - refS;
    for (let i = 1; i < active.length; i += 1) {
      const gap = active[i].s - refS;
      if (Math.abs(gap) < Math.abs(nearestGap)) {
        nearest = active[i];
        nearestGap = gap;
      }
    }

    for (let i = 0; i < state.bots.length; i += 1) {
      const bot = state.bots[i];
      const marker = dom.markers[i];
      if (!marker) continue;
      if (botOut(bot)) {
        marker.style.opacity = '0';
        marker.classList.remove('is-nearest');
        continue;
      }
      marker.style.opacity = '';
      const gap = bot.s - refS;
      const pct = 50 + clamp(gap / NEAREST_RANGE, -1, 1) * 44;
      marker.style.left = `${pct.toFixed(2)}%`;
      marker.classList.toggle('is-nearest', bot === nearest);
    }

    let text;
    if (state.mode === 'countdown') {
      text = 'On the grid';
    } else {
      const abs = Math.abs(nearestGap);
      if (abs < 1.2) text = 'Alongside';
      else text = `${Math.round(abs)} m ${nearestGap > 0 ? 'ahead' : 'behind'}`;
    }

    if (force || text !== state.hud.nearest) {
      state.hud.nearest = text;
      dom.nearestValue.textContent = text;
      dom.nearestColor.style.backgroundColor = nearest.profile.css;
    }

    const ariaText = state.mode === 'countdown'
      ? 'Nearest bot: on the starting grid.'
      : `Nearest bot: ${nearest.profile.name}, ${Math.round(Math.abs(nearestGap))} meters ${nearestGap >= 0 ? 'ahead' : 'behind'}.`;
    if (dom.nearestCard.getAttribute('aria-label') !== ariaText) {
      dom.nearestCard.setAttribute('aria-label', ariaText);
    }
  }

  function updateHud(force = false) {
    const p = player;

    // Distance.
    const dist = Math.max(0, Math.floor(p.s));
    if (force || dist !== state.hud.distance) {
      state.hud.distance = dist;
      dom.distance.textContent = formatMeters(dist);
    }

    // Place.
    let place = null;
    if (state.mode === 'countdown') place = null;
    else if (state.mode === 'gameover' && state.result) place = state.result.place;
    else place = computePlaceAt(p.s);
    const placeKey = place === null ? 'dash' : String(place);
    if (force || placeKey !== state.hud.place) {
      state.hud.place = placeKey;
      dom.place.innerHTML = place === null ? '– <small>/ 6</small>' : `${ordinal(place)} <small>/ 6</small>`;
    }

    // Speed & gear.
    const kmh = Math.round(p.speed * 3.6);
    if (force || kmh !== state.hud.speed) {
      state.hud.speed = kmh;
      dom.speed.textContent = String(kmh);
    }
    const gearText = state.mode === 'countdown' || p.speed < 0.4 ? 'N' : String(getGearInfo(p.speed / getMaxSpeed()).gear);
    if (force || gearText !== state.hud.gear) {
      state.hud.gear = gearText;
      dom.gear.textContent = gearText;
    }

    updateNearestHud(0, force);
    updateSignalHud(force);
  }

  /* ---------------------------------------------------------------------
     Camera, sky, lights, engine audio
     --------------------------------------------------------------------- */

  function cameraProfile() {
    const aspect = gfx.camera.aspect || 1.7;
    if (aspect < 0.8) {
      return {
        mode: 'portrait',
        fov: 78,
        behind: 14.2,
        height: 8.0,
        lookAhead: 22,
        lookHeight: 0.9,
        xFollow: 0.82,
        lookXFollow: 0.86,
        speedPull: 1.15,
        introBehind: 3.2,
        introHeight: 1.5,
        introFov: 4.5,
      };
    }
    if (aspect < 1.25) {
      return {
        mode: 'square',
        fov: 65,
        behind: 11.6,
        height: 5.5,
        lookAhead: 19,
        lookHeight: 1.05,
        xFollow: 0.76,
        lookXFollow: 0.8,
        speedPull: 1.5,
        introBehind: 3.5,
        introHeight: 1.45,
        introFov: 5.5,
      };
    }
    return {
      mode: 'wide',
      fov: 56,
      behind: 10.0,
      height: 4.25,
      lookAhead: 18,
      lookHeight: 1.25,
      xFollow: 0.72,
      lookXFollow: 0.78,
      speedPull: 1.7,
      introBehind: 3.6,
      introHeight: 1.45,
      introFov: 5,
    };
  }

  function updateCamera(dt, snap = false) {
    const cam = state.cam;
    const profile = cameraProfile();
    const p = player;
    const speedNorm = clamp(p.speed / getMaxSpeed(), 0, 1);
    const boost = state.boostFx > 0 ? clamp(state.boostFx / 0.85, 0, 1) : 0;
    const launchEase = state.mode === 'countdown'
      ? 1
      : state.mode === 'racing'
        ? clamp(1 - state.raceTime / 0.95, 0, 1)
        : 0;

    const behindTarget = profile.behind + speedNorm * profile.speedPull + launchEase * profile.introBehind + boost * 0.7;
    cam.behind = snap ? behindTarget : damp(cam.behind, behindTarget, 3.2, dt);

    let tx;
    let ty;
    let lookX;
    let lookY;
    let lookZ;
    let fovTarget = profile.fov + launchEase * profile.introFov + boost * 3.4;

    if (isCliffView()) {
      const f = state.fall;
      const cx = roadX(f.s);
      const cy = roadY(f.s);
      tx = cx + f.xOffset * 0.82;
      ty = cy + 5.6 + Math.min(0, f.drop) * 0.22;
      lookX = cx + f.xOffset;
      lookY = cy + f.drop - 1.4 - f.airTime * 1.4;
      lookZ = -f.s - 1.4;
      fovTarget = profile.fov + 2 + Math.min(8, f.airTime * 8);
    } else {
      const s = p.s;
      const sAhead = s + profile.lookAhead;
      tx = roadX(s) + p.xOffset * profile.xFollow;
      ty = roadY(s) + profile.height + launchEase * profile.introHeight;
      lookX = roadX(sAhead) + p.xOffset * profile.lookXFollow;
      lookY = roadY(sAhead) + profile.lookHeight;
      lookZ = -sAhead;
    }

    if (snap) {
      cam.x = tx;
      cam.y = ty;
      cam.lookX = lookX;
      cam.lookY = lookY;
      cam.fov = fovTarget;
    } else {
      cam.x = damp(cam.x, tx, 5.5, dt);
      cam.y = damp(cam.y, ty, 5.0, dt);
      cam.lookX = damp(cam.lookX, lookX, 7.0, dt);
      cam.lookY = damp(cam.lookY, lookY, 7.0, dt);
      cam.fov = damp(cam.fov, fovTarget, 4.0, dt);
    }
    cam.lookZ = lookZ;

    if (Math.abs(cam.fov - gfx.camera.fov) > 0.02) {
      gfx.camera.fov = cam.fov;
      gfx.camera.updateProjectionMatrix();
    }

    let shakeX = 0;
    let shakeY = 0;
    if (state.shake > 0.001) {
      const amp = state.shake * 0.34;
      shakeX = (Math.random() - 0.5) * amp * 2;
      shakeY = (Math.random() - 0.5) * amp * 2;
    }

    gfx.camera.position.set(cam.x + shakeX, cam.y + shakeY, -p.s + cam.behind);
    gfx.camera.lookAt(cam.lookX, cam.lookY, cam.lookZ);

    if (gfx.skyDome) gfx.skyDome.position.copy(gfx.camera.position);
    if (gfx.backdrop) gfx.backdrop.position.copy(gfx.camera.position);
  }

  function updateSunAndShadows() {
    if (!gfx.sunLight) return;
    const px = roadX(player.s) + player.xOffset;
    const py = roadY(player.s);
    const pz = -player.s;
    gfx.sunLight.target.position.set(px, py, pz);
    gfx.sunLight.position.set(px - 62, py + 94, pz - 52);
    gfx.sunLight.target.updateMatrixWorld();
  }

  function updateAudio(dt) {
    if (!audio.ready) return;
    if (audio.ctx.state !== 'running') {
      silenceEngine();
      return;
    }

    const cfg = audio.carSound || CAR_BY_ID.rusty.sound;
    const sputterWave = cfg.sputter
      ? 1 - cfg.sputter * 0.55 * Math.pow(0.5 + 0.5 * Math.sin(state.visualTime * 26 + Math.sin(state.visualTime * 7.3) * 2.1), 2)
      : 1;

    if (state.mode === 'countdown') {
      const rev = actionDown('up') ? 1 : 0;
      const wobble = Math.sin(state.visualTime * 14) * (1.2 + cfg.sputter * 3.2);
      const freq = cfg.base + 6 + rev * cfg.range * 0.46 + wobble;
      const filterFreq = cfg.filterBase + rev * cfg.filterRange * 0.55;
      const gain = (cfg.gainIdle + rev * cfg.gainThrottle * 0.9) * sputterWave;
      const noiseLevel = cfg.noise.gain * (0.5 + 0.5 * rev + cfg.sputter * 0.6) * (0.75 + 0.25 * sputterWave);
      engineTone(freq, filterFreq, gain, noiseLevel);
      return;
    }

    if (state.mode === 'racing') {
      const frac = clamp(player.speed / getMaxSpeed(), 0, 1.05);
      const info = getGearInfo(frac);
      const rpm = 0.24 + info.ratio * 0.76;
      const throttle = actionDown('up') || state.boostFx > 0 ? 1 : 0;
      const freq = cfg.base + rpm * cfg.range + (cfg.sputter ? Math.sin(state.visualTime * 19) * 3 * cfg.sputter : 0);
      const filterFreq = cfg.filterBase + rpm * cfg.filterRange + throttle * cfg.filterThrottle;
      const gain = (cfg.gainIdle + throttle * cfg.gainThrottle + Math.min(1, frac) * cfg.gainSpeed) * sputterWave;
      const noiseLevel = cfg.noise.gain * (0.35 + throttle * 0.65) * (1 + cfg.noise.throttleBoost * throttle) * (0.85 + 0.15 * sputterWave);
      engineTone(freq, filterFreq, gain, noiseLevel);
      return;
    }

    silenceEngine();
  }

  /* ---------------------------------------------------------------------
     Main update loop
     --------------------------------------------------------------------- */

  function update(dt) {
    // Paused: the whole world (player, rivals, gates, hazards, timers, audio and
    // camera) stays frozen exactly where it was until Resume is pressed.
    if (state.paused) return;
    // Billy's DeepSeek prompt / Admin Abuse picker freeze the ride while open.
    if (state.billyPromptOpen || state.billyAdminOpen) return;

    updateTimeMasterTimers(dt);
    updateTrollTimers(dt);
    updateSingularityTimers(dt);
    updateSidTimers(dt);
    updateAhmetTimers(dt);
    updateBillyTimers(dt);
    // Slow Time: everything in the world except the player runs on worldDt.
    const worldDt = dt * (state.timeSlowLeft > 0 ? TIME_SLOW_SCALE : 1);

    state.visualTime += dt;
    const wasSuperHalt = state.superHalt;
    state.superHalt = false;

    if (state.mode === 'countdown') {
      updateCountdown(dt);
      if (state.mode === 'racing') updateGoOverlay(0);
    }

    if (state.mode === 'racing') {
      state.raceTime += dt;
      if (state.abilityCooldown > 0) {
        state.abilityCooldown = Math.max(0, state.abilityCooldown - dt);
      }
      if (state.boostFx > 0) {
        state.boostFx = Math.max(0, state.boostFx - dt);
      }
      if (state.bumpCooldown > 0) state.bumpCooldown = Math.max(0, state.bumpCooldown - dt);
      if (state.bumpFxCooldown > 0) state.bumpFxCooldown = Math.max(0, state.bumpFxCooldown - dt);
      if (state.invuln > 0) {
        state.invuln = Math.max(0, state.invuln - dt);
        // Ghostly blink while the post-revive shield is active.
        player.car.tilt.visible = reducedMotion.matches
          ? true
          : Math.floor(state.visualTime * 11) % 2 === 0;
        if (state.invuln === 0) player.car.tilt.visible = true;
      } else {
        player.car.tilt.visible = true;
      }

      updateGoOverlay(dt);
      updateGates(worldDt);
      const prevS = player.s;
      updatePlayer(dt);
      updateBots(worldDt);
      ensureCourse();
      // Event Horizon Aura shreds nearby hazards before they can be hit.
      updateSingularityAura();
      checkCollisions(prevS);
      if (state.mode === 'racing') {
        // Cars trade paint (slowing both, never ending the run) and bots
        // smash straight through lane hazards.
        resolveRacerCollisions();
        resolveBotObstacleHits();
        updateStageProgression();
        const nearPassed = state.gates.filter((g) => g.s < player.s - 4).length;
        if (nearPassed) state.hud.signalKey = '';
      }
    } else if (state.mode === 'falling') {
      state.raceTime += dt;
      updateGates(worldDt);
      updateFall(dt);
      if (state.mode === 'falling') {
        updateBots(worldDt);
        ensureCourse();
        resolveRacerCollisions();
        resolveBotObstacleHits();
      }
    } else if (state.mode === 'crashed') {
      state.crashTimer -= dt;
      if (state.crashTimer <= 0 && state.result) {
        showRunOver(state.result);
      }
    }

    // Super Halt feedback (brake + stop held together).
    if (state.superHalt && !wasSuperHalt && player.speed > 2) playSuperHaltSound();
    if (state.superHalt && player.speed > 1) state.shake = Math.max(state.shake, 0.16);
    if (dom.stopBtn) dom.stopBtn.classList.toggle('is-halting', Boolean(state.superHalt && player.speed > 1));

    // World visuals & camera.
    updateGateVisuals(worldDt);
    updateBotCars(dt);
    updatePlayerCar(dt);
    updateDebris(dt);
    updateTimeVisuals(dt);
    updateTrollVisuals(dt);
    updateSingularityVisuals(dt);
    updatePlayerLights();
    updateExhaust(dt);

    if (state.mode === 'crashed') {
      // Nudge the car slightly upward and back on impact for a visible jolt.
      const jolt = Math.sin(clamp(1 - state.crashTimer / 0.82, 0, 1) * Math.PI) * 0.28;
      player.car.root.position.y += jolt;
    }

    state.shake = Math.max(0, state.shake - dt * 1.9);

    updateSunAndShadows();
    updateCamera(dt);
    updateHud(false);
    updateAbilityHud();
    updateTimeDock();
    updateTrollDock();
    updateSingularityDock();
    updateSingularityHud();
    updateSidDock();
    updateAhmetDock();
    updateBillyDock();
    updateToast(dt);
    updateAudio(dt);
  }

  function updatePlayerLights() {
    if (!player.car || !player.car.tailMat) return;
    const braking = (state.mode === 'racing' || state.mode === 'countdown') && actionDown('down');
    player.car.tailMat.color.setHex(braking ? 0xff3a2c : 0xb01810);
  }

  function updateExhaust() {
    const flames = player.car && player.car.flames;
    if (!flames) return;
    const revving = state.mode === 'countdown' && actionDown('up');
    const driving = state.mode === 'racing' && actionDown('up') && player.speed < getMaxSpeed() - 1.5;
    const boosting = state.mode === 'racing' && state.boostFx > 0;
    const on = (revving || driving || boosting) && !reducedMotion.matches;
    flames.visible = on;
    if (!on) return;

    const flicker = (0.85 + Math.random() * 0.35) * (boosting ? 1.35 : 1);
    let index = 0;
    for (const child of flames.children) {
      const inner = index % 2 === 1;
      const sc = inner ? 0.5 : 1;
      child.scale.set(
        sc * (0.9 + Math.random() * 0.2),
        sc * (0.9 + Math.random() * 0.2),
        (inner ? 0.5 : 0.85) * flicker * (revving ? 0.6 : 1)
      );
      index += 1;
    }
  }

  function frame(now) {
    if (!state.active) {
      state.rafId = 0;
      return;
    }
    state.rafId = window.requestAnimationFrame(frame);

    if (!state.lastTime) state.lastTime = now;
    let dt = (now - state.lastTime) / 1000;
    state.lastTime = now;
    if (!Number.isFinite(dt) || dt < 0) dt = 0;
    // Large frame gaps (window drags, brief stalls) become a short slow-motion
    // beat instead of teleporting the car through hazards.
    dt = Math.min(dt, 0.06);

    update(dt);
    gfx.renderer.render(gfx.scene, gfx.camera);
  }

  /* ---------------------------------------------------------------------
     Initialisation
     --------------------------------------------------------------------- */

  function resizeRenderer() {
    if (!gfx.renderer) return;
    const width = dom.shell.clientWidth;
    const height = dom.shell.clientHeight;
    if (!width || !height) return;

    gfx.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    gfx.renderer.setSize(width, height, false);
    gfx.camera.aspect = width / height;
    gfx.camera.updateProjectionMatrix();
  }

  function init() {
    if (state.initialized) return true;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: dom.canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch (error) {
      console.error('Endless Riding: WebGL is unavailable.', error);
      dom.error.hidden = false;
      dom.hud.hidden = true;
      dom.countdown.hidden = true;
      return false;
    }

    try {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      gfx.renderer = renderer;

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0xd4e6f5, 120, 470);
      gfx.scene = scene;

      const camera = new THREE.PerspectiveCamera(56, 1, 0.3, 1800);
      gfx.camera = camera;

      const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

      // Textures and shared materials. Every map gets its own road surface
      // and start-banner label; road/banner material maps are swapped in applyMapTheme.
      const initialMap = MAP_BY_ID[state.equippedMap] ? state.equippedMap : 'alpine';
      gfx.roadTextures = {};
      gfx.bannerTextures = {};
      for (const def of MAP_DEFS) {
        gfx.roadTextures[def.id] = createRoadTexture(maxAnisotropy, MAP_PALETTES[def.id].road);
        gfx.bannerTextures[def.id] = createBannerTexture(maxAnisotropy, def.name.toUpperCase());
      }
      gfx.bannerMaterials = gfx.bannerTextures;
      gfx.roadTexture = gfx.roadTextures[initialMap];
      gfx.bannerTexture = gfx.bannerTextures[initialMap];
      gfx.checkerTexture = createCheckerTexture(maxAnisotropy);
      gfx.stripeTexture = createStripeTexture(maxAnisotropy);
      gfx.glowTexture = createGlowTexture();
      gfx.sunTexture = createSunTexture();
      gfx.cloudTexture = createCloudTexture();
      gfx.rustTexture = createRustTexture(maxAnisotropy);
      // Each map labels (and animates) its red-light hazard differently.
      gfx.hazardTextures = {};
      for (const def of MAP_DEFS) {
        gfx.hazardTextures[def.id] = createLabelTexture(HAZARD_BY_MAP[def.id].sign, '#f8f4e8', maxAnisotropy);
      }
      gfx.gateLabelTexture = gfx.hazardTextures[initialMap];
      const brandLight = createBrandTexture('BILLY GAMES', CAR_TEXT_COLORS.light, maxAnisotropy);
      const brandDark = createBrandTexture('BILLY GAMES', CAR_TEXT_COLORS.dark, maxAnisotropy);

      gfx.materials = {
        road: new THREE.MeshStandardMaterial({
          map: gfx.roadTexture,
          roughness: 0.9,
          metalness: 0.02,
          envMapIntensity: 0.35,
        }),
        scenery: new THREE.MeshLambertMaterial({
          vertexColors: true,
          flatShading: true,
          side: THREE.DoubleSide,
        }),
        startFrame: new THREE.MeshStandardMaterial({ color: 0x141d2b, roughness: 0.5, metalness: 0.35 }),
        startAccent: new THREE.MeshStandardMaterial({ color: 0xff5a36, roughness: 0.45, metalness: 0.2 }),
        gateFrame: new THREE.MeshStandardMaterial({ color: 0x192332, roughness: 0.5, metalness: 0.4 }),
        gateAccent: new THREE.MeshStandardMaterial({ color: 0xff5a36, roughness: 0.45, metalness: 0.2 }),
      };
      gfx.roadMaterial = gfx.materials.road;
      gfx.sceneryMaterial = gfx.materials.scenery;
      gfx.startFrameMat = gfx.materials.startFrame;
      gfx.startAccentMat = gfx.materials.startAccent;
      gfx.gateFrameMat = gfx.materials.gateFrame;
      gfx.gateAccentMat = gfx.materials.gateAccent;

      // Shared car materials.
      gfx.carMats = {
        glass: new THREE.MeshPhysicalMaterial({
          color: 0x07101a,
          metalness: 0.45,
          roughness: 0.13,
          clearcoat: 1,
          clearcoatRoughness: 0.05,
          envMapIntensity: 0.85,
        }),
        carbon: new THREE.MeshStandardMaterial({ color: 0x11151b, metalness: 0.45, roughness: 0.45, envMapIntensity: 0.8 }),
        tire: new THREE.MeshStandardMaterial({ color: 0x0b0c0f, roughness: 0.94, metalness: 0 }),
        rim: new THREE.MeshStandardMaterial({ color: 0xd4dae2, metalness: 0.9, roughness: 0.26, envMapIntensity: 1.15 }),
        headlight: new THREE.MeshBasicMaterial({ color: 0xeaf6ff, toneMapped: false }),
        tailLight: new THREE.MeshBasicMaterial({ color: 0xe22316, toneMapped: false }),
        exhaust: new THREE.MeshStandardMaterial({ color: 0x2b3038, metalness: 0.85, roughness: 0.35 }),
        decalCache: new Map(),
      };
      gfx.carMats.decalCache.set(CAR_TEXT_COLORS.light, new THREE.MeshBasicMaterial({
        map: brandLight, transparent: true, depthWrite: false, toneMapped: false,
      }));
      gfx.carMats.decalCache.set(CAR_TEXT_COLORS.dark, new THREE.MeshBasicMaterial({
        map: brandDark, transparent: true, depthWrite: false, toneMapped: false,
      }));

      gfx.scene.environment = createEnvironmentTexture();
      gfx.scene.environmentIntensity = 0.8;

      gfx.world = new THREE.Group();
      scene.add(gfx.world);

      buildSkyDome();
      buildStartArch();

      // Sun + fill light; the sun also drives real-time car shadows.
      const hemi = new THREE.HemisphereLight(0xdcecff, 0x626b77, 0.82);
      scene.add(hemi);
      gfx.hemi = hemi;

      const sunLight = new THREE.DirectionalLight(0xfff1d8, 2.05);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.left = -46;
      sunLight.shadow.camera.right = 46;
      sunLight.shadow.camera.top = 46;
      sunLight.shadow.camera.bottom = -46;
      sunLight.shadow.camera.near = 5;
      sunLight.shadow.camera.far = 330;
      sunLight.shadow.bias = -0.0004;
      sunLight.shadow.normalBias = 0.05;
      scene.add(sunLight);
      scene.add(sunLight.target);
      gfx.sunLight = sunLight;

      gfx.carGeos = new Map();
      gfx.garageCars = {};
      buildGateAssets();
      buildObstacleAssets();
      buildTimeAssets();
      buildSingularityAssets();

      // Apply the equipped map's sky, lights, backdrop, rock styles and textures.
      applyMapTheme(initialMap);

      // The player's garage: seven progressively wilder cars. All are built
      // up front and only the equipped one is shown during a ride.
      for (const def of [...CAR_DEFS, CAT_CAR_DEF]) {
        const garageCar = createCar(playerCarDef(def));
        garageCar.root.visible = false;
        scene.add(garageCar.root);
        gfx.garageCars[def.id] = garageCar;
      }
      player.car = gfx.garageCars[state.equippedCar] || gfx.garageCars.rusty;

      // Five rivals, each with a distinct livery and personality.
      const profiles = [
        { name: 'Blaze', css: '#ff5a36', body: '#ff5633', accent: '#ffd166', textColor: CAR_TEXT_COLORS.light, topSpeed: 55.6, accel: 9.9, brake: 20.5, reaction: 0.1, laneSpeed: 7.8, skill: 0.9 },
        { name: 'Nova', css: '#3f8cff', body: '#2f7df6', accent: '#8be9ff', textColor: CAR_TEXT_COLORS.light, topSpeed: 56.2, accel: 10.2, brake: 21, reaction: 0.14, laneSpeed: 8.1, skill: 0.95 },
        { name: 'Venom', css: '#42d96a', body: '#38c765', accent: '#e5ff7a', textColor: CAR_TEXT_COLORS.dark, topSpeed: 54.9, accel: 9.5, brake: 20, reaction: 0.19, laneSpeed: 7.2, skill: 0.76 },
        { name: 'Volt', css: '#ffc53d', body: '#ffc53d', accent: '#1b1d22', textColor: CAR_TEXT_COLORS.dark, topSpeed: 55.2, accel: 9.7, brake: 20.2, reaction: 0.16, laneSpeed: 7.4, skill: 0.82 },
        { name: 'Comet', css: '#a66bff', body: '#9b5cff', accent: '#ff9de2', textColor: CAR_TEXT_COLORS.light, topSpeed: 55.9, accel: 10.0, brake: 20.6, reaction: 0.22, laneSpeed: 7.9, skill: 0.86 },
      ];
      state.bots = profiles.map((profile, i) => makeBot(profile, i));

      dom.markers.forEach((marker, i) => {
        const bot = state.bots[i];
        if (bot) marker.style.setProperty('--bot-color', bot.profile.css);
      });

      generateCarThumbnails();
      generateMapThumbnails();
      renderClassUI();
      renderCarUI();
      renderMapUI();
      setShopTab(state.shopTab);
      setGarageHint(defaultGarageHint(), '');
      setMapHint(defaultMapHint(), '');
      state.initialized = true;
      return true;
    } catch (error) {
      console.error('Endless Riding: could not start the mountain scene.', error);
      dom.error.hidden = false;
      dom.hud.hidden = true;
      dom.countdown.hidden = true;
      state.initialized = false;
      return false;
    }
  }

  /* ---------------------------------------------------------------------
     Input events
     --------------------------------------------------------------------- */

  function onKeyDown(event) {
    if (!state.active) return;

    // DeepSeek prompt: its input handles typing, Enter and Esc itself.
    if (state.billyPromptOpen) return;

    // Admin Abuse picker: Esc closes; Tab stays inside the dialog.
    if (state.billyAdminOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeBillyAdmin();
        return;
      }
      if (event.key === 'Tab' && dom.billyAdmin) {
        const focusables = [dom.billyAdminClose, ...dom.billyAdminGrid.querySelectorAll('.admin-class-card')].filter((el) => el && !el.disabled);
        if (focusables.length) {
          const index = focusables.indexOf(document.activeElement);
          const step = event.shiftKey ? -1 : 1;
          const next = index === -1
            ? (event.shiftKey ? focusables.length - 1 : 0)
            : (index + step + focusables.length) % focusables.length;
          event.preventDefault();
          focusables[next].focus();
        }
      }
      return;
    }

    // Rebirth confirmation: Esc cancels; Tab stays inside the dialog.
    if (state.rebirthOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRebirthConfirm();
        return;
      }
      if (event.key === 'Tab') {
        const focusables = [dom.rebirthCancel, dom.rebirthConfirmBtn].filter((el) => el && !el.disabled);
        if (focusables.length) {
          const index = focusables.indexOf(document.activeElement);
          const step = event.shiftKey ? -1 : 1;
          const next = index === -1
            ? (event.shiftKey ? focusables.length - 1 : 0)
            : (index + step + focusables.length) % focusables.length;
          event.preventDefault();
          focusables[next].focus();
        }
      }
      return;
    }

    if (state.viewerOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCarViewer(true);
        return;
      }
      if (event.key === 'Tab') {
        // Keep keyboard focus inside the 360° dialog while it is open.
        const focusables = [dom.carViewerClose, dom.carViewerSpin, dom.carViewerBuy].filter((el) => !el.disabled);
        if (focusables.length) {
          const index = focusables.indexOf(document.activeElement);
          const step = event.shiftKey ? -1 : 1;
          const next = index === -1
            ? (event.shiftKey ? focusables.length - 1 : 0)
            : (index + step + focusables.length) % focusables.length;
          event.preventDefault();
          focusables[next].focus();
        }
        return;
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const v = gfx.viewer;
        if (v) {
          v.angle += event.key === 'ArrowLeft' ? -0.35 : 0.35;
          v.autoSpin = false;
          state.viewerAutoSpin = false;
          updateViewerSpinButton();
          v.pivot.rotation.y = v.angle;
        }
      }
      return;
    }

    // Paused: only Resume (P / Esc / button / Enter) is accepted.
    if (state.paused) {
      if (event.repeat) return;
      if (event.code === 'KeyP' || event.key === 'p' || event.key === 'P' || event.key === 'Escape') {
        event.preventDefault();
        resumeGame();
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        dom.pauseResume.focus({ preventScroll: true });
        return;
      }
      if ((event.key === 'Enter' || event.key === ' ') && document.activeElement !== dom.pauseResume) {
        event.preventDefault();
        dom.pauseResume.focus({ preventScroll: true });
        return;
      }
      // Swallow driving / ability / Super Halt keys while paused.
      if (event.key.startsWith('Arrow') || event.code === 'KeyB' || event.code === 'KeyS' || event.key === 'b' || event.key === 'B' || event.key === 's' || event.key === 'S') {
        event.preventDefault();
      }
      return;
    }

    // P = pause / resume during a countdown or a live ride.
    if (event.code === 'KeyP' || event.key === 'p' || event.key === 'P') {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (state.mode === 'countdown' || state.mode === 'racing') {
        event.preventDefault();
        if (!event.repeat) pauseGame();
      }
      return;
    }

    // Billy: Y = Hey Deepseek, U = Admin Abuse.
    if (state.runClass === 'billy') {
      const code = event.code;
      if (code === 'KeyY' || code === 'KeyU') {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (state.mode !== 'racing') return;
        event.preventDefault();
        if (event.repeat) return;
        ensureAudio();
        if (code === 'KeyY') openBillyPrompt();
        else openBillyAdmin();
        return;
      }
    }

    // Ahmet: V = I am goated at gaming, C = The Ahmet Curse, N = You're a Nerd.
    if (state.runClass === 'ahmet') {
      const code = event.code;
      if (code === 'KeyV' || code === 'KeyC' || code === 'KeyN') {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (state.mode === 'gameover' || state.mode === 'countdown' || state.mode === 'falling' || state.mode === 'crashed') return;
        event.preventDefault();
        if (event.repeat) return;
        ensureAudio();
        if (code === 'KeyV') activateAhmetWarp();
        else if (code === 'KeyC') activateAhmetCurse();
        else activateAhmetNerd();
        return;
      }
    }

    // Sid: Z = Haha EZ U Suck, L = Lock In Music, I = I'm Not Ur Friend.
    if (state.runClass === 'sid') {
      const code = event.code;
      if (code === 'KeyZ' || code === 'KeyL' || code === 'KeyI') {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (state.mode === 'gameover' || state.mode === 'countdown' || state.mode === 'falling' || state.mode === 'crashed') return;
        event.preventDefault();
        if (event.repeat) return;
        ensureAudio();
        if (code === 'KeyZ') activateSidTaunt();
        else if (code === 'KeyL') sidAttemptLockIn();
        else activateSidFriend();
        return;
      }
    }

    // The Singularity: G = Gravity Whip, X = Apocalypse Warp.
    if (state.runClass === 'singularity') {
      const code = event.code;
      if (code === 'KeyG' || code === 'KeyX') {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (state.mode === 'gameover' || state.mode === 'countdown' || state.mode === 'falling' || state.mode === 'crashed') return;
        event.preventDefault();
        if (event.repeat) return;
        ensureAudio();
        if (code === 'KeyG') activateGravityWhip();
        else activateApocalypseWarp();
        return;
      }
    }

    // Troll: E = prank swap, Q = portal trap, R = charged move.
    if (state.runClass === 'troll') {
      const code = event.code;
      if (code === 'KeyE' || code === 'KeyQ' || code === 'KeyR') {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (state.mode === 'gameover' || state.mode === 'countdown' || state.mode === 'falling' || state.mode === 'crashed') return;
        event.preventDefault();
        if (event.repeat) return;
        ensureAudio();
        if (code === 'KeyE') activateTrollSwap();
        else if (code === 'KeyQ') activateTrollPortal();
        else activateTrollCharge();
        return;
      }
    }

    // Time Master: T = slow time, W = warp, B = save spot, H = black hole.
    if (state.runClass === 'time_master') {
      const code = event.code;
      if (code === 'KeyT' || code === 'KeyW' || code === 'KeyB' || code === 'KeyH') {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (state.mode === 'gameover' || state.mode === 'countdown') return;
        event.preventDefault();
        if (event.repeat) return;
        ensureAudio();
        if (code === 'KeyT') activateTimeSlow();
        else if (code === 'KeyW') activateTimeWarp();
        else if (code === 'KeyB') activateTimeSaveSpot();
        else if (code === 'KeyH') activateBlackHole();
        return;
      }
    }

    // B = Max Speed / Limit Breaker class ability.
    if (event.code === 'KeyB' || event.key === 'b' || event.key === 'B') {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (state.mode === 'racing') {
        event.preventDefault();
        if (!event.repeat) activateAbility();
      }
      return;
    }

    const action = actionForEvent(event);
    if (!action) return;
    // Don't hijack browser shortcuts such as Cmd/Ctrl+S.
    if (action === 'stop' && (event.ctrlKey || event.metaKey || event.altKey)) return;

    if (state.mode === 'gameover' || state.mode === 'crashed') return;

    event.preventDefault();
    if (!keys[action]) {
      ensureAudio();
      keys[action] = true;
      refreshDpadVisual(action);
      if (action === 'left') changeLane(-1);
      else if (action === 'right') changeLane(1);
    }
  }

  function onKeyUp(event) {
    if (!state.active || state.viewerOpen || state.paused || state.billyPromptOpen || state.billyAdminOpen) return;
    const action = actionForEvent(event);
    if (!action) return;
    event.preventDefault();
    keys[action] = false;
    refreshDpadVisual(action);
  }

  function bindDpad() {
    for (const btn of dom.dpadButtons) {
      const action = btn.dataset.action;
      dpadMap[action] = btn;
      const pointers = new Set();

      btn.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        event.preventDefault();
        if (!state.active || state.mode === 'gameover' || state.mode === 'crashed' || state.billyPromptOpen || state.billyAdminOpen) return;

        ensureAudio();
        pointers.add(event.pointerId);
        try {
          btn.setPointerCapture(event.pointerId);
        } catch {
          /* pointer capture is best-effort */
        }

        if (action === 'left') {
          btn.classList.add('is-pressed');
          changeLane(-1);
        } else if (action === 'right') {
          btn.classList.add('is-pressed');
          changeLane(1);
        } else {
          touchHold[action] = true;
          refreshDpadVisual(action);
        }
      });

      const release = (event) => {
        if (!pointers.has(event.pointerId)) return;
        pointers.delete(event.pointerId);
        if (pointers.size > 0) return;
        if (action === 'up' || action === 'down' || action === 'stop') {
          touchHold[action] = false;
          refreshDpadVisual(action);
        } else {
          btn.classList.remove('is-pressed');
        }
      };

      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('lostpointercapture', release);
      btn.addEventListener('contextmenu', (event) => event.preventDefault());
    }
  }

  function toggleMute() {
    state.muted = !state.muted;
    storeMuted(state.muted);
    if (!state.muted) ensureAudio();
    setAudioMuted(state.muted);
    updateSoundToggle();
  }

  function updateSoundToggle() {
    dom.soundToggle.classList.toggle('is-muted', state.muted);
    const label = state.muted ? 'Unmute sound' : 'Mute sound';
    dom.soundToggle.setAttribute('aria-label', label);
    dom.soundToggle.title = label;
  }

  function bindEvents() {
    dom.abilityRing.style.strokeDasharray = String(ABILITY_RING_CIRCUMFERENCE);
    dom.abilityRing.style.strokeDashoffset = String(ABILITY_RING_CIRCUMFERENCE);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    dom.abilityBtn.addEventListener('click', (event) => {
      event.preventDefault();
      activateAbility();
    });

    // Time Master abilities (keyboard T/W/B/H or these tap/click buttons).
    dom.timeSlowBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateTimeSlow();
      dom.timeSlowBtn.blur();
    });
    dom.timeWarpBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateTimeWarp();
      dom.timeWarpBtn.blur();
    });
    dom.timeSaveBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateTimeSaveSpot();
      dom.timeSaveBtn.blur();
    });
    dom.timeHoleBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateBlackHole();
      dom.timeHoleBtn.blur();
    });

    // Troll abilities (keyboard E/Q/R or these tap/click buttons).
    dom.trollSwapBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateTrollSwap();
      dom.trollSwapBtn.blur();
    });
    dom.trollPortalBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateTrollPortal();
      dom.trollPortalBtn.blur();
    });
    dom.trollChargeBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateTrollCharge();
      dom.trollChargeBtn.blur();
    });

    // The Singularity abilities (keyboard G/X or these tap/click buttons).
    dom.singWhipBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateGravityWhip();
      dom.singWhipBtn.blur();
    });
    dom.singWarpBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateApocalypseWarp();
      dom.singWarpBtn.blur();
    });

    // Sid abilities (keyboard Z/L/I or these tap/click buttons).
    dom.sidTauntBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateSidTaunt();
      dom.sidTauntBtn.blur();
    });
    dom.sidLockBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      sidAttemptLockIn();
      dom.sidLockBtn.blur();
    });
    dom.sidFriendBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateSidFriend();
      dom.sidFriendBtn.blur();
    });

    // Ahmet abilities (keyboard V/C/N or these tap/click buttons).
    dom.ahmetWarpBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateAhmetWarp();
      dom.ahmetWarpBtn.blur();
    });
    dom.ahmetCurseBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateAhmetCurse();
      dom.ahmetCurseBtn.blur();
    });
    dom.ahmetNerdBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      activateAhmetNerd();
      dom.ahmetNerdBtn.blur();
    });

    // Billy abilities (keyboard Y/U or these tap/click buttons).
    dom.billyDeepseekBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      dom.billyDeepseekBtn.blur();
      openBillyPrompt();
    });
    dom.billyAdminBtn.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      dom.billyAdminBtn.blur();
      openBillyAdmin();
    });
    dom.billyPromptForm.addEventListener('submit', (event) => {
      event.preventDefault();
      submitBillyPrompt();
    });
    dom.billyPromptClose.addEventListener('click', (event) => {
      event.preventDefault();
      closeBillyPrompt();
    });
    dom.billyPromptInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeBillyPrompt();
      }
    });
    dom.billyPromptChips.addEventListener('click', (event) => {
      const chip = event.target instanceof Element ? event.target.closest('button[data-cmd]') : null;
      if (!chip) return;
      event.preventDefault();
      dom.billyPromptInput.value = chip.dataset.cmd || '';
      submitBillyPrompt();
    });
    dom.billyAdminClose.addEventListener('click', (event) => {
      event.preventDefault();
      closeBillyAdmin();
    });
    dom.billyAdminGrid.addEventListener('click', (event) => {
      const card = event.target instanceof Element ? event.target.closest('.admin-class-card') : null;
      if (!card) return;
      event.preventDefault();
      chooseBillyAdminClass(card.dataset.adminClass);
    });
    dom.billyAdmin.addEventListener('click', (event) => {
      if (event.target === dom.billyAdmin) closeBillyAdmin();
    });

    dom.classGrid.addEventListener('click', (event) => {
      const card = event.target instanceof Element ? event.target.closest('.class-card') : null;
      if (!card) return;
      selectClass(card.dataset.class, card);
    });

    // Garage tabs.
    dom.shopTabClasses.addEventListener('click', () => setShopTab('classes'));
    dom.shopTabCars.addEventListener('click', () => setShopTab('cars'));
    dom.shopTabMaps.addEventListener('click', () => setShopTab('maps'));
    const onShopTabKey = (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const index = SHOP_TAB_IDS.indexOf(state.shopTab);
      let next = index;
      if (event.key === 'ArrowLeft') next = (index - 1 + SHOP_TAB_IDS.length) % SHOP_TAB_IDS.length;
      else if (event.key === 'ArrowRight') next = (index + 1) % SHOP_TAB_IDS.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = SHOP_TAB_IDS.length - 1;
      setShopTab(SHOP_TAB_IDS[next], true);
    };
    for (const btn of [dom.shopTabClasses, dom.shopTabCars, dom.shopTabMaps]) {
      btn.addEventListener('keydown', onShopTabKey);
    }

    // Map picker.
    dom.mapStrip.addEventListener('click', (event) => {
      const tile = event.target instanceof Element ? event.target.closest('.map-tile') : null;
      if (!tile) return;
      selectMap(tile.dataset.map);
    });
    dom.mapStrip.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const tile = event.target instanceof Element ? event.target.closest('.map-tile') : null;
      if (!tile) return;
      event.preventDefault();
      const tiles = [...dom.mapStrip.querySelectorAll('.map-tile')];
      const index = tiles.indexOf(tile);
      let next = index;
      if (event.key === 'ArrowLeft') next = (index - 1 + tiles.length) % tiles.length;
      else if (event.key === 'ArrowRight') next = (index + 1) % tiles.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tiles.length - 1;
      const nextId = tiles[next].dataset.map;
      if (nextId !== state.selectedMapId) selectMap(nextId);
      else tiles[next].focus({ preventScroll: true });
    });
    dom.mapFeatureBuy.addEventListener('click', () => {
      handleMapAction(state.selectedMapId, dom.mapFeatureBuy);
    });

    // Car picker.
    dom.carStrip.addEventListener('click', (event) => {
      const tile = event.target instanceof Element ? event.target.closest('.car-tile') : null;
      if (!tile) return;
      selectCar(tile.dataset.car);
    });
    dom.carStrip.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const tile = event.target instanceof Element ? event.target.closest('.car-tile') : null;
      if (!tile) return;
      event.preventDefault();
      const tiles = [...dom.carStrip.querySelectorAll('.car-tile')];
      const index = tiles.indexOf(tile);
      let next = index;
      if (event.key === 'ArrowLeft') next = (index - 1 + tiles.length) % tiles.length;
      else if (event.key === 'ArrowRight') next = (index + 1) % tiles.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tiles.length - 1;
      const nextId = tiles[next].dataset.car;
      if (nextId !== state.selectedCarId) selectCar(nextId);
      else tiles[next].focus({ preventScroll: true });
    });
    dom.carFeatureBuy.addEventListener('click', () => {
      handleCarAction(state.selectedCarId, dom.carFeatureBuy, false);
    });
    dom.carViewBtn.addEventListener('click', () => {
      openCarViewer(state.selectedCarId, dom.carViewBtn);
    });

    // 360° viewer.
    dom.carViewerClose.addEventListener('click', () => closeCarViewer(true));
    dom.carViewer.addEventListener('click', (event) => {
      if (event.target === dom.carViewer) closeCarViewer(true);
    });
    dom.carViewerBuy.addEventListener('click', () => {
      handleCarAction(state.viewerCarId, dom.carViewerBuy, true);
    });
    dom.carViewerSpin.addEventListener('click', () => {
      state.viewerAutoSpin = !state.viewerAutoSpin;
      const v = gfx.viewer;
      if (v) v.autoSpin = state.viewerAutoSpin;
      updateViewerSpinButton();
    });

    const endViewerDrag = () => {
      const v = gfx.viewer;
      if (v) v.dragging = false;
    };
    dom.carViewerStage.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest('button')) return;
      const v = gfx.viewer;
      if (!v || !state.viewerOpen) return;
      event.preventDefault();
      v.dragging = true;
      v.lastX = event.clientX;
      v.autoSpin = false;
      state.viewerAutoSpin = false;
      updateViewerSpinButton();
      try {
        dom.carViewerStage.setPointerCapture(event.pointerId);
      } catch {
        /* pointer capture is best-effort */
      }
    });
    dom.carViewerStage.addEventListener('pointermove', (event) => {
      const v = gfx.viewer;
      if (!v || !v.dragging) return;
      const dx = event.clientX - v.lastX;
      v.lastX = event.clientX;
      v.angle += dx * 0.016;
      v.pivot.rotation.y = v.angle;
    });
    dom.carViewerStage.addEventListener('pointerup', endViewerDrag);
    dom.carViewerStage.addEventListener('pointercancel', endViewerDrag);
    dom.carViewerStage.addEventListener('lostpointercapture', endViewerDrag);

    window.addEventListener('blur', () => {
      clearInputs();
    });

    window.addEventListener('resize', () => {
      if (!state.active) return;
      resizeRenderer();
      if (state.initialized) updateClassHud();
      if (state.viewerOpen) resizeCarViewer();
    });

    document.addEventListener('visibilitychange', () => {
      if (!state.active) return;
      if (document.hidden) {
        clearInputs();
        if (audio.ctx && audio.ctx.state === 'running') audio.ctx.suspend().catch(() => {});
      } else {
        state.lastTime = 0;
        if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume().catch(() => {});
      }
    });

    dom.again.addEventListener('click', () => {
      if (!state.active) return;
      ensureAudio();
      resetRace();
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });

    dom.soundToggle.addEventListener('click', () => {
      toggleMute();
      dom.soundToggle.blur();
    });

    // Testing: the Bank chip toggles infinite money.
    dom.infiniteToggle.addEventListener('click', (event) => {
      event.preventDefault();
      toggleInfiniteMoney();
      dom.infiniteToggle.blur();
    });

    // Rebirth: opens a confirmation card; confirming wipes everything.
    dom.rebirthBtn.addEventListener('click', (event) => {
      event.preventDefault();
      openRebirthConfirm();
    });
    dom.rebirthConfirmBtn.addEventListener('click', (event) => {
      event.preventDefault();
      applyRebirth();
    });
    dom.rebirthCancel.addEventListener('click', (event) => {
      event.preventDefault();
      closeRebirthConfirm();
    });
    dom.rebirthConfirm.addEventListener('click', (event) => {
      if (event.target === dom.rebirthConfirm) closeRebirthConfirm();
    });

    // Pause / resume.
    dom.pauseBtn.addEventListener('click', (event) => {
      event.preventDefault();
      togglePause();
    });
    dom.pauseResume.addEventListener('click', (event) => {
      event.preventDefault();
      ensureAudio();
      resumeGame();
    });

    bindDpad();
  }

  /* ---------------------------------------------------------------------
     Public controller (used by the nav bar)
     --------------------------------------------------------------------- */

  function setActive(next) {
    const value = Boolean(next);
    if (value === state.active) return;

    if (value) {
      if (!state.initialized && !init()) return;
      state.active = true;
      resizeRenderer();
      if (navigator.userActivation && navigator.userActivation.isActive) ensureAudio();
      resetRace();
      state.lastTime = performance.now();
      if (!state.rafId) state.rafId = window.requestAnimationFrame(frame);
      return;
    }

    state.active = false;
    if (state.viewerOpen) closeCarViewer(false);
    if (state.paused) {
      state.paused = false;
      dom.pauseOverlay.classList.remove('is-visible');
      dom.pauseOverlay.hidden = true;
      dom.hud.inert = false;
      updatePauseButton();
    }
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    clearInputs();
    silenceEngine();
    if (audio.ctx && audio.ctx.state === 'running') audio.ctx.suspend().catch(() => {});
  }

  // Test/debug helper: jump the live ride forward (or back) along the course
  // so stage triggers can be exercised without driving tens of kilometres.
  function debugSetDistance(meters, keepCourse = false) {
    if (!state.initialized || state.mode !== 'racing') return false;
    const target = Math.max(0, Number(meters) || 0);
    const jump = Math.abs(target - player.s);
    player.s = target;
    if (jump > 120 && !keepCourse) {
      for (const obs of state.obstacles.slice()) gfx.world.remove(obs.object);
      state.obstacles.length = 0;
      for (const gate of state.gates.slice()) removeGate(gate);
      state.gates.length = 0;
      clearDebris();
      state.nextGateS = target + 260 + rand(0, 60);
      state.nextObstacleS = target + 90 + rand(0, 16);
      state.hud.signalKey = '';
    }
    state.bots.forEach((bot, i) => {
      bot.s = Math.max(0, target - 14 - i * 11);
      bot.speed = Math.min(bot.speed, 24);
    });
    poseCar(player.car, player.s, player.xOffset, {});
    ensureCourse();
    updateCamera(0, true);
    state.hud.distance = -1;
    return true;
  }

  function getSnapshot() {
    return {
      active: state.active,
      mode: state.mode,
      distance: Math.round(player.s),
      exactDistance: +player.s.toFixed(3),
      place: state.mode === 'countdown' || !state.bots.length
        ? null
        : (state.mode === 'gameover' && state.result ? state.result.place : computePlaceAt(player.s)),
      speedKmh: Math.round(player.speed * 3.6),
      targetLane: player.targetLane,
      xOffset: player.xOffset,
      raceTime: state.raceTime,
      bots: state.bots.map((bot) => ({ name: bot.profile.name, s: bot.s, speed: bot.speed, lane: bot.targetLane, xOffset: bot.xOffset })),
      obstacles: state.obstacles.map((o) => ({ type: o.type, s: o.s, lane: o.lane })),
      gates: state.gates.map((g) => ({ s: g.s, phase: g.phase, timeLeft: g.timeLeft, amount: g.amount })),
      result: state.result,
      best: state.best,
      muted: state.muted,
      cash: state.cash,
      owned: [...state.owned],
      equipped: state.equipped,
      runClass: state.runClass,
      rebirth: (() => {
        const r = getRebirthProgress();
        return {
          eligible: r.eligible,
          ownsAll: r.ownsAll,
          cashOk: r.cashOk,
          carsOwned: r.carsOwned,
          carsTotal: r.carsTotal,
          classesOwned: r.classesOwned,
          classesTotal: r.classesTotal,
          mapsOwned: r.mapsOwned,
          mapsTotal: r.mapsTotal,
        };
      })(),
      rebirthOpen: state.rebirthOpen,
      reviveUsed: state.reviveUsed,
      revivesLeft: state.revivesLeft,
      infiniteMoney: state.infiniteMoney,
      paused: state.paused,
      superHalt: state.superHalt,
      stageIndex: state.stageIndex,
      stageId: (STAGES[state.stageIndex] || STAGES[0]).id,
      stageName: (STAGES[state.stageIndex] || STAGES[0]).name,
      stageAt: (STAGES[state.stageIndex] || STAGES[0]).at,
      nextStageAt: state.stageIndex < STAGES.length - 1 ? STAGES[state.stageIndex + 1].at : null,
      stageDark: state.stageIndex >= 1,
      stageFog: state.stageIndex >= 2,
      stageInvert: state.stageIndex >= 3,
      fogNear: gfx.scene && gfx.scene.fog ? +gfx.scene.fog.near.toFixed(1) : 0,
      fogFar: gfx.scene && gfx.scene.fog ? +gfx.scene.fog.far.toFixed(1) : 0,
      backdropVisible: gfx.backdrop ? Boolean(gfx.backdrop.visible) : false,
      bestOwnedCar: getBestOwnedCarDef().id,
      bestOwnedSpeedKmh: getBestOwnedCarDef().topSpeedKmh,
      timeSlowLeft: +state.timeSlowLeft.toFixed(3),
      timeSlowCooldown: +state.timeSlowCooldown.toFixed(3),
      timeScale: state.timeSlowLeft > 0 ? TIME_SLOW_SCALE : 1,
      warpCooldown: +state.warpCooldown.toFixed(3),
      saveCooldown: +state.saveCooldown.toFixed(3),
      saveSpot: state.saveSpot ? { s: state.saveSpot.s, xOffset: state.saveSpot.xOffset, lane: state.saveSpot.lane } : null,
      blackHoleUsed: state.blackHoleUsed,
      blackHoleLeft: state.blackHole ? +state.blackHole.timeLeft.toFixed(3) : 0,
      suckedBots: state.bots.filter((bot) => bot.sucked).length,
      trollSwapCooldown: +state.trollSwapCooldown.toFixed(3),
      trollPortal: state.trollPortal ? { s: state.trollPortal.s, xOffset: state.trollPortal.xOffset, lane: state.trollPortal.lane } : null,
      trollPortalCooldown: +state.trollPortalCooldown.toFixed(3),
      trollCharge: state.trollCharge,
      trollFreezeLeft: +state.trollFreezeLeft.toFixed(3),
      trollCapLeft: +state.trollCapLeft.toFixed(3),
      singularityBoost: +state.singularityBoost.toFixed(2),
      singularitySurgeLeft: +state.singularitySurgeLeft.toFixed(3),
      gravityWhipCooldown: +state.gravityWhipCooldown.toFixed(3),
      apocalypseUsed: state.apocalypseUsed,
      apocalypseHole: state.apocalypseHole ? { s: state.apocalypseHole.s } : null,
      onVoidBridge: state.onVoidBridge,
      bridgeVisible: gfx.voidBridge ? Boolean(gfx.voidBridge.group.visible) : false,
      auraVisible: gfx.singAura ? Boolean(gfx.singAura.visible) : false,
      apocalypseHoleVisible: gfx.apocalypseHole ? Boolean(gfx.apocalypseHole.visible) : false,
      flungBots: state.bots.filter((bot) => bot.flung).length,
      apocalypseSwallowed: state.bots.filter((bot) => bot.flung && bot.flingKind === 'swallow').length,
      sidLockedIn: state.sidLockedIn,
      sidLockAttempts: state.sidLockAttempts,
      sidTauntCooldown: +state.sidTauntCooldown.toFixed(3),
      sidFriendCooldown: +state.sidFriendCooldown.toFixed(3),
      sidFriendLockUsed: state.sidFriendLockUsed,
      sidBroActive: state.sidBroActive,
      sidSabotage: state.sidSabotage ? { bot: state.sidSabotage.bot.profile.name, timeLeft: +state.sidSabotage.timeLeft.toFixed(3), count: state.sidSabotage.count } : null,
      sidStunnedBots: state.bots.filter((bot) => !botOut(bot) && bot.sidStunLeft > 0).length,
      sidTauntTargets: state.runClass === 'sid' ? sidTauntTargets().length : 0,
      sidRammedBots: state.bots.filter((bot) => bot.flung && bot.flingKind === 'ram').length,
      ahmetWarpsLeft: state.ahmetWarpsLeft,
      ahmetWarpCooldown: +state.ahmetWarpCooldown.toFixed(3),
      ahmetCurseLeft: +state.ahmetCurseLeft.toFixed(3),
      ahmetCurseCooldown: +state.ahmetCurseCooldown.toFixed(3),
      ahmetInfiniteLives: ahmetInfiniteLives(),
      ahmetCurseRespawns: state.ahmetCurseRespawns,
      ahmetNerdLeft: +state.ahmetNerdLeft.toFixed(3),
      ahmetNerdCooldown: +state.ahmetNerdCooldown.toFixed(3),
      ahmetNerdStop: state.ahmetNerdStop === null ? null : +state.ahmetNerdStop.toFixed(3),
      billyAutoInfinite: state.billyAutoInfinite,
      billyAutoLeft: +state.billyAutoLeft.toFixed(3),
      billyGodMode: state.billyGodMode,
      billyPromptOpen: state.billyPromptOpen,
      billyAdminOpen: state.billyAdminOpen,
      billyAdminLeft: +state.billyAdminLeft.toFixed(3),
      billyAdminClass: state.billyAdminClass,
      billyUltCooldown: +state.billyUltCooldown.toFixed(3),
      billySavedRevives: state.billySavedRevives,
      billyTransformCount: state.billyTransformCount,
      autopilotActive: autopilotActive(),
      abilityCooldown: state.abilityCooldown,
      invuln: state.invuln,
      maxSpeedKmh: Math.round(getMaxSpeed() * 3.6),
      baseMaxSpeedKmh: Math.round(getBaseMaxSpeed() * 3.6),
      carsOwned: [...state.carsOwned],
      equippedCar: state.equippedCar,
      runCar: state.runCar,
      selectedCarId: state.selectedCarId,
      mapsOwned: [...state.mapsOwned],
      equippedMap: state.equippedMap,
      runMap: state.runMap,
      selectedMapId: state.selectedMapId,
      currentMap: state.currentMap,
      mapThumbCount: Object.keys(state.mapThumbs).length,
      shopTab: state.shopTab,
      viewerOpen: state.viewerOpen,
      viewerCarId: state.viewerCarId,
      viewerAutoSpin: state.viewerAutoSpin,
      viewerAngle: gfx.viewer ? +gfx.viewer.angle.toFixed(3) : 0,
      stats: { ...state.stats },
      debris: state.debris.length,
      chunks: state.chunks.size,
    };
  }

  window.EndlessRidingGame = {
    setActive,
    isActive: () => state.active,
    getSnapshot,
    debugSetDistance,
  };

  updateSoundToggle();
  bindEvents();

  window.addEventListener('load', () => {
    if (state.active) resizeRenderer();
  });
})();
