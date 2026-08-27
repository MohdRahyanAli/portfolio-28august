import React, { useRef, useState } from 'react';

export default function GlareCard({ children, className = '', glareColor = 'rgba(227, 168, 87, 0.25)' }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    glarePos: { x: 50, y: 50, opacity: 0 }
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 3D tilt calculation
    const rotateX = ((y - centerY) / centerY) * -3.5;
    const rotateY = ((x - centerX) / centerX) * 3.5;

    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`,
      glarePos: { x: percentX, y: percentY, opacity: 1 }
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      glarePos: { x: 50, y: 50, opacity: 0 }
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: style.transform,
        transition: style.glarePos.opacity === 0 ? 'transform 0.5s ease-out' : 'transform 0.1s ease-out'
      }}
      className={`relative overflow-hidden transition-shadow duration-300 ${className}`}
    >
      {/* Glare overlay gradient */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: style.glarePos.opacity,
          background: `radial-gradient(circle at ${style.glarePos.x}% ${style.glarePos.y}%, ${glareColor} 0%, transparent 65%)`
        }}
      />
      {children}
    </div>
  );
}
