import { useMemo } from 'react';
import * as THREE from 'three';

export default function Runway() {
  const runwayMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#1a101f',
    metalness: 0.3,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    emissive: '#25002d',
    emissiveIntensity: 0.2
  }), []);
  const edgeMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#ff5cdb',
    emissive: '#ff22d6',
    emissiveIntensity: 2
  }), []);

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -25]} material={runwayMaterial}>
        <boxGeometry args={[6, 72, 0.12]} />
      </mesh>
      {[-3.15, 3.15].map((x) => (
        <mesh key={x} position={[x, 0.08, -25]} material={edgeMaterial}>
          <boxGeometry args={[0.08, 0.08, 72]} />
        </mesh>
      ))}
      {Array.from({ length: 22 }, (_, index) => (
        <mesh key={index} position={[0, 0.03, -index * 3.2]} rotation={[-Math.PI / 2, 0, 0]} material={edgeMaterial}>
          <planeGeometry args={[5.4, 0.025]} />
        </mesh>
      ))}
    </group>
  );
}
