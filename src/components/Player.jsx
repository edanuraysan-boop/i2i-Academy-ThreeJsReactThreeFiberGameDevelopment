import { forwardRef, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const runwayLimit = 2.35;

const Player = forwardRef(function Player({ keys, heelHeight, disabled, collectBoost, hitBoost, shakeTimer }, ref) {
  const targetX = useRef(0);
  const bodyRef = useRef();
  const shoeMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#ff4fc3',
    metalness: 0.45,
    roughness: 0.22,
    emissive: '#5c0b44',
    emissiveIntensity: 0.25
  }), []);
  const goldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#ffd56b',
    metalness: 0.85,
    roughness: 0.18
  }), []);
  const blackMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#151017',
    metalness: 0.25,
    roughness: 0.35
  }), []);
  const soleMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#3b102d',
    metalness: 0.35,
    roughness: 0.2,
    emissive: '#2a001f',
    emissiveIntensity: 0.35
  }), []);

  useFrame(({ camera, clock }, delta) => {
    const direction = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (!disabled) {
      targetX.current = THREE.MathUtils.clamp(targetX.current + direction * delta * 5.2, -runwayLimit, runwayLimit);
    }

    if (ref.current) {
      ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, targetX.current, 11, delta);
      const bounce = Math.sin(clock.elapsedTime * 9) * 0.055;
      const collectScale = collectBoost.current > 0 ? 1 + collectBoost.current * 1.2 : 1;
      const hitWobble = hitBoost.current > 0 ? Math.sin(clock.elapsedTime * 55) * hitBoost.current * 0.42 : 0;
      ref.current.position.y = bounce + (hitBoost.current > 0 ? Math.abs(hitWobble) * 0.08 : 0);
      ref.current.rotation.z = THREE.MathUtils.damp(ref.current.rotation.z, -direction * 0.12 + hitWobble, 9, delta);
      ref.current.scale.setScalar(THREE.MathUtils.damp(ref.current.scale.x, collectScale, 14, delta));
    }

    if (bodyRef.current) {
      bodyRef.current.rotation.y = -0.58 + Math.sin(clock.elapsedTime * 2.6) * 0.04;
    }

    const shake = shakeTimer.current > 0 ? Math.sin(clock.elapsedTime * 80) * shakeTimer.current * 0.08 : 0;
    const desiredCamera = new THREE.Vector3(targetX.current * 0.18 + shake, 5.4, 8.2);
    camera.position.lerp(desiredCamera, 1 - Math.exp(-delta * 4));
    camera.lookAt(targetX.current * 0.2, 1.25, -5);
  });

  const stilettoHeight = 0.36 + heelHeight * 0.18;
  const shoeY = stilettoHeight + 0.18;

  return (
    <group ref={ref} position={[0, 0, 0]} castShadow>
      <group ref={bodyRef}>
        <mesh castShadow receiveShadow position={[0, shoeY, -0.08]} rotation={[-0.1, 0, 0]} material={soleMaterial}>
          <boxGeometry args={[0.72, 0.14, 1.65]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0.39, shoeY + 0.03, -0.13]} rotation={[-0.1, 0, 0]} material={goldMaterial}>
          <boxGeometry args={[0.055, 0.09, 1.54]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY + 0.1, -0.78]} rotation={[Math.PI / 2, 0, 0]} material={shoeMaterial}>
          <coneGeometry args={[0.38, 0.72, 4]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY + 0.27, -0.22]} rotation={[0.62, 0, 0]} material={shoeMaterial}>
          <boxGeometry args={[0.74, 0.22, 0.82]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY + 0.38, -0.14]} rotation={[0, 0, Math.PI / 2]} material={goldMaterial}>
          <cylinderGeometry args={[0.045, 0.045, 0.86, 6]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY + 0.42, 0.3]} rotation={[-0.28, 0, 0]} material={shoeMaterial}>
          <boxGeometry args={[0.66, 0.22, 0.54]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY + 0.5, 0.58]} rotation={[0.25, 0, 0]} material={shoeMaterial}>
          <boxGeometry args={[0.58, 0.42, 0.14]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY + 0.62, 0.34]} material={goldMaterial}>
          <cylinderGeometry args={[0.36, 0.36, 0.12, 6]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY + 0.48, 0.34]} material={blackMaterial}>
          <boxGeometry args={[0.82, 0.08, 0.12]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, stilettoHeight / 2, 0.58]} rotation={[0.12, 0, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.075, 0.12, stilettoHeight, 6]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, 0.04, 0.62]} material={blackMaterial}>
          <boxGeometry args={[0.28, 0.08, 0.28]} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, shoeY - 0.12, -0.84]} material={goldMaterial}>
          <boxGeometry args={[0.58, 0.16, 0.34]} />
        </mesh>
        {Array.from({ length: heelHeight }, (_, index) => (
          <mesh
            key={index}
            castShadow
            receiveShadow
            position={[0, 0.3 + index * 0.18, 0.61]}
            material={index % 2 === 0 ? shoeMaterial : goldMaterial}
          >
            <cylinderGeometry args={[0.092, 0.092, 0.035, 6]} />
          </mesh>
        ))}
      </group>
    </group>
  );
});

export default Player;
