
import { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';

const GrandArchway = ({ 
  position, 
  scale = 1, 
  opacity = 1 
}: { 
  position: [number, number, number], 
  scale?: number, 
  opacity?: number 
}) => {
  const { scene } = useGLTF('/models/grand-archway.glb');
  const copiedScene = scene.clone();

  copiedScene.traverse((child: any) => {
    if (child.isMesh) {
      child.material.transparent = true;
      child.material.opacity = opacity;
      child.material.needsUpdate = true;
    }
  });

  return <primitive object={copiedScene} position={position} scale={scale} />;
};

export const ArchwayScene = () => {
  return (
    <Suspense fallback={null}>
      
      <ambientLight intensity={1.3} color="#fdfbf7" />
      <directionalLight position={[8, 12, 4]} intensity={1.4} color="#fff1e6" />

      {/* THE DESTINATION SEQUENCE */}
      {/* The immediate foreground (-10) is intentionally empty so the Hero text commands the space. */}
      
      {/* Chapter II: Story (30% Presence) */}
      <GrandArchway position={[0, -2.5, -50]} scale={1.0} opacity={0.25} />
      
      {/* Chapter III: Celebration (40% Presence) */}
      <GrandArchway position={[0, -2.5, -90]} scale={1.15} opacity={0.4} /> 
      
      {/* Chapter IV: RSVP (5% Presence - Fading out) */}
      <GrandArchway position={[0, -2.5, -130]} scale={1.2} opacity={0.05} />

      {/* Infinite Marble Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.0, -65]}>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color="#faf9f6" roughness={0.65} />
      </mesh>
      
    </Suspense>
  );
};

useGLTF.preload('/models/grand-archway.glb');