'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface StageDef {
  id: string;
  label: string;
  colorHex: string;
  colorNum: number;
  total: number;
}

const STAGES: StageDef[] = [
  { id: 'warehouse', label: 'Konštrukcia a sklad', colorHex: '#f59e0b', colorNum: 0xf59e0b, total: 48 },
  { id: 'office', label: 'Prevádzka a obchod', colorHex: '#38bdf8', colorNum: 0x38bdf8, total: 52 },
  { id: 'erp', label: 'Serverovňa a ERP', colorHex: '#10b981', colorNum: 0x10b981, total: 44 },
  { id: 'ai', label: 'AI jadro a ERP most', colorHex: '#87f700', colorNum: 0x87f700, total: 48 },
];

const DEFAULT_STAGE_TOTALS = STAGES.map((s) => s.total);

interface Scenario {
  id: string;
  code: string;
  name: string;
  tag: string;
  sourceDoc: string;
  extractedFields: { k: string; v: string; status: string }[];
  resultNote: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'erp',
    code: 'FLOW-01',
    name: 'Dodací list → Pohoda XML',
    tag: 'SKLAD A LOGISTIKA',
    sourceDoc: 'dodaci_list_kovostroj_408.pdf',
    extractedFields: [
      { k: 'Dodávateľ IČO', v: '31577890 (KovoStroj Košice)', status: 'OVERENÉ' },
      { k: 'Položka 1', v: 'Jakel 60x40x3 S235JR · 240 m → SKL-JAK-60403', status: '99.4 %' },
      { k: 'Položka 2', v: 'Plech 4 mm 1000x2000 · 18 ks → SKL-PL4-1000', status: '98.9 %' },
      { k: 'Kontrola sumy', v: '2 287,20 € (zhoda s OBJ-2026-118)', status: 'PASS' },
    ],
    resultNote: 'Príjemka pripravená na zápis do ERP po 1-klikovom schválení skladníkom.',
  },
  {
    id: 'crm',
    code: 'FLOW-02',
    name: 'Zákaznícky dopyt → CRM a ponuka',
    tag: 'OBCHOD A CENOTVORBA',
    sourceDoc: 'email_strojarne_presov.eml + vykres.pdf',
    extractedFields: [
      { k: 'Klient', v: 'Strojárne Prešov (3 predchádzajúce zákazky)', status: 'HISTÓRIA' },
      { k: 'Dopyt', v: '40 ks zváraných rámov · termín 12. 12.', status: 'EXTRAHOVANÉ' },
      { k: 'Odhad kapacity', v: 'Hala 2 voľná · materiál na sklade', status: 'OVERENÉ' },
      { k: 'Návrh ponuky', v: '6 400 € bez DPH · koncept odpovede v pošte', status: 'PRIPRAVENÉ' },
    ],
    resultNote: 'Obchodník len skontroluje vypočítanú maržu a odošle hotovú ponuku.',
  },
  {
    id: 'sop',
    code: 'FLOW-03',
    name: 'Smernice a reklamácie → 8D protokol',
    tag: 'KVALITA A VÝROBA',
    sourceDoc: 'Smernica_QMS_04.pdf + reklamacia_114.msg',
    extractedFields: [
      { k: 'Klasifikácia', v: 'Odchýlka zvarového spoja · reklamácia > 2 000 €', status: 'KRITICKÉ' },
      { k: 'Smernica', v: 'QMS-04 kap. 6.2 (str. 14) · karanténa šarže', status: 'CITOVANÉ' },
      { k: 'Zodpovedný', v: 'Vedúci kvality · vyžaduje podpis do 24 h', status: 'PRIRADENÉ' },
      { k: 'Výstup', v: 'Predvyplnený 8D report #SZ-114', status: 'VYGENEROVANÉ' },
    ],
    resultNote: 'Beží výhradne na vašom internom serveri bez odosielania dát mimo firmu.',
  },
];

function createBlueprintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Paper ground
    ctx.fillStyle = '#ecebe4';
    ctx.fillRect(0, 0, 1024, 768);

    // Fine millimetre grid
    ctx.strokeStyle = 'rgba(20, 20, 19, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 768);
      ctx.stroke();
    }
    for (let y = 0; y <= 768; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Major architectural floor plan walls (pen sketch style)
    ctx.strokeStyle = 'rgba(20, 20, 19, 0.48)';
    ctx.lineWidth = 3;
    ctx.strokeRect(96, 96, 832, 576);

    // Zone dividers
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(416, 96);
    ctx.lineTo(416, 672);
    ctx.moveTo(672, 96);
    ctx.lineTo(672, 672);
    ctx.moveTo(416, 384);
    ctx.lineTo(672, 384);
    ctx.stroke();

    // Dimension lines & labels
    ctx.fillStyle = 'rgba(20, 20, 19, 0.55)';
    ctx.font = '500 20px monospace';
    ctx.fillText('24.0 m · SKICA PREVÁDZKY', 410, 68);
    ctx.fillText('01 SKLAD', 140, 145);
    ctx.fillText('02 OBCHOD & TÍM', 445, 145);
    ctx.fillText('04 AI JADRO', 455, 430);
    ctx.fillText('03 SERVER & ERP', 700, 145);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export function Process3DScene() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>('erp');
  const [stageCounts, setStageCounts] = useState<number[]>([0, 0, 0, 0]);
  const [stageTotals, setStageTotals] = useState<number[]>(DEFAULT_STAGE_TOTALS);
  const [phaseLabel, setPhaseLabel] = useState<string>('STAVBA Z PÔDORYSU');
  const restartRef = useRef<(() => void) | null>(null);

  const current = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];
  const placedTotal = stageCounts.reduce((a, b) => a + b, 0);
  const totalParts = stageTotals.reduce((a, b) => a + b, 0);

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161615);

    const width = Math.max(240, container.clientWidth || 320);
    const height = Math.max(240, container.clientHeight || 340);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.maxWidth = '100%';
    renderer.domElement.style.display = 'block';
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfffdf8, 1.55);
    sun.position.set(5, 9, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xdbeafe, 0.55);
    fill.position.set(-6, 4, -4);
    scene.add(fill);

    const world = new THREE.Group();
    scene.add(world);

    // 1. Blueprint Paper Plane on the desk (Nyxera0x/blueprint rule: "The film opens on the input: the sketch as a textured plane")
    const bpTex = createBlueprintTexture();
    const bpGeo = new THREE.PlaneGeometry(7.2, 5.4);
    const bpMat = new THREE.MeshStandardMaterial({
      map: bpTex,
      roughness: 0.85,
      metalness: 0.02,
    });
    const bpMesh = new THREE.Mesh(bpGeo, bpMat);
    bpMesh.rotation.x = -Math.PI / 2;
    bpMesh.receiveShadow = true;
    world.add(bpMesh);

    const disposables: { dispose: () => void }[] = [bpTex, bpGeo, bpMat];

    // Part registry for stage-by-stage self-building assembly
    interface BuildPart {
      mesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      stage: number;
      tLand: number;
      targetY: number;
      targetScale: THREE.Vector3;
      finalColor: THREE.Color;
      stageColor: THREE.Color;
      radialDist: number;
    }

    const parts: BuildPart[] = [];
    const clayColor = new THREE.Color(0xf6f5f0);

    function addPart(
      geo: THREE.BufferGeometry,
      x: number,
      y: number,
      z: number,
      sx: number,
      sy: number,
      sz: number,
      stage: number,
      orderInStage: number,
      stageTotal: number,
      finalHex: number
    ) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xf6f5f0,
        roughness: 0.38,
        metalness: 0.08,
      });
      disposables.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.position.set(x, y + 1.8, z);
      mesh.scale.set(0.001, 0.001, 0.001);
      world.add(mesh);

      // Stage windows: stage 0: 0.4..1.5s, stage 1: 1.5..2.6s, stage 2: 2.6..3.7s, stage 3: 3.7..4.7s
      const tStart = 0.35 + stage * 1.05;
      const tLand = tStart + (orderInStage / Math.max(1, stageTotal)) * 0.95;

      parts.push({
        mesh,
        mat,
        stage,
        tLand,
        targetY: y,
        targetScale: new THREE.Vector3(sx, sy, sz),
        finalColor: new THREE.Color(finalHex),
        stageColor: new THREE.Color(STAGES[stage].colorNum),
        radialDist: Math.hypot(x, z),
      });
    }

    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const unitCyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 16);
    const unitOct = new THREE.OctahedronGeometry(0.55, 0);
    disposables.push(unitBox, unitCyl, unitOct);

    // STAGE 0: Warehouse & Perimeter Structure (48 parts)
    let s0 = 0;
    // 12 perimeter columns
    for (let ix = 0; ix < 4; ix++) {
      for (let iz = 0; iz < 3; iz++) {
        const px = -2.8 + ix * 1.86;
        const pz = -1.8 + iz * 1.8;
        addPart(unitBox, px, 0.45, pz, 0.12, 0.9, 0.12, 0, s0++, 48, 0x8c7a6b);
      }
    }
    // 4 perimeter wall sills
    addPart(unitBox, 0, 0.08, -1.85, 5.7, 0.16, 0.08, 0, s0++, 48, 0xd6d3c9);
    addPart(unitBox, 0, 0.08, 1.85, 5.7, 0.16, 0.08, 0, s0++, 48, 0xd6d3c9);
    addPart(unitBox, -2.85, 0.08, 0, 0.08, 0.16, 3.7, 0, s0++, 48, 0xd6d3c9);
    addPart(unitBox, 2.85, 0.08, 0, 0.08, 0.16, 3.7, 0, s0++, 48, 0xd6d3c9);
    // 32 warehouse rack shelves & pallet boxes on left zone (x: -2.4 to -1.1)
    for (let row = 0; row < 4; row++) {
      const rz = -1.2 + row * 0.8;
      // 2 rack frames per row (8)
      addPart(unitBox, -2.1, 0.28, rz, 0.9, 0.05, 0.32, 0, s0++, 48, 0x64748b);
      addPart(unitBox, -2.1, 0.56, rz, 0.9, 0.05, 0.32, 0, s0++, 48, 0x64748b);
      // 6 pallet boxes per row (24)
      for (let b = 0; b < 6; b++) {
        const bx = -2.4 + (b % 3) * 0.3;
        const by = b < 3 ? 0.14 : 0.42;
        addPart(unitBox, bx, by, rz, 0.22, 0.2, 0.24, 0, s0++, 48, 0xd97706);
      }
    }

    // STAGE 1: Office, Operations & Sales Desks (52 parts)
    let s1 = 0;
    // 4 internal partition walls
    addPart(unitBox, -0.8, 0.38, 0, 0.06, 0.76, 3.5, 1, s1++, 52, 0xcbd5e1);
    addPart(unitBox, 1.1, 0.38, 0, 0.06, 0.76, 3.5, 1, s1++, 52, 0xcbd5e1);
    addPart(unitBox, 0.15, 0.38, 0.1, 1.85, 0.76, 0.06, 1, s1++, 52, 0xcbd5e1);
    addPart(unitBox, 0.15, 0.03, -0.85, 1.75, 0.05, 1.65, 1, s1++, 52, 0xe2e8f0);
    // 16 desks + 16 monitors + 16 chairs = 48 parts
    for (let d = 0; d < 16; d++) {
      const col = d % 4;
      const r = Math.floor(d / 4);
      const dx = -0.45 + col * 0.38;
      const dz = -1.45 + r * 0.36;
      // Desk
      addPart(unitBox, dx, 0.22, dz, 0.3, 0.04, 0.2, 1, s1++, 52, 0xf8fafc);
      // Monitor
      addPart(unitBox, dx, 0.32, dz - 0.05, 0.18, 0.12, 0.03, 1, s1++, 52, 0x0ea5e9);
      // Chair
      addPart(unitBox, dx, 0.14, dz + 0.12, 0.12, 0.18, 0.12, 1, s1++, 52, 0x334155);
    }

    // STAGE 2: On-Premise Server Room & ERP Gateways (44 parts)
    let s2 = 0;
    // Raised floor slab
    addPart(unitBox, 1.95, 0.04, 0, 1.55, 0.08, 3.4, 2, s2++, 44, 0x1e293b);
    // 10 server racks + 20 blade units + 8 roof beams + 5 cooling units = 43 parts
    for (let sr = 0; sr < 10; sr++) {
      const rx = 1.45 + (sr % 2) * 0.95;
      const rz = -1.25 + Math.floor(sr / 2) * 0.62;
      addPart(unitBox, rx, 0.42, rz, 0.34, 0.72, 0.38, 2, s2++, 44, 0x0f172a);
      addPart(unitBox, rx, 0.55, rz + 0.2, 0.26, 0.06, 0.02, 2, s2++, 44, 0x10b981);
      addPart(unitBox, rx, 0.35, rz + 0.2, 0.26, 0.06, 0.02, 2, s2++, 44, 0x10b981);
    }
    for (let bm = 0; bm < 8; bm++) {
      const bz = -1.5 + bm * 0.43;
      addPart(unitBox, 0, 0.92, bz, 5.6, 0.05, 0.05, 2, s2++, 44, 0x94a3b8);
    }
    for (let cl = 0; cl < 5; cl++) {
      addPart(unitCyl, 1.95, 0.25, -1.0 + cl * 0.5, 0.24, 0.35, 0.24, 2, s2++, 44, 0x475569);
    }

    // STAGE 3: Central AI Core & Data Network (40 parts)
    let s3 = 0;
    // Pedestal + Core Octahedron
    addPart(unitCyl, 0.15, 0.18, 0.95, 0.72, 0.28, 0.72, 3, s3++, 40, 0x1e293b);
    addPart(unitOct, 0.15, 0.62, 0.95, 0.75, 0.75, 0.75, 3, s3++, 40, 0x87f700);
    // 38 network relay nodes & overhead data bridges connecting Warehouse <-> AI Core <-> ERP
    for (let n = 0; n < 38; n++) {
      const angle = (n / 38) * Math.PI * 2;
      const rad = n < 19 ? 0.62 : 1.15;
      const nx = 0.15 + Math.cos(angle) * rad * 1.4;
      const nz = 0.95 + Math.sin(angle) * rad * 0.65;
      const ny = n < 19 ? 0.36 : 0.78;
      addPart(unitBox, nx, ny, nz, 0.11, 0.11, 0.11, 3, s3++, 40, 0x87f700);
    }

    // Animated data pulses along overhead curves (active after assembly)
    const pulseCurves = [
      new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.1, 0.6, -0.4), new THREE.Vector3(-0.9, 1.25, 0.2), new THREE.Vector3(0.15, 0.62, 0.95)),
      new THREE.QuadraticBezierCurve3(new THREE.Vector3(0.15, 0.35, -0.8), new THREE.Vector3(0.15, 1.1, 0.1), new THREE.Vector3(0.15, 0.62, 0.95)),
      new THREE.QuadraticBezierCurve3(new THREE.Vector3(0.15, 0.62, 0.95), new THREE.Vector3(1.1, 1.25, 0.4), new THREE.Vector3(1.95, 0.55, -0.2)),
    ];
    const pulseGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x87f700 });
    disposables.push(pulseGeo, pulseMat);

    const livePulses = pulseCurves.map((curve, i) => {
      const s = new THREE.Mesh(pulseGeo, pulseMat);
      s.visible = false;
      world.add(s);
      return { curve, mesh: s, p: i * 0.33 };
    });

    // Expanding wave ring ("a wave from the focal point turns clay into materials")
    const waveRingGeo = new THREE.RingGeometry(0.1, 0.22, 48);
    const waveRingMat = new THREE.MeshBasicMaterial({
      color: 0x87f700,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
    });
    disposables.push(waveRingGeo, waveRingMat);
    const waveRing = new THREE.Mesh(waveRingGeo, waveRingMat);
    waveRing.rotation.x = -Math.PI / 2;
    waveRing.position.set(0.15, 0.02, 0.95);
    world.add(waveRing);

    // Compute exact totals from the actual built parts array so HUD always sums 100% accurately
    const actualTotals = [0, 0, 0, 0];
    for (let i = 0; i < parts.length; i++) {
      actualTotals[parts[i].stage]++;
    }
    setStageTotals(actualTotals);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let manualReplay = false;
    let startTime = performance.now();
    const T_WAVE = 4.85;

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    container.addEventListener('pointermove', onPointerMove);

    let frameId = 0;
    let lastHudUpdate = 0;
    let lastRenderedElapsed = 8.5;

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        renderAt(lastRenderedElapsed, false);
      }
    });
    resizeObserver.observe(container);

    const renderAt = (elapsed: number, forceHud = false) => {
      lastRenderedElapsed = elapsed;
      // 1. Camera spiral: opens top-down on the 2D blueprint sketch, then spirals down into isometric 3D
      const camK = Math.min(1, Math.max(0, (elapsed - 0.15) / 4.6));
      const smoothK = camK * camK * (3 - 2 * camK);
      const polar = 0.08 + smoothK * 0.78;
      const azim = -0.35 + smoothK * 0.55 + pointerX * 0.18;
      const dist = 10.6 - smoothK * 0.9;

      camera.position.set(
        Math.sin(azim) * Math.sin(polar) * dist,
        Math.cos(polar) * dist + pointerY * -0.4,
        Math.cos(azim) * Math.sin(polar) * dist
      );
      camera.lookAt(0, 0.2 * smoothK, 0);

      // 2. Update each built part
      const counts = [0, 0, 0, 0];
      const waveRadius = elapsed > T_WAVE ? (elapsed - T_WAVE) * 3.8 : -1;

      if (elapsed > T_WAVE && elapsed < T_WAVE + 1.6) {
        const wk = (elapsed - T_WAVE) / 1.6;
        waveRing.scale.setScalar(1 + wk * 22);
        waveRingMat.opacity = (1 - wk) * 0.85;
      } else {
        waveRingMat.opacity = 0;
      }

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const dt = elapsed - p.tLand;
        if (dt < 0) {
          p.mesh.scale.set(0.001, 0.001, 0.001);
        } else {
          counts[p.stage]++;
          const dk = Math.min(1, dt / 0.28);
          const ease = 1 - Math.pow(1 - dk, 3);
          p.mesh.position.y = p.targetY + (1 - ease) * 1.4;
          p.mesh.scale.set(
            p.targetScale.x * ease,
            p.targetScale.y * ease,
            p.targetScale.z * ease
          );

          if (waveRadius >= p.radialDist) {
            p.mat.color.copy(p.finalColor);
          } else if (dt < 0.35) {
            const fk = dt / 0.35;
            p.mat.color.copy(p.stageColor).lerp(clayColor, fk);
          } else {
            p.mat.color.copy(clayColor);
          }
        }
      }

      // 3. Live pulses after wave
      const showPulses = elapsed > T_WAVE + 0.5 && !(prefersReduced && !manualReplay);
      livePulses.forEach((lp) => {
        lp.mesh.visible = showPulses;
        if (showPulses) {
          lp.p = (lp.p + 0.008) % 1;
          lp.curve.getPoint(lp.p, lp.mesh.position);
        }
      });

      const now = performance.now();
      if (forceHud || now - lastHudUpdate > 65) {
        lastHudUpdate = now;
        setStageCounts(counts);
        if (elapsed < T_WAVE) {
          setPhaseLabel('1. STAVBA MODELU Z PÔDORYSU (WHITE CLAY)');
        } else if (elapsed < T_WAVE + 1.4) {
          setPhaseLabel('2. AKTIVÁCIA PREVÁDZKY A MATERIÁLOV');
        } else {
          setPhaseLabel('3. ŽIVÁ AI PREVÁDZKA · ON-PREMISE');
        }
      }

      renderer.render(scene, camera);
    };

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      renderAt(elapsed, false);
      if (prefersReduced && !manualReplay && elapsed >= T_WAVE + 1.8) {
        return;
      }
      frameId = requestAnimationFrame(animate);
    };

    restartRef.current = () => {
      manualReplay = true;
      startTime = performance.now();
      setStageCounts([0, 0, 0, 0]);
      setPhaseLabel('1. STAVBA MODELU Z PÔDORYSU (WHITE CLAY)');
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(animate);
    };

    if (prefersReduced) {
      // Static assembled view under reduced motion (no continuous movement)
      renderAt(8.5, true);
    } else {
      frameId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div className="rounded-xl bg-[#eaeae4] p-3 sm:p-5 border border-[#d4d4cc] overflow-hidden">
      <div className="rounded-lg border border-[#d4d4cc] bg-white overflow-hidden grid lg:grid-cols-12">
        {/* Column 1: Flow selector tree */}
        <div className="lg:col-span-3 min-w-0 border-b lg:border-b-0 lg:border-r border-[#d4d4cc] bg-[#fafaf7] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#4f5149]">
                Firemné toky
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[#141413]">
                <span className="h-2 w-2 rounded-full bg-[#87f700] ring-1 ring-[#141413]/30" aria-hidden="true" />
                LIVE
              </span>
            </div>

            <div className="space-y-1.5" role="tablist" aria-label="Firemné automatizácie">
              {SCENARIOS.map((item) => {
                const selected = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full text-left rounded-md px-3 py-2.5 transition-all cursor-pointer border ${
                      selected
                        ? 'bg-white border-[#141413] text-[#141413] hover:bg-[#fafaf7] hover:shadow-xs'
                        : 'bg-transparent border-transparent text-[#4f5149] hover:bg-[#eaeae4]/80 hover:border-[#d4d4cc] hover:text-[#141413] hover:translate-x-[2px]'
                    }`}
                  >
                    <div className="font-mono-code text-[10px] tracking-wider uppercase text-[#585b4e]">
                      {item.code} · {item.tag}
                    </div>
                    <div className="text-xs sm:text-sm font-medium mt-0.5 text-[#141413]">{item.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded border border-[#d4d4cc] bg-[#f4f4f0] p-3 min-w-0">
            <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#4f5149]">
              Vstupný súbor
            </div>
            <div className="font-mono-code text-xs text-[#141413] mt-1 truncate">
              {current.sourceDoc}
            </div>
          </div>
        </div>

        {/* Column 2: Structured extraction & verification pane */}
        <div className="lg:col-span-4 min-w-0 border-b lg:border-b-0 lg:border-r border-[#d4d4cc] p-5 flex flex-col justify-between gap-5">
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#e5e5e0]">
              <div className="min-w-0">
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#585b4e]">
                  {current.tag}
                </span>
                <h2 className="text-base font-medium text-[#141413] mt-0.5 break-words">{current.name}</h2>
              </div>
              <span className="rounded bg-[#87f700] px-2 py-0.5 font-mono-code text-[11px] font-medium text-[#141413] shrink-0">
                OVERENÉ
              </span>
            </div>

            <ul className="divide-y divide-[#ecece6] mt-2">
              {current.extractedFields.map((row) => (
                <li key={row.k} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-mono-code text-[11px] text-[#585b4e]">{row.k}</div>
                    <div className="text-[#141413] font-medium mt-0.5 break-words">{row.v}</div>
                  </div>
                  <span className="rounded border border-[#d4d4cc] bg-[#f4f4f0] px-1.5 py-0.5 font-mono-code text-[10px] text-[#141413] shrink-0 whitespace-nowrap">
                    {row.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-[#4f5149] border-t border-[#e5e5e0] pt-3 leading-relaxed">
            {current.resultNote}
          </p>
        </div>

        {/* Column 3: Nyxera0x/blueprint Self-Building 3D Facility + Clean Non-Overlapping HUD Footer */}
        <div className="lg:col-span-5 min-w-0 bg-[#161615] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10">
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-white/75 truncate">
              {phaseLabel}
            </span>
            <button
              type="button"
              onClick={() => restartRef.current?.()}
              className="inline-flex items-center min-h-[28px] rounded bg-white/10 hover:bg-white/20 hover:-translate-y-[1px] px-2.5 font-mono-code text-[10px] uppercase tracking-wider text-[#87f700] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Prehrať 3D stavbu ↻
            </button>
          </div>

          <div className="relative w-full max-w-full overflow-hidden">
            <div
              ref={canvasHostRef}
              className="h-[260px] sm:h-[300px] w-full max-w-full overflow-hidden cursor-grab active:cursor-grabbing"
              role="img"
              aria-label="3D model firemnej prevádzky, ktorý sa skladá z konštrukčných častí priamo na pôdoryse podľa Nyxera0x blueprint"
            />
          </div>

          {/* Non-overlapping Architectural Parts Telemetry Bar */}
          <div className="border-t border-white/10 bg-[#101114] px-4 py-3 text-white">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-white/10">
              <div>
                <div className="font-mono-code text-[10px] font-semibold tracking-wider text-white/95">
                  PREVÁDZKA · KOŠICE
                </div>
                <div className="font-mono-code text-[10px] text-white/60">
                  24.0 × 16.0 m · zo skice procesu
                </div>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-semibold tracking-tight text-[#87f700]">
                  {placedTotal}
                </span>
                <span className="font-mono-code text-[10px] text-white/70">
                  z {totalParts} častí
                </span>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {STAGES.map((st, idx) => {
                const count = stageCounts[idx] ?? 0;
                const stageTotal = stageTotals[idx] ?? st.total;
                const pct = stageTotal > 0 ? Math.min(100, Math.round((count / stageTotal) * 100)) : 0;
                return (
                  <div key={st.id} className="space-y-1 min-w-0">
                    <div className="flex items-center justify-between gap-1.5 text-[10px]">
                      <span className="flex items-center gap-1.5 text-white/90 truncate">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: st.colorHex }}
                        />
                        <span className="truncate">{st.label}</span>
                      </span>
                      <span className="font-mono-code text-[10px] text-white/75 shrink-0">
                        {count}/{stageTotal}
                      </span>
                    </div>
                    <div className="h-1 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-150"
                        style={{ width: `${pct}%`, backgroundColor: st.colorHex }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
