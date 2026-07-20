"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type ProgressRef = { current: number };

const whatsapp =
  "https://wa.me/201270057131?text=Hello%20Awake%20Boards%20Egypt%2C%20I%20want%20to%20know%20more%20about%20the%20boards.";

function Board({ progress, reducedMotion }: { progress: ProgressRef; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const outline = new THREE.Shape();
    outline.moveTo(0, 3.15);
    outline.bezierCurveTo(0.72, 2.9, 0.92, 1.65, 0.88, 0.15);
    outline.bezierCurveTo(0.84, -1.55, 0.55, -2.75, 0, -3.12);
    outline.bezierCurveTo(-0.55, -2.75, -0.84, -1.55, -0.88, 0.15);
    outline.bezierCurveTo(-0.92, 1.65, -0.72, 2.9, 0, 3.15);
    return new THREE.ExtrudeGeometry(outline, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.09,
      bevelThickness: 0.08,
      curveSegments: 48,
    });
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;
    const p = progress.current;
    const targetX = Math.sin(p * Math.PI * 2.2) * 0.75;
    const targetY = 0.35 - p * 0.7;
    const targetZ = Math.sin(p * Math.PI) * 0.45;
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 4, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 4, delta);
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, targetZ, 4, delta);
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      -0.18 + Math.sin(p * Math.PI * 2.2) * 0.34,
      4,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      -0.26 + Math.sin(p * Math.PI * 1.4) * 0.38,
      4,
      delta,
    );
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.55) * 0.025;
  });

  return (
    <group ref={group} rotation={[-0.04, -0.24, -0.18]} scale={0.74}>
      <mesh castShadow receiveShadow geometry={geometry} position={[0, 0, -0.11]}>
        <meshStandardMaterial color="#080c10" metalness={0.78} roughness={0.22} />
      </mesh>

      <mesh position={[0, 0.15, 0.19]} scale={[0.72, 2.15, 0.05]} castShadow>
        <capsuleGeometry args={[0.72, 2.6, 8, 24]} />
        <meshStandardMaterial color="#151b20" metalness={0.16} roughness={0.78} />
      </mesh>

      {[-1.45, -0.8, -0.15, 0.5, 1.15].map((y) => (
        <mesh key={y} position={[0, y, 0.285]} scale={[0.58, 0.025, 0.025]}>
          <boxGeometry />
          <meshStandardMaterial color="#21f4d6" emissive="#0b6f66" emissiveIntensity={1.2} />
        </mesh>
      ))}

      <mesh position={[0, -2.22, -0.24]} scale={[0.48, 0.7, 0.3]} castShadow>
        <capsuleGeometry args={[0.44, 0.65, 8, 20]} />
        <meshStandardMaterial color="#030506" metalness={0.9} roughness={0.18} />
      </mesh>

      <mesh position={[-0.42, -2.55, -0.43]} rotation={[0.1, 0.15, -0.15]} scale={[0.08, 0.45, 0.3]}>
        <boxGeometry />
        <meshStandardMaterial color="#11171b" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0.42, -2.55, -0.43]} rotation={[0.1, -0.15, 0.15]} scale={[0.08, 0.45, 0.3]}>
        <boxGeometry />
        <meshStandardMaterial color="#11171b" metalness={0.7} roughness={0.25} />
      </mesh>

      <mesh position={[0, 2.35, 0.29]}>
        <ringGeometry args={[0.13, 0.17, 32]} />
        <meshBasicMaterial color="#21f4d6" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Wake({ progress, reducedMotion }: { progress: ProgressRef; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      Math.sin(progress.current * Math.PI * 2.2) * 0.12,
      3,
      delta,
    );
  });

  return (
    <group ref={group} position={[0, -1.6, -0.75]}>
      {[0, 1, 2, 3, 4].map((index) => (
        <mesh key={index} position={[0, -index * 0.48, -index * 0.06]} scale={[1 + index * 0.3, 0.18, 1]}>
          <ringGeometry args={[0.5, 0.58, 64, 1, 0.25, Math.PI - 0.5]} />
          <meshBasicMaterial
            color="#21f4d6"
            transparent
            opacity={0.32 - index * 0.045}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ progress, reducedMotion }: { progress: ProgressRef; reducedMotion: boolean }) {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 8]} intensity={3.1} color="#d9fffa" castShadow />
      <pointLight position={[-4, -1, 3]} intensity={16} color="#21f4d6" distance={9} />
      <pointLight position={[4, 3, 2]} intensity={9} color="#ff5b2e" distance={8} />
      <Wake progress={progress} reducedMotion={reducedMotion} />
      <Board progress={progress} reducedMotion={reducedMotion} />
      <ContactShadows position={[0, -3.35, -0.8]} opacity={0.42} scale={9} blur={2.5} far={6} />
    </>
  );
}

export default function RideExperience({
  whatsappUrl = whatsapp,
  headline = "Ride the future of water",
}: {
  whatsappUrl?: string;
  headline?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const frame = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const headlineParts = headline.split(/future/i);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      rootMargin: "20% 0px",
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      progress.current = 0;
      sectionRef.current?.style.setProperty("--ride-progress", "0");
      return;
    }
    const update = () => {
      frame.current = null;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, -rect.top / distance));
      progress.current = next;
      section.style.setProperty("--ride-progress", next.toFixed(3));
    };
    const requestUpdate = () => {
      if (frame.current === null) frame.current = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[340svh] bg-abyss text-foam [--ride-progress:0]"
      id="experience"
      aria-label="Interactive electric board experience"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_42%,rgba(33,244,214,0.16),transparent_28%),radial-gradient(circle_at_18%_28%,rgba(255,91,46,0.08),transparent_26%),linear-gradient(180deg,#05090c,#081218)]" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(33,244,214,0.035))]" aria-hidden="true" />

        <Canvas
          className="!absolute !inset-0 !z-10 !h-full !w-full"
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 8.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={isVisible && !reducedMotion ? "always" : "demand"}
          shadows
          aria-hidden="true"
          role="presentation"
          fallback={<div className="board-silhouette" aria-hidden="true" />}
        >
          <Scene progress={progress} reducedMotion={reducedMotion} />
        </Canvas>

        <div className="ride-fade pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto h-full max-w-[1600px] px-5 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pt-36">
          <div className="max-w-[48rem]">
            <p className="section-label"><span>01</span> Official provider in Egypt</p>
            <h1 className="mt-6 font-display text-[clamp(4.8rem,11.7vw,12rem)] font-black uppercase leading-[0.72] tracking-[-0.045em]">
              {headlineParts.length === 2 ? (
                <>
                  {headlineParts[0].trim()}<br />
                  <em className="font-accent font-medium italic text-tide">future</em><br />
                  {headlineParts[1].trim()}
                </>
              ) : (
                headline
              )}
            </h1>
            <p className="mt-7 max-w-md text-sm leading-6 text-foam/55 sm:text-base sm:leading-7">
              Electric boards, batteries, spare parts and specialist service—built for a new line across Egyptian water.
            </p>
            <a
              className="pointer-events-auto mt-7 inline-flex min-h-12 items-center gap-10 border border-tide bg-tide px-5 font-mono text-[10px] font-black uppercase tracking-[0.13em] text-abyss transition-all hover:-translate-y-1 hover:bg-foam focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tide"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="ride-fade absolute bottom-8 left-5 z-20 hidden border-l border-t border-white/15 font-mono text-[9px] uppercase tracking-[0.13em] text-foam/45 sm:left-8 sm:grid sm:grid-cols-3 lg:left-12">
          {[["Top speed", "—", "km/h"], ["Ride time", "—", "min"], ["Power", "—", "kw"]].map(([label, value, unit]) => (
            <div key={label} className="min-w-28 border-b border-r border-white/15 p-3">
              <span className="block">{label}</span>
              <strong className="mt-1 inline-block font-display text-2xl text-foam">{value}</strong>
              <small className="ml-1">{unit}</small>
            </div>
          ))}
        </div>

        <a
          className="absolute right-5 top-[43%] z-30 flex min-h-12 items-center gap-3 border border-tide bg-abyss/85 px-4 font-mono text-[9px] font-black uppercase tracking-[0.11em] text-tide shadow-[0_0_35px_rgba(33,244,214,0.15)] backdrop-blur-md transition-colors hover:bg-tide hover:text-abyss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tide sm:right-8 lg:right-12"
          style={{ transform: "translateY(calc(var(--ride-progress) * 12vh))" }}
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Talk to Awake Boards Egypt on WhatsApp"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          <span className="hidden sm:inline">Talk on WhatsApp</span>
          <span aria-hidden="true">↗</span>
        </a>

        <div className="absolute bottom-8 right-5 z-20 flex items-center gap-3 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-foam/35 sm:right-8 lg:right-12" aria-hidden="true">
          Scroll to ride
          <i className="relative block h-12 w-px overflow-hidden bg-white/15 before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:animate-[pulse_1.5s_ease-in-out_infinite] before:bg-tide" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <article className="absolute left-5 top-[112svh] w-[min(86vw,34rem)] border-l-2 border-tide bg-abyss/82 p-6 backdrop-blur-md sm:left-8 sm:p-8 lg:left-12">
          <p className="section-label"><span>01</span> Control</p>
          <h2 className="mt-5 font-display text-5xl font-black uppercase leading-[0.84] tracking-[-0.035em] sm:text-7xl">No waves.<br />No waiting.</h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-foam/55">Instant electric response and a direct connection to the water.</p>
        </article>

        <article className="absolute right-5 top-[202svh] w-[min(86vw,34rem)] border-r-2 border-tide bg-abyss/82 p-6 text-right backdrop-blur-md sm:right-8 sm:p-8 lg:right-12">
          <p className="section-label justify-end"><span>02</span> Energy</p>
          <h2 className="mt-5 font-display text-5xl font-black uppercase leading-[0.84] tracking-[-0.035em] sm:text-7xl">Charge.<br />Drop. Ride.</h2>
          <p className="ml-auto mt-5 max-w-sm text-sm leading-6 text-foam/55">Swappable battery systems and local support keep the next session close.</p>
        </article>

        <article className="absolute left-5 top-[282svh] w-[min(86vw,40rem)] border-l-2 border-signal bg-abyss/82 p-6 backdrop-blur-md sm:left-8 sm:p-8 lg:left-12">
          <p className="section-label"><span>03</span> Egypt</p>
          <h2 className="mt-5 font-display text-5xl font-black uppercase leading-[0.84] tracking-[-0.035em] sm:text-7xl">One coast.<br />Endless lines.</h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-foam/55">Awake technology, supplied and serviced by the official provider in Egypt.</p>
        </article>
      </div>
    </section>
  );
}
