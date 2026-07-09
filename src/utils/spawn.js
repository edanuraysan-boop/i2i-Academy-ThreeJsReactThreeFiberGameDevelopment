export const lanes = [-2, 0, 2];

export function randomLane() {
  return lanes[Math.floor(Math.random() * lanes.length)];
}

export function createCollectible(lane = randomLane(), z = -40) {
  return {
    id: crypto.randomUUID(),
    x: lane,
    y: 1,
    z,
    seed: Math.random() * 100
  };
}

export function createObstacle(lane = randomLane(), z = -40) {
  const types = ['scissors', 'saw', 'barrier'];
  return {
    id: crypto.randomUUID(),
    x: lane,
    y: 0.75,
    z,
    type: types[Math.floor(Math.random() * types.length)],
    seed: Math.random() * 100
  };
}

export function makeScorePopup(x, z) {
  return {
    id: crypto.randomUUID(),
    x,
    z,
    life: 1
  };
}
