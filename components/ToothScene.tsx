"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { Group } from "three";
import { useRef } from "react";

function Tooth() {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y += (state.pointer.x * 0.16 - group.current.rotation.y) * 0.025;
    group.current.rotation.x += (-state.pointer.y * 0.08 - group.current.rotation.x) * 0.025;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.28}>
      <group ref={group} rotation={[0.12, -0.35, -0.08]} scale={1.05}>
        <mesh position={[0, 0.28, 0]} scale={[1.15, 0.92, 0.95]}>
          <sphereGeometry args={[0.78, 64, 64]} />
          <MeshTransmissionMaterial color="#fffdf8" thickness={0.42} roughness={0.08} ior={1.35} transmission={0.92} />
        </mesh>
        {([-0.48, 0.48] as const).map((x) =>
          [-0.36, 0.36].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.78, z]} scale={[0.52, 0.42, 0.52]}>
              <sphereGeometry args={[0.48, 40, 40]} />
              <MeshTransmissionMaterial color="#fffefa" thickness={0.35} roughness={0.08} transmission={0.94} />
            </mesh>
          ))
        )}
        {([-0.48, 0.48] as const).map((x) => (
          <mesh key={x} position={[x, -0.82, 0]} rotation={[0, 0, x > 0 ? -0.12 : 0.12]} scale={[0.4, 0.95, 0.42]}>
            <capsuleGeometry args={[0.28, 0.9, 12, 32]} />
            <MeshTransmissionMaterial color="#f7f4ed" thickness={0.32} roughness={0.1} transmission={0.88} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function ToothScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 30 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 5, 6]} intensity={2.6} color="#fffaf0" />
      <pointLight position={[-4, 1, 3]} intensity={1.2} color="#dfeaf0" />
      <Tooth />
      <Environment preset="studio" />
      <ContactShadows position={[0, -1.8, 0]} opacity={0.25} scale={4} blur={2.8} far={3} />
    </Canvas>
  );
}
