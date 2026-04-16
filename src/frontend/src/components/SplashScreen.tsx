import { useFrame } from "@react-three/fiber";
import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type * as THREE from "three";

function ParticleField() {
  const points = useRef<THREE.Points>(null!);

  const particleCount = 160;
  const positions = useRef(
    (() => {
      const arr = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        arr[i * 3] = (Math.random() - 0.5) * 18;
        arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      return arr;
    })(),
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    points.current.rotation.y = t * 0.035;
    points.current.rotation.x = t * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#4fc3f7"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

function RingOrbit() {
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    ring1.current.rotation.z = t * 0.3;
    ring1.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.2) * 0.1;
    ring2.current.rotation.z = -t * 0.2;
    ring2.current.rotation.x = Math.PI / 4 + Math.cos(t * 0.15) * 0.08;
  });

  return (
    <group>
      <mesh ref={ring1}>
        <torusGeometry args={[2.2, 0.008, 8, 80]} />
        <meshStandardMaterial
          color="#4fc3f7"
          transparent
          opacity={0.25}
          emissive="#00b4d8"
          emissiveIntensity={1}
        />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.8, 0.005, 8, 80]} />
        <meshStandardMaterial
          color="#1565c0"
          transparent
          opacity={0.18}
          emissive="#2196f3"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");
  const [visible, setVisible] = useState(true);
  const [logoPhase, setLogoPhase] = useState<"hidden" | "spin" | "settle">(
    "hidden",
  );

  useEffect(() => {
    // Logo animation phases
    const lt1 = setTimeout(() => setLogoPhase("spin"), 100);
    const lt2 = setTimeout(() => setLogoPhase("settle"), 1000);

    // Overall splash phases
    const t1 = setTimeout(() => setPhase("hold"), 900);
    const t2 = setTimeout(() => setPhase("exit"), 2800);
    const t3 = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 3700);

    return () => {
      clearTimeout(lt1);
      clearTimeout(lt2);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (!visible) return null;

  const logoStyle: React.CSSProperties = {
    width: "min(220px, 55vw)",
    height: "min(220px, 55vw)",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid rgba(79, 195, 247, 0.5)",
    boxShadow:
      "0 0 40px rgba(79, 195, 247, 0.4), 0 0 80px rgba(21, 101, 192, 0.3), inset 0 0 30px rgba(0,0,0,0.2)",
    transition:
      logoPhase === "spin"
        ? "transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease"
        : "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.5s ease",
    transform:
      logoPhase === "hidden"
        ? "perspective(800px) rotateY(-180deg) scale(0.2)"
        : logoPhase === "spin"
          ? "perspective(800px) rotateY(0deg) scale(1.1)"
          : "perspective(800px) rotateY(0deg) scale(1)",
    opacity: logoPhase === "hidden" ? 0 : 1,
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background:
          "linear-gradient(135deg, #040d1e 0%, #0a1940 50%, #061228 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: phase === "exit" ? 0 : 1,
        transition: "opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
        pointerEvents: phase === "exit" ? "none" : "all",
      }}
      aria-hidden="true"
    >
      {/* Particle background canvas */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 55 }}
          style={{ background: "transparent" }}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.4} color="#c9d4ff" />
          <pointLight color="#4fc3f7" intensity={2} position={[2, 2, 3]} />
          <ParticleField />
          <RingOrbit />
        </Canvas>
      </div>

      {/* Logo + content overlay */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0",
        }}
      >
        {/* Glowing halo behind logo */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1.5rem",
          }}
        >
          {/* Outer glow ring */}
          <div
            style={{
              position: "absolute",
              width: "min(280px, 70vw)",
              height: "min(280px, 70vw)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(79,195,247,0.12) 0%, rgba(21,101,192,0.08) 50%, transparent 70%)",
              animation: "pulse-glow 2s ease-in-out infinite",
            }}
          />
          {/* Company logo image */}
          <img
            src="/assets/ve-logo-upload.png"
            alt="Vasudev Enterprise"
            style={logoStyle}
          />
        </div>

        {/* Company name */}
        <div
          style={{
            textAlign: "center",
            transform: phase === "enter" ? "translateY(20px)" : "translateY(0)",
            opacity: phase === "enter" ? 0 : 1,
            transition: "transform 0.7s ease 0.4s, opacity 0.7s ease 0.4s",
          }}
        >
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.6rem, 5vw, 2.4rem)",
              letterSpacing: "0.2em",
              color: "#e3f2fd",
              textTransform: "uppercase",
              lineHeight: 1,
              marginBottom: "0.4rem",
            }}
          >
            VASUDEV
          </p>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(0.8rem, 2.5vw, 1.05rem)",
              letterSpacing: "0.42em",
              color: "#4fc3f7",
              textTransform: "uppercase",
            }}
          >
            ENTERPRISE
          </p>
        </div>

        {/* Tagline */}
        <p
          style={{
            marginTop: "1rem",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(0.7rem, 2vw, 0.85rem)",
            color: "rgba(255,255,255,0.45)",
            letterSpacing: "0.1em",
            transform: phase === "enter" ? "translateY(12px)" : "translateY(0)",
            opacity: phase === "enter" ? 0 : 0.6,
            transition: "transform 0.6s ease 0.6s, opacity 0.6s ease 0.6s",
          }}
        >
          Premier B2B Industrial Supplier
        </p>
      </div>

      {/* Bottom glow line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: phase === "enter" ? "0%" : "60%",
          height: "2px",
          background:
            "linear-gradient(90deg, transparent, #4fc3f7, transparent)",
          transition: "width 1.4s cubic-bezier(0.4,0,0.2,1) 0.5s",
          borderRadius: "99px",
        }}
      />

      {/* Keyframe style for pulse glow */}
      <style>{`
        @keyframes pulse-glow {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.08); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
