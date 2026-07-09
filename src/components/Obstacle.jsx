import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Scissors({ metal, red }) {
  return (
    <group rotation={[0.2, 0.2, -0.35]} scale={1.28}>
      <mesh castShadow material={metal} position={[-0.36, -0.16, 0]}>
        <torusGeometry args={[0.28, 0.055, 12, 28]} />
      </mesh>
      <mesh castShadow material={metal} position={[0.36, -0.16, 0]}>
        <torusGeometry args={[0.28, 0.055, 12, 28]} />
      </mesh>
      <mesh castShadow material={red} position={[0, 0.24, 0]} rotation={[0, 0, 0.82]}>
        <boxGeometry args={[0.14, 1.55, 0.12]} />
      </mesh>
      <mesh castShadow material={red} position={[0, 0.24, 0]} rotation={[0, 0, -0.82]}>
        <boxGeometry args={[0.14, 1.55, 0.12]} />
      </mesh>
      <mesh castShadow material={metal} position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.16, 16]} />
      </mesh>
    </group>
  );
}

function SawBlade({ metal, red }) {
  return (
    <group scale={1.35}>
      <mesh castShadow material={metal} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.16, 24]} />
      </mesh>
      <mesh castShadow material={red} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.18, 16]} />
      </mesh>
      {Array.from({ length: 16 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 16;
        return (
          <mesh
            key={index}
            castShadow
            material={red}
            rotation={[0, 0, angle - Math.PI / 2]}
            position={[Math.cos(angle) * 0.66, Math.sin(angle) * 0.66, 0]}
          >
            <coneGeometry args={[0.11, 0.28, 3]} />
          </mesh>
        );
      })}
    </group>
  );
}

function Barrier({ red }) {
  return (
    <group>
      <mesh castShadow receiveShadow material={red} position={[0, 0.32, 0]}>
        <boxGeometry args={[1.35, 0.62, 0.28]} />
      </mesh>
      <mesh castShadow material={red} position={[-0.5, 0.82, 0]}>
        <boxGeometry args={[0.18, 0.8, 0.18]} />
      </mesh>
      <mesh castShadow material={red} position={[0.5, 0.82, 0]}>
        <boxGeometry args={[0.18, 0.8, 0.18]} />
      </mesh>
    </group>
  );
}

export default function Obstacle({ data, speed, paused }) {
  const group = useRef();
  const red = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#ff274a',
    metalness: 0.35,
    roughness: 0.25,
    emissive: '#6b0011',
    emissiveIntensity: 0.65
  }), []);
  const metal = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#d9d4e8',
    metalness: 0.9,
    roughness: 0.16
  }), []);

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    if (!paused) {
      data.z += speed * delta;
    }
    group.current.position.set(data.x, data.y, data.z);
    if (!paused) {
      group.current.rotation.y += data.type === 'saw' ? 0.06 : 0.018;
      group.current.position.y = data.y + Math.sin(clock.elapsedTime * 2.3 + data.seed) * 0.06;
    }
  });

  return (
    <group ref={group} position={[data.x, data.y, data.z]}>
      {data.type === 'scissors' && <Scissors metal={metal} red={red} />}
      {data.type === 'saw' && <SawBlade metal={metal} red={red} />}
      {data.type === 'barrier' && <Barrier red={red} />}
      <pointLight color="#ff2148" intensity={1.5} distance={3} />
    </group>
  );
}
