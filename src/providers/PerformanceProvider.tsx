import React, { createContext, useContext, useEffect, useState } from 'react';

type PerformanceTier = 'A' | 'B' | 'C';

interface PerformanceContextType {
  tier: PerformanceTier;
  reducedMotion: boolean;
}

const PerformanceContext = createContext<PerformanceContextType>({
  tier: 'C',
  reducedMotion: false,
});

export const PerformanceProvider = ({ children }: { children: React.ReactNode }) => {
  const [tier, setTier] = useState<PerformanceTier>('C');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReducedMotion);

    if (prefersReducedMotion) {
      setTier('C');
      return;
    }

    const nav = navigator as any;
    const memory = nav.deviceMemory || 4;
    const cores = nav.hardwareConcurrency || 4;
    
    if (memory >= 8 && cores >= 8) {
      setTier('A');
    } else if (memory >= 4 && cores >= 4) {
      setTier('B');
    } else {
      setTier('C');
    }
  }, []);

  return (
    <PerformanceContext.Provider value={{ tier, reducedMotion }}>
      {children}
    </PerformanceContext.Provider>
  );
};

export const usePerformance = () => useContext(PerformanceContext);