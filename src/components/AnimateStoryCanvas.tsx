'use client';

import { useEffect, useRef, useState } from 'react';

type BeatSpec = {
  index: number;
  code: string;
  title: string;
  range: string;
  tStart: number;
  tEnd: number;
  barNote: string;
  caption: string;
  metric: string;
};

const BEATS: BeatSpec[] = [
  {
    index: 0,
    code: '01',
    title: 'Ručný prepis v prevádzke',
    range: '0.0s - 4.0s',
    tStart: 0,
    tEnd: 4,
    barNote: 'Východiskový stav: papierové dodacie listy a ručné tabuľky brzdia príjem na sklad.',
    caption: 'Sklad a odbyt prepisujú 48+ papierových a PDF dodacích listov denne do tabuliek.',
    metric: '6.0 hod / deň ručnej práce',
  },
  {
    index: 1,
    code: '02',
    title: 'Audit priamo vo firme',
    range: '4.0s - 8.0s',
    tStart: 4,
    tEnd: 8,
    barNote: 'Diagnostika v hale: zmapovanie kliknutí, dokladov a priorít s najvyššou návratnosťou.',
    caption: 'Vývojár EastFlow príde do prevádzky v Košiciach či Prešove a vyznačí 3 úzke miesta.',
    metric: 'Dni 1 - 3 · Mapa tokov',
  },
  {
    index: 2,
    code: '03',
    title: 'AI extrakcia a ERP most',
    range: '8.0s - 12.0s',
    tStart: 8,
    tEnd: 12,
    barNote: 'Overovacia linka: automatické párovanie skladových kariet a schválenie jedným klikom.',
    caption: 'Lokálny model kontroluje IČO, šarže a sumy a posiela návrh na schválenie človekom.',
    metric: 'Dni 4 - 10 · 99.4 % presnosť',
  },
  {
    index: 3,
    code: '04',
    title: 'Hotový pilot za 14 dní',
    range: '12.0s - 16.0s',
    tStart: 12,
    tEnd: 16,
    barNote: 'Ostrá prevádzka: rýchla kontrola dokladov priamo na vašom internom serveri.',
    caption: 'Schválené doklady sa zapisujú do Pohody, Krosu alebo SAPu na vašom vlastnom serveri.',
    metric: '6 hod → 25 min denne',
  },
];

// Deterministic RNG from cth9191/animate (mulberry32 + FNV-1a hash)
function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(seedStr: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Closed-form damped spring from cth9191/animate/styles/isometric/kit.js
function spring(t: number, t0: number, k = 155, damp = 0.56): number {
  if (t <= t0) return 0;
  const w0 = Math.sqrt(k);
  const z = Math.min(0.98, damp);
  const wd = w0 * Math.sqrt(1 - z * z);
  const s = t - t0;
  return 1 - Math.exp(-z * w0 * s) * (Math.cos(wd * s) + ((z * w0) / wd) * Math.sin(wd * s));
}

const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => {
  const c = clamp(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

// 2:1 dimetric isometric projection (x right-down, y left-down, z up)
const ZK = 1.2247;
function isoProject(
  x: number,
  y: number,
  z: number,
  ox: number,
  oy: number,
  u: number
): [number, number] {
  return [ox + (x - y) * u, oy + ((x + y) * 0.5 - z * ZK) * u];
}

// Convex hull for painter's order isometric slab fill
function hull2D(pts: [number, number][]): [number, number][] {
  const S = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: [number, number], a: [number, number], b: [number, number]) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: [number, number][] = [];
  const up: [number, number][] = [];
  for (const p of S) {
    while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop();
    lo.push(p);
  }
  for (let i = S.length - 1; i >= 0; i--) {
    const p = S[i];
    while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop();
    up.push(p);
  }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

function drawIsoBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  ox: number,
  oy: number,
  u: number,
  opts: {
    fill?: string;
    topFill?: string;
    edge?: string;
    inner?: string;
    lineWidth?: number;
  } = {}
) {
  const base: [number, number][] = [
    isoProject(x, y, z, ox, oy, u),
    isoProject(x + w, y, z, ox, oy, u),
    isoProject(x + w, y + d, z, ox, oy, u),
    isoProject(x, y + d, z, ox, oy, u),
  ];
  const top: [number, number][] = [
    isoProject(x, y, z + h, ox, oy, u),
    isoProject(x + w, y, z + h, ox, oy, u),
    isoProject(x + w, y + d, z + h, ox, oy, u),
    isoProject(x, y + d, z + h, ox, oy, u),
  ];

  const silhouette = hull2D(base.concat(top));
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = opts.lineWidth ?? 1.5;

  // White face fill hides background lines (painter's order)
  ctx.beginPath();
  ctx.moveTo(silhouette[0][0], silhouette[0][1]);
  for (let i = 1; i < silhouette.length; i++) ctx.lineTo(silhouette[i][0], silhouette[i][1]);
  ctx.closePath();
  ctx.fillStyle = opts.fill ?? '#ffffff';
  ctx.fill();
  ctx.strokeStyle = opts.edge ?? '#8e8e86';
  ctx.stroke();

  // Top cap fill + stroke
  ctx.beginPath();
  ctx.moveTo(top[0][0], top[0][1]);
  for (let i = 1; i < top.length; i++) ctx.lineTo(top[i][0], top[i][1]);
  ctx.closePath();
  if (opts.topFill) {
    ctx.fillStyle = opts.topFill;
    ctx.fill();
  }
  ctx.strokeStyle = opts.edge ?? '#8e8e86';
  ctx.stroke();

  // Nearest vertical extrusion crease
  ctx.beginPath();
  ctx.moveTo(top[2][0], top[2][1]);
  ctx.lineTo(base[2][0], base[2][1]);
  ctx.strokeStyle = opts.inner ?? '#c8c8be';
  ctx.stroke();

  ctx.restore();
}

function rectPolygon(cx: number, cy: number, w: number, h: number, n = 24): [number, number][] {
  const pts: [number, number][] = [];
  const perSide = Math.floor(n / 4);
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const corners: [number, number][] = [
    [x0, y0],
    [x0 + w, y0],
    [x0 + w, y0 + h],
    [x0, y0 + h],
  ];
  for (let s = 0; s < 4; s++) {
    const a = corners[s];
    const b = corners[(s + 1) % 4];
    for (let i = 0; i < perSide; i++) {
      const f = i / perSide;
      pts.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]);
    }
  }
  return pts;
}

function diamondPolygon(cx: number, cy: number, rx: number, ry: number, n = 24): [number, number][] {
  const pts: [number, number][] = [];
  const perSide = Math.floor(n / 4);
  const corners: [number, number][] = [
    [cx, cy - ry],
    [cx + rx, cy],
    [cx, cy + ry],
    [cx - rx, cy],
  ];
  for (let s = 0; s < 4; s++) {
    const a = corners[s];
    const b = corners[(s + 1) % 4];
    for (let i = 0; i < perSide; i++) {
      const f = i / perSide;
      pts.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]);
    }
  }
  return pts;
}

export function AnimateStoryCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [timeDisplay, setTimeDisplay] = useState('0.0');

  const timeRef = useRef(0);
  const playingRef = useRef(true);
  const soundRef = useRef(false);
  const lastBeatSoundRef = useRef(-1);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const renderNowRef = useRef<(() => void) | null>(null);
  const startLoopRef = useRef<(() => void) | null>(null);

  const triggerBeatChime = (beatIdx: number) => {
    if (!soundRef.current || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const freqs = [293.66, 369.99, 440.0, 587.33];
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqs[beatIdx % freqs.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch {
      // Ignore WebAudio restrictions if blocked
    }
  };

  const jumpToBeat = (beatIdx: number) => {
    const targetTime = BEATS[beatIdx].tStart + 1.4;
    timeRef.current = targetTime;
    lastBeatSoundRef.current = beatIdx;
    setActiveBeat(beatIdx);
    setTimeDisplay(targetTime.toFixed(1));
    renderNowRef.current?.();
    triggerBeatChime(beatIdx);
  };

  const togglePlay = () => {
    const next = !playingRef.current;
    playingRef.current = next;
    setIsPlaying(next);
    if (next) {
      startLoopRef.current?.();
    } else {
      renderNowRef.current?.();
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    soundRef.current = next;
    setSoundEnabled(next);
    if (next) {
      triggerBeatChime(activeBeat);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Respect prefers-reduced-motion on initial load (user can still press Play or scrub beats)
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      playingRef.current = false;
      timeRef.current = 1.9;
      setIsPlaying(false);
      setTimeDisplay('1.9');
    }

    let rafId = 0;
    let lastTs = performance.now();

    const renderFrame = (t: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(280, Math.floor(rect.width));
      const h = Math.max(260, Math.floor(rect.height));

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Paper ground (#ffffff) + architectural grid hairlines
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#ecece6';
      ctx.lineWidth = 1;
      const gridStep = 36;
      for (let gx = gridStep; gx < w; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = gridStep; gy < h; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Dynamic scale that fits cleanly inside both desktop & 390px mobile without clipping
      const ox = w * 0.5;
      const oy = h * 0.62;
      const u = Math.min(w / 430, h / 310);

      const safeT = Math.max(0, t % 16.0);
      const beatIdx = Math.max(0, Math.min(3, Math.floor(safeT / 4)));
      const localT = Math.max(0, safeT - beatIdx * 4);

      const fontSize = w < 420 ? 9.5 : 11;

      // ===============================================================
      // BEAT 01 (0.0s - 4.0s): Ručný prepis dodacích listov (Paper Stack)
      // ===============================================================
      if (beatIdx === 0) {
        const baseAppear = spring(localT, 0.0, 140, 0.6);
        drawIsoBox(ctx, -100, -78, -12 * baseAppear, 200, 156, 12, ox, oy, u, {
          fill: '#f4f4f0',
          topFill: '#ffffff',
          edge: '#8e8e86',
        });

        const rng = mulberry32(hashSeed('beat-01-papers'));
        for (let i = 0; i < 10; i++) {
          const dropT = 0.1 + i * 0.17;
          const sp = spring(localT, dropT, 180, 0.52);
          if (sp <= 0.01) continue;
          const jitterX = (rng() - 0.5) * 14;
          const jitterY = (rng() - 0.5) * 14;
          const zBase = i * 8 + (1 - sp) * 60;
          const isAlert = i === 9;
          drawIsoBox(ctx, -50 + jitterX, -38 + jitterY, zBase, 100, 76, 6.5, ox, oy, u, {
            fill: '#ffffff',
            topFill: isAlert ? '#141413' : '#ffffff',
            edge: isAlert ? '#141413' : '#8e8e86',
            inner: '#d4d4cc',
          });
        }

        // Centered pill badge above stack (never clips on mobile)
        const docsCount = Math.min(48, Math.floor(lerp(6, 48, clamp(localT / 2.6))));
        const badgeText = `${docsCount} PDF / DEŇ · 6.0 HOD`;
        ctx.font = `600 ${fontSize}px "IBM Plex Mono", Consolas, monospace`;
        const bw = ctx.measureText(badgeText).width + 20;
        const bx = ox - bw / 2;
        const by = 18;
        ctx.fillStyle = '#141413';
        ctx.fillRect(bx, by, bw, 24);
        ctx.fillStyle = '#87f700';
        ctx.textAlign = 'center';
        ctx.fillText(badgeText, ox, by + 16);

        if (localT > 3.35) {
          const m = easeInOut((localT - 3.35) / 0.65);
          const polyA = diamondPolygon(ox, oy - 22 * u, 70 * u, 38 * u);
          const polyB = rectPolygon(ox, oy, 165 * u, 95 * u);
          ctx.beginPath();
          for (let i = 0; i < polyA.length; i++) {
            const px = lerp(polyA[i][0], polyB[i][0], m);
            const py = lerp(polyA[i][1], polyB[i][1], m);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = '#87f700';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // ===============================================================
      // BEAT 02 (4.0s - 8.0s): Audit priamo v prevádzke (3x3 Iso Grid)
      // ===============================================================
      if (beatIdx === 1) {
        for (let s = 0; s <= 4; s++) {
          for (let ix = Math.max(0, s - 2); ix <= Math.min(2, s); ix++) {
            const iy = s - ix;
            const delay = (ix + iy) * 0.09;
            const sp = spring(localT, delay, 165, 0.58);
            const wx = -114 + ix * 78;
            const wy = -114 + iy * 78;
            const isBottleneck =
              (ix === 0 && iy === 1) || (ix === 1 && iy === 1) || (ix === 2 && iy === 0);
            const hSlab = isBottleneck ? 14 + sp * 14 : 9 * sp;

            drawIsoBox(ctx, wx, wy, (1 - sp) * 35, 66, 66, Math.max(2, hSlab), ox, oy, u, {
              fill: '#ffffff',
              topFill: isBottleneck && localT > 1.0 ? '#87f700' : '#f4f4f0',
              edge: isBottleneck ? '#141413' : '#9a9a90',
              inner: '#d4d4cc',
            });
          }
        }

        const scanProgress = clamp((localT - 0.35) / 2.6);
        const scanX = lerp(-118, 118, scanProgress);
        const p1 = isoProject(scanX, -118, 34, ox, oy, u);
        const p2 = isoProject(scanX, 118, 34, ox, oy, u);
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.strokeStyle = '#141413';
        ctx.lineWidth = 2;
        ctx.stroke();

        const badgeText = '3 ÚZKE MIESTA ZMAPOVANÉ';
        ctx.font = `600 ${fontSize}px "IBM Plex Mono", Consolas, monospace`;
        const bw = ctx.measureText(badgeText).width + 20;
        ctx.fillStyle = '#141413';
        ctx.fillRect(ox - bw / 2, 18, bw, 24);
        ctx.fillStyle = '#87f700';
        ctx.textAlign = 'center';
        ctx.fillText(badgeText, ox, 34);
      }

      // ===============================================================
      // BEAT 03 (8.0s - 12.0s): AI extrakcia + ERP most s kontrolou
      // ===============================================================
      if (beatIdx === 2) {
        const s0 = spring(localT, 0.05, 160, 0.58);
        const s1 = spring(localT, 0.25, 160, 0.58);
        const s2 = spring(localT, 0.45, 160, 0.58);

        drawIsoBox(ctx, -122, -32, (1 - s0) * 40, 64, 64, 24, ox, oy, u, {
          fill: '#ffffff',
          topFill: '#eaeae4',
          edge: '#141413',
        });

        drawIsoBox(ctx, -32, -32, (1 - s1) * 40, 66, 66, 44, ox, oy, u, {
          fill: '#ffffff',
          topFill: '#87f700',
          edge: '#141413',
        });

        for (let layer = 0; layer < 3; layer++) {
          drawIsoBox(ctx, 58, -32, layer * 14 + (1 - s2) * 40, 64, 64, 11, ox, oy, u, {
            fill: '#ffffff',
            topFill: layer === 2 ? '#141413' : '#f4f4f0',
            edge: '#141413',
          });
        }

        // Animated data packet traveling along isometric bridge
        const packetT = (localT * 0.75) % 1;
        const pktX = lerp(-88, 90, packetT);
        const pktPt = isoProject(pktX, 0, 52, ox, oy, u);
        ctx.beginPath();
        ctx.arc(pktPt[0], pktPt[1], 6, 0, Math.PI * 2);
        ctx.fillStyle = '#141413';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pktPt[0], pktPt[1], 3, 0, Math.PI * 2);
        ctx.fillStyle = '#87f700';
        ctx.fill();

        // Compact labels positioned cleanly inside canvas bounds
        ctx.font = `600 ${fontSize}px "IBM Plex Mono", Consolas, monospace`;
        ctx.fillStyle = '#141413';
        ctx.textAlign = 'center';
        const l1 = isoProject(-90, 52, 0, ox, oy, u);
        const l2 = isoProject(0, 52, 0, ox, oy, u);
        const l3 = isoProject(90, 52, 0, ox, oy, u);
        ctx.fillText('01 PDF', Math.max(40, l1[0]), Math.min(h - 16, l1[1]));
        ctx.fillText('02 AI + KONTROLA', l2[0], Math.min(h - 16, l2[1]));
        ctx.fillText('03 ERP', Math.min(w - 40, l3[0]), Math.min(h - 16, l3[1]));
      }

      // ===============================================================
      // BEAT 04 (12.0s - 16.0s): Výsledok za 14 dní (6h -> 25 min)
      // ===============================================================
      if (beatIdx === 3) {
        const sBefore = spring(localT, 0.08, 150, 0.62);
        const sAfter = spring(localT, 0.3, 175, 0.52);

        drawIsoBox(ctx, -112, -70, 0, 224, 140, 9, ox, oy, u, {
          fill: '#f4f4f0',
          topFill: '#ffffff',
          edge: '#8e8e86',
        });

        drawIsoBox(ctx, -78, -26, 9, 60, 60, 74 * sBefore, ox, oy, u, {
          fill: '#eaeae4',
          topFill: '#d4d4cc',
          edge: '#585b4e',
        });

        drawIsoBox(ctx, 18, -26, 9, 60, 60, Math.max(12, 20 * sAfter), ox, oy, u, {
          fill: '#ffffff',
          topFill: '#87f700',
          edge: '#141413',
        });

        const topBefore = isoProject(-48, 4, 88 * sBefore, ox, oy, u);
        const topAfter = isoProject(48, 4, 34 * sAfter, ox, oy, u);

        ctx.font = `600 ${fontSize}px "IBM Plex Mono", Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#4f5149';
        ctx.fillText('PRED: 6.0 HOD', Math.max(58, topBefore[0]), Math.max(24, topBefore[1] - 8));

        const afterLabel = 'PO: 25 MIN (-93%)';
        const aw = ctx.measureText(afterLabel).width + 16;
        const ax = Math.min(w - aw / 2 - 8, Math.max(aw / 2 + 8, topAfter[0]));
        const ay = Math.max(36, topAfter[1] - 10);
        ctx.fillStyle = '#141413';
        ctx.fillRect(ax - aw / 2, ay - 16, aw, 22);
        ctx.fillStyle = '#87f700';
        ctx.fillText(afterLabel, ax, ay - 1);
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.1, (now - lastTs) / 1000));
      lastTs = now;

      if (playingRef.current) {
        timeRef.current = (timeRef.current + dt) % 16.0;
      }

      const currentBeat = Math.max(0, Math.min(3, Math.floor(timeRef.current / 4)));
      if (currentBeat !== lastBeatSoundRef.current) {
        lastBeatSoundRef.current = currentBeat;
        setActiveBeat(currentBeat);
        if (playingRef.current) {
          triggerBeatChime(currentBeat);
        }
      }

      setTimeDisplay(timeRef.current.toFixed(1));
      renderFrame(timeRef.current);

      if (playingRef.current) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    renderNowRef.current = () => {
      renderFrame(timeRef.current);
    };

    startLoopRef.current = () => {
      if (rafId) cancelAnimationFrame(rafId);
      lastTs = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    // Draw initial frame immediately even when paused under reduced motion
    renderFrame(timeRef.current);
    if (playingRef.current) {
      rafId = requestAnimationFrame(tick);
    }

    const onResize = () => renderFrame(timeRef.current);
    window.addEventListener('resize', onResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      renderNowRef.current = null;
      startLoopRef.current = null;
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const beat = BEATS[activeBeat] ?? BEATS[0];

  return (
    <div className="rounded-md border border-[#d4d4cc] bg-white overflow-hidden">
      {/* Top Workbench Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d4d4cc] bg-[#eaeae4] px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#87f700] ring-2 ring-[#141413]/25" />
          <span className="font-mono-code text-xs uppercase tracking-wider text-[#141413] truncate">
            PROCEDURÁLNY FILM · CTH9191/ANIMATE (2:1 ISOMETRIC)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-code text-xs text-[#4f5149] mr-1">
            {timeDisplay}s / 16.0s
          </span>
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center min-h-[32px] rounded border border-[#d4d4cc] bg-white px-3 font-mono-code text-xs text-[#141413] hover:bg-[#f4f4f0] hover:border-[#141413] hover:-translate-y-[1px] transition-all cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? 'Pozastaviť ❚❚' : 'Prehrať ▶'}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            className={`inline-flex items-center min-h-[32px] rounded border px-3 font-mono-code text-xs hover:-translate-y-[1px] transition-all cursor-pointer whitespace-nowrap ${
              soundEnabled
                ? 'border-[#141413] bg-[#87f700] text-[#141413]'
                : 'border-[#d4d4cc] bg-white text-[#141413] hover:bg-[#f4f4f0] hover:border-[#141413]'
            }`}
          >
            {soundEnabled ? 'Zvuk: ZAP ♪' : 'Zvuk: VYP'}
          </button>
        </div>
      </div>

      {/* Main Canvas Stage + Side Beat Selector */}
      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-8 min-w-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#d4d4cc] bg-white">
          {/* Responsive HTML Scene Header Bar (never collides with canvas graphics) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ecece6] bg-[#fafaf7] px-4 py-2.5">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
              SCÉNA {beat.code} / 04 · {beat.title}
            </span>
            <span className="font-mono-code text-[11px] text-[#585b4e]">
              SEED #EF26 · {beat.range}
            </span>
          </div>

          {/* Pure Isometric Canvas */}
          <div className="flex-1 flex items-center justify-center min-h-[290px] sm:min-h-[360px] lg:min-h-[410px]">
            <canvas
              ref={canvasRef}
              className="block w-full h-[290px] sm:h-[360px] lg:h-[410px]"
              aria-label="Procedurálna 2D izometrická animácia 4 krokov automatizácie EastFlow AI"
            />
          </div>

          {/* Responsive HTML Dark Caption & Metric Footer (zero overlap on desktop or 390px mobile) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#141413] px-4 py-3 text-white">
            <p className="text-xs sm:text-sm text-white/95 leading-snug">{beat.barNote}</p>
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#87f700] whitespace-nowrap shrink-0">
              {beat.metric}
            </span>
          </div>
        </div>

        {/* 4 Interactive Story Beats Side Selector */}
        <div className="lg:col-span-4 min-w-0 flex flex-col divide-y divide-[#d4d4cc] bg-[#f4f4f0]">
          {BEATS.map((b) => {
            const isCurrent = activeBeat === b.index;
            return (
              <button
                key={b.code}
                type="button"
                onClick={() => jumpToBeat(b.index)}
                className={`p-4 sm:p-5 text-left transition-all cursor-pointer flex-1 flex flex-col justify-between border-l-2 ${
                  isCurrent
                    ? 'bg-white border-l-[#141413] hover:bg-[#fafaf7]'
                    : 'border-l-transparent hover:bg-[#eaeae4] hover:border-l-[#585b4e] hover:translate-x-[2px]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs uppercase tracking-wider text-[#585b4e]">
                      BEAT {b.code} · {b.range}
                    </span>
                    {isCurrent && (
                      <span className="rounded bg-[#87f700] px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase text-[#141413]">
                        AKTÍVNY
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-base font-medium text-[#141413]">{b.title}</div>
                  <p className="mt-1 text-xs text-[#4f5149] leading-relaxed">{b.caption}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#d4d4cc]/70 font-mono-code text-[11px] uppercase tracking-wider text-[#141413]">
                  {b.metric}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
