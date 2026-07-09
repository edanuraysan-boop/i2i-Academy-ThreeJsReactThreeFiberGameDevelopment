import { Html, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useCallback, useEffect, useRef } from 'react';

function ParticleBurst({ particle, onDone }) {
  const group = useRef();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => onDone(particle.id), 650);
    return () => window.clearTimeout(timeoutId);
  }, [onDone, particle.id]);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.userData.life = (group.current.userData.life ?? 1) - delta * 1.8;
    group.current.scale.setScalar(Math.max(0.01, group.current.userData.life));
  });

  return (
    <group ref={group} position={particle.position}>
      <Sparkles count={24} scale={[1.4, 1.1, 1.4]} size={4} speed={2.2} opacity={0.95} color={particle.color} />
    </group>
  );
}

function ScorePopup({ popup, onDone }) {
  const group = useRef();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => onDone(popup.id), 750);
    return () => window.clearTimeout(timeoutId);
  }, [onDone, popup.id]);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.position.y += delta * 1.4;
    group.current.userData.life = (group.current.userData.life ?? 1) - delta * 1.6;
  });

  return (
    <group ref={group} position={[popup.x, 1.9, popup.z]}>
      <Html center distanceFactor={7}>
        <div className="score-popup">+10</div>
      </Html>
    </group>
  );
}

export default function Effects({ particles, setParticles, popups, setPopups }) {
  const removeParticle = useCallback((id) => {
    setParticles((items) => items.filter((item) => item.id !== id));
  }, [setParticles]);
  const removePopup = useCallback((id) => {
    setPopups((items) => items.filter((item) => item.id !== id));
  }, [setPopups]);

  return (
    <>
      {particles.map((particle) => (
        <ParticleBurst key={particle.id} particle={particle} onDone={removeParticle} />
      ))}
      {popups.map((popup) => (
        <ScorePopup key={popup.id} popup={popup} onDone={removePopup} />
      ))}
    </>
  );
}
