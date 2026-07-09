export function checkCollision(playerPosition, objectPosition, radius = 1) {
  const dx = playerPosition.x - objectPosition.x;
  const dz = playerPosition.z - objectPosition.z;
  const dy = playerPosition.y - objectPosition.y;
  return Math.sqrt(dx * dx + dz * dz + dy * dy * 0.2) < radius;
}
