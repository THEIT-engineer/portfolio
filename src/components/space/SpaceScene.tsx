"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Html } from "@react-three/drei";
import * as THREE from "three";
import { PLANETS, goTo, planetPosition, type PlanetDef } from "./journey";
import {
  ATMO_FRAG, ATMO_VERT, DUST_FRAG, GLOW_FRAG, GLOW_VERT, PLANET_FRAG, PLANET_VERT,
  RING_FRAG, RING_VERT, STAR_FRAG, STAR_VERT, SUN_FRAG,
} from "./shaders";

/* État partagé (mutable, lu à chaque image).
   f : progression de sortie de l'accueil (0 = accueil, 1 = l'accueil a quitté l'écran). */
const journey = { f: 0, hover: null as string | null, reduce: false, mobile: false };
const timeOf = (t: number) => (journey.reduce ? 0 : t);

/* ===================================================================== Étoiles */
function Stars() {
  const { gl } = useThree();
  const mobile = journey.mobile;
  const ref = useRef<THREE.Points>(null);

  const [stars, dust] = useMemo(() => {
    const count = mobile ? 3600 : 7000;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const phase = new Float32Array(count);
    // Plan de la bande galactique, incliné
    const bandNormal = new THREE.Vector3(0.25, 1, -0.35).normalize();
    const u = new THREE.Vector3(1, 0, 0).cross(bandNormal).normalize();
    const v = bandNormal.clone().cross(u).normalize();
    const palette = [
      [1, 1, 1], [1, 1, 1], [0.86, 0.92, 1], [0.74, 0.84, 1], [1, 0.9, 0.78], [0.86, 0.8, 1],
    ];
    const tmp = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const r = 380 + Math.random() * 520;
      if (Math.random() < 0.42) {
        // étoile de la bande galactique
        const th = Math.random() * Math.PI * 2;
        const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 0.16;
        tmp.copy(u).multiplyScalar(Math.cos(th)).addScaledVector(v, Math.sin(th)).addScaledVector(bandNormal, spread).normalize();
      } else {
        tmp.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize();
      }
      pos.set([tmp.x * r, tmp.y * r, tmp.z * r], i * 3);
      const c = palette[Math.floor(Math.random() * palette.length)];
      col.set(c, i * 3);
      const k = Math.random();
      size[i] = k < 0.006 ? 4.2 + Math.random() * 1.6 : k < 0.07 ? 2.2 + Math.random() * 1.2 : 0.9 + Math.random() * 1.0;
      phase[i] = Math.random();
    }

    const dCount = mobile ? 60 : 110;
    const dPos = new Float32Array(dCount * 3);
    const dCol = new Float32Array(dCount * 3);
    const dSize = new Float32Array(dCount);
    const dPhase = new Float32Array(dCount);
    const tints = [[0.35, 0.5, 1], [0.55, 0.4, 1], [0.3, 0.75, 1]];
    for (let i = 0; i < dCount; i++) {
      const th = Math.random() * Math.PI * 2;
      const spread = (Math.random() - 0.5) * 0.18;
      tmp.copy(u).multiplyScalar(Math.cos(th)).addScaledVector(v, Math.sin(th)).addScaledVector(bandNormal, spread).normalize();
      dPos.set([tmp.x * 800, tmp.y * 800, tmp.z * 800], i * 3);
      dCol.set(tints[i % 3], i * 3);
      dSize[i] = 90 + Math.random() * 170;
      dPhase[i] = Math.random();
    }
    const mk = (p: Float32Array, c: Float32Array, s: Float32Array, ph: Float32Array) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(p, 3));
      g.setAttribute("aColor", new THREE.BufferAttribute(c, 3));
      g.setAttribute("aSize", new THREE.BufferAttribute(s, 1));
      g.setAttribute("aPhase", new THREE.BufferAttribute(ph, 1));
      return g;
    };
    return [mk(pos, col, size, phase), mk(dPos, dCol, dSize, dPhase)];
  }, [mobile]);

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) } }), [gl]);

  const drift = useRef(0);
  useFrame((state) => {
    uniforms.uTime.value = timeOf(state.clock.elapsedTime);
    if (!ref.current || journey.reduce) return;
    // Dérive très lente, et une légère rotation liée au défilement : profondeur sans distraction
    drift.current += (window.scrollY * 0.000035 - drift.current) * 0.06;
    const g = ref.current.parent!;
    g.rotation.y = state.clock.elapsedTime * 0.0025 + drift.current;
    g.rotation.x = drift.current * 0.35;
  });

  return (
    <group>
      <points ref={ref} geometry={stars} frustumCulled={false}>
        <shaderMaterial vertexShader={STAR_VERT} fragmentShader={STAR_FRAG} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <points geometry={dust} frustumCulled={false}>
        <shaderMaterial vertexShader={STAR_VERT} fragmentShader={DUST_FRAG} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

/* ===================================================================== Étoile centrale */
function Glow({ size, color, intensity, power }: { size: number; color: string; intensity: number; power: number }) {
  const uniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color(color) }, uIntensity: { value: intensity }, uPower: { value: power } }),
    [color, intensity, power]
  );
  return (
    <Billboard>
      <mesh>
        <planeGeometry args={[size, size]} />
        <shaderMaterial vertexShader={GLOW_VERT} fragmentShader={GLOW_FRAG} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </Billboard>
  );
}

function Sun() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((s) => (uniforms.uTime.value = timeOf(s.clock.elapsedTime)));
  return (
    <group>
      <mesh>
        <sphereGeometry args={[3, 64, 64]} />
        <shaderMaterial vertexShader={PLANET_VERT} fragmentShader={SUN_FRAG} uniforms={uniforms} />
      </mesh>
      <Glow size={22} color="#9fc4ff" intensity={1.1} power={2.4} />
      <Glow size={60} color="#6a6cff" intensity={0.32} power={3.2} />
      <Glow size={140} color="#4b3bd6" intensity={0.1} power={2.4} />
    </group>
  );
}

/* ===================================================================== Planètes */
function Orbit({ p }: { p: PlanetDef }) {
  const geo = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i <= 256; i++) {
      const a = (i / 256) * Math.PI * 2;
      pts.push(Math.cos(a) * p.orbit, Math.sin(a) * p.orbit * p.tilt, Math.sin(a) * p.orbit);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [p]);
  const mat = useRef<THREE.LineBasicMaterial>(null);
  useFrame(() => {
    if (!mat.current) return;
    const target = (journey.hover === p.id ? 0.42 : 0.1) * (1 - smooth(0.1, 0.6, journey.f));
    mat.current.opacity += (target - mat.current.opacity) * 0.1;
  });
  return (
    <lineLoop geometry={geo}>
      <lineBasicMaterial ref={mat} color="#7f9cff" transparent opacity={0.1} depthWrite={false} />
    </lineLoop>
  );
}

function Planet({ p }: { p: PlanetDef }) {
  const group = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const label = useRef<HTMLDivElement>(null);
  const pos = useMemo<[number, number, number]>(() => [0, 0, 0], []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: p.seed },
      uGas: { value: p.kind === "gas" ? 1 : 0 },
      uA: { value: new THREE.Color(p.colors[0]) },
      uB: { value: new THREE.Color(p.colors[1]) },
      uC: { value: new THREE.Color(p.colors[2]) },
      uAtmo: { value: new THREE.Color(p.atmosphere) },
      uGlow: { value: 0 },
    }),
    [p]
  );
  const ringUniforms = useMemo(
    () => ({
      uInner: { value: p.radius * 1.45 },
      uOuter: { value: p.radius * 2.55 },
      uColor: { value: new THREE.Color("#bfe9ff") },
      uPlanet: { value: new THREE.Vector3() },
      uPlanetR: { value: p.radius },
    }),
    [p]
  );

  useFrame((state, dt) => {
    const t = timeOf(state.clock.elapsedTime);
    planetPosition(p, t, pos);
    group.current?.position.set(pos[0], pos[1], pos[2]);
    ringUniforms.uPlanet.value.set(pos[0], pos[1], pos[2]);
    uniforms.uTime.value = t;
    if (body.current && !journey.reduce) body.current.rotation.y += dt * 0.04;
    const hovered = journey.hover === p.id;
    uniforms.uGlow.value += ((hovered ? 1 : 0) - uniforms.uGlow.value) * 0.12;
    if (label.current) {
      const show = 1 - smooth(0.08, 0.35, journey.f);
      label.current.style.opacity = String(show);
      label.current.dataset.active = hovered ? "1" : "0";
    }
  });

  const interactive = () => journey.f < 0.4;

  return (
    <group ref={group}>
      <mesh ref={body}>
        <sphereGeometry args={[p.radius, 96, 96]} />
        <shaderMaterial vertexShader={PLANET_VERT} fragmentShader={PLANET_FRAG} uniforms={uniforms} />
      </mesh>
      <mesh scale={1.14}>
        <sphereGeometry args={[p.radius, 64, 64]} />
        <shaderMaterial vertexShader={ATMO_VERT} fragmentShader={ATMO_FRAG} uniforms={uniforms} side={THREE.BackSide} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {p.ring && (
        <mesh rotation={[-Math.PI / 2 + 0.42, 0.18, 0]}>
          <ringGeometry args={[p.radius * 1.45, p.radius * 2.55, 160, 1]} />
          <shaderMaterial vertexShader={RING_VERT} fragmentShader={RING_FRAG} uniforms={ringUniforms} side={THREE.DoubleSide} transparent depthWrite={false} />
        </mesh>
      )}
      {/* zone de survol élargie (invisible) */}
      <mesh
        visible={false}
        onPointerOver={(e) => {
          if (!interactive()) return;
          e.stopPropagation();
          journey.hover = p.id;
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          if (journey.hover === p.id) journey.hover = null;
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          if (!interactive()) return;
          e.stopPropagation();
          journey.hover = null;
          document.body.style.cursor = "";
          goTo(p.section);
        }}
      >
        <sphereGeometry args={[Math.max(p.radius * 2.2, 3.2), 16, 16]} />
      </mesh>
      <Html position={[0, p.radius + 1.6, 0]} center zIndexRange={[1, 0]} style={{ pointerEvents: "none" }}>
        <div ref={label} className="plabel" style={{ ["--pc" as string]: p.atmosphere }}>
          <strong>{p.name}</strong>
        </div>
      </Html>
    </group>
  );
}

/* ===================================================================== Caméra */
function smooth(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const UP = new THREE.Vector3(0, 1, 0);
const _d = new THREE.Vector3();
const _v = new THREE.Vector3();
const _r = new THREE.Vector3();
const _u = new THREE.Vector3();

/** Plan large de l'accueil : le système à droite (paysage) ou en haut (portrait). */
function heroPose(aspect: number, outPos: THREE.Vector3, outTarget: THREE.Vector3) {
  if (aspect < 0.9) {
    outTarget.set(0, 13, 0);
    _d.set(0.18, 0.62, 1).normalize();
    outPos.copy(outTarget).addScaledVector(_d, 128);
  } else {
    outTarget.set(-21, -3, 0);
    _d.set(0.32, 0.46, 1).normalize();
    outPos.copy(outTarget).addScaledVector(_d, 96);
  }
}

/**
 * Un seul mouvement de caméra, à la sortie de l'accueil : le regard se lève
 * du système planétaire vers le ciel profond. Ensuite le cadre reste fixe :
 * seules les étoiles demeurent, en fond.
 */
function CameraRig({ system }: { system: React.RefObject<THREE.Group | null> }) {
  const { camera, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const cur = useRef({ pos: new THREE.Vector3(), target: new THREE.Vector3(), init: false });
  const goal = useMemo(() => ({ pos: new THREE.Vector3(), target: new THREE.Vector3() }), []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5;
      pointer.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, dt) => {
    const aspect = size.width / size.height;
    const f = Math.min(1.2, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    journey.f = f;

    heroPose(aspect, goal.pos, goal.target);
    const k = smooth(0, 1, f);
    // Le regard se lève et la caméra recule légèrement : le système sort du cadre par le bas
    goal.target.y += k * 95;
    goal.pos.y += k * 14;
    goal.pos.z += k * 18;

    // Légère parallaxe à la souris (atténuée hors de l'accueil)
    if (!journey.reduce) {
      const d = goal.pos.distanceTo(goal.target);
      const amp = 1 - 0.6 * k;
      _v.copy(goal.target).sub(goal.pos).normalize();
      _r.copy(_v).cross(UP).normalize();
      _u.copy(_r).cross(_v).normalize();
      goal.pos
        .addScaledVector(_r, pointer.current.x * d * 0.03 * amp)
        .addScaledVector(_u, -pointer.current.y * d * 0.02 * amp);
    }

    const c = cur.current;
    if (!c.init) {
      // Ouverture : la caméra arrive de loin
      c.pos.copy(goal.pos).multiplyScalar(journey.reduce ? 1 : 1.9);
      c.target.copy(goal.target);
      c.init = true;
    }
    const damp = 1 - Math.exp(-(journey.reduce ? 30 : 3.2) * Math.min(dt, 0.05));
    c.pos.lerp(goal.pos, damp);
    c.target.lerp(goal.target, damp);
    camera.position.copy(c.pos);
    camera.lookAt(c.target);

    // Le système n'est plus rendu une fois hors champ (économie de calcul)
    if (system.current) system.current.visible = f < 1.15;
  });

  return null;
}

/* ===================================================================== Canvas */
export default function SpaceScene() {
  const [eventSource, setEventSource] = useState<HTMLElement | null>(null);
  const system = useRef<THREE.Group>(null);

  useEffect(() => {
    journey.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    journey.mobile = window.matchMedia("(max-width: 760px)").matches;
    setEventSource(document.body);
  }, []);

  if (!eventSource) return null;

  return (
    <Canvas
      className="space__canvas"
      eventSource={eventSource}
      eventPrefix="client"
      dpr={[1, journey.mobile ? 1.5 : 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 40, near: 0.1, far: 3000, position: [40, 60, 160] }}
      onCreated={() => document.documentElement.classList.add("space-ready")}
      fallback={<div className="space__fallback" />}
    >
      <color attach="background" args={["#02030a"]} />
      <Stars />
      <group ref={system}>
        <Sun />
        {PLANETS.map((p) => (
          <group key={p.id}>
            <Orbit p={p} />
            <Planet p={p} />
          </group>
        ))}
      </group>
      <CameraRig system={system} />
    </Canvas>
  );
}
