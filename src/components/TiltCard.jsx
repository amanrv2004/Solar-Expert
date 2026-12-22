import React, { useRef, useState } from 'react';

/**
 * Interactive 3D tilt wrapper for service & plant cards.
 * Responds to both mouse hover and touch drag; disabled under reduced motion.
 */
export function TiltCard({ children, className = '', maxTilt = 9, disabled = false }) {
  const cardRef = useRef(null);
  const [tilting, setTilting] = useState(false);

  const applyTilt = (clientX, clientY) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    cardRef.current.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    const glare = cardRef.current.querySelector('.tilt-glare');
    if (glare) {
      glare.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.24), transparent 55%)`;
    }
    setTilting(true);
  };

  const resetTilt = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
    setTilting(false);
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${tilting ? 'tilting' : ''} ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' || e.buttons > 0) {
          applyTilt(e.clientX, e.clientY);
        }
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') {
          applyTilt(e.clientX, e.clientY);
        }
      }}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
      onPointerLeave={resetTilt}
    >
      <div className="tilt-glare" aria-hidden="true" />
      {children}
    </div>
  );
}
