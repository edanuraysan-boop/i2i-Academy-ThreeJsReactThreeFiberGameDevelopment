import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

export default function Collectible({ data, speed, paused }) {
  const group = useRef();
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#ff63d8',
    metalness: 0.55,
    roughness: 0.18,
    clearcoat: 0.9,
    emissive: '#ff1bbf',
    emissiveIntensity: 0.75
  }), []);
  const gemMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#fff0fb',
    emissive: '#ff9aec',
    emissiveIntensity: 1.2,
    metalness: 0.2,
    roughness: 0.18
  }), []);
  const soleMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#3c1231',
    metalness: 0.45,
    roughness: 0.18,
    emissive: '#320027',
    emissiveIntensity: 0.45
  }), []);

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    if (!paused) {
      data.z += speed * delta;
    }
    const float = Math.sin(clock.elapsedTime * 3 + data.seed) * 0.22;
    group.current.position.set(data.x, data.y + float, data.z);
    if (!paused) {
      group.current.rotation.y += 0.045;
      group.current.rotation.z = Math.sin(clock.elapsedTime * 2 + data.seed) * 0.16;
    }
  });

  return (
    <group ref={group} position={[data.x, data.y, data.z]} castShadow scale={0.72}>
      <mesh castShadow material={soleMaterial} position={[0, 0, -0.02]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[0.62, 0.12, 1.18]} />
      </mesh>
      <mesh castShadow material={material} position={[0, 0.12, -0.54]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.31, 0.46, 4]} />
      </mesh>
      <mesh castShadow material={material} position={[0, 0.28, -0.1]} rotation={[0.58, 0, 0]}>
        <boxGeometry args={[0.6, 0.17, 0.54]} />
      </mesh>
      <mesh castShadow material={material} position={[0, 0.36, 0.32]} rotation={[-0.22, 0, 0]}>
        <boxGeometry args={[0.52, 0.16, 0.36]} />
      </mesh>
      <mesh castShadow material={gemMaterial} position={[0, 0.56, 0.34]}>
        <cylinderGeometry args={[0.26, 0.26, 0.1, 6]} />
      </mesh>
      <mesh castShadow material={gemMaterial} position={[0, -0.3, 0.46]} rotation={[0.12, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.09, 0.72, 6]} />
      </mesh>
      <mesh castShadow material={soleMaterial} position={[0, -0.68, 0.5]}>
        <boxGeometry args={[0.22, 0.07, 0.22]} />
      </mesh>
      <pointLight color="#ff55df" intensity={3.2} distance={4.6} />
    </group>
  );
}
