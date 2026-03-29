import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

export const Shishimanu = ({ mouse }: { mouse: React.MutableRefObject<[number, number]> }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const coreRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Group>(null!);
  const ring2Ref = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Smooth mouse follow (parallax)
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.current[0] * 0.5, 0.1);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.current[1] * 0.5, 0.1);
      
      // Idle floating
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.2;
    }

    // Core pulsing
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.05);
    }

    // Rings rotation
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.5;
      ring1Ref.current.rotation.x = time * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.4;
      ring2Ref.current.rotation.y = time * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core Body */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere ref={coreRef} args={[1, 64, 64]}>
          <MeshDistortMaterial
            color="#f3c847"
            speed={2}
            distort={0.3}
            radius={1}
            emissive="#d89c12"
            emissiveIntensity={0.9}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.25}
          />
        </Sphere>
      </Float>

      {/* Outer Glow / Shield */}
      <Sphere args={[1.2, 32, 32]}>
        <meshBasicMaterial color="#f7d774" transparent opacity={0.32} wireframe />
      </Sphere>

      {/* Orbital Rings */}
      <group ref={ring1Ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.8, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#f5cf5a"
            emissive="#e0a91f"
            emissiveIntensity={2}
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>

      <group ref={ring2Ref}>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <torusGeometry args={[2.2, 0.01, 16, 100]} />
          <meshStandardMaterial
            color="#f0bb36"
            emissive="#c9840f"
            emissiveIntensity={2}
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>

      {/* "Eyes" / Interface */}
      <group position={[0, 0, 0.9]}>
        <mesh position={[-0.3, 0.2, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
        <mesh position={[0.3, 0.2, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[0.4, 0.02, 0.02]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
      </group>

      {/* Particles around */}
      <group>
        {Array.from({ length: 20 }).map((_, i) => (
          <mesh key={i} position={[
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5
          ]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#fff" transparent opacity={0.5} />
          </mesh>
        ))}
      </group>

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
    </group>
  );
};
