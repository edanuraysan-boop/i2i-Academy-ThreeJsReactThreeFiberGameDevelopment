import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Suspense, useCallback, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import Player from './components/Player.jsx';
import Runway from './components/Runway.jsx';
import Collectible from './components/Collectible.jsx';
import Obstacle from './components/Obstacle.jsx';
import GameUI from './components/GameUI.jsx';
import Lights from './components/Lights.jsx';
import Atmosphere from './components/Atmosphere.jsx';
import Effects from './components/Effects.jsx';
import useKeyboard from './hooks/useKeyboard.js';
import { checkCollision } from './utils/collision.js';
import { createCollectible, createObstacle, makeScorePopup, randomLane, lanes } from './utils/spawn.js';

function getBestScore() {
  try {
    return Number(localStorage.getItem('fashionRunwayBestScore') || 0);
  } catch {
    return 0;
  }
}

function saveBestScore(score) {
  try {
    localStorage.setItem('fashionRunwayBestScore', String(score));
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
}

const initialState = {
  score: 0,
  bestScore: getBestScore(),
  heelHeight: 3,
  speed: 7,
  gameOver: false,
  restartKey: 0
};

const tempPlayer = new THREE.Vector3();
const tempObject = new THREE.Vector3();

function GameScene({ state, setState }) {
  const keys = useKeyboard();
  const playerRef = useRef();
  const lastSpawnZ = useRef(-18);
  const elapsed = useRef(0);
  const movementTick = useRef(0);
  const cleanupTick = useRef(0);
  const collectTimer = useRef(0);
  const hitTimer = useRef(0);
  const shakeTimer = useRef(0);
  const [collectibles, setCollectibles] = useState(() => [
    createCollectible(0, -18),
    createCollectible(-2, -30),
    createCollectible(2, -44)
  ]);
  const [obstacles, setObstacles] = useState(() => [
    createObstacle(2, -25),
    createObstacle(-2, -38)
  ]);
  const [popups, setPopups] = useState([]);
  const [particles, setParticles] = useState([]);

  const obstaclePlan = useMemo(() => ({ lastLane: 0, streak: 0 }), []);

  const triggerCollect = useCallback((position) => {
    collectTimer.current = 0.22;
    setParticles((items) => [
      ...items.slice(-18),
      { id: crypto.randomUUID(), position: [position.x, 1.3, position.z], color: '#ff7bdc' }
    ]);
    setPopups((items) => [...items.slice(-4), makeScorePopup(position.x, position.z)]);
  }, []);

  const triggerHit = useCallback((position) => {
    hitTimer.current = 0.35;
    shakeTimer.current = 0.3;
    setParticles((items) => [
      ...items.slice(-18),
      { id: crypto.randomUUID(), position: [position.x, 1.1, position.z], color: '#ff3d5a' }
    ]);
  }, []);

  const spawnNext = useCallback((minimumZ) => {
    const next = [];
    let z = lastSpawnZ.current;
    while (z > minimumZ) {
      z -= 10 + Math.random() * 8;
      const shouldCollect = Math.random() > 0.47;
      if (shouldCollect) {
        next.push({ kind: 'collectible', item: createCollectible(randomLane(), z) });
        continue;
      }

      let lane = randomLane();
      if (obstaclePlan.streak >= 2 && lane === obstaclePlan.lastLane) {
        lane = lanes.find((candidate) => candidate !== obstaclePlan.lastLane) ?? 0;
        obstaclePlan.streak = 0;
      }
      obstaclePlan.streak = lane === obstaclePlan.lastLane ? obstaclePlan.streak + 1 : 1;
      obstaclePlan.lastLane = lane;
      next.push({ kind: 'obstacle', item: createObstacle(lane, z) });
    }
    lastSpawnZ.current = z;
    if (next.length) {
      setCollectibles((items) => [...items, ...next.filter((entry) => entry.kind === 'collectible').map((entry) => entry.item)]);
      setObstacles((items) => [...items, ...next.filter((entry) => entry.kind === 'obstacle').map((entry) => entry.item)]);
    }
  }, [obstaclePlan]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 6, 9]} fov={48} />
      <Lights />
      <fog attach="fog" args={['#18051f', 10, 62]} />
      <color attach="background" args={['#09020f']} />
      <Atmosphere speed={state.speed} />
      <Runway />
      <Effects particles={particles} setParticles={setParticles} popups={popups} setPopups={setPopups} />
      <Player
        ref={playerRef}
        keys={keys}
        heelHeight={state.heelHeight}
        disabled={state.gameOver}
        collectBoost={collectTimer}
        hitBoost={hitTimer}
        shakeTimer={shakeTimer}
      />
      {collectibles.map((item) => (
        <Collectible key={item.id} data={item} speed={state.speed} paused={state.gameOver} />
      ))}
      {obstacles.map((item) => (
        <Obstacle key={item.id} data={item} speed={state.speed} paused={state.gameOver} />
      ))}
      <FrameLoop
        state={state}
        setState={setState}
        playerRef={playerRef}
        collectibles={collectibles}
        setCollectibles={setCollectibles}
        obstacles={obstacles}
        setObstacles={setObstacles}
        triggerCollect={triggerCollect}
        triggerHit={triggerHit}
        spawnNext={spawnNext}
        lastSpawnZ={lastSpawnZ}
        elapsed={elapsed}
        movementTick={movementTick}
        cleanupTick={cleanupTick}
        shakeTimer={shakeTimer}
        collectTimer={collectTimer}
        hitTimer={hitTimer}
      />
    </>
  );
}

function FrameLoop({
  state,
  setState,
  playerRef,
  collectibles,
  setCollectibles,
  obstacles,
  setObstacles,
  triggerCollect,
  triggerHit,
  spawnNext,
  lastSpawnZ,
  elapsed,
  movementTick,
  cleanupTick,
  shakeTimer,
  collectTimer,
  hitTimer
}) {
  const collidedCollectibles = useRef(new Set());
  const collidedObstacles = useRef(new Set());

  useFrame((_, delta) => {
    if (collectTimer.current > 0) collectTimer.current -= delta;
    if (hitTimer.current > 0) hitTimer.current -= delta;
    if (shakeTimer.current > 0) shakeTimer.current -= delta;
    if (state.gameOver || !playerRef.current) return;

    elapsed.current += delta;
    movementTick.current += delta;
    if (movementTick.current < 1 / 45) return;

    const tickDelta = movementTick.current;
    movementTick.current = 0;
    const nextSpeed = Math.min(15, 7 + elapsed.current * 0.12);
    setState((prev) => (Math.abs(prev.speed - nextSpeed) > 0.05 ? { ...prev, speed: nextSpeed } : prev));

    const movement = nextSpeed * tickDelta;
    lastSpawnZ.current += movement;
    spawnNext(-62);
    cleanupTick.current += tickDelta;
    if (cleanupTick.current > 0.5) {
      cleanupTick.current = 0;
      setCollectibles((items) => items.filter((item) => item.z < 8));
      setObstacles((items) => items.filter((item) => item.z < 8));
    }

    playerRef.current.getWorldPosition(tempPlayer);
    collectibles.forEach((item) => {
      if (collidedCollectibles.current.has(item.id)) return;
      tempObject.set(item.x, item.y, item.z);
      if (checkCollision(tempPlayer, tempObject, 1.18)) {
        collidedCollectibles.current.add(item.id);
        triggerCollect(tempObject);
        setState((prev) => {
          const score = prev.score + 10;
          const bestScore = Math.max(prev.bestScore, score);
          saveBestScore(bestScore);
          return { ...prev, score, bestScore, heelHeight: Math.min(8, prev.heelHeight + 1) };
        });
        setCollectibles((items) => items.filter((candidate) => candidate.id !== item.id));
      }
    });

    obstacles.forEach((item) => {
      if (collidedObstacles.current.has(item.id)) return;
      tempObject.set(item.x, item.y, item.z);
      if (checkCollision(tempPlayer, tempObject, item.type === 'barrier' ? 1.35 : 1.1)) {
        collidedObstacles.current.add(item.id);
        triggerHit(tempObject);
        setState((prev) => {
          const heelHeight = Math.max(0, prev.heelHeight - 1);
          return { ...prev, heelHeight, gameOver: heelHeight <= 0 };
        });
      }
    });
  });

  return null;
}

export default function App() {
  const [state, setState] = useState(initialState);

  const restart = useCallback(() => {
    setState((prev) => ({
      ...initialState,
      bestScore: Math.max(getBestScore(), prev.bestScore, prev.score),
      restartKey: prev.restartKey + 1
    }));
  }, []);

  return (
    <div className="app">
      <Canvas
        shadows
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.7]}
      >
        <Suspense fallback={null}>
          <GameScene key={state.restartKey} state={state} setState={setState} />
        </Suspense>
      </Canvas>
      <GameUI state={state} onRestart={restart} />
    </div>
  );
}
