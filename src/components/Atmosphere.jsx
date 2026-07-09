import { useFrame } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function LightPole({ side, index }) {
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#251230',
    metalness: 0.6,
    roughness: 0.26
  }), []);
  const glow = useMemo(() => new THREE.MeshStandardMaterial({
    color: side < 0 ? '#ff4dd2' : '#9e5cff',
    emissive: side < 0 ? '#ff28cc' : '#824cff',
    emissiveIntensity: 2.2
  }), [side]);

  return (
    <group position={[side * 4.2, 0, -index * 7 - 6]}>
      <mesh castShadow material={material} position={[0, 1.45, 0]}>
        <cylinderGeometry args={[0.045, 0.07, 2.9, 12]} />
      </mesh>
      <mesh material={glow} position={[side * -0.28, 2.9, 0]}>
        <sphereGeometry args={[0.18, 16, 16]} />
      </mesh>
      <pointLight position={[side * -0.28, 2.9, 0]} color={side < 0 ? '#ff4dd2' : '#9e5cff'} intensity={2.2} distance={7} />
    </group>
  );
}

export default function Atmosphere({ speed }) {
  const background = useRef();
  const floorGlow = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#3b0f52',
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide
  }), []);

  useFrame((_, delta) => {
    if (background.current) {
      background.current.rotation.y += delta * 0.025;
      background.current.position.z = ((background.current.position.z + speed * delta * 0.4) % 14) - 7;
    }
  });

  return (
    <group>
      <Stars radius={90} depth={40} count={1400} factor={4} saturation={0.6} fade speed={0.6} />
      <Sparkles count={90} scale={[8, 4, 55]} size={3.5} speed={0.45} opacity={0.55} color="#ffd2f7" position={[0, 2.4, -25]} />
      <group ref={background}>
        {Array.from({ length: 10 }, (_, index) => (
          <mesh key={index} position={[index % 2 ? -6 : 6, 2.6, -index * 7]} rotation={[0, 0, index % 2 ? -0.42 : 0.42]} material={floorGlow}>
            <planeGeometry args={[2.8, 8]} />
          </mesh>
        ))}
      </group>
      {Array.from({ length: 10 }, (_, index) => (
        <group key={index}>
          <LightPole side={-1} index={index} />
          <LightPole side={1} index={index} />
        </group>
      ))}
    </group>
  );
}
