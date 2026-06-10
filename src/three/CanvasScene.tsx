
import { Canvas } from '@react-three/fiber';
import { ArchwayScene } from './scenes/ArchwayScene';
import { useScrollSync } from './hooks/useScrollSync';

// A blank component purely to execute the camera hook inside the Canvas context
const CameraRig = () => {
  useScrollSync();
  return null;
};

export const CanvasScene = () => {
  return (
    // bg-transparent ensures the div container doesn't have a color
    <div className="fixed inset-0 -z-10 pointer-events-none bg-transparent">
      <Canvas 
        camera={{ position: [0, 2, 5], fov: 45 }}
        // alpha: true is CRITICAL. It makes the empty 3D space transparent!
        gl={{ antialias: true, alpha: true }} 
      >
        <CameraRig />
        <ArchwayScene />
      </Canvas>
    </div>
  );
};