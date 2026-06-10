import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const MAX_DISTANCE = -140; // Past the final -130 arch
const BASE_HEIGHT = 2; // Human eye level relative to the floor

export const useScrollSync = () => {
  useFrame((state) => {
    // 1. Normalize DOM Scroll (0 to 1)
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

    // 2. Convert to Z Distance
    const targetZ = progress * MAX_DISTANCE;

    // 3. Smooth Interpolation (Steadicam Glide)
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z, 
      targetZ, 
      0.08
    );

    // 4. Subtle Y-Axis Breathing (Simulated physical presence)
    const breathingY = BASE_HEIGHT + Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      breathingY,
      0.05
    );
    
    // Ensure the camera always looks perfectly straight down the corridor
    state.camera.lookAt(0, BASE_HEIGHT, state.camera.position.z - 10);
  });
};