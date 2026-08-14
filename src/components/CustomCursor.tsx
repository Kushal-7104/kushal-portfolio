import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleHoverStart = () => setIsHovered(true);
    const handleHoverEnd = () => setIsHovered(false);

    window.addEventListener('mousemove', handleMouseMove);

    // Track hovered items
    const interactiveElements = document.querySelectorAll(
      'a, button, [role="button"], input, textarea, select, [data-interactive="true"]'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverStart);
      el.addEventListener('mouseleave', handleHoverEnd);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });
    };
  }, []);

  // Soft lagging effect for the outer ring
  useEffect(() => {
    let frameId: number;
    const updateRing = () => {
      setRingPosition((prev) => {
        const ease = 0.15; // smooth lag
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * ease,
          y: prev.y + dy * ease,
        };
      });
      frameId = requestAnimationFrame(updateRing);
    };
    frameId = requestAnimationFrame(updateRing);
    return () => cancelAnimationFrame(frameId);
  }, [position]);

  if (!isVisible) return null;

  return (
    <>
      {/* Dynamic Cursor Dot */}
      <div
        className="custom-cursor fixed pointer-events-none z-[9999] rounded-full mix-blend-difference transition-transform duration-200"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 2.5 : 1})`,
          backgroundColor: isHovered ? '#F0DC6A' : '#F0DC6A',
        }}
      />
      {/* Outer Lagging Ring */}
      <div
        className="custom-cursor-ring fixed pointer-events-none z-[9998] rounded-full border border-[rgba(240,220,106,0.45)] transition-transform duration-300"
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.4 : 1})`,
          borderColor: isHovered ? 'rgba(240, 220, 106, 0.85)' : 'rgba(240, 220, 106, 0.3)',
          backgroundColor: isHovered ? 'rgba(240, 220, 106, 0.08)' : 'transparent',
          width: isHovered ? '56px' : '36px',
          height: isHovered ? '56px' : '36px',
        }}
      />
    </>
  );
}
