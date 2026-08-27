import React, { useEffect, useRef } from 'react';

export default function GlowCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Disable on touch / mobile devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let mouse = { x: -100, y: -100, targetX: -100, targetY: -100 };
    let opacity = 0;
    let targetOpacity = 0;
    let idleTimer = null;

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      targetOpacity = 1;

      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        targetOpacity = 0.2; // Dim down when idle
      }, 2500);
    };

    const handleMouseLeave = () => {
      targetOpacity = 0;
    };

    const handleMouseEnter = () => {
      targetOpacity = 1;
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    const render = () => {
      // Lerp mouse coordinates
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;
      opacity += (targetOpacity - opacity) * 0.1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (opacity > 0.01) {
        ctx.save();
        ctx.globalAlpha = opacity;
        
        // Large ambient glow
        const outerGlow = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, 140
        );
        outerGlow.addColorStop(0, 'rgba(227, 168, 87, 0.28)');
        outerGlow.addColorStop(0.5, 'rgba(138, 90, 52, 0.12)');
        outerGlow.addColorStop(1, 'rgba(246, 239, 221, 0)');

        ctx.fillStyle = outerGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 140, 0, Math.PI * 2);
        ctx.fill();

        // Sharp central highlight
        const innerGlow = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, 18
        );
        innerGlow.addColorStop(0, 'rgba(227, 168, 87, 0.85)');
        innerGlow.addColorStop(1, 'rgba(227, 168, 87, 0)');

        ctx.fillStyle = innerGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, []);

  return <canvas ref={canvasRef} id="glow-cursor-canvas" className="fixed inset-0 pointer-events-none z-50 mix-blend-multiply" />;
}
