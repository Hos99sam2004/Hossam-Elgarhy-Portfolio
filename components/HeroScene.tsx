"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

function Rig({ children, still }: { children: ReactNode; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (still) return;
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [still]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const goalY = still ? 0 : target.current.x * 0.24 + Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
    const goalX = still ? 0 : target.current.y * 0.16;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, goalY, dt * 3);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, goalX, dt * 3);
  });

  return <group ref={group}>{children}</group>;
}

function Shapes({ still }: { still: boolean }) {
  const ring = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (still) return;
    if (ring.current) ring.current.rotation.z += delta * 0.12;
    if (inner.current) {
      inner.current.rotation.y += delta * 0.18;
      inner.current.rotation.x += delta * 0.06;
    }
  });

  const sparkleColor = useMemo(() => new THREE.Color("#d9ff7a"), []);

  return (
    <>
      {/* Halo orbit ring behind the device */}
      <mesh ref={ring} position={[0.2, 0.05, -2.2]} rotation={[0.42, 0.1, 0]}>
        <torusGeometry args={[2.9, 0.014, 16, 160]} />
        <meshBasicMaterial color="#c6ff3d" transparent opacity={0.45} />
      </mesh>
      <mesh position={[0.2, 0.05, -2.4]} rotation={[1.15, 0.5, 0.4]}>
        <torusGeometry args={[3.35, 0.01, 12, 160]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
      </mesh>

      {/* Chrome torus — top right */}
      <Float speed={still ? 0 : 1.4} rotationIntensity={still ? 0 : 0.7} floatIntensity={still ? 0 : 1.2}>
        <mesh position={[3.0, 1.95, -0.8]} rotation={[0.7, 0.35, 0.2]}>
          <torusGeometry args={[0.62, 0.24, 48, 96]} />
          <meshStandardMaterial color="#8b5cf6" roughness={0.18} metalness={0.72} emissive="#3b0d7a" emissiveIntensity={0.55} />
        </mesh>
      </Float>

      {/* Wireframe icosahedron — top left */}
      <Float speed={still ? 0 : 1.1} rotationIntensity={still ? 0 : 1.3} floatIntensity={still ? 0 : 1.5}>
        <mesh position={[-3.35, 1.95, -1.1]} rotation={[0.4, 0.2, 0.5]}>
          <icosahedronGeometry args={[0.86, 0]} />
          <meshBasicMaterial color="#c6ff3d" wireframe transparent opacity={0.85} />
        </mesh>
      </Float>

      {/* Glossy rounded cube — bottom right */}
      <Float speed={still ? 0 : 1.6} rotationIntensity={still ? 0 : 1.1} floatIntensity={still ? 0 : 1.3}>
        <RoundedBox args={[0.95, 0.95, 0.95]} radius={0.22} smoothness={5} position={[3.05, -2.05, -0.6]} rotation={[0.45, 0.6, 0.2]}>
          <meshPhysicalMaterial color="#22d3ee" roughness={0.12} metalness={0.35} clearcoat={1} clearcoatRoughness={0.1} emissive="#0e5a6b" emissiveIntensity={0.45} />
        </RoundedBox>
      </Float>

      {/* Small knot / gem cluster — bottom left */}
      <Float speed={still ? 0 : 1.3} rotationIntensity={still ? 0 : 1.4} floatIntensity={still ? 0 : 1.1}>
        <group position={[-3.15, -2.2, -1.1]} rotation={[0.4, 0.5, 0.2]}>
          <mesh>
            <octahedronGeometry args={[0.62, 0]} />
            <meshStandardMaterial color="#ff3d8b" roughness={0.2} metalness={0.55} emissive="#6b0f33" emissiveIntensity={0.6} />
          </mesh>
          <mesh scale={1.25}>
            <octahedronGeometry args={[0.62, 0]} />
            <meshBasicMaterial color="#f4f6ff" wireframe transparent opacity={0.3} />
          </mesh>
        </group>
      </Float>

      {/* Small glossy spheres */}
      <Float speed={still ? 0 : 2} rotationIntensity={0} floatIntensity={still ? 0 : 1.8}>
        <mesh position={[1.55, 2.9, -1.6]}>
          <sphereGeometry args={[0.26, 32, 32]} />
          <meshStandardMaterial color="#c6ff3d" roughness={0.15} metalness={0.5} emissive="#4a6b00" emissiveIntensity={0.6} />
        </mesh>
      </Float>
      <Float speed={still ? 0 : 1.8} rotationIntensity={0} floatIntensity={still ? 0 : 1.6}>
        <mesh position={[-1.9, -2.85, -1.6]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#f4f6ff" roughness={0.1} metalness={0.85} />
        </mesh>
      </Float>
      {/* Slowly tumbling wireframe cage */}
      <group ref={inner} position={[-0.6, 0.2, -3]}>
        <mesh>
          <dodecahedronGeometry args={[1.55, 0]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.16} />
        </mesh>
      </group>

      <Sparkles count={70} scale={[12, 7, 4]} size={2.6} speed={still ? 0 : 0.38} opacity={0.75} color={sparkleColor} />
      <Sparkles count={32} scale={[10, 6, 3]} size={4.2} speed={still ? 0 : 0.22} opacity={0.55} color="#a78bfa" />
    </>
  );
}

export default function HeroScene({ still = false }: { still?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setActive(entries[0]?.isIntersecting ?? true),
      { rootMargin: "100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="hero-canvas-inner" aria-hidden="true">
      <Canvas
        frameloop={active ? (still ? "demand" : "always") : "never"}
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 9], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        aria-hidden="true"
      >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 6]} intensity={1.4} color="#ffffff" />
      <pointLight position={[6, 3, 4]} intensity={55} color="#c6ff3d" distance={16} />
      <pointLight position={[-6, -2, 4]} intensity={60} color="#8b5cf6" distance={18} />
      <pointLight position={[0, 5, -4]} intensity={40} color="#22d3ee" distance={16} />
      <Rig still={still}>
        <Shapes still={still} />
      </Rig>
      </Canvas>
    </div>
  );
}
