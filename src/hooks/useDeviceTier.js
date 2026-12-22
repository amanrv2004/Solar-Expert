import { useEffect, useState } from 'react';

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceTier() {
  const [tier, setTier] = useState({
    reducedMotion: false,
    isLowPower: false,
    webglSupported: true,
    isMobile: false,
  });

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');

    const compute = () => {
      const cores = navigator.hardwareConcurrency || 4;
      const memory = navigator.deviceMemory || 4;
      const saveData = Boolean(navigator.connection && navigator.connection.saveData);
      const isMobile = mqMobile.matches;
      const reducedMotion = mqMotion.matches;
      const webglSupported = detectWebGL();

      // Lighter 3D mode on weak/older phones or Data Saver mode
      const isLowPower =
        saveData || memory <= 2 || cores <= 2 || (isMobile && memory <= 3 && cores <= 4);

      setTier({
        reducedMotion,
        isLowPower,
        webglSupported,
        isMobile,
      });
    };

    compute();
    mqMotion.addEventListener?.('change', compute);
    mqMobile.addEventListener?.('change', compute);
    return () => {
      mqMotion.removeEventListener?.('change', compute);
      mqMobile.removeEventListener?.('change', compute);
    };
  }, []);

  return tier;
}
