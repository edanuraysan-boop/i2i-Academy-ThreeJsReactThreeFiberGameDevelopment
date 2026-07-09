export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} color="#ffd6fb" />
      <directionalLight
        castShadow
        position={[4, 8, 6]}
        intensity={1.5}
        color="#fff0f9"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-3.6, 2.4, -4]} intensity={3.2} color="#ff34cc" distance={12} />
      <pointLight position={[3.6, 2.8, -10]} intensity={3.5} color="#8b5cff" distance={14} />
      <spotLight position={[0, 7, -14]} angle={0.45} penumbra={0.8} intensity={3.2} color="#ff76e7" castShadow />
    </>
  );
}
